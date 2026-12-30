import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { RENTAL_SLUGS, isPipelineProject, statusHint } from "../src/lib/constants.ts";
import { CITY_LIST, CITY_PROJECTS, CITY_PROJECT_SEO } from "../src/lib/data/city-projects.ts";
import { inPalatkaFrame } from "../src/lib/geo.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(join(root, rel), "utf8");
const bySlug = Object.fromEntries(CITY_PROJECTS.map((p) => [p.slug, p]));

test("City projects are sourced, dated and on the locator map", () => {
  for (const p of CITY_PROJECTS) {
    assert.ok(inPalatkaFrame(p.lat, p.lng), p.slug);
    assert.ok(p.officialLinks.length >= 3, p.slug);
    for (const m of p.milestones) {
      assert.match(m.sourceUrl, /^https:\/\//, m.title);
      assert.match(m.occurredOn, /^\d{4}-\d{2}-\d{2}$/, m.title);
    }
  }
});

test("City project search copy fits and covers every page", () => {
  for (const p of CITY_PROJECTS) {
    const seo = CITY_PROJECT_SEO[p.slug];
    assert.ok(seo.title.length <= 60, `${p.slug} title ${seo.title.length}`);
    assert.ok(seo.description.length <= 158, `${p.slug} description ${seo.description.length}`);
  }
});

test("every project on the City list has a page", () => {
  const seed = read("src/lib/data/seed-projects.ts");
  assert.match(seed, /\.\.\.CITY_PROJECTS, STELLA_OAKS\]\.map/);
  assert.match(read("src/lib/data/voice-card-summaries.ts"), /\.\.\.CITY_PROJECTS, STELLA_OAKS\]\.map/);
  for (const row of CITY_LIST) {
    assert.ok(bySlug[row.slug] || seed.includes(`slug: "${row.slug}"`), row.slug);
  }
});

test("only Silver Bay is shown as selling, and the Cottages are shown as rentals", () => {
  assert.deepEqual(
    CITY_PROJECTS.filter((p) => p.status === "selling").map((p) => p.slug),
    ["silver-bay"],
  );
  assert.ok(RENTAL_SLUGS.has("st-johns-cottages"));
  assert.match(statusHint(bySlug["st-johns-cottages"]), /Leasing now/);
  assert.match(statusHint(bySlug["silver-bay"]), /rent the lot/);
  assert.ok(isPipelineProject(bySlug["mclaury-cove"]));
  const bar = read("src/components/projects/answer-bar.tsx");
  assert.ok(bar.indexOf("RENTAL_SLUGS.has(slug)") < bar.indexOf('status === "selling"'));
});

test("Cypress Landing copy reflects the 2025 zoning vote", () => {
  for (const rel of ["src/lib/data/seed-projects.ts", "src/lib/data/voice-card-summaries.ts"]) {
    assert.match(read(rel), /approved townhome zoning for the site on March 27, 2025/, rel);
    assert.match(read(rel), /lotsRezoning: 68/, rel);
  }
  assert.doesNotMatch(read("src/lib/data/project-faqs.ts"), /not an approved count/);
});
