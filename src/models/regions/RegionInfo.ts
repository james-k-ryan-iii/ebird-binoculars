import { RegionBounds } from './RegionBounds';
import { RegionType } from './RegionType';

export type RegionInfo = {
  bounds?: RegionBounds;
  result: string;
  code: string;
  type: RegionType;
  longitude: number;
  latitude: number;

  parent?: RegionInfo;
};
