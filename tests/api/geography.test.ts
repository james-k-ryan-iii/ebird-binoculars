import { expect, test } from 'bun:test';

import EbirdApi from '../../src/api/ebird';
import { getApiKey } from '../../src/config';

test('it fetches adjacent regions', async () => {
  const client = new EbirdApi(await getApiKey());

  const result = await client.geography().getAdjacentRegions({
    regionCode: 'US-MA',
  });

  expect(result.adjacentRegions.length).toBeGreaterThan(0);
});
