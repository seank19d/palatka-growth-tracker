import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  COLLECTION_CHECKED,
  COLLECTION_HOMES,
  COLLECTION_NOW,
  COLLECTION_SUMMARY,
} from "../src/lib/data/collection-homes.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(join(root, rel), "utf8");
const shortMonth = (date) => date.replace(/^([A-Z][a-z]{2})[a-z]*/, "$1");
const COUNT_WORDS = ["no", "one", "two", "three", "four", "five", "six"];

test("Collection prose matches the home list and check date", () => {
  assert.ok(COLLECTION_NOW.includes(`On ${COLLECTION_CHECKED} `));
  assert.ok(COLLECTION_SUMMARY.includes(shortMonth(COLLECTION_CHECKED)));
  for (const copy of [COLLECTION_NOW, COLLECTION_SUMMARY]) {
    assert.ok(copy.includes(`${COUNT_WORDS[COLLECTION_HOMES.length]} quick move-in homes`));
    for (const home of COLLECTION_HOMES) {
      assert.ok(copy.includes(home.address), home.address);
      assert.ok(copy.includes(home.price), home.price);
    }
  }
});

test("Collection seed row and voice card share one summary", () => {
  for (const rel of ["src/lib/data/seed-projects.ts", "src/lib/data/voice-card-summaries.ts"]) {
    assert.match(read(rel), /latestSummary: COLLECTION_SUMMARY/, rel);
    assert.match(read(rel), /unitsNote: COLLECTION_UNITS_NOTE/, rel);
  }
});

test("catalog sync repairs the retired county planning URL in stored rows", () => {
  const src = read("src/lib/data/ensure-seeded.server.ts");
  assert.match(src, /update project_milestones set source_url = \$2 where source_url = \$1/);
  assert.match(src, /replace\(official_links, \$1, \$2\)/);
});

test("Jan 4 and Jan 22 calendar rows carry sourced times", () => {
  const src = read("src/routes/putnam-county-development-tracker.tsx");
  const row = (date) => src.split(`date: "${date}"`)[1].split(/date: "/)[0];
  assert.match(row("2027-01-04"), /7:30 p\.m\./);
  assert.match(row("2027-01-04"), /event\/1488\/files/);
  assert.match(row("2027-01-22"), /gives a\s+9 a\.m\. start/);
  assert.match(row("2027-01-22"), /lists\s+no Jan\s+22\s+meeting/);
  assert.match(row("2027-01-22"), /citizenportal\.ai\/source\/12882175/);
});
