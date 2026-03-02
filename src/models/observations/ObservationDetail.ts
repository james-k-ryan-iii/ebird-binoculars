export const ObservationDetails = {
  SIMPLE: 'simple',
  FULL: 'full',
};

export type ObservationDetail =
  (typeof ObservationDetails)[keyof typeof ObservationDetails];
