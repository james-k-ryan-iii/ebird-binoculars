import { ResponseFormat } from '../../utils/ResponseFormat';

export type GetNearbyHotspotsOptions = {
  dist?: number;
  back?: number;
  fmt?: ResponseFormat;
};

export type GetNearbyHotspotsRequest = {
  lat: number;
  lng: number;
  options?: GetNearbyHotspotsOptions;
};
