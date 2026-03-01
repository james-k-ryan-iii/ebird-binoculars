import EbirdObservationsApi from './observations';
import EBirdProductApi from './product';
import EBirdRegionsApi from './regions';

export default class EbirdApi {
  private observationsApi: EbirdObservationsApi;
  private regionsApi: EBirdRegionsApi;
  private productApi: EBirdProductApi;

  constructor(apiKey: string) {
    this.observationsApi = new EbirdObservationsApi(apiKey);
    this.regionsApi = new EBirdRegionsApi(apiKey);
    this.productApi = new EBirdProductApi(apiKey);
  }

  observations() {
    return this.observationsApi;
  }

  regions() {
    return this.regionsApi;
  }

  product() {
    return this.productApi;
  }
}
