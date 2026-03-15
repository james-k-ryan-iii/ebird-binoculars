import { expect, test } from 'bun:test';

import EbirdClient from '../src/api/ebird';

const getApiKey = () => {
  const key = process.env.EBIRD_API_KEY;
  if (!key) throw new Error('EBIRD_API_KEY environment variable is required');
  return key;
};

test('it fetches adjacent regions', async () => {
  const client = new EbirdClient(await getApiKey());

  const result = await client.geography().getAdjacentRegions({
    regionCode: 'US-MA',
  });

  expect(result.adjacentRegions.length).toBeGreaterThan(0);
});
