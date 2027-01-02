import type { HearingRef } from "../hearings";

/**
 * Hearings that could change what gets built, for the short list on the home page.
 * Each one needs a full row with the same date and place on the county tracker.
 */
export const HOME_HEARINGS: readonly HearingRef[] = [
  {
    date: "2027-01-12",
    when: "9 a.m., Putnam County Commission",
    title: "Rezoning 221 acres on Gilbert Road for a bigger wastewater plant",
  },
  {
    date: "2027-01-13",
    when: "4 p.m., Putnam Planning Commission",
    title: "River Villas, Pilothouse and three other land requests",
  },
  {
    date: "2027-01-14",
    when: "6 p.m., Palatka City Commission",
    title: "Pausing new City water connections",
  },
  {
    date: "2027-01-14",
    place: "Crescent City",
    when: "6 p.m., Crescent City Commission",
    title: "Downtown homes in Crescent City, if the final vote is on the agenda",
  },
  {
    date: "2027-01-22",
    when: "Putnam County Commission, date not confirmed",
    title: "D.R. Horton’s East River Road homes",
  },
  {
    date: "2027-01-26",
    when: "9 a.m., Putnam County Commission",
    title: "Map changes for River Villas and Pilothouse",
  },
  {
    date: "2027-02-23",
    when: "9 a.m., Putnam County Commission",
    title: "West Oaks near Hawthorne, a Welaka RV park and a Palatka waste site",
  },
];
