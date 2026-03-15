import { expect, test } from 'bun:test';

import EbirdClient from '../src/api/ebird';
import { getApiKey } from './test-config';

test('it fetches regional hotspots', async () => {
  const client = new EbirdClient(await getApiKey());

  const hotspots = await client.hotspots().getRegionalHotspots({
    regionCode: 'US-MA',
  });

  expect(hotspots.length).toBeGreaterThan(0);
  expect(hotspots[0].locId).toBeDefined();
  expect(hotspots[0].locName).toBeDefined();
});

test('it fetches nearby hotspots', async () => {
  const client = new EbirdClient(await getApiKey());

  const hotspots = await client.hotspots().getNearbyHotspots({
    lat: 42.36,
    lng: -71.06,
  });

  expect(hotspots.length).toBeGreaterThan(0);
  expect(hotspots[0].lat).toBeDefined();
  expect(hotspots[0].lng).toBeDefined();
});

test('it fetches hotspot info', async () => {
  const client = new EbirdClient(await getApiKey());

  const hotspots = await client.hotspots().getRegionalHotspots({
    regionCode: 'US-MA',
    options: { back: 5 },
  });

  const hotspot = await client.hotspots().getHotspotInfo({
    locId: hotspots[0].locId,
  });

  expect(hotspot.isHotspot).toBe(true);
  expect(hotspot.name).toBeDefined();
});
