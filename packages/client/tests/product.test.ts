import { expect, test } from 'bun:test';

import EbirdClient from '../src/api/ebird';

const getApiKey = () => {
  const key = process.env.EBIRD_API_KEY;
  if (!key) throw new Error('EBIRD_API_KEY environment variable is required');
  return key;
};

const REGION_CODE = 'US-MA';

test('it gets the species list for a region', async () => {
  const client = new EbirdClient(await getApiKey());

  const speciesList = await client.product().getSpeciesList({
    regionCode: REGION_CODE,
  });

  expect(speciesList.speciesCodes.length).toBeGreaterThan(0);
});

test('it gets regional statistics on a date', async () => {
  const client = new EbirdClient(await getApiKey());

  const stats = await client.product().getRegionalStatisticsOnDate({
    regionCode: REGION_CODE,
    year: 2026,
    month: 3,
    day: 1,
  });

  expect(stats.numChecklists).toBeGreaterThanOrEqual(0);
  expect(stats.numSpecies).toBeGreaterThanOrEqual(0);
}, 30_000);

test('it gets checklist feed on a date', async () => {
  const client = new EbirdClient(await getApiKey());

  const checklists = await client.product().getChecklistFeedOnDate({
    regionCode: REGION_CODE,
    year: 2026,
    month: 3,
    day: 1,
    options: {
      maxResults: 2,
    },
  });

  expect(checklists.length).toBeGreaterThan(0);
  expect(checklists[0].loc).toBeDefined();
});

test('it gets recent checklists', async () => {
  const client = new EbirdClient(await getApiKey());

  const checklists = await client.product().getRecentChecklists({
    regionCode: REGION_CODE,
  });

  expect(checklists.length).toBeGreaterThan(0);
  expect(checklists[0].loc).toBeDefined();
});

test('it gets a checklist by subId', async () => {
  const client = new EbirdClient(await getApiKey());

  const recentChecklists = await client.product().getRecentChecklists({
    regionCode: REGION_CODE,
  });

  const checklist = await client.product().getChecklist({
    subId: recentChecklists[0].subId,
  });

  expect(checklist.subId).toBe(recentChecklists[0].subId);
  expect(checklist.obs.length).toBeGreaterThanOrEqual(0);
});

test('it gets the top 100 birders', async () => {
  const client = new EbirdClient(await getApiKey());

  const top100 = await client.product().getTop100({
    regionCode: REGION_CODE,
    year: 2026,
    month: 3,
    day: 1,
    options: {
      maxResults: 5,
    },
  });

  expect(top100.length).toBeGreaterThan(0);
  expect(top100[0].userDisplayName).toBeDefined();
  expect(top100[0].numSpecies).toBeGreaterThanOrEqual(0);
});
