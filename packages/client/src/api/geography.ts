import { GetAdjacentRegionsRequest } from '../models/geography/requests/GetAdjacentRegionsRequest';
import { GetAdjacentRegionsResponse } from '../models/geography/responses/GetAdjacentRegionsResponse';
import { getAuthHeaders } from './auth';
import { fetchAndCheck } from './utils';

const GEOGRAPHY_URL_BASE = 'https://api.ebird.org/v2/ref/adjacent';

export default class EBirdGeographyApi {
  constructor(private apiKey: string) {}

  async getAdjacentRegions(
    request: GetAdjacentRegionsRequest
  ): Promise<GetAdjacentRegionsResponse> {
    const url = `${GEOGRAPHY_URL_BASE}/${request.regionCode}`;

    const response = await fetchAndCheck(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    const adjacentRegions = await response.json();

    return {
      adjacentRegions,
    };
  }
}
