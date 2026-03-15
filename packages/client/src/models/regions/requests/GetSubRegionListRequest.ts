import { ResponseFormat } from '../../utils/ResponseFormat';
import { RegionType } from '../RegionType';

export type GetSubRegionListOptions = {
  fmt?: ResponseFormat;
};

export type GetSubRegionListRequest = {
  regionType: RegionType;
  regionCode: string;
  options?: GetSubRegionListOptions;
};
