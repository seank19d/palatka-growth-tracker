import assert from "node:assert/strict";
import { test } from "node:test";
import { shortCardBlurb, splitSourceLabel } from "../src/lib/format.ts";

test("shortCardBlurb keeps D.R. Horton / Crain T. Rogers initials intact", () => {
  const summary =
    "PUD26-000006 (BNR Palatka LLC; agent Crain T. Rogers / D.R. Horton, Inc.) is on the Dec 8, 2026 Putnam BOCC agenda as Meeting 1 of 2 under draft Ordinance 2026-022 — not a final adoption. About 55.5 acres at the northwest corner of Putnam County Boulevard.";
  const blurb = shortCardBlurb(summary, 200);
  assert.match(blurb, /D\.R\. Horton/);
  assert.doesNotMatch(blurb, /D\.R\.\s*$/);
  assert.doesNotMatch(blurb, /Crain T\.\s*$/);
});

test("shortCardBlurb still cuts after real sentence ends", () => {
  const summary =
    "First sentence ends here. Second sentence continues with more detail about the filing. Third sentence should usually be dropped.";
  const blurb = shortCardBlurb(summary, 220);
  assert.match(blurb, /First sentence ends here\./);
  assert.match(blurb, /Second sentence continues/);
  assert.doesNotMatch(blurb, /Third sentence/);
});

test("splitSourceLabel extracts embedded https URLs", () => {
  const withUrl = splitSourceLabel(
    "Century Complete — The Collection — https://www.centurycommunities.com/find-your-new-home/florida/jacksonville-metro/palatka/the-collection-at-palatka/",
  );
  assert.equal(withUrl.text, "Century Complete — The Collection");
  assert.match(withUrl.url ?? "", /centurycommunities\.com/);

  const plain = splitSourceLabel("Century Complete community pages (Dec 14, 2026 recheck)");
  assert.equal(plain.url, null);
  assert.match(plain.text, /Century Complete/);
});
