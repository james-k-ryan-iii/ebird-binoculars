import { Checklist } from '../models/product/Checklist';
import { ChecklistFeedEntry } from '../models/product/ChecklistFeedEntry';
import { RegionalStats } from '../models/product/RegionalStats';
import { SpeciesList } from '../models/product/SpeciesList';
import { Top100Entry } from '../models/product/Top100Entry';
import { GetChecklistFeedOnDateRequest } from '../models/product/requests/GetChecklistFeedOnDateRequest';
import { GetChecklistRequest } from '../models/product/requests/GetChecklistRequest';
import { GetRecentChecklistsRequest } from '../models/product/requests/GetRecentChecklistsRequest';
import { GetRegionalStatisticsOnDateRequest } from '../models/product/requests/GetRegionalStatisticsOnDateRequest';
import { GetSpeciesListRequest } from '../models/product/requests/GetSpeciesListRequest';
import { GetTop100Request } from '../models/product/requests/GetTop100Request';
import { getAuthHeaders } from './auth';
import { fetchAndCheck, optionify } from './utils';

const PRODUCT_BASE_URL = 'https://api.ebird.org/v2/product';

export default class EBirdProductApi {
  constructor(private apiKey: string) {}

  async getSpeciesList(request: GetSpeciesListRequest): Promise<SpeciesList> {
    const url = `${PRODUCT_BASE_URL}/spplist/${request.regionCode}`;

    const response = await fetchAndCheck(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    const speciesCodes: string[] = await response.json();

    return {
      speciesCodes,
    };
  }

  async getRegionalStatisticsOnDate(
    request: GetRegionalStatisticsOnDateRequest
  ): Promise<RegionalStats> {
    const url = `${PRODUCT_BASE_URL}/stats/${request.regionCode}/${request.year}/${request.month}/${request.day}`;

    const response = await fetchAndCheck(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getChecklistFeedOnDate(
    request: GetChecklistFeedOnDateRequest
  ): Promise<ChecklistFeedEntry[]> {
    const url = `${PRODUCT_BASE_URL}/lists/${request.regionCode}/${request.year}/${request.month}/${request.day}${optionify(request.options || {})}`;

    const response = await fetchAndCheck(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getRecentChecklists(
    request: GetRecentChecklistsRequest
  ): Promise<ChecklistFeedEntry[]> {
    const url = `${PRODUCT_BASE_URL}/lists/${request.regionCode}`;

    const response = await fetchAndCheck(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getChecklist(request: GetChecklistRequest): Promise<Checklist> {
    const url = `${PRODUCT_BASE_URL}/checklist/view/${request.subId}`;

    const response = await fetchAndCheck(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getTop100(request: GetTop100Request): Promise<Top100Entry[]> {
    const url = `${PRODUCT_BASE_URL}/top100/${request.regionCode}/${request.year}/${request.month}/${request.day}${optionify(request.options || {})}`;

    const response = await fetchAndCheck(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }
}
