export type GetRegionalHotspotsOptions = {
  back?: number;
};

export type GetRegionalHotspotsRequest = {
  regionCode: string;
  options?: GetRegionalHotspotsOptions;
};
