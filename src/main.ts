import process from 'node:process';

import EbirdApi from './api/ebird';
import { RegionTypes } from './models/regions/RegionType';

const getApiKey = () => {
  const key = process.env['EBIRD_API_KEY'];

  if (!key) {
    throw new Error(
      'Could not load eBird API key! Set the environment variable EBIRD_API_KEY={key} to provide a key.'
    );
  }

  return key;
};

const getApiClient = () => {
  return new EbirdApi(getApiKey());
};

const useRegions = async () => {
  const api = getApiClient();

  const regionInfo = await api.regions().getRegionInfo({ regionCode: 'US-MA' });

  const subregions = await api
    .regions()
    .getSubRegionList({ regionType: RegionTypes.COUNTRY, regionCode: 'world' });

  console.log(
    `
    eBird Region Info:
    ${JSON.stringify(regionInfo, null, 2)}

    eBird Sub-Regions:
    ${JSON.stringify(subregions, null, 2)}
    `
  );
};

const useObservations = async () => {
  const api = getApiClient();

  const historicObservations = await api
    .observations()
    .getHistoricObservationsOnDate({
      regionCode: 'US-MA',
      year: 2025,
      month: 3,
      day: 1,
      options: {
        maxResults: 10,
      },
    });

  console.log(`
    eBird Historic Observations:
    ${JSON.stringify(historicObservations, null, 2)}
  `);
};

const main = async () => {
  await useObservations();
  await useRegions();
};

main();
