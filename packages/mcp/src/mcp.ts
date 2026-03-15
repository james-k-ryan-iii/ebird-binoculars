#!/usr/bin/env node

import express from 'express';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { mcpAuthRouter } from '@modelcontextprotocol/sdk/server/auth/router.js';
import { requireBearerAuth } from '@modelcontextprotocol/sdk/server/auth/middleware/bearerAuth.js';
import { z } from 'zod';

import EbirdClient from '@ebird-binoculars/client';
import { getApiKey } from '@ebird-binoculars/client';
import {
  InMemoryOAuthProvider,
  type ClientCredentials,
} from './auth/provider';

const getApiClient = async () => {
  return new EbirdClient(await getApiKey());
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
    'get_recent_regional_observations',
    {
      title: 'Get Recent Observations in a Region',
      description:
        'Get recent bird observations for a given eBird region code (e.g. "US-NY", "CA-ON")',
      inputSchema: z.object({
        regionCode: z.string(),
        back: z
          .number('Number of days back to look for observations (1-30)')
          .optional(),
        hotspot: z.boolean('Only return observations from hotspots').optional(),
        includeProvisional: z
          .boolean('Include unreviewed observations')
          .optional(),
        maxResults: z
          .number('Maximum number of results to return (1-10,000)')
          .optional(),
        sppLocale: z
          .string('Locale for species common names (e.g. "en", "es")')
          .optional(),
      }),
    },
    async ({ regionCode, back, hotspot, includeProvisional, maxResults, sppLocale }) => {
      const observations = await api
        .observations()
        .getRecentRegionalObservations({
          regionCode,
          options: { back, hotspot, includeProvisional, maxResults, sppLocale },
        });

      return {
        content: [{ type: 'text', text: JSON.stringify({ observations }) }],
        structuredContent: { observations },
      };
    }
  );

  server.registerTool(
    'get_recent_notable_regional_observations',
    {
      title: 'Get Recent Notable Observations in a Region',
      description:
        'Get recent notable (rare/unusual) bird observations for a given eBird region code',
      inputSchema: z.object({
        regionCode: z.string(),
        back: z
          .number('Number of days back to look for observations (1-30)')
          .optional(),
        hotspot: z.boolean('Only return observations from hotspots').optional(),
        maxResults: z
          .number('Maximum number of results to return (1-10,000)')
          .optional(),
        sppLocale: z
          .string('Locale for species common names (e.g. "en", "es")')
          .optional(),
      }),
    },
    async ({ regionCode, back, hotspot, maxResults, sppLocale }) => {
      const observations = await api
        .observations()
        .getRecentNotableRegionalObservations({
          regionCode,
          options: { back, hotspot, maxResults, sppLocale },
        });

      return {
        content: [{ type: 'text', text: JSON.stringify({ observations }) }],
        structuredContent: { observations },
      };
    }
  );

  server.registerTool(
    'get_recent_regional_species_observations',
    {
      title: 'Get Recent Observations of a Species in a Region',
      description:
        'Get recent observations of a specific species in a given eBird region code',
      inputSchema: z.object({
        regionCode: z.string(),
        speciesCode: z.string('eBird species code (e.g. "norcar" for Northern Cardinal)'),
        back: z
          .number('Number of days back to look for observations (1-30)')
          .optional(),
        hotspot: z.boolean('Only return observations from hotspots').optional(),
        includeProvisional: z
          .boolean('Include unreviewed observations')
          .optional(),
        maxResults: z
          .number('Maximum number of results to return (1-10,000)')
          .optional(),
        sppLocale: z
          .string('Locale for species common names (e.g. "en", "es")')
          .optional(),
      }),
    },
    async ({ regionCode, speciesCode, back, hotspot, includeProvisional, maxResults, sppLocale }) => {
      const observations = await api
        .observations()
        .getRecentRegionalSpeciesObservations({
          regionCode,
          speciesCode,
          options: { back, hotspot, includeProvisional, maxResults, sppLocale },
        });

      return {
        content: [{ type: 'text', text: JSON.stringify({ observations }) }],
        structuredContent: { observations },
      };
    }
  );

  server.registerTool(
    'get_recent_nearby_observations',
    {
      title: 'Get Recent Nearby Observations',
      description:
        'Get recent bird observations near a given latitude/longitude',
      inputSchema: z.object({
        lat: z.number('Latitude of the location (-90 to 90)'),
        lng: z.number('Longitude of the location (-180 to 180)'),
        back: z
          .number('Number of days back to look for observations (1-30)')
          .optional(),
        dist: z
          .number('Search radius in kilometers (0-50, default 25)')
          .optional(),
        hotspot: z.boolean('Only return observations from hotspots').optional(),
        includeProvisional: z
          .boolean('Include unreviewed observations')
          .optional(),
        maxResults: z
          .number('Maximum number of results to return (1-10,000)')
          .optional(),
        sppLocale: z
          .string('Locale for species common names (e.g. "en", "es")')
          .optional(),
      }),
    },
    async ({ lat, lng, back, dist, hotspot, includeProvisional, maxResults, sppLocale }) => {
      const observations = await api
        .observations()
        .getRecentNearbyObservations({
          lat,
          lng,
          options: { back, dist, hotspot, includeProvisional, maxResults, sppLocale },
        });

      return {
        content: [{ type: 'text', text: JSON.stringify({ observations }) }],
        structuredContent: { observations },
      };
    }
  );

  server.registerTool(
    'get_recent_nearby_species_observations',
    {
      title: 'Get Recent Nearby Observations of a Species',
      description:
        'Get recent observations of a specific species near a given latitude/longitude',
      inputSchema: z.object({
        speciesCode: z.string('eBird species code (e.g. "norcar" for Northern Cardinal)'),
        lat: z.number('Latitude of the location (-90 to 90)'),
        lng: z.number('Longitude of the location (-180 to 180)'),
        back: z
          .number('Number of days back to look for observations (1-30)')
          .optional(),
        dist: z
          .number('Search radius in kilometers (0-50, default 25)')
          .optional(),
        hotspot: z.boolean('Only return observations from hotspots').optional(),
        includeProvisional: z
          .boolean('Include unreviewed observations')
          .optional(),
        maxResults: z
          .number('Maximum number of results to return (1-10,000)')
          .optional(),
        sppLocale: z
          .string('Locale for species common names (e.g. "en", "es")')
          .optional(),
      }),
    },
    async ({ speciesCode, lat, lng, back, dist, hotspot, includeProvisional, maxResults, sppLocale }) => {
      const observations = await api
        .observations()
        .getRecentNearbySpeciesObservations({
          speciesCode,
          lat,
          lng,
          options: { back, dist, hotspot, includeProvisional, maxResults, sppLocale },
        });

      return {
        content: [{ type: 'text', text: JSON.stringify({ observations }) }],
        structuredContent: { observations },
      };
    }
  );

  server.registerTool(
    'get_nearest_species_observations',
    {
      title: 'Get Nearest Observations of a Species',
      description:
        'Get the nearest observations of a specific species to a given latitude/longitude',
      inputSchema: z.object({
        speciesCode: z.string('eBird species code (e.g. "norcar" for Northern Cardinal)'),
        lat: z.number('Latitude of the location (-90 to 90)'),
        lng: z.number('Longitude of the location (-180 to 180)'),
        back: z
          .number('Number of days back to look for observations (1-30)')
          .optional(),
        dist: z
          .number('Search radius in kilometers (0-50, default 25)')
          .optional(),
        hotspot: z.boolean('Only return observations from hotspots').optional(),
        includeProvisional: z
          .boolean('Include unreviewed observations')
          .optional(),
        maxResults: z
          .number('Maximum number of results to return (1-10,000)')
          .optional(),
        sppLocale: z
          .string('Locale for species common names (e.g. "en", "es")')
          .optional(),
      }),
    },
    async ({ speciesCode, lat, lng, back, dist, hotspot, includeProvisional, maxResults, sppLocale }) => {
      const observations = await api
        .observations()
        .getNearestSpeciesObservations({
          speciesCode,
          lat,
          lng,
          options: { back, dist, hotspot, includeProvisional, maxResults, sppLocale },
        });

      return {
        content: [{ type: 'text', text: JSON.stringify({ observations }) }],
        structuredContent: { observations },
      };
    }
  );

  server.registerTool(
    'get_recent_nearby_notable_observations',
    {
      title: 'Get Recent Notable Observations Nearby',
      description:
        'Get recent notable (rare/unusual) bird observations near a given latitude/longitude',
      inputSchema: z.object({
        lat: z.number('Latitude of the location (-90 to 90)'),
        lng: z.number('Longitude of the location (-180 to 180)'),
        back: z
          .number('Number of days back to look for observations (1-30)')
          .optional(),
        dist: z
          .number('Search radius in kilometers (0-50, default 25)')
          .optional(),
        hotspot: z.boolean('Only return observations from hotspots').optional(),
        maxResults: z
          .number('Maximum number of results to return (1-10,000)')
          .optional(),
        sppLocale: z
          .string('Locale for species common names (e.g. "en", "es")')
          .optional(),
      }),
    },
    async ({ lat, lng, back, dist, hotspot, maxResults, sppLocale }) => {
      const observations = await api
        .observations()
        .getRecentNearbyNotableObservations({
          lat,
          lng,
          options: { back, dist, hotspot, maxResults, sppLocale },
        });

      return {
        content: [{ type: 'text', text: JSON.stringify({ observations }) }],
        structuredContent: { observations },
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

  // Track active sessions: each MCP client gets its own transport + server
  const sessions = new Map<string, StreamableHTTPServerTransport>();

  const bearerAuth = requireBearerAuth({
    verifier: oauthProvider,
    resourceMetadataUrl: new URL('/.well-known/oauth-protected-resource', issuer),
  });

  // Protect the MCP endpoint with OAuth bearer auth
  // Mounted at root because MCP clients (e.g. Claude) send requests to the
  // base URL they were configured with, not a sub-path.
  app.all(
    '/',
    bearerAuth,
    async (req, res) => {
      const sessionId = req.headers['mcp-session-id'] as string | undefined;

      // Existing session: route to its transport
      if (sessionId && sessions.has(sessionId)) {
        const transport = sessions.get(sessionId)!;
        await transport.handleRequest(req, res);
        return;
      }

      // Reject non-POST requests without a valid session (GET/DELETE need an existing session)
      if (req.method !== 'POST') {
        res.status(400).json({
          jsonrpc: '2.0',
          error: { code: -32000, message: 'Bad Request: No valid session' },
          id: null,
        });
        return;
      }

      // New session: create a fresh transport + server for this client
      const transport = new StreamableHTTPServerTransport({
        sessionIdGenerator: () => crypto.randomUUID(),
      });

      transport.onclose = () => {
        if (transport.sessionId) {
          sessions.delete(transport.sessionId);
        }
      };

      const mcpServer = new McpServer({
        name: 'ebird-binoculars',
        version: '1.0.0',
      });
      await configureMcpServer(mcpServer);
      await mcpServer.connect(transport);

      await transport.handleRequest(req, res);

      // After handling the initialize request, the transport has a session ID
      if (transport.sessionId) {
        sessions.set(transport.sessionId, transport);
      }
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
