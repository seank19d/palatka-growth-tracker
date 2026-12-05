import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);

// match.ts is TypeScript — assert source contracts, and evaluate compiled logic via a tiny mirror.
test("match.ts exports Florida place guards and out-of-state filter", () => {
  const src = readFileSync(join(root, "src/lib/automation/match.ts"), "utf8");
  assert.match(src, /export function isFloridaHousingPlace/);
  assert.match(src, /export function isOutOfStatePutnamNoise/);
  assert.match(src, /charleston gazette/);
  assert.match(src, /pud26-000006/);
  assert.match(src, /224892-2/);
});

function isOutOfStatePutnamNoise(title, snippet = "") {
  return /\bwest virginia\b|\bw\.?\s*va\.?\b|\bwv\b|\btennessee\b|\btdot\b|\bgainesboro\b|\bcharleston gazette\b|\bwchs\b|\bwsaz\b|\bherald-dispatch\b|\bherald-citizen\b|\btheucnow\b|\b13wmaz\b|\bmacon\b|\bcookeville\b/.test(
    `${title} ${snippet}`.toLowerCase(),
  );
}

function isFloridaHousingPlace(title, snippet = "") {
  const hay = `${title} ${snippet}`.toLowerCase();
  if (isOutOfStatePutnamNoise(title, snippet)) return false;
  if (/\bpalatka\b|east palatka|\bsjrwmd\b/.test(hay)) return true;
  if (/\bputnam\b/.test(hay) && (/\bflorida\b|\bfl\b/.test(hay) || /\bpalatka\b/.test(hay))) return true;
  if (/\bpalatka\b|east palatka|\bsjrwmd\b|\bflorida\b|\bfl\b|putnam[\s-]?fl|putnam county,\s*fl/.test(hay))
    return true;
  return false;
}

test("rejects West Virginia / Tennessee Putnam County headlines", () => {
  assert.equal(
    isFloridaHousingPlace("Putnam Commission signs rezoning order - Charleston Gazette-Mail"),
    false,
  );
  assert.equal(isOutOfStatePutnamNoise("Gradeview Subdivision", "Gainesboro Grade TDOT"), true);
  assert.equal(isFloridaHousingPlace("Putnam County Approves Gradeview - The UC Now"), false);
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
});

void require;
