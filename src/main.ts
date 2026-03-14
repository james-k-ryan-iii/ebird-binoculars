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

program
  .command('mcp')
  .description('Start local MCP server for AI agent use')
  .action(async () => {
    await EBirdBinocularsMcpServer.start();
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
