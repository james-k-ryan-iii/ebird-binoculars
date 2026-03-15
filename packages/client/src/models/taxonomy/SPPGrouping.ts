export const SPPGroupings = {
  MERLIN: 'merlin',
  EBIRD: 'ebird',
} as const;

export type SPPGrouping =
  (typeof SPPGroupings)[keyof typeof SPPGroupings];
