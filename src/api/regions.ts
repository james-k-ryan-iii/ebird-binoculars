import { Region } from '../models/regions/Region';
import { RegionType } from '../models/regions/RegionType';
import { getAuthHeaders } from './auth';

export default class EBirdRegionsApi {
  constructor(private apiKey: string) {}

  async getSubRegionList(
    regionType: RegionType,
    parentRegionCode: string
  ): Promise<Region[]> {
    const url = `https://api.ebird.org/v2/ref/region/list/${regionType}/${parentRegionCode}`;

    const response = await fetch(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }
}
