export type GetRecentRegionalObservationsOptions = {
  back?: number;
  cat?: string[];
  hotspot?: boolean;
  includeProvisional?: boolean;
  maxResults?: number;
  r?: string[];
  sppLocale?: string;
};

export type GetRecentRegionalObservationsRequest = {
  regionCode: string;
  options?: GetRecentRegionalObservationsOptions;
};
