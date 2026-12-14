import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  AMAZON_PRICE_FRESH_MS,
  freshAmazonPriceLabel,
} from "../src/lib/amazon.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

test("freshAmazonPriceLabel hides seeded / unsynced prices", () => {
  assert.equal(freshAmazonPriceLabel("$19.99", null), null);
  assert.equal(freshAmazonPriceLabel("$19.99", ""), null);
  assert.equal(freshAmazonPriceLabel("$19.99", undefined), null);
  assert.equal(freshAmazonPriceLabel(null, new Date().toISOString()), null);
  assert.equal(freshAmazonPriceLabel("  ", new Date().toISOString()), null);
});

test("freshAmazonPriceLabel returns live price only inside freshness window", () => {
  const now = Date.parse("2026-12-14T12:00:00.000Z");
  const fresh = new Date(now - AMAZON_PRICE_FRESH_MS / 2).toISOString();
  const stale = new Date(now - AMAZON_PRICE_FRESH_MS - 1).toISOString();
  assert.equal(freshAmazonPriceLabel("$12.34", fresh, now), "$12.34");
  assert.equal(freshAmazonPriceLabel("  $12.34  ", fresh, now), "$12.34");
  assert.equal(freshAmazonPriceLabel("$12.34", stale, now), null);
});

test("ProductBlock defaults to Check price on Amazon CTA", () => {
  const src = readFileSync(join(root, "src/components/guide/product-block.tsx"), "utf8");
  assert.match(src, /Check price on Amazon/);
  assert.doesNotMatch(src, /See options on Amazon/);
  // Must not render raw priceLabel without the fresh-gated branch.
  assert.match(src, /livePrice/);
  assert.match(src, /AMAZON_NOREWRITE_CLASS/);
});

test("listProducts gates priceLabel through freshAmazonPriceLabel", () => {
  const src = readFileSync(join(root, "src/lib/data/queries.server.ts"), "utf8");
  assert.match(src, /freshAmazonPriceLabel/);
  assert.match(src, /last_synced_at/);
  assert.match(src, /priceLabel:\s*freshAmazonPriceLabel/);
});

test("Creators refresh does not coalesce stale price_label", () => {
  const src = readFileSync(join(root, "src/lib/amazon-creators.server.ts"), "utf8");
  assert.doesNotMatch(src, /coalesce\(\$2,\s*price_label\)/);
  assert.match(src, /set price_label = \$2/);
});

test("ensure-seeded clears stale affiliate price_label values", () => {
  const src = readFileSync(join(root, "src/lib/data/ensure-seeded.server.ts"), "utf8");
  assert.match(src, /set price_label = null/);
  assert.match(src, /last_synced_at < now\(\) - interval '24 hours'/);
});

test("seo helpers do not emit Product Offer price JSON-LD", () => {
  const src = readFileSync(join(root, "src/lib/seo.ts"), "utf8");
  assert.doesNotMatch(src, /"@type"\s*:\s*"Product"/);
  assert.doesNotMatch(src, /AggregateOffer|offers\s*:/);
  assert.doesNotMatch(src, /priceCurrency|price_label/);
});
