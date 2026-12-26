import assert from "node:assert/strict";
import { test } from "node:test";

import {
  buildFreshnessReport,
  formatFreshnessLine,
  gradeFreshness,
  summarizeFreshness,
} from "../src/lib/data/freshness.ts";

test("gradeFreshness thresholds", () => {
  assert.equal(gradeFreshness(0), "fresh");
  assert.equal(gradeFreshness(14), "fresh");
  assert.equal(gradeFreshness(15), "aging");
  assert.equal(gradeFreshness(45), "aging");
  assert.equal(gradeFreshness(46), "stale");
  assert.equal(gradeFreshness(null), "unknown");
});

test("buildFreshnessReport flags stale source checks", () => {
  const now = Date.parse("2026-12-05T22:00:00.000Z");
  const reports = buildFreshnessReport(
    [
      { slug: "collection-at-palatka", name: "The Collection at Palatka", latestSummaryAt: "2026-12-05T20:00:00.000Z" },
      { slug: "east-river-road", name: "East River Road tract", latestSummaryAt: "2026-01-20T12:00:00.000Z" },
      { slug: "mystery", name: "Mystery", latestSummaryAt: null },
    ],
    now,
  );
  assert.equal(reports.find((r) => r.slug === "collection-at-palatka").grade, "fresh");
  assert.equal(reports.find((r) => r.slug === "east-river-road").grade, "stale");
  assert.equal(reports.find((r) => r.slug === "mystery").grade, "unknown");
  const summary = summarizeFreshness(reports);
  assert.equal(summary.stale, 1);
  assert.deepEqual(summary.staleNames, ["East River Road tract"]);
});

test("formatFreshnessLine summarizes grades for landings", () => {
  const line = formatFreshnessLine({
    total: 3,
    fresh: 1,
    aging: 1,
    stale: 1,
    unknown: 0,
    staleNames: ["East River Road tract"],
  });
  assert.equal(
    line,
    "Project files checked in the last 14 days: 1 · 15–45 days ago: 1 · longer ago: 1. Due for a recheck: East River Road tract.",
  );
  assert.match(
    formatFreshnessLine({ total: 5, fresh: 0, aging: 0, stale: 5, unknown: 0, staleNames: [..."ABCDE"] }),
    /Due for a recheck: A, B, C, D and 1 more\.$/,
  );
});

test("freshness.ts is exported from the app data layer", async () => {
  const { readFileSync } = await import("node:fs");
  const { dirname, join } = await import("node:path");
  const { fileURLToPath } = await import("node:url");
  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  const src = readFileSync(join(root, "src/lib/data/freshness.ts"), "utf8");
  assert.match(src, /export function buildFreshnessReport/);
  assert.match(src, /export function summarizeFreshness/);
  assert.match(src, /export function formatFreshnessLine/);
  assert.match(src, /FRESHNESS_STALE_DAYS/);
});
