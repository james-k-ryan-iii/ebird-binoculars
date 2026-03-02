export const RegionNameFormats = {
  DETAILED: 'detailed',
  DETAILEDNOQUAL: 'detailednoqual',
  FULL: 'full',
  NAMEQUAL: 'namequal',
  NAMEONLY: 'nameonly',
  REVDETAILED: 'revdetailed',
} as const;

export type RegionNameFormat =
  (typeof RegionNameFormats)[keyof typeof RegionNameFormats];
