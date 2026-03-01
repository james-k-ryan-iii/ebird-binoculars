import { Observation } from '../models/observations/Observation';
import { RegionObservationOptions } from '../models/observations/RegionObservationOptions';
import { getAuthHeaders } from './auth';
import { optionify } from './utils';

export default class EbirdObservationsApi {
  constructor(private apiKey: string) {}

  async getRecentObservations(
    regionCode: string,
    options?: RegionObservationOptions
  ): Promise<Observation[]> {
    const queryParams = optionify(options || {});

    const route = `https://api.ebird.org/v2/data/obs/${regionCode}/recent?${queryParams}`;

    const response = await fetch(route, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }
}
