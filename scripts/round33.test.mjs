import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { splitHearings } from "../src/lib/hearings.ts";
import {
  AUTOMATED_DIGEST_LABEL,
  shouldHideAutomatedUpdate,
} from "../src/lib/data/updates-public.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(join(root, rel), "utf8");

test("a bare list of headlines never reaches readers or the Friday email", () => {
  const note = (body, sourceLabel = AUTOMATED_DIGEST_LABEL) => ({
    sourceLabel,
    title: "From Palatka housing sources",
    projectSlug: null,
    body,
  });
  const list = "Public sources were checked on December 31, 2026. Recent mentions:\n• A headline";
  assert.equal(shouldHideAutomatedUpdate(note(list)), true);
  assert.equal(shouldHideAutomatedUpdate(note("A new subdivision was filed on SR 207.")), false);
  assert.equal(shouldHideAutomatedUpdate(note(list, "Putnam County")), false);

  for (const rel of ["src/lib/data/queries.server.ts", "src/lib/digest/send.server.ts"]) {
    assert.match(read(rel), /shouldHideAutomatedUpdate\(\{[^}]*body: r\.body/, rel);
  }
  const run = read("src/lib/automation/run-update.server.ts");
  assert.doesNotMatch(run, /Public sources were checked on/);
  assert.equal(run.match(/if \(!text\) continue;/g).length, 2);
});

test("the hearing calendar carries every date in the December 31 notices", () => {
  const tracker = read("src/routes/putnam-county-development-tracker.tsx");
  const rows = [...tracker.matchAll(/^ {4}date: "(\d{4}-\d\d-\d\d)"/gm)].map(([, date]) => ({
    date,
  }));
  const upcoming = splitHearings(rows, "2026-12-31").upcoming.map((r) => r.date);
  for (const date of ["2027-01-11", "2027-01-12", "2027-01-14", "2027-01-26", "2027-02-23"]) {
    assert.ok(upcoming.includes(date), date);
  }
  assert.match(tracker, /REZ26-000001, 1551 SR 100, Melrose/);
  assert.match(tracker, /The notice does not list PUD26-000006/);
  assert.match(read("src/lib/data/county-calendar.ts"), /putnam-legal-notices-123126/);
});

test("the storm page lists each product once before the quiz", () => {
  const storm = read("src/lib/storm.ts");
  const titles = (name) =>
    [
      ...storm
        .split(`export const ${name} =`)[1]
        .split("]")[0]
        .matchAll(/^ {2,4}"([^"]+)"/gm),
    ].map((m) => m[1]);
  const pack = titles("STORM_PACK_CTA");
  const basics = titles("STORM_BASICS");
  assert.equal(pack.length, 3);
  assert.equal(basics.length, 4);
  assert.equal(new Set([...pack, ...basics]).size, 7);
});

test("the street map filter is the same for the dark setting and the dark switch", () => {
  const css = read("src/editorial.css");
  const dark = [...css.matchAll(/\.street-map-tiles \{\s*filter: (invert[^;]+);/g)].map(
    (m) => m[1],
  );
  assert.equal(dark.length, 2);
  assert.equal(dark[0], dark[1]);
});

test("the moving pack counts its own pages and names each link", () => {
  const pack = read("src/routes/pack.tsx");
  assert.equal(pack.match(/<li>/g).length, 3);
  assert.match(pack, /Three pages most/);
  assert.doesNotMatch(pack, />\s*Open\s*</);
});
