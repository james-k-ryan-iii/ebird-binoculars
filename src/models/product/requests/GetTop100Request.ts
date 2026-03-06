import { ContributorRanking } from '../ContributorRanking';

export type GetTop100Options = {
  rankedBy?: ContributorRanking;
  maxResults?: number;
};

export type GetTop100Request = {
  regionCode: string;
  year: number;
  month: number;
  day: number;
  options?: GetTop100Options;
};
