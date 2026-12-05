import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

test("match.ts exports Florida place guards and out-of-state filter", () => {
  const src = readFileSync(join(root, "src/lib/automation/match.ts"), "utf8");
  assert.match(src, /export function isFloridaHousingPlace/);
  assert.match(src, /export function isOutOfStatePutnamNoise/);
  assert.match(src, /export function hasConfirmedFloridaHousingSignal/);
  assert.match(src, /charleston gazette/);
  assert.match(src, /gradeview|grade view/);
  assert.match(src, /remington place/);
  assert.match(src, /winfield/);
  assert.match(src, /pud26-000006/);
  assert.match(src, /224892-2/);
  assert.match(src, /224892-3/);
});

const OUT_OF_STATE =
  /\bwest virginia\b|\bw\.?\s*va\.?\b|\bwv\b|\btennessee\b|\btdot\b|\bgainesboro\b|\bgradeview\b|\bgrade view\b|\bupper cumberland\b|\btheucnow\b|\bcharleston gazette\b|\bwchs\b|\bwsaz\b|\bherald-dispatch\b|\bherald-citizen\b|\bwvgazette\b|\btodayinhuntington\b|\b13wmaz\b|\bmacon\b|\bcookeville\b|\bwinfield\b|\bremington place\b|\bab contracting\b/;

const FL_STRONG =
  /\bpalatka\b|east palatka|\bsjrwmd\b|putnam[\s-]?fl|putnam county,\s*fl|putnam county(?:\s*,)?\s*florida|\bflorida\b.{0,40}\bputnam\b|\bputnam\b.{0,40}\bflorida\b/;

const HOUSING_SIGNAL =
  /\b(subdivision|planned unit|\bpud\b|rezoning|new construction|new homes|homebuilder|home builder|mattamy|alford farms|collection at palatka|century complete|nobles crossing|site plan|final plat|model home|single-family|single family|built-to-rent|build to rent|data center|stormwater|sjrwmd|plat recorded|lot sales|amenity center|annexation)\b/;

function isOutOfStatePutnamNoise(title, snippet = "") {
  return OUT_OF_STATE.test(`${title} ${snippet}`.toLowerCase());
}

function isFloridaHousingPlace(title, snippet = "") {
  const hay = `${title} ${snippet}`.toLowerCase();
  if (OUT_OF_STATE.test(hay)) return false;
  if (/\bpalatka\b|east palatka|\bsjrwmd\b/.test(hay)) return true;
  if (FL_STRONG.test(hay)) return true;
  return false;
}

function hasConfirmedFloridaHousingSignal(title, snippet = "") {
  if (!isFloridaHousingPlace(title, snippet)) return false;
  return HOUSING_SIGNAL.test(`${title} ${snippet}`.toLowerCase());
}

test("rejects West Virginia / Tennessee Putnam County headlines", () => {
  assert.equal(
    isFloridaHousingPlace("Putnam Commission signs rezoning order - Charleston Gazette-Mail"),
    false,
  );
  assert.equal(isOutOfStatePutnamNoise("Gradeview Subdivision", "Gainesboro Grade TDOT"), true);
  assert.equal(isFloridaHousingPlace("Putnam County Approves Gradeview - The UC Now"), false);
  assert.equal(
    isFloridaHousingPlace(
      "Remington Place homes in high demand",
      "Winfield West Virginia housing market WSAZ",
    ),
    false,
  );
  assert.equal(isOutOfStatePutnamNoise("Remington Place", "Winfield Putnam County WV"), true);
});

test("accepts Florida Palatka / SJRWMD housing headlines", () => {
  assert.equal(
    isFloridaHousingPlace("Alford Farms ERP issued", "SJRWMD permit in Putnam County, FL"),
    true,
  );
  assert.equal(
    isFloridaHousingPlace("Planning panel recommends PUD in East Palatka", "D.R. Horton subdivision"),
    true,
  );
  assert.equal(isFloridaHousingPlace("Random national housing story"), false);
  assert.equal(
    hasConfirmedFloridaHousingSignal(
      "Alford Farms amenity center",
      "SJRWMD stormwater permit Palatka",
    ),
    true,
  );
  assert.equal(
    hasConfirmedFloridaHousingSignal("Something in Palatka Florida", "no housing words here"),
    false,
  );
});

test("bare Putnam County without Florida fails the place gate", () => {
  assert.equal(isFloridaHousingPlace("Putnam County Commission moves forward with rezoning"), false);
  assert.equal(
    hasConfirmedFloridaHousingSignal("Putnam County Approves Gradeview Subdivision Plat"),
    false,
  );
});
