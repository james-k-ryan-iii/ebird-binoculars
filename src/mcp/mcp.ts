#!/usr/bin/env node

import express from 'express';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { mcpAuthRouter } from '@modelcontextprotocol/sdk/server/auth/router.js';
import { requireBearerAuth } from '@modelcontextprotocol/sdk/server/auth/middleware/bearerAuth.js';
import { z } from 'zod';

import EbirdApi from '../api/ebird';
import { getApiKey } from '../config';
import {
  InMemoryOAuthProvider,
  type ClientCredentials,
} from './auth/provider';

const getApiClient = async () => {
  return new EbirdApi(await getApiKey());
};

const configureMcpServer = async (server: McpServer) => {
  const api = await getApiClient();

  server.registerTool(
    'get_sub_region_list',
    {
      title: 'Get eBird Sub-Regions',
      description:
        'Fetch names and codes for sub-regions used in eBird APIs. For all available countries, search COUNTRY with regionCode "world"',
      inputSchema: z.object({
        regionType: z.enum(['country', 'subnational1', 'subnational2']),
        regionCode: z.string(),
      }),
    },
    async ({ regionType, regionCode }) => {
      const subRegions = await api
        .regions()
        .getSubRegionList({ regionType, regionCode });

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(subRegions),
          },
        ],
        structuredContent: subRegions,
      };
    }
  );

  server.registerTool(
    'get_species_list',
    {
      title: 'Get All Species See in Region',
      description:
        'Given an eBird regionCode, get all the species codes that were seen in that region',
      inputSchema: z.object({
        regionCode: z.string(),
      }),
    },
    async ({ regionCode }) => {
      const speciesList = await api.product().getSpeciesList({ regionCode });

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(speciesList),
          },
        ],
        structuredContent: speciesList,
      };
    }
  );

  server.registerTool(
    'get_historic_observations_on_date',
    {
      title: 'Get Historic Bird Observations on Date',
      description:
        'Given an eBird region code and a year, month and day, list all the species observed on that date',
      inputSchema: z.object({
        regionCode: z.string(),
        year: z.number('Year of the observations, in YYYY format (e.g. 1992)'),
        month: z.number('Month of the observation, in range 1-12'),
        day: z.number('Day of the month of the observation'),
        maxResults: z
          .number('Maximum number of results to return, in 1-10,000')
          .optional(),
      }),
    },
    async ({ regionCode, year, month, day, maxResults }) => {
      const observations = await api
        .observations()
        .getHistoricObservationsOnDate({
          regionCode,
          year,
          month,
          day,
          options: {
            maxResults,
          },
        });

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify({ observations }),
          },
        ],
        structuredContent: { observations },
      };
    }
  );

  server.registerTool(
    'get_checklist',
    {
      title: 'Get a Checklist by Id',
      description: 'Given a checklistId, fetch the details of the checklist',
      inputSchema: z.object({
        checklistId: z.string(),
      }),
    },
    async ({ checklistId }) => {
      const checklist = await api
        .product()
        .getChecklist({ subId: checklistId });

      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(checklist),
          },
        ],
        structuredContent: checklist,
      };
    }
  );
};

const startStdio = async () => {
  const server = new McpServer({ name: 'ebird-binoculars', version: '1.0.0' });

  await configureMcpServer(server);

  const transport = new StdioServerTransport();

  await server.connect(transport);
};

interface OAuthServerOptions {
  port: number;
  issuerUrl: string;
  clients: ClientCredentials[];
}

const startHttp = async ({ port, issuerUrl, clients }: OAuthServerOptions) => {
  if (clients.length === 0) {
    throw new Error(
      'No OAuth clients configured. Supply --client-id/--client-secret and/or set MCP_OAUTH_CLIENTS.'
    );
  }

  const oauthProvider = new InMemoryOAuthProvider(clients);

  const app = express();
  app.set('trust proxy', true);

  const issuer = new URL(issuerUrl);

  // Parse allowed redirect URIs from env (comma-separated)
  const allowedRedirectUris = process.env.MCP_ALLOWED_REDIRECT_URIS
    ?.split(',')
    .map((uri) => uri.trim())
    .filter(Boolean) ?? [];

  // Auto-allow localhost and configured redirect URIs, log rejected ones
  app.use('/authorize', express.urlencoded({ extended: false }));
  app.use('/authorize', (req, res, next) => {
    const params = req.method === 'POST' ? req.body : req.query;
    const redirectUri = params?.redirect_uri;
    const clientId = params?.client_id;

    if (clientId && redirectUri) {
      if (
        redirectUri.startsWith('http://localhost') ||
        redirectUri.startsWith('http://127.0.0.1') ||
        allowedRedirectUris.includes(redirectUri)
      ) {
        oauthProvider.addRedirectUri(clientId, redirectUri);
      } else if (!oauthProvider.hasRedirectUri(clientId, redirectUri)) {
        console.error(
          `Rejected unregistered redirect_uri "${redirectUri}" for client "${clientId}"`
        );
      }
    }

    next();
  });

  // Mount the OAuth auth router (handles /.well-known/*, /authorize, /token, /revoke)
  app.use(
    mcpAuthRouter({
      provider: oauthProvider,
      issuerUrl: issuer,
      resourceServerUrl: issuer,
    })
  );

  // Set up the MCP server and transport
  const mcpServer = new McpServer({
    name: 'ebird-binoculars',
    version: '1.0.0',
  });
  await configureMcpServer(mcpServer);

  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: () => crypto.randomUUID(),
  });
  await mcpServer.connect(transport);

  // Protect the MCP endpoint with OAuth bearer auth
  // Mounted at root because MCP clients (e.g. Claude) send requests to the
  // base URL they were configured with, not a sub-path.
  app.use(
    '/',
    requireBearerAuth({
      verifier: oauthProvider,
      resourceMetadataUrl: new URL('/.well-known/oauth-protected-resource', issuer),
    }),
    async (req, res) => {
      await transport.handleRequest(req, res);
    }
  );

  app.listen(port, () => {
    console.log(
      `MCP server listening on ${issuerUrl}`
    );
    console.log(
      `OAuth metadata at ${issuerUrl}/.well-known/oauth-authorization-server`
    );
  });
};

export const EBirdBinocularsMcpServer = {
  start: startStdio,
  startHttp,
};
