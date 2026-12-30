import { EXISTING_MARKET_SLUGS } from "@/lib/constants";
import {
  jurisdictionOf,
  milesBetween,
  placesDisagree,
  townOf,
  type DecodeFact,
  type DecodeNearby,
  type DecodeResult,
} from "@/lib/decode";
import { SCHOOL_DISTRICT } from "@/lib/data/local-services";
import { CLAY, FPL } from "@/lib/data/utility-contacts";
import { WATER_PAUSE_SHORT } from "@/lib/data/water-pause";
import type { Project } from "@/lib/types";

const UA = "PalatkaHomesReport/1.0 (civic housing report; https://www.palatkahomesreport.com/)";

function normalize(raw: string): string {
  let q = raw.replace(/\s+/g, " ").trim();
  if (!q) return q;
  if (!/\b(FL|Fla\.?|Florida)\b/i.test(q)) q += ", FL";
  return q;
}

async function getJson(url: string, ms = 8000): Promise<unknown> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: { Accept: "application/json", "User-Agent": UA },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(t);
  }
}

type GeoHit = {
  matched: string;
  lat: number;
  lng: number;
  county: string | null;
  place: string | null;
  subdivision: string | null;
  source: string;
};

function firstName(geos: Record<string, unknown>, key: string): string | null {
  const list = geos[key];
  if (!Array.isArray(list) || !list[0] || typeof list[0] !== "object") return null;
  const name = (list[0] as { NAME?: string }).NAME;
  return name || null;
}

function fromCensusGeos(geos: Record<string, unknown>, matched: string, lat: number, lng: number, source: string): GeoHit {
  return {
    matched,
    lat,
    lng,
    county: firstName(geos, "Counties"),
    place: firstName(geos, "Incorporated Places"),
    subdivision: firstName(geos, "County Subdivisions"),
    source,
  };
}

async function censusAddress(q: string): Promise<GeoHit | null> {
  const params = new URLSearchParams({
    address: q,
    benchmark: "Public_AR_Current",
    vintage: "Current_Current",
    format: "json",
  });
  const data = (await getJson(
    `https://geocoding.geo.census.gov/geocoder/geographies/onelineaddress?${params}`,
  )) as {
    result?: {
      addressMatches?: Array<{
        matchedAddress?: string;
        coordinates?: { x: number; y: number };
        geographies?: Record<string, unknown>;
      }>;
    };
  };
  const m = data.result?.addressMatches?.[0];
  if (!m?.coordinates) return null;
  return fromCensusGeos(
    m.geographies ?? {},
    m.matchedAddress || q,
    m.coordinates.y,
    m.coordinates.x,
    "U.S. Census Bureau geocoder",
  );
}

async function censusReverse(lat: number, lng: number, matched: string): Promise<GeoHit | null> {
  const params = new URLSearchParams({
    x: String(lng),
    y: String(lat),
    benchmark: "Public_AR_Current",
    vintage: "Current_Current",
    format: "json",
  });
  const data = (await getJson(
    `https://geocoding.geo.census.gov/geocoder/geographies/coordinates?${params}`,
  )) as { result?: { geographies?: Record<string, unknown> } };
  const geos = data.result?.geographies;
  if (!geos) return null;
  return fromCensusGeos(geos, matched, lat, lng, "OpenStreetMap Nominatim + Census reverse");
}

async function nominatim(q: string): Promise<{ lat: number; lng: number; display: string } | null> {
  const params = new URLSearchParams({
    q,
    format: "json",
    limit: "1",
    countrycodes: "us",
  });
  const data = (await getJson(`https://nominatim.openstreetmap.org/search?${params}`)) as Array<{
    lat?: string;
    lon?: string;
    display_name?: string;
  }>;
  const m = data?.[0];
  if (!m?.lat || !m?.lon) return null;
  return {
    lat: Number(m.lat),
    lng: Number(m.lon),
    display: m.display_name || q,
  };
}

async function femaZone(lat: number, lng: number): Promise<string | null> {
  const params = new URLSearchParams({
    geometry: `${lng},${lat}`,
    geometryType: "esriGeometryPoint",
    inSR: "4326",
    spatialRel: "esriSpatialRelIntersects",
    outFields: "FLD_ZONE,ZONE_SUBTY,SFHA_TF",
    returnGeometry: "false",
    f: "json",
  });
  try {
    const data = (await getJson(
      `https://hazards.fema.gov/gis/nfhl/rest/services/public/NFHL/MapServer/28/query?${params}`,
      4000,
    )) as { features?: Array<{ attributes?: { FLD_ZONE?: string; SFHA_TF?: string; ZONE_SUBTY?: string } }> };
    const a = data.features?.[0]?.attributes;
    if (!a?.FLD_ZONE) return null;
    const bits = [a.FLD_ZONE, a.ZONE_SUBTY, a.SFHA_TF === "T" ? "SFHA" : null].filter(Boolean);
    return bits.join(" · ");
  } catch {
    return null;
  }
}

function nearbyOf(hit: GeoHit, projects: Project[]): DecodeNearby[] {
  return projects
    .filter((p) => p.lat != null && p.lng != null && !EXISTING_MARKET_SLUGS.has(p.slug))
    .map((p) => ({
      slug: p.slug,
      name: p.name,
      status: p.status,
      miles: milesBetween(hit, { lat: p.lat as number, lng: p.lng as number }),
      locationLabel: p.locationLabel,
    }))
    .filter((p) => p.miles <= 20)
    .sort((a, b) => a.miles - b.miles)
    .slice(0, 4);
}

