import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { HOME_HEARINGS } from "../src/lib/data/home-hearings.ts";
import {
  NEW_STORES,
  NEW_STORES_CHECKED,
  SHOPPING_FAQS,
  SHOPPING_SOURCES,
} from "../src/lib/data/new-stores.ts";
import { hearingId, splitHearings } from "../src/lib/hearings.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(join(root, rel), "utf8");

test("every home page hearing links to a real row on the tracker", () => {
  const tracker = read("src/routes/putnam-county-development-tracker.tsx");
  const rows = [
    ...tracker.matchAll(/^ {4}date: "(\d{4}-\d\d-\d\d)",\n(?: {4}place: "([^"]+)",\n)?/gm),
  ].map(([, date, place]) => hearingId({ date, place }));
  assert.equal(new Set(rows).size, rows.length, "two tracker rows share an anchor");
  for (const h of HOME_HEARINGS) assert.ok(rows.includes(hearingId(h)), hearingId(h));
  assert.match(tracker, /id=\{hearingId\(h\)\}/);
});

test("home page hearings drop off after their day", () => {
  const dates = (today) => splitHearings(HOME_HEARINGS, today).upcoming.map((h) => h.date);
  assert.equal(dates("2027-01-14").filter((d) => d === "2027-01-14").length, 2);
  assert.ok(!dates("2027-01-15").includes("2027-01-14"));
  assert.deepEqual(dates("2027-02-24"), []);
});

test("the shopping guide never calls an unconfirmed store confirmed", () => {
  const entry = (name) => NEW_STORES.find((s) => s.startsWith(name));
  assert.match(entry("Aldi"), /No opening date/);
  assert.match(entry("Chick-fil-A"), /early plans only/);
  assert.match(entry("Dutch Bros"), /no permit application/);
  assert.match(SHOPPING_FAQS[0].answer, /^It is not confirmed/);
  assert.ok(SHOPPING_FAQS[0].answer.includes(NEW_STORES_CHECKED));
  for (const s of SHOPPING_SOURCES) assert.match(s.url, /^https:\/\//);
  const guide = read("src/lib/data/guides-catalog.ts");
  assert.match(guide, /Hitchcock’s Market is across the river in East Palatka/);
  assert.doesNotMatch(guide, /Publix, Walmart and Hitchcock/);
});
