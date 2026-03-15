import { expect, test } from 'bun:test';

import EbirdApi from '../../src/api/ebird';
import { getApiKey } from '../../src/config';

const REGION_CODE = 'US-MA';
const LONGITUDE = -71.12;
const LATITUDE = 42.39;
const SPECIES_CODE = 'rocpig';

test('it gets recent regional observations', async () => {
  const client = new EbirdApi(await getApiKey());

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
  const client = new EbirdApi(await getApiKey());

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
  const client = new EbirdApi(await getApiKey());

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
  const client = new EbirdApi(await getApiKey());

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
  const client = new EbirdApi(await getApiKey());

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
  const client = new EbirdApi(await getApiKey());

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
  const client = new EbirdApi(await getApiKey());

  const observations = await client
    .observations()
    .getRecentNearbyNotableObservations({
      lat: LATITUDE,
      lng: LONGITUDE,
    });

  expect(observations.length).toBeGreaterThan(0);
});

test('it gets historical observations on date by location', async () => {
  const client = new EbirdApi(await getApiKey());

  const observations = await client
    .observations()
    .getHistoricObservationsOnDate({
      lat: LATITUDE,
      lng: LONGITUDE,
      year: 2026,
      month: 3,
      day: 1,
      options: {
        maxResults: 2,
      },
    });

  expect(observations.length).toBeGreaterThan(0);
}, 30_000);

test('it gets historical observations on date by region', async () => {
  const client = new EbirdApi(await getApiKey());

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
