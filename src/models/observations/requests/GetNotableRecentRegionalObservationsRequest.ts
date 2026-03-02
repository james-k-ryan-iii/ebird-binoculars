import { ObservationDetail } from '../ObservationDetail';

export type GetRecentNotableRegionalObservationsOptions = {
  back?: number;
  detail?: ObservationDetail;
  hotspot?: boolean;
  maxResults?: number;
  r?: string[];
  sppLocale?: string;
};

export type GetRecentNotableRegionalObservationsRequest = {
  regionCode: string;
  options?: GetRecentNotableRegionalObservationsOptions;
};
