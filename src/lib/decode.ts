export const ADDRESS_EXAMPLES = [
  { label: "The Collection", query: "2706 Cecille Ave, Palatka, FL" },
  { label: "Downtown Palatka", query: "300 St Johns Ave, Palatka, FL" },
  { label: "Alford Road", query: "Alford Road, East Palatka, FL" },
] as const;

export type Jurisdiction =
  | "palatka-city"
  | "town"
  | "east-palatka"
  | "putnam-unincorporated"
  | "unclear"
  | "outside";

/** What the two map services say about one address. */
export type PlaceFacts = {
  matched: string;
  lat: number;
  lng: number;
  county: string | null;
  place: string | null;
};

/** The other incorporated places in Putnam County, with the office that answers utility questions. */
const TOWNS: { match: string; label: string; contact: string; href?: string; hrefLabel?: string }[] =
  [
    {
      match: "crescent city",
      label: "City of Crescent City",
      contact: "The city bills water, sewer, gas and garbage. Call (386) 698-2525.",
      href: "https://crescentcity-fl.com/utility-billing/",
      hrefLabel: "Crescent City utility billing",
    },
    {
      match: "interlachen",
      label: "Town of Interlachen",
      contact: "The town runs its own water plants. Call (386) 684-3811.",
      href: "https://www.interlachen-fl.gov/publicworks",
      hrefLabel: "Interlachen Public Works",
    },
    {
      match: "welaka",
      label: "Town of Welaka",
      contact: "Ask the town whether its water and sewer lines reach this address.",
    },
    {
      match: "pomona park",
      label: "Town of Pomona Park",
      contact: "Ask the town whether its water lines reach this address.",
    },
  ];

export function townOf(place: string | null) {
  const name = (place || "").toLowerCase();
  return TOWNS.find((t) => name.startsWith(t.match));
}

export function jurisdictionOf(hit: PlaceFacts): { id: Jurisdiction; label: string } {
  const county = (hit.county || "").toLowerCase();
  const place = (hit.place || "").toLowerCase();
  if (county && !county.includes("putnam")) {
    return { id: "outside", label: hit.county || "Outside Putnam County" };
  }
  if (place.startsWith("palatka")) return { id: "palatka-city", label: "City of Palatka" };
  const town = townOf(hit.place);
  if (town) return { id: "town", label: town.label };
  // The Census "East Palatka" district covers far more than East Palatka, so go by the address.
  if (/\beast palatka\b/i.test(hit.matched)) {
    return { id: "east-palatka", label: "East Palatka, outside city limits" };
  }
  return { id: "putnam-unincorporated", label: "Putnam County, outside city limits" };
}

export function milesBetween(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const R = 3958.8;
  const rad = Math.PI / 180;
  const s1 = Math.sin(((b.lat - a.lat) * rad) / 2);
  const s2 = Math.sin(((b.lng - a.lng) * rad) / 2);
  const h = s1 * s1 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * s2 * s2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

const DISAGREE_MILES = 1;

/** True when two map services put one address far apart, on opposite sides of a city limit. */
export function placesDisagree(a: PlaceFacts, b: PlaceFacts): boolean {
  return milesBetween(a, b) > DISAGREE_MILES && jurisdictionOf(a).label !== jurisdictionOf(b).label;
}

export type DecodeNearby = {
  slug: string;
  name: string;
  status: string;
  miles: number;
  locationLabel: string;
};

export type DecodeFact = {
  label: string;
  detail: string;
  href?: string;
  hrefLabel?: string;
};

export type DecodeResult = {
  input: string;
  matched: string;
  lat: number;
  lng: number;
  county: string | null;
  place: string | null;
  subdivision: string | null;
  jurisdiction: Jurisdiction;
  jurisdictionLabel: string;
  water: DecodeFact;
  electric: DecodeFact;
  flood: DecodeFact;
  school: DecodeFact;
  nearby: DecodeNearby[];
  sources: string[];
  /** Set when the address could not be placed reliably. */
  caution?: string;
  error?: string;
};

export const ADDRESS_FAQS = [
  {
    question: "Is this Palatka city or East Palatka?",
    answer:
      "Palatka is a city with its own limits. East Palatka is a community outside them, governed by Putnam County. This tool uses Census Bureau maps to tell you which one an address is in. A “Palatka” mailing address can be outside the city.",
  },
  {
    question: "Can you tell me my flood zone?",
    answer:
      "Not as a determination. Neighborhood names and PUD maps are not FEMA maps. This tool geocodes the street, then sends you to FEMA’s Map Service Center for the parcel. Insurance quotes still need an elevation certificate on many river lots.",
  },
  {
    question: "Which electric company serves my street?",
    answer:
      "Clay Electric and FPL both serve Putnam County, and the street decides which one you have. Check a recent electric bill for the address, or call either company with the exact street.",
  },
];
