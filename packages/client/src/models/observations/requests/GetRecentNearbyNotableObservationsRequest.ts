import { ObservationDetail } from '../ObservationDetail';

export type GetRecentNearbyNotableObservationsOptions = {
  back?: number;
  detail?: ObservationDetail;
  dist?: number;
  hotspot?: boolean;
  maxResults?: number;
  sppLocale?: number;
};

export type GetRecentNearbyNotableObservationsRequest = {
  lat: number;
  lng: number;
  options?: GetRecentNearbyNotableObservationsOptions;
};
