import { Observation } from '../models/observations/Observation';
import { GetHistoricGeoObservationsOnDateRequest } from '../models/observations/requests/GetHistoricGeoObservationsOnDateRequest';
import { GetHistoricObservationsOnDateRequest } from '../models/observations/requests/GetHistoricObservationsOnDateRequest';
import { GetNearestSpeciesObservationsRequest } from '../models/observations/requests/GetNearestSpeciesObservationsRequest';
import { GetRecentNotableRegionalObservationsRequest } from '../models/observations/requests/GetNotableRecentRegionalObservationsRequest';
import { GetRecentNearbyNotableObservationsRequest } from '../models/observations/requests/GetRecentNearbyNotableObservationsRequest';
import { GetRecentNearbyObservationsRequest } from '../models/observations/requests/GetRecentNearbyObservationsRequest';
import { GetRecentNearbySpeciesObservations } from '../models/observations/requests/GetRecentNearbySpeciesObservations';
import { GetRecentRegionalObservationsRequest } from '../models/observations/requests/GetRecentRegionalObservationsRequest';
import { GetRecentRegionalSpeciesObservationsRequest } from '../models/observations/requests/GetRecentRegionalSpeciesObservationsRequest';
import { getAuthHeaders } from './auth';
import { fetchAndCheck, optionify } from './utils';

const OBSERVATIONS_URL_ROOT = 'https://api.ebird.org/v2/data/obs';

export default class EbirdObservationsApi {
  constructor(private apiKey: string) {}

  async getRecentRegionalObservations(
    request: GetRecentRegionalObservationsRequest
  ): Promise<Observation[]> {
    const route = `${OBSERVATIONS_URL_ROOT}/${request.regionCode}/recent${optionify(request.options || {})}`;

    const response = await fetchAndCheck(route, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getRecentNotableRegionalObservations(
    request: GetRecentNotableRegionalObservationsRequest
  ): Promise<Observation[]> {
    const route = `${OBSERVATIONS_URL_ROOT}/${request.regionCode}/recent/notable${optionify(request.options || {})}`;

    const response = await fetchAndCheck(route, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getRecentRegionalSpeciesObservations(
    request: GetRecentRegionalSpeciesObservationsRequest
  ): Promise<Observation[]> {
    const route = `${OBSERVATIONS_URL_ROOT}/${request.regionCode}/recent/${request.speciesCode}${optionify(request.options || {})}`;

    const response = await fetchAndCheck(route, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getRecentNearbyObservations(
    request: GetRecentNearbyObservationsRequest
  ): Promise<Observation[]> {
    const fullQueryParams = {
      lat: request.lat,
      lng: request.lng,
      ...(request.options || {}),
    };

    const route = `${OBSERVATIONS_URL_ROOT}/geo/recent${optionify(fullQueryParams)}`;

    const response = await fetchAndCheck(route, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getRecentNearbySpeciesObservations(
    request: GetRecentNearbySpeciesObservations
  ): Promise<Observation[]> {
    const fullQueryParams = {
      lat: request.lat,
      lng: request.lng,
      ...(request.options || {}),
    };

    const route = `${OBSERVATIONS_URL_ROOT}/geo/recent/${request.speciesCode}${optionify(fullQueryParams)}`;

    const response = await fetchAndCheck(route, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getNearestSpeciesObservations(
    request: GetNearestSpeciesObservationsRequest
  ): Promise<Observation[]> {
    const fullQueryParams = {
      lat: request.lat,
      lng: request.lng,
      ...(request.options || {}),
    };

    const route = `https://api.ebird.org/v2/data/nearest/geo/recent/${request.speciesCode}${optionify(fullQueryParams)}`;

    const response = await fetchAndCheck(route, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getRecentNearbyNotableObservations(
    request: GetRecentNearbyNotableObservationsRequest
  ): Promise<Observation[]> {
    const fullQueryParams = {
      lat: request.lat,
      lng: request.lng,
      ...(request.options || {}),
    };

    const route = `${OBSERVATIONS_URL_ROOT}/geo/recent/notable${optionify(fullQueryParams)}`;

    const response = await fetchAndCheck(route, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getHistoricGeoObservationsOnDate(
    request: GetHistoricGeoObservationsOnDateRequest
  ): Promise<Observation[]> {
    const fullQueryParams = {
      lat: request.lat,
      lng: request.lng,
      ...(request.options || {}),
    };

    const route = `${OBSERVATIONS_URL_ROOT}/geo/historic/${request.year}/${request.month}/${request.day}${optionify(fullQueryParams)}`;

    const response = await fetchAndCheck(route, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }

  async getHistoricObservationsOnDate(
    request: GetHistoricObservationsOnDateRequest
  ): Promise<Observation[]> {
    const route = `${OBSERVATIONS_URL_ROOT}/${request.regionCode}/historic/${request.year}/${request.month}/${request.day}${optionify(request.options || {})}`;

    const response = await fetchAndCheck(route, {
      headers: getAuthHeaders(this.apiKey),
    });

    return await response.json();
  }
}
