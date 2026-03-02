import { ObservationDetail } from '../ObservationDetail';

export type GetNotableRecentRegionalObservationsOptions = {
  back?: number;
  detail?: ObservationDetail;
  hotspot?: boolean;
  maxResults?: number;
  r?: string[];
  sppLocale?: string;
};

export type GetNotableRecentRegionalObservationsRequest = {
  regionCode: string;
  options?: GetNotableRecentRegionalObservationsOptions;
};
