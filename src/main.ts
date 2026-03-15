#!/usr/bin/env bun

import { password } from '@inquirer/prompts';
import { Command } from 'commander';
import ora from 'ora';

import EbirdApi from './api/ebird';
import { setApiKey } from './config';
import { EBirdBinocularsMcpServer } from './mcp/mcp';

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
  .description('Start a networked MCP server over HTTP with token authentication')
  .option('--token <token>', 'Bearer token for client authentication')
  .option('--port <number>', 'Port to listen on', '8080')
  .action(async (opts: { token?: string; port: string }) => {
    const tokens = new Set<string>();

    if (opts.token) {
      tokens.add(opts.token);
    }

    const envTokens = process.env.MCP_AUTH_TOKENS;
    if (envTokens) {
      for (const t of envTokens.split(',')) {
        const trimmed = t.trim();
        if (trimmed) {
          tokens.add(trimmed);
        }
      }
    }

    await EBirdBinocularsMcpServer.startHttp(parseInt(opts.port, 10), tokens);
  });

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
