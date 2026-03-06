import { Checklist } from '../models/product/Checklist';
import { Contributor } from '../models/product/Contributor';
import { RegionalStats } from '../models/product/RegionalStats';
import { GetRecentChecklistsRequest } from '../models/product/requests/GetRecentChecklistsRequest';
import {
  GetTop100Options,
  GetTop100Request,
} from '../models/product/requests/GetTop100Request';
import { SpeciesList } from '../models/product/SpeciesList';
import { EBirdDate } from '../models/utils/EBirdDate';
import { getAuthHeaders } from './auth';
import { optionify } from './utils';

const PRODUCT_BASE_URL = 'https://api.ebird.org/v2/product';

export default class EBirdProductApi {
  constructor(private apiKey: string) {}

  async getTop100(request: GetTop100Request): Promise<Contributor[]> {
    const url = `${PRODUCT_BASE_URL}/top100/${request.regionCode}/${request.year}/${request.month}/${request.day}${optionify(request.options || {})}`;

    const response = await fetch(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getRecentChecklists(
    request: GetRecentChecklistsRequest
  ): Promise<Checklist[]> {
    const url = `${PRODUCT_BASE_URL}/lists/${request.regionCode}${optionify(request.options || {})}`;

    const response = await fetch(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getSpeciesList(regionCode: string): Promise<SpeciesList> {
    const url = `${PRODUCT_BASE_URL}/spplist/${regionCode}`;

    const response = await fetch(url, {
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

    const response = await fetch(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getChecklistFeedOnDate(
    regionCode: string,
    date: EBirdDate
  ): Promise<Checklist[]> {
    const url = `${PRODUCT_BASE_URL}/lists/${regionCode}/${date.year}/${date.month}/${date.day}`;

    const response = await fetch(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getChecklist(checklistId: string) {
    const url = `${PRODUCT_BASE_URL}/checklist/view/${checklistId}`;

    const response = await fetch(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }
}
