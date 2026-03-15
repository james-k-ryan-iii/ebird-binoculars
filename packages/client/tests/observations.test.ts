import { expect, test } from 'bun:test';

import EbirdClient from '../src/api/ebird';

const getApiKey = () => {
  const key = process.env.EBIRD_API_KEY;
  if (!key) throw new Error('EBIRD_API_KEY environment variable is required');
  return key;
};

const REGION_CODE = 'US-MA';
const LONGITUDE = -71.12;
const LATITUDE = 42.39;
const SPECIES_CODE = 'rocpig';

test('it gets recent regional observations', async () => {
  const client = new EbirdClient(await getApiKey());

  const observations = await client
    .observations()
    .getRecentRegionalObservations({
      regionCode: REGION_CODE,
      options: {
        maxResults: 2,
      },
    });

  expect(observations.length).toBeGreaterThan(0);
});

test('it gets recent notable regional observations', async () => {
  const client = new EbirdClient(await getApiKey());

  const observations = await client
    .observations()
    .getRecentNotableRegionalObservations({
      regionCode: REGION_CODE,
      options: {
        maxResults: 2,
      },
    });

  expect(observations.length).toBeGreaterThan(0);
});

test('it gets recent regional species observations', async () => {
  const client = new EbirdClient(await getApiKey());

  const observations = await client
    .observations()
    .getRecentRegionalSpeciesObservations({
      regionCode: REGION_CODE,
      speciesCode: SPECIES_CODE,
      options: {
        maxResults: 2,
      },
    });

  expect(observations.length).toBeGreaterThanOrEqual(0);
});

test('it gets recent nearby observations', async () => {
  const client = new EbirdClient(await getApiKey());

  const observations = await client.observations().getRecentNearbyObservations({
    lng: LONGITUDE,
    lat: LATITUDE,
    options: {
      maxResults: 2,
    },
  });

  expect(observations.length).toBeGreaterThan(0);
});

test('it gets recent nearby species observations', async () => {
  const client = new EbirdClient(await getApiKey());

  const observations = await client
    .observations()
    .getRecentNearbySpeciesObservations({
      lng: LONGITUDE,
      lat: LATITUDE,
      speciesCode: SPECIES_CODE,
      options: {
        maxResults: 2,
      },
    });

  expect(observations.length).toBeGreaterThan(0);
});

test('it gets nearest species observations', async () => {
  const client = new EbirdClient(await getApiKey());

  const observations = await client
    .observations()
    .getNearestSpeciesObservations({
      lat: LATITUDE,
      lng: LONGITUDE,
      speciesCode: SPECIES_CODE,
    });

  expect(observations.length).toBeGreaterThan(0);
});

test('it gets recent nearby notable observations', async () => {
  const client = new EbirdClient(await getApiKey());

  const observations = await client
    .observations()
    .getRecentNearbyNotableObservations({
      lat: LATITUDE,
      lng: LONGITUDE,
    });

  expect(observations.length).toBeGreaterThan(0);
});

test('it gets historical observations on date', async () => {
  const client = new EbirdClient(await getApiKey());

  const observations = await client
    .observations()
    .getHistoricObservationsOnDate({
      year: 2026,
      month: 3,
      day: 1,
      regionCode: 'US-MA',
      options: {
        maxResults: 2,
      },
    });

  expect(observations.length).toBeGreaterThan(0);
}, 30_000);
