import { Region } from '../models/regions/Region';
import { GetRegionInfoRequest } from '../models/regions/requests/GetRegionInfoRequest';
import { GetSubRegionListRequest } from '../models/regions/requests/GetSubRegionListRequest';
import { GetRegionInfoResponse } from '../models/regions/responses/GetRegionInfoResponse';
import { GetSubRegionListResponse } from '../models/regions/responses/GetSubRegionListResponse';
import { getAuthHeaders } from './auth';
import { optionify } from './utils';

const REGION_URL_BASE = 'https://api.ebird.org/v2/ref/region';

export default class EBirdRegionsApi {
  constructor(private apiKey: string) {}

  async getRegionInfo(
    request: GetRegionInfoRequest
  ): Promise<GetRegionInfoResponse> {
    const url = `${REGION_URL_BASE}/info/${request.regionCode}${optionify(request.options || {})}`;

    const response = await fetch(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    const regionInfo = await response.json();

    return {
      regionInfo,
    };
  }

  async getSubRegionList(
    request: GetSubRegionListRequest
  ): Promise<GetSubRegionListResponse> {
    const url = `${REGION_URL_BASE}/list/${request.regionType}/${request.regionCode}${optionify(request.options || {})}`;

    const response = await fetch(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    const subRegions = await response.json();

    return {
      subRegions,
    };
  }
}
