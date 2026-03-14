export type ChecklistFeedEntry = {
  locId: string;
  subId: string;
  userDisplayName: string;
  numSpecies: number;
  obsDt: string;
  obsTime?: string;
  isoObsDate: string;
  subID: string;
  loc: {
    locId: string;
    name: string;
    latitude: number;
    longitude: number;
    countryCode: string;
    countryName: string;
    subnational1Name: string;
    subnational1Code: string;
    subnational2Name: string;
    subnational2Code: string;
    isHotspot: boolean;
    hierarchicalName: string;
  };
};
