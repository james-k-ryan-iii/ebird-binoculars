import { expect, test } from 'bun:test';

import EbirdClient from '../src/api/ebird';
import { getApiKey } from './test-config';

test('it fetches sub-regions', async () => {
  const client = new EbirdClient(await getApiKey());

  const subRegions = await client.regions().getSubRegionList({
    regionType: 'country',
    regionCode: 'world',
  });

  expect(subRegions.subRegions.length).toBeGreaterThan(0);
});

test('it fetches region info', async () => {
  const client = new EbirdClient(await getApiKey());

  const regionInfo = await client.regions().getRegionInfo({
    regionCode: 'US-MA',
  });

  expect(regionInfo.regionInfo.code).toBe('US-MA');
});
