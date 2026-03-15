export type GetNearbyHotspotsOptions = {
  dist?: number;
  back?: number;
};

export type GetNearbyHotspotsRequest = {
  lat: number;
  lng: number;
  options?: GetNearbyHotspotsOptions;
};
