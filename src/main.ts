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
    ${JSON.stringify(regionInfo)}

    eBird Sub-Regions:
    ${JSON.stringify(subregions)}
    `
  );
};

const useObservations = async () => {
  const api = getApiClient();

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

const main = async () => {
  await useObservations();
  await useRegions();
};

main();
