export const Top100RankBy = {
  SPECIES: 'spp',
  CHECKLISTS: 'cl',
} as const;

export type Top100RankByValue =
  (typeof Top100RankBy)[keyof typeof Top100RankBy];

export type GetTop100Options = {
  rankedBy?: Top100RankByValue;
  maxResults?: number;
};

export type GetTop100Request = {
  regionCode: string;
  year: number;
  month: number;
  day: number;
  options?: GetTop100Options;
};
