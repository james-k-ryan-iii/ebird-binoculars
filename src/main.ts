import process from 'node:process';

import EbirdApi from './api/ebird';
import { RegionTypes } from './models/regions/RegionType';

const REGION_CODE = 'US-MA';
const SPECIES_CODE = 'amerob';

const LATITUDE = 42.39;
const LONGITUDE = -71.12;

const DATE = { year: 2025, month: 3, day: 1 };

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

const useObservations = async () => {
  const api = getApiClient();

  const recentRegionalObservations = await api
    .observations()
    .getRecentRegionalObservations({
      regionCode: REGION_CODE,
      options: {
        maxResults: 2,
      },
    });

  const recentNotableRegionalObservations = await api
    .observations()
    .getRecentNotableRegionalObservations({
      regionCode: REGION_CODE,
      options: {
        maxResults: 2,
      },
    });

  const recentRegionalSpeciesObservations = await api
    .observations()
    .getRecentRegionalSpeciesObservations({
      regionCode: REGION_CODE,
      speciesCode: SPECIES_CODE,
      options: {
        maxResults: 2,
      },
    });

  const recentNearbyObservations = await api
    .observations()
    .getRecentNearbyObservations({
      lat: LATITUDE,
      lng: LONGITUDE,
      options: {
        maxResults: 2,
      },
    });

  const recentNearbySpeciesObservations = await api
    .observations()
    .getRecentNearbySpeciesObservations({
      lat: LATITUDE,
      lng: LONGITUDE,
      speciesCode: SPECIES_CODE,
      options: {
        maxResults: 2,
      },
    });

  const recentNearbyNotableObservations = await api
    .observations()
    .getRecentNearbyNotableObservations({
      lat: LATITUDE,
      lng: LONGITUDE,
      options: {
        maxResults: 2,
      },
    });

  const historicObservations = await api
    .observations()
    .getHistoricObservationsOnDate({
      regionCode: REGION_CODE,
      ...DATE,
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

const useProduct = async () => {
  const api = getApiClient();

  const top100 = await api.product().getTop100({
    regionCode: REGION_CODE,
    ...DATE,
    options: { maxResults: 2 },
  });

  const recentChecklists = await api.product().getRecentChecklists({
    regionCode: REGION_CODE,
    options: { maxResults: 2 },
  });

  console.log(`
    eBird Top 100:
    ${JSON.stringify(top100)}

    eBird Recent Checklists:
    ${JSON.stringify(recentChecklists)}
  `);
};

const useRegions = async () => {
  const api = getApiClient();

  const regionInfo = await api
    .regions()
    .getRegionInfo({ regionCode: REGION_CODE });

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

const main = async () => {
  await useObservations();
  await useProduct();
  await useRegions();
};

main();
