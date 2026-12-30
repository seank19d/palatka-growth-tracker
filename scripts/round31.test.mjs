import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { statusHint } from "../src/lib/constants.ts";
import { frameDirection, inPalatkaFrame } from "../src/lib/geo.ts";
import { PROJECT_PINS } from "../src/lib/data/project-pins.ts";
import { GUIDE_SEO } from "../src/lib/data/page-seo.ts";
import { HOMESTEAD_FAQS, HOMESTEAD_SHORT, HOMESTEAD_SOURCES } from "../src/lib/data/homestead.ts";
import { STELLA_OAKS, STELLA_OAKS_SEO } from "../src/lib/data/stella-oaks.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(join(root, rel), "utf8");

test("a server restart does not re-date guides or projects", () => {
  const sync = read("src/lib/data/ensure-seeded.server.ts");
  assert.doesNotMatch(sync, /new Date\(\)/);
  assert.match(sync, /last_refreshed_at = excluded\.last_refreshed_at/);
  assert.match(sync, /on conflict \(slug\) do update/);
  // official_links is a text column, so a jsonb round trip changes its spacing every time.
  assert.doesNotMatch(sync, /official_links[^\n]*::jsonb/);
  const guides = read("src/lib/data/guides-catalog.ts");
  const slugs = guides.match(/^ {4}slug: "/gm).length;
  assert.equal(guides.match(/^ {4}updatedAt: "\d{4}-\d{2}-\d{2}T/gm).length, slugs);
});

test("the homestead guide is sourced and keeps its key limits", () => {
  const guides = read("src/lib/data/guides-catalog.ts");
  assert.match(guides, /slug: "homestead-exemption"/);
  assert.match(guides, /up to \$150,000/);
  assert.match(guides, /up to \$250,000/);
  assert.match(guides, /as of December 31, 2026/);
  assert.match(HOMESTEAD_SHORT, /January 1.*March 1/);
  assert.ok(HOMESTEAD_FAQS.some((f) => /fifth year of exemption/.test(f.answer)));
  assert.ok(HOMESTEAD_SOURCES.some((s) => s.url.includes("floridarevenue.com")));
  assert.ok(HOMESTEAD_SOURCES.some((s) => s.url.includes("pa.putnam-fl.gov")));
  assert.ok(GUIDE_SEO["homestead-exemption"]);
  const route = read("src/routes/guide/$slug.tsx");
  assert.match(route, /faqJsonLd\(\[\.\.\.HOMESTEAD_FAQS\]\)/);
  assert.match(route, /<HomesteadFiling \/>/);
});

test("Stella Oaks is planned, sourced and never shown as for sale", () => {
  assert.equal(STELLA_OAKS.status, "engineering");
  assert.match(STELLA_OAKS.latestSummary, /None are for sale yet/);
  assert.match(statusHint(STELLA_OAKS), /not funded/);
  for (const l of [...STELLA_OAKS.officialLinks, ...STELLA_OAKS.milestones.map((m) => ({ url: m.sourceUrl }))]) {
    assert.match(l.url, /^https:\/\/(crescentcity-fl\.com|permitting\.sjrwmd\.com)\//);
  }
  assert.ok(STELLA_OAKS_SEO.title.length <= 60);
  assert.ok(STELLA_OAKS_SEO.description.length <= 158);
});

test("places off the locator map say which way they are", () => {
  assert.equal(inPalatkaFrame(STELLA_OAKS.lat, STELLA_OAKS.lng), false);
  assert.equal(frameDirection(STELLA_OAKS.lat, STELLA_OAKS.lng), "south");
  const lakes = PROJECT_PINS["interlachen-lakes"];
  assert.equal(frameDirection(lakes.lat, lakes.lng), "west");
  assert.doesNotMatch(read("src/components/projects/county-map.tsx"), /west\s+of\s+this\s+frame/);
});

test("text links are underlined before hover", () => {
  assert.match(read("src/styles.css"), /main a\.text-primary\.underline-offset-4 \{\s*text-decoration: underline/);
});

test("the county tracker's search description fits without being cut off", () => {
  const source = read("src/routes/putnam-county-development-tracker.tsx");
  const description = source.match(/head: \(\) =>[\s\S]*?description:\s*"([^"]+)"/)?.[1] ?? "";
  assert.ok(description.length >= 130 && description.length <= 155, `${description.length}`);
});
