export const ObservationSortFields = {
  DATE: 'date',
  SPECIES: 'species',
};

export type ObservationSortField =
  (typeof ObservationSortFields)[keyof typeof ObservationSortFields];
