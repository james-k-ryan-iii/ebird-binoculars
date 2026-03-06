export const ContributorRankings = {
  SPECIES_SEEN: 'spp',
  CHECKLIST_COUNT: 'cl',
} as const;

export type ContributorRanking =
  (typeof ContributorRankings)[keyof typeof ContributorRankings];
