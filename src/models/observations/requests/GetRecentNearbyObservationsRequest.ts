import { ObservationSortField } from '../ObservationSortField';

export type GetRecentNearbyObservationsOptions = {
  back?: number;
  cat?: string[];
  dist?: number;
  hotspot?: boolean;
  includeProvisional?: boolean;
  maxResults?: number;
  sort?: ObservationSortField;
  sppLocale?: string;
};

export type GetRecentNearbyObservationsRequest = {
  lat: number;
  lng: number;
  options?: GetRecentNearbyObservationsOptions;
};
