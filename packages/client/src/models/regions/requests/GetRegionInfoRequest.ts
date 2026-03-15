import { RegionNameFormat } from '../RegionNameFormat';

export type GetRegionInfoOptions = {
  regionNameFormat?: RegionNameFormat;
  delim?: string;
};

export type GetRegionInfoRequest = {
  regionCode: string;
  options?: GetRegionInfoOptions;
};
