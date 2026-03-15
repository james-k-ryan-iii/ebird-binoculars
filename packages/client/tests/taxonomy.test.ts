import { expect, test } from 'bun:test';

import EbirdClient from '../src/api/ebird';

const getApiKey = () => {
  const key = process.env.EBIRD_API_KEY;
  if (!key) throw new Error('EBIRD_API_KEY environment variable is required');
  return key;
};

test('it gets taxonomy filtered by species codes', async () => {
  const client = new EbirdClient(await getApiKey());

  const taxa = await client.taxonomy().getTaxonomy({
    options: {
      species: ['cangoo', 'lobdow'],
    },
  });

  expect(taxa.length).toBe(2);
  expect(taxa[0].speciesCode).toBeDefined();
  expect(taxa[0].comName).toBeDefined();
  expect(taxa[0].sciName).toBeDefined();
});

test('it gets taxonomy filtered by category', async () => {
  const client = new EbirdClient(await getApiKey());

  const taxa = await client.taxonomy().getTaxonomy({
    options: {
      cat: ['species'],
      species: ['cangoo'],
    },
  });

  expect(taxa.length).toBe(1);
  expect(taxa[0].speciesCode).toBe('cangoo');
  expect(taxa[0].category).toBe('species');
});

test('it gets taxonomic groups for merlin', async () => {
  const client = new EbirdClient(await getApiKey());

  const groups = await client.taxonomy().getTaxonomicGroups({
    speciesGrouping: 'merlin',
  });

  expect(groups.length).toBeGreaterThan(0);
  expect(groups[0].groupName).toBeDefined();
  expect(groups[0].groupOrder).toBeDefined();
});

test('it gets taxonomic groups for ebird', async () => {
  const client = new EbirdClient(await getApiKey());

  const groups = await client.taxonomy().getTaxonomicGroups({
    speciesGrouping: 'ebird',
  });

  expect(groups.length).toBeGreaterThan(0);
  expect(groups[0].groupName).toBeDefined();
});

test('it gets taxonomy forms for a species', async () => {
  const client = new EbirdClient(await getApiKey());

  const forms = await client.taxonomy().getTaxonomyForms({
    speciesCode: 'cangoo',
  });

  expect(forms.length).toBeGreaterThan(0);
  expect(typeof forms[0]).toBe('string');
});

test('it gets taxonomy versions', async () => {
  const client = new EbirdClient(await getApiKey());

  const versions = await client.taxonomy().getTaxonomyVersions();

  expect(versions.length).toBeGreaterThan(0);
  expect(versions[0].authorityVer).toBeDefined();
  expect(typeof versions[0].latest).toBe('boolean');
});
