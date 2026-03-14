export type ChecklistObservation = {
  speciesCode: string;
  obsId: string;
  howManyStr?: string;
  exoticCategory?: string;
  present?: boolean;
};

export type Checklist = {
  subId: string;
  protocolId: string;
  locId: string;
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
  durationHrs?: number;
  allObsReported: boolean;
  subComments?: string;
  creationDt: string;
  lastEditedDt: string;
  obsDt: string;
  obsTimeValid: boolean;
  checklistId: string;
  numObservers?: number;
  subnational1Code: string;
  userDisplayName: string;
  numSpecies: number;
  obs: ChecklistObservation[];
};
