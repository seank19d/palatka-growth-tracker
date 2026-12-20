import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, test } from "node:test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// Load via dynamic import of the TS module through strip-types.
const {
  publicUpdateProjectFields,
  shouldHideAutomatedUpdate,
  headlineAlreadyInCurated,
  AUTOMATED_DIGEST_LABEL,
} = await import("../src/lib/data/updates-public.ts");

describe("publicUpdateProjectFields", () => {
  test("nulls watch- and unpublished project links", () => {
    assert.deepEqual(
      publicUpdateProjectFields(
        "watch-board-seeks-changes-before-2nd-hearing-about-eas",
        "Board seeks changes…",
        false,
      ),
      { projectSlug: null, projectName: null },
    );
    assert.deepEqual(
      publicUpdateProjectFields("collection-at-palatka", "The Collection", false),
      { projectSlug: null, projectName: null },
    );
    assert.deepEqual(
      publicUpdateProjectFields("collection-at-palatka", "The Collection", true),
      { projectSlug: "collection-at-palatka", projectName: "The Collection" },
    );
  });
});

describe("shouldHideAutomatedUpdate", () => {
  test("hides watch-linked and Daily News rehash digests", () => {
    assert.equal(
      shouldHideAutomatedUpdate({
        sourceLabel: AUTOMATED_DIGEST_LABEL,
        title: "Update: Board seeks changes before 2nd hearing about East Palatka subdivision",
        projectSlug: "watch-board-seeks-changes-before-2nd-hearing-about-eas",
      }),
      true,
    );
    assert.equal(
      shouldHideAutomatedUpdate({
        sourceLabel: AUTOMATED_DIGEST_LABEL,
        title: "Update: Board seeks changes before 2nd hearing about East Palatka subdivision",
        projectSlug: null,
      }),
      true,
    );
    assert.equal(
      shouldHideAutomatedUpdate({
        sourceLabel: AUTOMATED_DIGEST_LABEL,
        title: "From Palatka housing sources",
        projectSlug: null,
      }),
      false,
    );
    assert.equal(
      shouldHideAutomatedUpdate({
        sourceLabel: "Century Complete",
        title: "Dec 20: Collection header…",
        projectSlug: "collection-at-palatka",
      }),
      false,
    );
  });
});

describe("headlineAlreadyInCurated", () => {
  test("detects Dec 11 Daily News headline in curated body or URL slug", () => {
    const curated = [
      {
        title: "Dec 8 BOCC: East Palatka Horton PUD continued to Jan 22, 2027",
        body: "Palatka Daily News covered the continuance: board-seeks-changes-before-2nd-hearing-about-east-palatka-subdivision.",
      },
    ];
    assert.equal(
      headlineAlreadyInCurated(
        "Board seeks changes before 2nd hearing about East Palatka subdivision",
        curated,
      ),
      true,
    );
    assert.equal(headlineAlreadyInCurated("Totally new subdivision filing XYZ", curated), false);
  });
});

test("whats-new and homepage never hardcode /developments/watch- links", () => {
  const whats = readFileSync(join(root, "src/routes/whats-new.tsx"), "utf8");
  const home = readFileSync(join(root, "src/components/home/editorial-home.tsx"), "utf8");
  assert.doesNotMatch(whats, /\/developments\/watch-/);
  assert.doesNotMatch(home, /\/developments\/watch-/);
  assert.match(whats, /projectSlug/);
  assert.match(home, /projectSlug/);
});

test("getUpdates and publishDigests guard watch-/unpublished digests", () => {
  const queries = readFileSync(join(root, "src/lib/data/queries.server.ts"), "utf8");
  assert.match(queries, /publicUpdateProjectFields/);
  assert.match(queries, /shouldHideAutomatedUpdate/);

  const run = readFileSync(join(root, "src/lib/automation/run-update.server.ts"), "utf8");
  assert.match(run, /headlineAlreadyInCurated/);
  assert.match(run, /watch-%/);
  assert.match(run, /published === false/);
  assert.match(run, /From Palatka housing sources/);

  const ensure = readFileSync(join(root, "src/lib/data/ensure-seeded.server.ts"), "utf8");
  assert.match(ensure, /board seeks changes before 2nd hearing/);
  assert.match(ensure, /slug like 'watch-%'/);
});
