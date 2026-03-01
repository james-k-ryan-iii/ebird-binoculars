import { program } from 'commander';
import process from 'node:process';

import EbirdApi from './api/ebird';
import { RegionType, RegionTypes } from './models/regions/RegionType';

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

program
  .name('ebirder')
  .description('CLI access to eBird API given an API key')
  .version('0.1.0');

program
  .command('list-subregions')
  .description(
    `
    Given a parent region code and a region type, list all sub-
    regions contained in that region. For top-level countries, use 
    regionType COUNTRY and regionCode 'world'
  `
  )
  .option(
    '-t, --regionType <type>',
    'Type of region (country, subnational1, subnational2)'
  )
  .argument(
    '<regionCode>',
    'Country, subnational1 or subnational2 region code to list subregions for'
  )
  .action(async (regionCode: string, options: { regionType: RegionType }) => {
    console.log(`Looking up: code=${regionCode}, type=${options.regionType}`);

    const subregions = await getApiClient()
      .regions()
      .getSubRegionList(options.regionType, regionCode);
    console.log(JSON.stringify(subregions, null, 2));
  });

program.parse(process.argv);
