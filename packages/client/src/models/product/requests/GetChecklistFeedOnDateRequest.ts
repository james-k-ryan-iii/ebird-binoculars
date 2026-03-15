export type ChecklistSortKey = 'obs_dt' | 'creation_dt';

export type GetChecklistFeedOnDateOptions = {
  sortKey?: ChecklistSortKey;
  maxResults?: number;
};

export type GetChecklistFeedOnDateRequest = {
  regionCode: string;
  year: number;
  month: number;
  day: number;
  options?: GetChecklistFeedOnDateOptions;
};
