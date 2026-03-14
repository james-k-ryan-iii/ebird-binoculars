import { ResponseFormat } from '../../utils/ResponseFormat';

export type GetRegionalHotspotsOptions = {
  back?: number;
  fmt?: ResponseFormat;
};

export type GetRegionalHotspotsRequest = {
  regionCode: string;
  options?: GetRegionalHotspotsOptions;
};