export async function decodeStreet(raw: string, projects: Project[]): Promise<DecodeResult> {
  const input = raw.trim();
  const q = normalize(input);

  // Ask both at once: Census sometimes matches a same-named street in another part of the county.
  const [census, osm] = await Promise.all([
    censusAddress(q).catch(() => null),
    nominatim(q).catch(() => null),
  ]);
  const osmHit =
    osm && (!census || milesBetween(census, osm) > 1)
      ? await censusReverse(osm.lat, osm.lng, osm.display).catch(() => null)
      : null;
  const hit = census ?? osmHit;

  if (!hit) {
    return {
      input,
      matched: "",
      lat: 0,
      lng: 0,
      county: null,
      place: null,
      subdivision: null,
      jurisdiction: "outside",
      jurisdictionLabel: "No match",
      water: { label: "—", detail: "" },
      electric: { label: "—", detail: "" },
      flood: { label: "—", detail: "" },
      school: { label: "—", detail: "" },
      nearby: [],
      sources: [],
      error:
        "We could not find that address. Use a house number and street, then the town, such as Palatka, FL.",
    };
  }

  const base = {
    input,
    matched: hit.matched,
    lat: hit.lat,
    lng: hit.lng,
    county: hit.county,
    place: hit.place,
    subdivision: hit.subdivision,
  };
  const femaUrl = `https://msc.fema.gov/portal/search?AddressQuery=${encodeURIComponent(hit.matched)}`;
  const electric: DecodeFact = {
    label: "Clay Electric or FPL",
    detail: `Both serve Putnam County, and the street decides which one you have. Call Clay Electric at ${CLAY.phone} or FPL at ${FPL.phone} with the address.`,
    href: "https://www.clayelectric.com/",
    hrefLabel: "Clay Electric",
  };
  const school: DecodeFact = {
    label: "Check the school district’s zoning maps",
    detail: `Putnam County schools are assigned by street address. To be sure, call the district at ${SCHOOL_DISTRICT.phone}.`,
    href: SCHOOL_DISTRICT.zonesUrl,
    hrefLabel: "School zoning maps",
  };
  const pullFloodMap: DecodeFact = {
    label: "Check FEMA’s flood map",
    detail: "Search the exact address on FEMA’s map. Neighborhood names are not flood zones.",
    href: femaUrl,
    hrefLabel: "FEMA Map Service Center",
  };

  if (census && osmHit && placesDisagree(census, osmHit)) {
    const apart = Math.round(milesBetween(census, osmHit));
    return {
      ...base,
      jurisdiction: "unclear",
      jurisdictionLabel: "Location unclear",
      caution: `Two map services put this address about ${apart} miles apart. The Census Bureau has it in “${jurisdictionOf(census).label}” and OpenStreetMap in “${jurisdictionOf(osmHit).label}.” Look the address up with the Putnam County Property Appraiser before you rely on either one.`,
      water: {
        label: "Depends on which location is right",
        detail:
          "City water and sewer usually stop near the city limits. Ask the seller for a water bill, or ask whether the home has a well and septic tank.",
        href: "https://pa.putnam-fl.gov/",
        hrefLabel: "Putnam County Property Appraiser",
      },
      electric,
      flood: pullFloodMap,
      school,
      nearby: [],
      sources: ["U.S. Census Bureau geocoder", "OpenStreetMap"],
    };
  }

  const jur = jurisdictionOf(hit);
  if (jur.id === "outside") {
    return {
      ...base,
      jurisdiction: jur.id,
      jurisdictionLabel: jur.label,
      water: { label: "—", detail: "" },
      electric: { label: "—", detail: "" },
      flood: { label: "—", detail: "" },
      school: { label: "—", detail: "" },
      nearby: [],
      sources: [hit.source],
      error: `That address is in ${jur.label}. This tool covers Putnam County, Florida only.`,
    };
  }

  const sources = [hit.source];
  const zone = await femaZone(hit.lat, hit.lng);
  if (zone) sources.push("FEMA National Flood Hazard Layer");

  const town = townOf(hit.place);
  let water: DecodeFact;
  if (jur.id === "palatka-city") {
    water = {
      label: "Usually City water and sewer",
      detail: `Homes inside Palatka city limits are usually on City water and sewer. ${WATER_PAUSE_SHORT}`,
      href: "https://www.palatka-fl.gov/",
      hrefLabel: "City of Palatka",
    };
  } else if (town) {
    water = {
      label: "Ask the town about water and sewer",
      detail: `This address is inside ${town.label} limits. ${town.contact} Some homes may still use a well or septic tank.`,
      href: town.href,
      hrefLabel: town.hrefLabel,
    };
  } else {
    water = {
      label: "Often a well and septic tank",
      detail:
        "Many homes outside city limits have a private well and septic tank, especially on older lots. Some areas have a public system, so ask the seller or the county.",
      href: "https://www.putnam-fl.gov/",
      hrefLabel: "Putnam County",
    };
  }

  const flood: DecodeFact = zone
    ? {
        label: `FEMA flood zone: ${zone}`,
        detail:
          "This is the zone at one point on the map, not an official determination for the whole lot. Check FEMA’s map for the parcel, then get an insurance quote.",
        href: femaUrl,
        hrefLabel: "FEMA Map Service Center",
      }
    : pullFloodMap;

  return {
    ...base,
    jurisdiction: jur.id,
    jurisdictionLabel: jur.label,
    water,
    electric,
    flood,
    school,
    nearby: nearbyOf(hit, projects),
    sources,
  };
}
