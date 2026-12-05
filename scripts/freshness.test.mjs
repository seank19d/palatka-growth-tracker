import assert from "node:assert/strict";
import { test } from "node:test";

const FRESHNESS_STALE_DAYS = 45;

function gradeFreshness(age, staleDays = FRESHNESS_STALE_DAYS) {
  if (age == null) return "unknown";
  if (age <= 14) return "fresh";
  if (age <= staleDays) return "aging";
  return "stale";
}

function ageDays(iso, now) {
  if (!iso) return null;
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return null;
  return Math.floor((now - t) / (24 * 60 * 60 * 1000));
}

function buildFreshnessReport(projects, now, staleDays = FRESHNESS_STALE_DAYS) {
  return projects.map((p) => {
    const age = ageDays(p.latestSummaryAt, now);
    return {
      slug: p.slug,
      ageDays: age,
      grade: gradeFreshness(age, staleDays),
    };
  });
}

function summarizeFreshness(reports) {
  const counts = { fresh: 0, aging: 0, stale: 0, unknown: 0 };
  for (const r of reports) counts[r.grade] += 1;
  return {
    total: reports.length,
    ...counts,
    staleSlugs: reports.filter((r) => r.grade === "stale").map((r) => r.slug),
  };
}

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
      { slug: "collection-at-palatka", latestSummaryAt: "2026-12-05T20:00:00.000Z" },
      { slug: "east-river-road", latestSummaryAt: "2026-01-20T12:00:00.000Z" },
      { slug: "mystery", latestSummaryAt: null },
    ],
    now,
  );
  assert.equal(reports.find((r) => r.slug === "collection-at-palatka").grade, "fresh");
  assert.equal(reports.find((r) => r.slug === "east-river-road").grade, "stale");
  assert.equal(reports.find((r) => r.slug === "mystery").grade, "unknown");
  const summary = summarizeFreshness(reports);
  assert.equal(summary.stale, 1);
  assert.deepEqual(summary.staleSlugs, ["east-river-road"]);
});

test("freshness.ts is exported from the app data layer", async () => {
  const { readFileSync } = await import("node:fs");
  const { dirname, join } = await import("node:path");
  const { fileURLToPath } = await import("node:url");
  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  const src = readFileSync(join(root, "src/lib/data/freshness.ts"), "utf8");
  assert.match(src, /export function buildFreshnessReport/);
  assert.match(src, /export function summarizeFreshness/);
  assert.match(src, /FRESHNESS_STALE_DAYS/);
});
