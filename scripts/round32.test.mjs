import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ADDRESS_EXAMPLES, jurisdictionOf, milesBetween, placesDisagree } from "../src/lib/decode.ts";
import { GUIDE_SOURCES, MARKET_SOURCES } from "../src/lib/data/local-services.ts";
import { withoutRepeats } from "../src/lib/data/updates-public.ts";
import { shortCardBlurb } from "../src/lib/format.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(join(root, rel), "utf8");

const at = (matched, place, lat = 29.65, lng = -81.63, county = "Putnam County") => ({
  matched,
  place,
  lat,
  lng,
  county,
});

test("the address checker names each town and does not call it unincorporated", () => {
  assert.equal(jurisdictionOf(at("300 ST JOHNS AVE, PALATKA, FL", "Palatka city")).id, "palatka-city");
  const crescent = jurisdictionOf(at("115 N SUMMIT ST, CRESCENT CITY, FL", "Crescent City city"));
  assert.deepEqual(crescent, { id: "town", label: "City of Crescent City" });
  for (const place of ["Interlachen town", "Welaka town", "Pomona Park town"]) {
    assert.equal(jurisdictionOf(at("1 MAIN ST", place)).id, "town", place);
  }
  assert.equal(jurisdictionOf(at("100 ALFORD RD, EAST PALATKA, FL", null)).id, "east-palatka");
  assert.equal(jurisdictionOf(at("157 NEWCASTLE RD, PALATKA, FL", null)).id, "putnam-unincorporated");
  assert.equal(jurisdictionOf(at("1 KING ST", null, 29.9, -81.3, "St. Johns County")).id, "outside");
});

test("the address checker flags an address that two maps place far apart", () => {
  const census = at("221 REID ST, PALATKA, FL, 32177", null, 29.68128, -81.72716);
  const osm = at("Reid Street, Palatka", "Palatka city", 29.64836, -81.63576);
  assert.ok(milesBetween(census, osm) > 5);
  assert.equal(placesDisagree(census, osm), true);
  // Close together, or far apart with the same answer, is not worth a warning.
  assert.equal(placesDisagree(at("a", "Palatka city"), at("b", null, 29.651)), false);
  assert.equal(placesDisagree(at("a", null), at("b", null, 29.75)), false);
  assert.ok(ADDRESS_EXAMPLES.every((e) => !/Reid St/.test(e.query)));
});

test("a repeated note is listed once, and different notes are kept", () => {
  const row = (id, title, project_slug = null, created_at = "2026-12-30T13:40:00.000Z") => ({
    id,
    title,
    project_slug,
    created_at,
  });
  const rows = [
    row(4, "A"),
    row(3, "A", null, new Date("2026-12-30T13:40:00.000Z")),
    row(2, "A", "alford-farms"),
    row(1, "A", null, "2026-12-29T13:40:00.000Z"),
  ];
  assert.deepEqual(withoutRepeats(rows).map((r) => r.id), [4, 2, 1]);
  assert.match(read("src/lib/data/queries.server.ts"), /of withoutRepeats\(rows\)/);
  assert.match(read("src/lib/digest/send.server.ts"), /buildDigestItems\(withoutRepeats\(rows\)\)/);
});

test("the catalog sync holds the database lock and clears old repeats", () => {
  const db = read("src/lib/db.ts");
  assert.match(db, /pg_advisory_xact_lock/);
  assert.ok(db.indexOf("'lock_timeout', $1") < db.indexOf("pg_advisory_xact_lock($1)"));
  const sync = read("src/lib/data/ensure-seeded.server.ts");
  assert.match(sync, /withDbLock\(CATALOG_LOCK, seedCatalog\)/);
  assert.match(sync, /await dropRepeatedRows\(sql\)/);
});

test("card blurbs do not stop at a short form like St. or D.R.", () => {
  assert.equal(
    shortCardBlurb("It is on St. Johns Ave. near the river. D.R. Horton is the agent. More later."),
    "It is on St. Johns Ave. near the river. D.R. Horton is the agent.",
  );
});

test("guides name the right trash hauler, schools and drive times, with sources", () => {
  const guides = read("src/lib/data/guides-catalog.ts");
  assert.doesNotMatch(guides, /Gottago|45–60 minutes|school district’s locator|mid-2026/i);
  assert.match(read("src/lib/data/local-services.ts"), /Waste Pro collects household trash for Putnam County/);
  assert.match(guides, /30 days to get a Florida driver license and 10 days to register a vehicle/);
  const slugs = [...guides.matchAll(/^ {4}slug: "([^"]+)"/gm)].map((m) => m[1]);
  for (const [slug, sources] of Object.entries(GUIDE_SOURCES)) {
    assert.ok(slugs.includes(slug), slug);
    for (const s of sources) assert.match(s.url, /^https:\/\//);
  }
});

test("the homepage price snapshot is dated, sourced and in order", () => {
  const market = read("src/lib/data/seed-meta.ts").split("export const SEED_MARKET")[1];
  const low = Number(market.match(/medianSaleLow: (\d+)/)[1]);
  const high = Number(market.match(/medianSaleHigh: (\d+)/)[1]);
  assert.ok(low < high);
  assert.match(market, /capturedOn: "2026-11-30"/);
  assert.equal(MARKET_SOURCES.length, 2);
  assert.match(read("src/components/home/editorial-home.tsx"), /MARKET_SOURCES\.map/);
});
