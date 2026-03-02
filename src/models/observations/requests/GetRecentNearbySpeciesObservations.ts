export type GetRecentNearbySpeciesOptions = {
  back?: number;
  dist?: number;
  hotspot?: boolean;
  includeProvisional?: boolean;
  maxResults?: number;
  sppLocale?: string;
};

export type GetRecentNearbySpeciesObservations = {
  speciesCode: string;
  lat: number;
  lng: number;
  options?: GetRecentNearbySpeciesOptions;
};
