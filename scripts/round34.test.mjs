import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { COLLECTION_CHECKED } from "../src/lib/data/collection-homes.ts";
import {
  CITY_HOUSE_TOTAL,
  COUNTY_HOUSE_TOTAL,
  COUNTY_MOBILE_TOTAL,
  IMPACT_FEE_FAQS,
  IMPACT_FEE_SOURCES,
  IMPACT_FEES_SHORT,
} from "../src/lib/data/impact-fees.ts";
import { GUIDE_SOURCES } from "../src/lib/data/local-services.ts";
import { NOBLES_CHECKED } from "../src/lib/data/nobles-crossing.ts";
import { GUIDE_SEO } from "../src/lib/data/page-seo.ts";
import { POWER_BILLS, UTILITY_SOURCES } from "../src/lib/data/utility-contacts.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(join(root, rel), "utf8");

test("impact fee rows add up to the totals printed in the county ordinance", () => {
  assert.equal(COUNTY_HOUSE_TOTAL, 7711);
  assert.equal(COUNTY_MOBILE_TOTAL, 4394);
  assert.equal(CITY_HOUSE_TOTAL, 4146);
  assert.match(IMPACT_FEES_SHORT, /\$7,711.*\$4,394/);
  assert.ok(GUIDE_SEO["impact-fees"].description.includes("$7,711"));
});

test("the building fees guide is published, sourced and warns about overlap", () => {
  const guide = read("src/lib/data/guides-catalog.ts").split('slug: "impact-fees"')[1];
  assert.match(guide, /We have not found a signed agreement/);
  assert.match(guide, /title: "City water may pause", body: WATER_PAUSE_SHORT/);
  const hosts = IMPACT_FEE_SOURCES.map((s) => new URL(s.url).host);
  for (const host of ["www.putnam-fl.gov", "library.municode.com"]) assert.ok(hosts.includes(host));

  const route = read("src/routes/guide/$slug.tsx");
  assert.match(route, /faqJsonLd\(\[\.\.\.IMPACT_FEE_FAQS\]\)/);
  assert.match(route, /<ImpactFeeTables \/>/);
  assert.equal(new Set(IMPACT_FEE_FAQS.map((f) => f.question)).size, IMPACT_FEE_FAQS.length);
});

test("guides and FAQs keep a unique order", () => {
  const faqs = read("src/lib/data/seed-extras.ts").split("SEED_FAQS")[1];
  for (const src of [read("src/lib/data/guides-catalog.ts"), faqs]) {
    const orders = [...src.matchAll(/^ {4}sortOrder: (\d+)/gm)].map((m) => m[1]);
    assert.ok(orders.length > 5);
    assert.equal(new Set(orders).size, orders.length);
  }
});

test("power bill figures carry their dates and both companies as sources", () => {
  assert.match(POWER_BILLS, /\$141\.87 from January 1, 2027/);
  assert.match(POWER_BILLS, /May 2026, put the same use at about \$155/);
  for (const list of [UTILITY_SOURCES, GUIDE_SOURCES["cost-of-living"]]) {
    const urls = list.map((s) => s.url).join(" ");
    assert.match(urls, /fpl\.com\/rates/);
    assert.match(urls, /clayelectric\.com\/power-cost-adjustment/);
  }
});

test("builder cards show the same check date as their text", () => {
  const projects = read("src/lib/data/seed-projects.ts");
  for (const [summary, checked] of [
    ["COLLECTION_SUMMARY", COLLECTION_CHECKED],
    ["NOBLES_SUMMARY", NOBLES_CHECKED],
  ]) {
    const day = projects.match(
      new RegExp(`latestSummary: ${summary},\\s+latestSummaryAt: "(\\d{4}-\\d\\d-\\d\\d)T`),
    )[1];
    assert.equal(new Date(`${checked} UTC`).toISOString().slice(0, 10), day, summary);
  }
});
