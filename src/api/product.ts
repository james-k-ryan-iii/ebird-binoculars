import { subscribe } from 'node:diagnostics_channel';

import { RegionalStats } from '../models/product/RegionalStats';
import { SpeciesList } from '../models/product/SpeciesList';
import { EBirdDate } from '../models/utils/EBirdDate';
import { getAuthHeaders } from './auth';
import { fetchAndCheck } from './utils';

const PRODUCT_BASE_URL = 'https://api.ebird.org/v2/product';

export default class EBirdProductApi {
  constructor(private apiKey: string) {}

  async getSpeciesList(regionCode: string): Promise<SpeciesList> {
    const url = `${PRODUCT_BASE_URL}/spplist/${regionCode}`;

    const response = await fetchAndCheck(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    const speciesCodes: string[] = await response.json();

    return {
      speciesCodes,
    };
  }

  async getRegionalStatisticsOnDate(
    regionCode: string,
    date: EBirdDate
  ): Promise<RegionalStats> {
    const url = `${PRODUCT_BASE_URL}/stats/${regionCode}/${date.year}/${date.month}/${date.day}`;

    const response = await fetchAndCheck(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getChecklistFeedOnDate(regionCode: string, date: EBirdDate) {
    const url = `${PRODUCT_BASE_URL}/lists/${regionCode}/${date.year}/${date.month}/${date.day}?maxResults=200`;

    const response = await fetchAndCheck(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getChecklist(subId: string) {
    const url = `${PRODUCT_BASE_URL}/checklist/view/${subId}`;

    const response = await fetchAndCheck(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }
}
