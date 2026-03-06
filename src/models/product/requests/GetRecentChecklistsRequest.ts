export type GetRecentChecklistsOptions = {
  maxResults?: number;
};

export type GetRecentChecklistsRequest = {
  regionCode: string;
  options?: GetRecentChecklistsOptions;
};
