export const ObservationRankings = {
  MREC: 'mrec',
  CREATE: 'create',
} as const;

export type ObservationRanking =
  (typeof ObservationRankings)[keyof typeof ObservationRankings];
