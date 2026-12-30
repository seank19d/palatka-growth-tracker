import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { EXISTING_MARKET_SLUGS, isPipelineProject, statusHint } from "../src/lib/constants.ts";
import { CITY_HOMES_ANSWER, CITY_HOMES_SOURCES } from "../src/lib/data/city-homes.ts";
import { STORED_PROJECT_MILESTONES } from "../src/lib/data/stored-milestones.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(join(root, rel), "utf8");
const cards = read("src/lib/data/voice-card-summaries.ts");
const card = (slug) => cards.slice(cards.indexOf(`slug: "${slug}"`)).split("\n  },")[0];

test("an old plat is not counted as pipeline, a new one is", () => {
  assert.equal(isPipelineProject({ slug: "interlachen-lakes", status: "plat_recorded" }), false);
  assert.equal(isPipelineProject({ slug: "davis-park", status: "plat_recorded" }), true);
  assert.equal(isPipelineProject({ slug: "palatka-riverfront-infill", status: "concept" }), true);
  assert.equal(isPipelineProject({ slug: "american-gardens", status: "built_out" }), false);
});

test("the downtown page does not claim one project status", () => {
  assert.match(statusHint({ slug: "palatka-riverfront-infill", status: "concept" }), /several small City filings/);
  assert.match(statusHint({ slug: "alford-farms", status: "permitting" }), /No plat is recorded and no homes are for sale/);
});

test("each existing area has a dated card", () => {
  for (const slug of EXISTING_MARKET_SLUGS) assert.match(card(slug), /checkedAt: "20\d\d-/, slug);
});

test("American Gardens uses the county parcel count", () => {
  assert.match(card("american-gardens"), /lotsCurrent: 194,/);
  assert.doesNotMatch(card("american-gardens"), /19th century/);
});

test("nothing forces Interlachen Lakes back to built-out", () => {
  assert.match(card("interlachen-lakes"), /status: "plat_recorded"/);
  assert.doesNotMatch(read("src/lib/data/ensure-seeded.server.ts"), /'interlachen-lakes'/);
  assert.doesNotMatch(read("src/lib/automation/run-update.server.ts"), /'interlachen-lakes'/);
});

test("database-only milestones carry a source and are inserted once", () => {
  for (const m of STORED_PROJECT_MILESTONES) {
    assert.match(m.sourceUrl, /^https:\/\//, m.title);
    assert.match(m.occurredOn, /^\d{4}-\d{2}-\d{2}$/, m.title);
  }
  const titles = STORED_PROJECT_MILESTONES.map((m) => m.title);
  assert.equal(new Set(titles).size, titles.length);
  assert.match(read("src/lib/data/ensure-seeded.server.ts"), /of STORED_PROJECT_MILESTONES/);
});

test("City-built homes are not presented as for sale", () => {
  assert.match(CITY_HOMES_ANSWER, /^Not yet\./);
  assert.ok(CITY_HOMES_SOURCES.every((s) => s.url.startsWith("https://")));
  assert.ok(CITY_HOMES_SOURCES.some((s) => s.url.startsWith("https://palatkafl.portal.civicclerk.com/")));
  assert.match(read("src/routes/palatka-new-construction.tsx"), /answer: CITY_HOMES_ANSWER/);
});
