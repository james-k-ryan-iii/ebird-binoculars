#!/usr/bin/env bun

import { password } from '@inquirer/prompts';
import { Command } from 'commander';
import ora from 'ora';

import EbirdApi from '@ebird-binoculars/client';
import { setApiKey } from '@ebird-binoculars/client';
import { EBirdBinocularsMcpServer } from '@ebird-binoculars/mcp';
import type { ClientCredentials } from '@ebird-binoculars/mcp';

const program = new Command();

program
  .name('ebinocs')
  .description('CLI interface for interacting with eBird API')
  .version('0.1.0');

const mcp = program
  .command('mcp')
  .description('Start an MCP server for AI agent use');

mcp
  .command('stdio')
  .description('Start a local STDIO MCP server')
  .action(async () => {
    await EBirdBinocularsMcpServer.start();
  });

mcp
  .command('server')
  .description(
    'Start a networked MCP server over HTTP with OAuth 2.0 authentication'
  )
  .option('--port <number>', 'Port to listen on', '8080')
  .option(
    '--issuer-url <url>',
    'OAuth issuer URL (must be HTTPS in production, or localhost for dev)'
  )
  .option('--client-id <id>', 'OAuth client ID')
  .option('--client-secret <secret>', 'OAuth client secret')
  .action(
    async (opts: {
      port: string;
      issuerUrl?: string;
      clientId?: string;
      clientSecret?: string;
    }) => {
      const port = parseInt(opts.port, 10);
      const issuerUrl = opts.issuerUrl ?? `http://localhost:${port}`;

      const clients: ClientCredentials[] = [];

      // Add client from CLI flags
      if (opts.clientId && opts.clientSecret) {
        clients.push({
          clientId: opts.clientId,
          clientSecret: opts.clientSecret,
        });
      } else if (opts.clientId || opts.clientSecret) {
        throw new Error('Both --client-id and --client-secret must be provided together');
      }

      // Add clients from MCP_OAUTH_CLIENTS env var (format: "id:secret,id:secret")
      const envClients = process.env.MCP_OAUTH_CLIENTS;
      if (envClients) {
        for (const entry of envClients.split(',')) {
          const separatorIndex = entry.indexOf(':');
          if (separatorIndex === -1) {
            throw new Error(
              `Invalid MCP_OAUTH_CLIENTS entry: "${entry}". Expected format: "client_id:client_secret"`
            );
          }
          const clientId = entry.slice(0, separatorIndex).trim();
          const clientSecret = entry.slice(separatorIndex + 1).trim();
          if (clientId && clientSecret) {
            clients.push({ clientId, clientSecret });
          }
        }
      }

      await EBirdBinocularsMcpServer.startHttp({ port, issuerUrl, clients });
    }
  );

program
  .command('auth')
  .description('Configure local authentication for eBird API')
  .action(async () => {
    const apiKey = await password({
      message: 'Enter your eBird API key: ',
      mask: '*',
    });

    const spinner = ora('Verifying eBird API access...').start();

    const api = new EbirdApi(apiKey);

    try {
      await api.regions().getSubRegionList({
        regionType: 'country',
        regionCode: 'world',
      });
    } catch (e) {
      spinner.stopAndPersist({
        text: 'Failed to verify eBird access due to error! Confirm the key you entered is valid',
      });
      throw e;
    }

    spinner.stopAndPersist({ text: 'Verified eBird API access!' });

    await setApiKey(apiKey);
  });

program.parse();
