export type GetRecentRegionalSpeciesObservationsOptions = {
  back?: number;
  hotspot?: boolean;
  includeProvisional?: boolean;
  maxResults?: number;
  r?: string[];
  sppLocale?: string;
};

export type GetRecentRegionalSpeciesObservationsRequest = {
  regionCode: string;
  speciesCode: string;
  options?: GetRecentRegionalSpeciesObservationsOptions;
};
