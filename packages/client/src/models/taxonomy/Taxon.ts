export type Taxon = {
  sciName: string;
  comName: string;
  speciesCode: string;
  category: string;
  taxonOrder: number;
  bandingCodes?: string[];
  comNameCodes?: string[];
  sciNameCodes?: string[];
  order: string;
  familyCode?: string;
  familyComName?: string;
  familySciName?: string;
  reportAs?: string;
  extinct?: boolean;
  extinctYear?: number;
};
