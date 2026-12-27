import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { inPalatkaFrame } from "../src/lib/geo.ts";
import { PROJECT_PINS } from "../src/lib/data/project-pins.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(join(root, rel), "utf8");

test("every parcel pin still fits the locator map", () => {
  for (const [slug, pin] of Object.entries(PROJECT_PINS)) {
    // Interlachen is about 14 miles west of Palatka, outside the locator map.
    if (slug === "interlachen-lakes") continue;
    assert.ok(inPalatkaFrame(pin.lat, pin.lng), slug);
  }
});

test("the catalog sync writes parcel pins to stored rows", () => {
  const sync = read("src/lib/data/ensure-seeded.server.ts");
  assert.match(sync, /Object\.entries\(PROJECT_PINS\)/);
  assert.match(sync, /lat is distinct from \$2::float8 or lng is distinct from \$3::float8/);
  assert.doesNotMatch(read("src/lib/data/voice-card-summaries.ts"), /\blat:/);
});

test("Fairway and Beverly's seed rows and voice cards share one copy", () => {
  for (const rel of ["src/lib/data/seed-projects.ts", "src/lib/data/voice-card-summaries.ts"]) {
    for (const name of ["FAIRWAY_SUMMARY", "FAIRWAY_UNITS_NOTE", "BEVERLYS_SUMMARY", "BEVERLYS_UNITS_NOTE"]) {
      assert.match(read(rel), new RegExp(`: ${name},`), `${rel} ${name}`);
    }
  }
});
