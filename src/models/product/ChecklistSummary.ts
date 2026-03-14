import { Location } from './Location';

export type ChecklistSummary = {
  locId: string;
  subId: string;
  userDisplayName: string;
  numSpecies: number;
  obsDt: string;
  obsTime?: string;
  isoObsDate: string;
  subID: string;
  loc: Location;
};
