import { ObservationDetail } from '../ObservationDetail';
import { ObservationRanking } from '../ObservationRank';

export type GetHistoricObservationsOnDateOptions = {
  cat?: string[];
  detail?: ObservationDetail;
  hotspot?: boolean;
  includeProvisional?: boolean;
  maxResults?: number;
  rank?: ObservationRanking;
  r?: string[];
  sppLocale?: string;
};

export type GetHistoricObservationsOnDateRequest = {
  regionCode: string;
  year: number;
  month: number;
  day: number;
  options?: GetHistoricObservationsOnDateOptions;
};
