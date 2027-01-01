import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { splitHearings } from "../src/lib/hearings.ts";
import { formatDateShort, isoDay } from "../src/lib/format.ts";
import { NOBLES_CHECKED, NOBLES_SUMMARY, NOBLES_UNITS_NOTE } from "../src/lib/data/nobles-crossing.ts";
import { WATER_PAUSE_ANSWER, WATER_PAUSE_SHORT } from "../src/lib/data/water-pause.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(join(root, rel), "utf8");
const dates = (list) => list.map((h) => h.date);

test("hearings: soonest upcoming first, newest past first, today counts as upcoming", () => {
  const list = ["2027-01-14", "2026-12-08", "2027-01-04", "2026-12-22"].map((date) => ({ date }));
  const { upcoming, past } = splitHearings(list, "2027-01-04");
  assert.deepEqual(dates(upcoming), ["2027-01-04", "2027-01-14"]);
  assert.deepEqual(dates(past), ["2026-12-22", "2026-12-08"]);
});

test("dates render in Palatka time on every machine", () => {
  assert.equal(isoDay(new Date("2027-01-05T03:00:00Z")), "2027-01-04");
  assert.equal(isoDay("2027-01-05T06:00:00Z"), "2027-01-05");
  assert.equal(formatDateShort("2026-12-06T02:00:00.000Z"), "Dec 5, 2026");
  assert.equal(formatDateShort("2027-01-04"), "Jan 4, 2027");
  assert.equal(isoDay("2027-01-04"), "2027-01-04");
  assert.equal(isoDay(null), undefined);
});

test("tracker calendar rows have unique keys, share one check date, and scheduled rows are not marked as decided", () => {
  const src = read("src/routes/putnam-county-development-tracker.tsx");
  const calendar = src.slice(src.indexOf("const HEARINGS"), src.indexOf("export const Route"));
  const rows = [...calendar.matchAll(/date: "(\d{4}-\d{2}-\d{2})",(?:\s*place: "([^"]+)")?/g)];
  const found = rows.map((m) => m[1]);
  const keys = rows.map((m) => `${m[1]} ${m[2] ?? ""}`);
  assert.equal(new Set(keys).size, keys.length);
  assert.doesNotMatch(src, /[Aa]s of Dec \d/);
  for (const date of ["2027-01-04", "2027-01-12", "2027-01-14", "2027-01-22", "2027-01-26"]) {
    assert.ok(found.includes(date), date);
  }
  assert.match(src, /h\.date < today && !h\.hasOutcome/);
});

test("Jan 22 East River Road date always carries the county-calendar caveat", () => {
  for (const rel of ["src/lib/data/seed-projects.ts", "src/lib/data/voice-card-summaries.ts"]) {
    assert.match(
      read(rel),
      /continued the hearing to January 22, 2027[^.]*\. The county calendar lists no January 22 meeting/,
      rel,
    );
  }
  assert.match(read("src/routes/developments/$slug.tsx"), /county calendar lists no Jan 22 meeting/);
  assert.match(read("src/lib/data/project-faqs.ts"), /lists no January 22 meeting/);
});

test("water-pause copy is shared, conditional, and names the already-connected exemption", () => {
  for (const copy of [WATER_PAUSE_ANSWER, WATER_PAUSE_SHORT]) {
    assert.match(copy, /Ordinance 2026-47/);
    assert.match(copy, /January 14, 2027/);
    assert.match(copy, /already connected to City water are exempt/);
  }
  assert.match(WATER_PAUSE_ANSWER, /takes effect only if commissioners adopt it/);
  for (const rel of [
    "src/lib/decode.server.ts",
    "src/lib/data/seed-extras.ts",
    "src/lib/data/guides-catalog.ts",
  ]) {
    assert.match(read(rel), /\$\{WATER_PAUSE_SHORT\}/, rel);
  }
});

test("Nobles Crossing permit facts match between seed and voice card", () => {
  for (const rel of ["src/lib/data/seed-projects.ts", "src/lib/data/voice-card-summaries.ts"]) {
    const block = read(rel).split('slug: "nobles-crossing"')[1].split(/slug: "/)[0];
    assert.match(block, /acres: 38\.62/, rel);
    assert.match(block, /sjrwmdFile: "97645-3"/, rel);
    assert.match(block, /latestSummary: NOBLES_SUMMARY/, rel);
    assert.match(block, /unitsNote: NOBLES_UNITS_NOTE/, rel);
  }
});

test("Nobles Crossing summary carries the shared check date", () => {
  assert.ok(NOBLES_SUMMARY.includes(NOBLES_CHECKED.replace(/^([A-Z][a-z]{2})[a-z]*/, "$1")));
  assert.ok(NOBLES_UNITS_NOTE.includes(NOBLES_CHECKED));
});

test("links to a section on another page jump straight to it", () => {
  assert.match(read("src/router.tsx"), /defaultHashScrollIntoView: \{ behavior: "instant" \}/);
});
