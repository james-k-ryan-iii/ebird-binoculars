#!/usr/bin/env node

import { password } from '@inquirer/prompts';
import { Command } from 'commander';
import ora from 'ora';

import EbirdApi from './api/ebird';
import { getApiKey, setApiKey } from './config';
import { RegionTypes } from './models/regions/RegionType';

const getApiClient = async () => {
  return new EbirdApi(await getApiKey());
};

const program = new Command();

program
  .name('binocs')
  .description('CLI interface for interacting with eBird API')
  .version('0.1.0');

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

const useRegions = async () => {
  const api = await getApiClient();

  const regionInfo = await api.regions().getRegionInfo({ regionCode: 'US-MA' });

  const subregions = await api
    .regions()
    .getSubRegionList({ regionType: RegionTypes.COUNTRY, regionCode: 'world' });

  console.log(
    `
    eBird Region Info:
    ${JSON.stringify(regionInfo)}

    eBird Sub-Regions:
    ${JSON.stringify(subregions)}
    `
  );
};

const useObservations = async () => {
  const api = await getApiClient();

  const regionCode = 'US-MA';
  const speciesCode = 'amerob';

  const latitude = 42.39;
  const longitude = -71.12;

  const date = { year: 2025, month: 3, day: 1 };

  const recentRegionalObservations = await api
    .observations()
    .getRecentRegionalObservations({
      regionCode,
      options: {
        maxResults: 2,
      },
    });

  const recentNotableRegionalObservations = await api
    .observations()
    .getRecentNotableRegionalObservations({
      regionCode,
      options: {
        maxResults: 2,
      },
    });

  const recentRegionalSpeciesObservations = await api
    .observations()
    .getRecentRegionalSpeciesObservations({
      regionCode,
      speciesCode,
      options: {
        maxResults: 2,
      },
    });

  const recentNearbyObservations = await api
    .observations()
    .getRecentNearbyObservations({
      lat: latitude,
      lng: longitude,
      options: {
        maxResults: 2,
      },
    });

  const recentNearbySpeciesObservations = await api
    .observations()
    .getRecentNearbySpeciesObservations({
      lat: latitude,
      lng: longitude,
      speciesCode,
      options: {
        maxResults: 2,
      },
    });

  const recentNearbyNotableObservations = await api
    .observations()
    .getRecentNearbyNotableObservations({
      lat: latitude,
      lng: longitude,
      options: {
        maxResults: 2,
      },
    });

  const historicObservations = await api
    .observations()
    .getHistoricObservationsOnDate({
      regionCode,
      ...date,
      options: {
        maxResults: 2,
      },
    });

  console.log(`
    eBird Recent Regional Observations:
    ${JSON.stringify(recentRegionalObservations)}

    eBird Recent Notable Regional Observations:
    ${JSON.stringify(recentNotableRegionalObservations)}

    eBird Recent Regional Species Observations:
    ${JSON.stringify(recentRegionalSpeciesObservations)}

    eBird Recent Nearby Observations:
    ${JSON.stringify(recentNearbyObservations)}

    eBird Recent Nearby Species Observations:
    ${JSON.stringify(recentNearbySpeciesObservations)}

    eBird Recent Nearby Notable Observations:
    ${JSON.stringify(recentNearbyNotableObservations)}

    eBird Historic Observations:
    ${JSON.stringify(historicObservations)}
  `);
};

program.command('test').action(async () => {
  await useObservations();
  await useRegions();
});

program.parse();

// const main = async () => {
//   await useObservations();
//   await useRegions();
// };

// main();
