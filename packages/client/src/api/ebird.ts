import EBirdGeographyApi from './geography';
import EBirdHotspotsApi from './hotspots';
import EbirdObservationsApi from './observations';
import EBirdProductApi from './product';
import EBirdRegionsApi from './regions';
import EBirdTaxonomyApi from './taxonomy';

export default class EbirdClient {
  private observationsApi: EbirdObservationsApi;
  private regionsApi: EBirdRegionsApi;
  private productApi: EBirdProductApi;
  private geographyApi: EBirdGeographyApi;
  private hotspotsApi: EBirdHotspotsApi;
  private taxonomyApi: EBirdTaxonomyApi;

  constructor(apiKey: string) {
    this.observationsApi = new EbirdObservationsApi(apiKey);
    this.regionsApi = new EBirdRegionsApi(apiKey);
    this.productApi = new EBirdProductApi(apiKey);
    this.geographyApi = new EBirdGeographyApi(apiKey);
    this.hotspotsApi = new EBirdHotspotsApi(apiKey);
    this.taxonomyApi = new EBirdTaxonomyApi(apiKey);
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

  geography() {
    return this.geographyApi;
  }

  hotspots() {
    return this.hotspotsApi;
  }

  taxonomy() {
    return this.taxonomyApi;
  }
}
