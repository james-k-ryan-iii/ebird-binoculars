export const TaxonomyCategories = {
  DOMESTIC: 'domestic',
  FORM: 'form',
  HYBRID: 'hybrid',
  INTERGRADE: 'intergrade',
  ISSF: 'issf',
  SLASH: 'slash',
  SPECIES: 'species',
  SPUH: 'spuh',
} as const;

export type TaxonomyCategory =
  (typeof TaxonomyCategories)[keyof typeof TaxonomyCategories];
