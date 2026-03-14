import { TaxonomyCategory } from '../TaxonomyCategory';

export type GetTaxonomyOptions = {
  cat?: TaxonomyCategory[];
  species?: string[];
  version?: number;
  locale?: string;
};

export type GetTaxonomyRequest = {
  options?: GetTaxonomyOptions;
};
