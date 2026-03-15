import { SPPGrouping } from '../SPPGrouping';

export type GetTaxonomicGroupsOptions = {
  groupNameLocale?: string;
};

export type GetTaxonomicGroupsRequest = {
  speciesGrouping: SPPGrouping;
  options?: GetTaxonomicGroupsOptions;
};
