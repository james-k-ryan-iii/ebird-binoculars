import { Hotspot } from '../models/hotspots/Hotspot';
import { GetHotspotInfoRequest } from '../models/hotspots/requests/GetHotspotInfoRequest';
import { GetNearbyHotspotsRequest } from '../models/hotspots/requests/GetNearbyHotspotsRequest';
import { GetRegionalHotspotsRequest } from '../models/hotspots/requests/GetRegionalHotspotsRequest';
import { Location } from '../models/product/Location';
import { getAuthHeaders } from './auth';
import { fetchAndCheck, optionify } from './utils';

const HOTSPOT_URL_BASE = 'https://api.ebird.org/v2/ref/hotspot';

export default class EBirdHotspotsApi {
  constructor(private apiKey: string) {}

  async getRegionalHotspots(
    request: GetRegionalHotspotsRequest
  ): Promise<Hotspot[]> {
    const url = `${HOTSPOT_URL_BASE}/${request.regionCode}${optionify({ fmt: 'json', ...(request.options || {}) })}`;

    const response = await fetchAndCheck(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getNearbyHotspots(
    request: GetNearbyHotspotsRequest
  ): Promise<Hotspot[]> {
    const fullQueryParams = {
      fmt: 'json',
      lat: request.lat,
      lng: request.lng,
      ...(request.options || {}),
    };

    const url = `${HOTSPOT_URL_BASE}/geo${optionify(fullQueryParams)}`;

    const response = await fetchAndCheck(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getHotspotInfo(request: GetHotspotInfoRequest): Promise<Location> {
    const url = `${HOTSPOT_URL_BASE}/info/${request.locId}`;

    const response = await fetchAndCheck(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }
}
