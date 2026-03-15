import { ObservationDetail } from '../ObservationDetail';
import { ObservationRanking } from '../ObservationRank';
import { ObservationSortField } from '../ObservationSortField';

export type GetHistoricObservationsOnDateOptions = {
  cat?: string[];
  detail?: ObservationDetail;
  dist?: number;
  hotspot?: boolean;
  includeProvisional?: boolean;
  maxResults?: number;
  rank?: ObservationRanking;
  r?: string[];
  sort?: ObservationSortField;
  sppLocale?: string;
};

export type GetHistoricObservationsOnDateByRegionRequest = {
  regionCode: string;
  year: number;
  month: number;
  day: number;
  options?: GetHistoricObservationsOnDateOptions;
};

export type GetHistoricObservationsOnDateByLocationRequest = {
  lat: number;
  lng: number;
  year: number;
  month: number;
  day: number;
  options?: GetHistoricObservationsOnDateOptions;
};

export type GetHistoricObservationsOnDateRequest =
  | GetHistoricObservationsOnDateByRegionRequest
  | GetHistoricObservationsOnDateByLocationRequest;
