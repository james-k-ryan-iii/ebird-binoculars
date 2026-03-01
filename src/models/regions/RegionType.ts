export const RegionTypes = {
  COUNTRY: 'country',
  SUBNATIONAL1: 'subnational1',
  SUBNATIONAL2: 'subnational2',
} as const;

export type RegionType = (typeof RegionTypes)[keyof typeof RegionTypes];
