import { ObservationDetail } from '../ObservationDetail';
import { ObservationRanking } from '../ObservationRank';
import { ObservationSortField } from '../ObservationSortField';

export type GetHistoricGeoObservationsOnDateOptions = {
  dist?: number;
  cat?: string[];
  detail?: ObservationDetail;
  hotspot?: boolean;
  includeProvisional?: boolean;
  maxResults?: number;
  rank?: ObservationRanking;
  sort?: ObservationSortField;
  sppLocale?: string;
};

export type GetHistoricGeoObservationsOnDateRequest = {
  lat: number;
  lng: number;
  year: number;
  month: number;
  day: number;
  options?: GetHistoricGeoObservationsOnDateOptions;
};
