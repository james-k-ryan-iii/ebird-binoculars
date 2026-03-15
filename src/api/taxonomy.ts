import { Taxon } from '../models/taxonomy/Taxon';
import { TaxonomicGroup } from '../models/taxonomy/TaxonomicGroup';
import { TaxonomyVersion } from '../models/taxonomy/TaxonomyVersion';
import { GetTaxonomyRequest } from '../models/taxonomy/requests/GetTaxonomyRequest';
import { GetTaxonomicGroupsRequest } from '../models/taxonomy/requests/GetTaxonomicGroupsRequest';
import { GetTaxonomyFormsRequest } from '../models/taxonomy/requests/GetTaxonomyFormsRequest';
import { getAuthHeaders } from './auth';
import { fetchAndCheck, optionify } from './utils';

const TAXONOMY_BASE_URL = 'https://api.ebird.org/v2/ref/taxonomy';
const SPP_GROUP_BASE_URL = 'https://api.ebird.org/v2/ref/sppgroup';

export default class EBirdTaxonomyApi {
  constructor(private apiKey: string) {}

  async getTaxonomy(request?: GetTaxonomyRequest): Promise<Taxon[]> {
    const options = request?.options || {};
    const queryParams: Record<string, any> = { fmt: 'json' };

    if (options.cat && options.cat.length > 0) {
      queryParams.cat = options.cat.join(',');
    }
    if (options.species && options.species.length > 0) {
      queryParams.species = options.species.join(',');
    }
    if (options.version !== undefined) {
      queryParams.version = options.version;
    }
    if (options.locale) {
      queryParams.locale = options.locale;
    }

    const url = `${TAXONOMY_BASE_URL}/ebird${optionify(queryParams)}`;

    const response = await fetchAndCheck(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getTaxonomicGroups(
    request: GetTaxonomicGroupsRequest
  ): Promise<TaxonomicGroup[]> {
    const url = `${SPP_GROUP_BASE_URL}/${request.speciesGrouping}${optionify(request.options || {})}`;

    const response = await fetchAndCheck(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getTaxonomyForms(
    request: GetTaxonomyFormsRequest
  ): Promise<string[]> {
    const url = `https://api.ebird.org/v2/ref/taxon/forms/${request.speciesCode}`;

    const response = await fetchAndCheck(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getTaxonomyVersions(): Promise<TaxonomyVersion[]> {
    const url = `${TAXONOMY_BASE_URL}/versions`;

    const response = await fetchAndCheck(url, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }
}
