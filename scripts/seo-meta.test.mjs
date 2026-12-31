import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  COLLECTION_BRIEF,
  COLLECTION_CHECKED,
  COLLECTION_HOMES,
  COLLECTION_SEO,
  NEW_HOMES_SEO,
} from "../src/lib/data/collection-homes.ts";
import { GUIDE_SEO, PAGE_SEO, PROJECT_SEO } from "../src/lib/data/page-seo.ts";
import { CLAY, FPL } from "../src/lib/data/utility-contacts.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

/** Mirror of src/lib/seo.ts truncateMetaDescription — keep in sync. */
function truncateMetaDescription(text, max = 158) {
  const t = String(text ?? "")
    .replace(/\s+/g, " ")
    .trim();
  if (t.length <= max) return t;
  let cut = t.slice(0, max);
  const sp = cut.lastIndexOf(" ");
  if (sp >= Math.floor(max * 0.7)) cut = cut.slice(0, sp);
  return cut.replace(/[\s.,;:!?]+$/g, "").trimEnd();
}

test("seo.ts exports truncateMetaDescription and uses it in seo()", () => {
  const src = readFileSync(join(root, "src/lib/seo.ts"), "utf8");
  assert.match(src, /export function truncateMetaDescription/);
  assert.match(src, /META_DESCRIPTION_MAX = 158/);
  assert.match(src, /truncateMetaDescription\(description\)/);
  assert.doesNotMatch(src, /\.slice\(\s*0\s*,\s*160\s*\)/);
});

test("developments/$slug no longer blind-slices meta at 160", () => {
  const src = readFileSync(join(root, "src/routes/developments/$slug.tsx"), "utf8");
  assert.doesNotMatch(src, /\.slice\(\s*0\s*,\s*160\s*\)/);
  assert.match(src, /truncateMetaDescription/);
  assert.match(src, /fairway-estates/);
  assert.match(src, /Plat Book 7 \/ Page 17/);
  assert.match(src, /2025-R-32/);
});

test("truncateMetaDescription cuts on word boundaries under 158", () => {
  const fairwayLong =
    "Fairway Estates is a City of Palatka subdivision. City Commission accepted the final plat on March 27, 2025 (Resolution 2025-R-32). The Putnam clerk shows Fairway Estates at Plat Book 7, Page 17 (section 13, township 10, range 26). Covenant docs in that Commission packet name A&M Home Builders, LLC.";
  const blind160 = fairwayLong.slice(0, 160);
  assert.match(blind160, /Fairw$/);

  const cut = truncateMetaDescription(fairwayLong);
  assert.ok(cut.length <= 158);
  assert.notEqual(cut, blind160);
  assert.doesNotMatch(cut, /Fairw$/);
  assert.match(cut, /[A-Za-z0-9)]$/);

  const beverly =
    "Beverly's Crossing shows up as custom new construction on Peniel Church Road in Palatka. Florida Sunbiz lists Beverly's Crossing Homeowner's Association, Inc. as active (document N25000010683, formed August 15, 2025). Multiple MLS-style listings advertise build packages from about $385,000.";
  const bBlind = beverly.slice(0, 160);
  assert.match(bBlind, /\ba$/);
  const bCut = truncateMetaDescription(beverly);
  assert.ok(bCut.length <= 158);
  assert.doesNotMatch(bCut, /\ba$/);
  assert.match(bCut, /[A-Za-z0-9)]$/);

  const eastRiver =
    "Community reports in 2025–2026 describe a second D.R. Horton subdivision of about 189 homes near Putnam County Boulevard and East River Road in East Palatka. Unlike Alford Farms, this report has not yet tied the report to a published PUD ordinance.";
  const erCut = truncateMetaDescription(eastRiver);
  assert.ok(erCut.length <= 158);
  assert.notEqual(erCut, eastRiver.slice(0, 160));
  assert.match(erCut, /[A-Za-z0-9)]$/);

  const riverfront =
    "Palatka’s historic riverfront is a different animal from East Palatka’s greenfield PUDs: smaller lots, older buildings, floodplain and historic-district constraints, and city rather than county process. There is no single 500-lot filing.";
  assert.ok(truncateMetaDescription(riverfront).length <= 158);
  assert.match(truncateMetaDescription(riverfront), /[A-Za-z0-9)]$/);

  const american =
    "American Gardens is an existing East Palatka neighborhood, not a greenfield subdivision. MLS and public-record compilations describe on the order of 200 homes with a very wide age range. It is on this report so buyers comparing East Palatka to Alford Farms can tell established streets from entitled dirt.";
  assert.ok(truncateMetaDescription(american).length <= 158);
  assert.match(truncateMetaDescription(american), /[A-Za-z0-9)]$/);

  assert.equal(truncateMetaDescription("Short meta."), "Short meta.");
});

test("hub SERP title stays within 60 chars and goes out without the brand suffix", () => {
  const src = readFileSync(join(root, "src/routes/developments/index.tsx"), "utf8");
  assert.match(src, /\.\.\.PAGE_SEO\.developments, path: "\/developments", siteName: false/);
  assert.ok(PAGE_SEO.developments.title.length <= 60);
  assert.match(PAGE_SEO.developments.title, /Palatka new construction/);
});

test("404 title and Collection redirects are wired", () => {
  const err = readFileSync(join(root, "src/lib/error-component.tsx"), "utf8");
  assert.match(err, /Page not found \| \$\{APP_NAME\}/);

  const vercel = readFileSync(join(root, "vercel.json"), "utf8");
  assert.match(vercel, /the-collection-at-17th-street/);
  assert.match(vercel, /collection-at-17th-street/);
  assert.match(vercel, /the-collection-at-palatka/);
  assert.match(vercel, /collection-at-palatka/);
  assert.match(vercel, /"permanent":\s*true/);

  const slug = readFileSync(join(root, "src/routes/developments/$slug.tsx"), "utf8");
  assert.match(slug, /statusCode:\s*301/);
  assert.match(slug, /COLLECTION_SLUG_ALIASES/);
});

test("decide meta no longer promises a kit hub", () => {
  const src = readFileSync(join(root, "src/routes/decide.tsx"), "utf8");
  const desc = src.match(/description:\s*"([^"]+)"/);
  assert.ok(desc);
  assert.doesNotMatch(desc[1], /first-week kit/i);
  assert.match(desc[1], /\/house/);
});

test("itemListJsonLd helper and landing pages ship structured data + cross-links", () => {
  const seo = readFileSync(join(root, "src/lib/seo.ts"), "utf8");
  assert.match(seo, /export function itemListJsonLd/);
  assert.match(seo, /export function websiteJsonLd/);
  assert.match(seo, /"@type": "ItemList"/);
  assert.match(seo, /"@type": "WebSite"/);
  assert.match(seo, /#organization/);

  const rootDoc = readFileSync(join(root, "src/routes/__root.tsx"), "utf8");
  assert.match(rootDoc, /websiteJsonLd/);
  assert.match(rootDoc, /focus-visible:not-sr-only/);

  for (const file of [
    "src/routes/palatka-new-construction.tsx",
    "src/routes/east-palatka-developments.tsx",
    "src/routes/putnam-county-development-tracker.tsx",
  ]) {
    const src = readFileSync(join(root, file), "utf8");
    assert.match(src, /itemListJsonLd/);
    assert.match(src, /breadcrumbJsonLd/);
    assert.match(src, /formatFreshnessLine/);
  }

  const selling = readFileSync(join(root, "src/routes/palatka-new-construction.tsx"), "utf8");
  assert.match(selling, /faqJsonLd/);
  assert.match(selling, /to="\/east-palatka-developments"/);
  assert.match(selling, /to="\/putnam-county-development-tracker"/);
  assert.match(selling, /answer: WATER_PAUSE_ANSWER/);

  const east = readFileSync(join(root, "src/routes/east-palatka-developments.tsx"), "utf8");
  assert.match(east, /faqJsonLd/);
  assert.match(east, /to="\/palatka-new-construction"/);

  const putnam = readFileSync(
    join(root, "src/routes/putnam-county-development-tracker.tsx"),
    "utf8",
  );
  assert.match(putnam, /buildFreshnessReport/);
  assert.match(putnam, /summarizeFreshness/);
  assert.match(putnam, /faqJsonLd/);
  assert.match(putnam, /to="\/palatka-new-construction"/);
  assert.match(putnam, /answer: WATER_PAUSE_ANSWER/);
});

test("round-five seed notes water-capacity agenda without calling it adopted", () => {
  const meta = readFileSync(join(root, "src/lib/data/seed-meta.ts"), "utf8");
  assert.match(meta, /temporary city water-capacity pause/);
  assert.match(meta, /Ordinance 2026-47/);
  assert.match(meta, /not an adopted ordinance/);
  assert.match(meta, /Dec 6: Water agenda noted/);
});

test("round-six seed publishes Dec 8/9 Putnam packet facts carefully", () => {
  const meta = readFileSync(join(root, "src/lib/data/seed-meta.ts"), "utf8");
  assert.match(meta, /PUD26-000006 first reading/);
  assert.match(meta, /draft Ordinance 2026-022/);
  assert.match(meta, /not a final ordinance/);
  assert.match(meta, /PUD26-000003 Fullwood Wright/);
  assert.match(meta, /WWTP expansion/);

  const projects = readFileSync(join(root, "src/lib/data/seed-projects.ts"), "utf8");
  assert.match(projects, /slug: "fulwood-wright-east-river"/);
  assert.match(projects, /BNR Palatka LLC/);

  const voice = readFileSync(join(root, "src/lib/data/voice-card-summaries.ts"), "utf8");
  assert.match(voice, /slug: "fulwood-wright-east-river"/);
  assert.match(voice, /220\.97 acres at 135 Gilbert Road/);
  assert.doesNotMatch(voice, /next regular BOCC listed Dec 22/);
});

test("round-seven keeps 189 out of lot fields and ships hearing calendar", () => {
  const projects = readFileSync(join(root, "src/lib/data/seed-projects.ts"), "utf8");
  assert.match(projects, /slug: "b-and-r-east-palatka-pud"[\s\S]*?lotsCurrent: 160[\s\S]*?lotsRezoning: null/);
  assert.match(projects, /slug: "fulwood-wright-east-river"[\s\S]*?lotsRezoning: null/);
  assert.doesNotMatch(projects, /lotsRezoning: 189/);
  assert.doesNotMatch(projects, /lotsRezoning: 540/);

  const seed = readFileSync(join(root, "src/lib/data/ensure-seeded.server.ts"), "utf8");
  assert.match(seed, /never store the 189/);
  assert.match(seed, /b-and-r-east-palatka-pud/);

  const putnam = readFileSync(
    join(root, "src/routes/putnam-county-development-tracker.tsx"),
    "utf8",
  );
  assert.match(putnam, /Hearing calendar/);
  assert.match(putnam, /date: "2026-12-22"/);

  const meta = readFileSync(join(root, "src/lib/data/seed-meta.ts"), "utf8");
  assert.match(meta, /189-home figure is not a lot-count entitlement/);
});

test("Gilbert Road has a single curated What's New note after seed sync", () => {
  const seed = readFileSync(join(root, "src/lib/data/ensure-seeded.server.ts"), "utf8");
  assert.match(seed, /Keep a single Gilbert Road What's New note/);
  assert.match(seed, /gilbert-road-tract/);
  const meta = readFileSync(join(root, "src/lib/data/seed-meta.ts"), "utf8");
  const gilbertTitles = [...meta.matchAll(/projectSlug:\s*"gilbert-road-tract"[\s\S]*?title:\s*"([^"]+)"/g)];
  assert.equal(gilbertTitles.length, 1, "seed-meta should carry one Gilbert What's New item");
});

test("East River Road seed sync clears rumored lot counts", () => {
  const seed = readFileSync(join(root, "src/lib/data/ensure-seeded.server.ts"), "utf8");
  assert.match(seed, /east-river-road/);
  assert.match(seed, /lots_current = null/);
  assert.match(seed, /lots_rezoning = null/);
  const voice = readFileSync(join(root, "src/lib/data/voice-card-summaries.ts"), "utf8");
  assert.match(voice, /slug: "east-river-road"/);
});

test("round-nine retires unmatched East River rumor copy and fixes D.R. card blurbs", () => {
  const meta = readFileSync(join(root, "src/lib/data/seed-meta.ts"), "utf8");
  assert.match(meta, /East River Road index tied to published PUD26 cases/);
  assert.doesNotMatch(meta, /have not matched it to a published PUD case number/);

  const seed = readFileSync(join(root, "src/lib/data/ensure-seeded.server.ts"), "utf8");
  assert.match(seed, /Second Horton site remains unconfirmed in county ordinances/);
  assert.match(seed, /BNR \/ D\.R\. Horton East Palatka PUD/);

});

test("round-ten hearing calendar names River Villas / Pilothouse and drops empty file-fact cells", () => {
  const putnam = readFileSync(
    join(root, "src/routes/putnam-county-development-tracker.tsx"),
    "utf8",
  );
  assert.match(putnam, /9:00 a\.m\./);
  assert.match(putnam, /River Villas/);
  assert.match(putnam, /Pilothouse/);
  assert.match(putnam, /Jan 22, 2027/);

  const slug = readFileSync(join(root, "src/routes/developments/$slug.tsx"), "utf8");
  assert.match(slug, /grid gap-3 sm:grid-cols-2 lg:grid-cols-3/);
  assert.doesNotMatch(slug, /gap-px overflow-hidden border border-border bg-border/);

  const meta = readFileSync(join(root, "src/lib/data/seed-meta.ts"), "utf8");
  assert.match(meta, /Hearing calendar names River Villas and Pilothouse/);
});

test("round-eleven corrects Nobles selling copy and names East Palatka PUD26 cases", () => {
  const hub = readFileSync(join(root, "src/routes/developments/index.tsx"), "utf8");
  assert.doesNotMatch(hub, /Collection and Nobles are listed as selling/);
  assert.match(hub, /re-check\s+Nobles/);

  const pack = readFileSync(join(root, "src/routes/pack.tsx"), "utf8");
  assert.doesNotMatch(pack, /Nobles Crossing on Newcastle Road is too/);
  assert.match(pack, /sold-out \/ new-releases banner/);

  const kits = readFileSync(join(root, "src/lib/kits.ts"), "utf8");
  assert.doesNotMatch(
    kits,
    /The Collection \(Century Complete; Cecille Ave sales address\) and Nobles Crossing on Newcastle Road are listed as selling/,
  );
  assert.match(kits, /confirm inventory live/);

  const east = readFileSync(join(root, "src/routes/east-palatka-developments.tsx"), "utf8");
  assert.doesNotMatch(east, /reported PUD26-000006, East River Road watch/);
  assert.match(east, /PUD26-000003 \(Fullwood Wright\)/);

  const meta = readFileSync(join(root, "src/lib/data/seed-meta.ts"), "utf8");
  assert.match(meta, /Nobles copy notes sold-out banner/);
});

test("round-twelve links agenda packets and retires dead Planning URL", () => {
  const putnam = readFileSync(
    join(root, "src/routes/putnam-county-development-tracker.tsx"),
    "utf8",
  );
  assert.match(putnam, /year=2026&DocumentType=1&MeetingType=1&page=1/);
  assert.match(putnam, /year=2026&DocumentType=1&MeetingType=25&page=1/);
  assert.match(putnam, /board-of-county-commissioners-meeting/);

  const seed = readFileSync(join(root, "src/lib/data/seed-projects.ts"), "utf8");
  assert.doesNotMatch(seed, /putnam-fl\.gov\/241\/Planning-Zoning/);
  assert.match(
    seed,
    /putnam-fl\.gov\/departments\/development-services\/planning-and-zoning\//,
  );
  assert.match(seed, /year=2026&DocumentType=1&MeetingType=1&page=1/);
  assert.match(seed, /year=2026&DocumentType=1&MeetingType=25&page=1/);

  const ensure = readFileSync(join(root, "src/lib/data/ensure-seeded.server.ts"), "utf8");
  assert.match(ensure, /official_links = \$2::text/);

  const meta = readFileSync(join(root, "src/lib/data/seed-meta.ts"), "utf8");
  assert.match(meta, /Agenda packet deep links; Planning & Zoning URL fixed/);
});

test("round-thirteen seed logs CivicClerk Dec 10 re-post with files 2519/2521", () => {
  const meta = readFileSync(join(root, "src/lib/data/seed-meta.ts"), "utf8");
  assert.match(meta, /City re-posts Dec 10 packet for Ord\. 2026-47/);
  assert.match(meta, /files 2519\/2521/);
  assert.match(meta, /Moratorium_CMW_20261202/);
  assert.match(meta, /first reading on the agenda only, not an adopted ordinance/);
});

test("round-fourteen What's New keeps the Dec 7 CivicClerk re-post history", () => {
  const putnam = readFileSync(
    join(root, "src/routes/putnam-county-development-tracker.tsx"),
    "utf8",
  );
  assert.doesNotMatch(putnam, /2522\/2523/);

  const meta = readFileSync(join(root, "src/lib/data/seed-meta.ts"), "utf8");
  assert.match(meta, /CivicClerk Dec 10 files move to 2522\/2523/);
  assert.match(meta, /files 2522\/2523/);
  assert.match(meta, /Resolution 2026-R-204/);
  assert.match(meta, /not new-home inventory/);
});

test("round-fifteen logs Dec 8–10 meeting outcomes and cleans What's New voice", () => {
  const meta = readFileSync(join(root, "src/lib/data/seed-meta.ts"), "utf8");
  assert.match(meta, /Dec 8 BOCC: East Palatka Horton PUD continued to Jan 22/);
  assert.match(meta, /Dec 9 Planning: Fullwood Wright PUD recommended for denial/);
  assert.match(meta, /Ord\. 2026-47 water-capacity pause advances on first reading/);
  assert.match(meta, /palatkadailynews\.com\/articles\/local-news\/board-seeks-changes/);
  assert.doesNotMatch(meta, /public-source pass/);
  assert.doesNotMatch(meta, /Round-(two|three|four|five|six|nine|ten|eleven|twelve)/);

  const putnam = readFileSync(
    join(root, "src/routes/putnam-county-development-tracker.tsx"),
    "utf8",
  );
  assert.match(putnam, /Jan 22, 2027/);
  assert.match(putnam, /continued/);
  assert.match(putnam, /first reading approved/i);
  assert.match(putnam, /recommended denial/i);
  assert.doesNotMatch(putnam, /Evening Dec 7, 2026 recheck/);

  const voice = readFileSync(join(root, "src/lib/data/voice-card-summaries.ts"), "utf8");
  assert.match(voice, /continued the hearing to January 22, 2027/);
  assert.match(voice, /unanimously recommended denial/);

  const ensure = readFileSync(join(root, "src/lib/data/ensure-seeded.server.ts"), "utf8");
  assert.match(ensure, /whatsNewRewrites/);
  assert.match(ensure, /2026-12-(1[456789]|2[0-9])T/);

  const product = readFileSync(join(root, "src/components/guide/product-block.tsx"), "utf8");
  assert.match(product, /Check price on Amazon/);
});

test("round-sixteen updates Collection to $195,888 and marks Dec 22 BOCC cancelled", () => {
  const meta = readFileSync(join(root, "src/lib/data/seed-meta.ts"), "utf8");
  assert.match(meta, /Dec 15: Collection move-in ask drops to \$195,888/);
  assert.match(meta, /Dec 15: Putnam Dec 22 BOCC cancelled/);
  assert.match(meta, /Meeting-Cancelled|board-of-county-commissioners-meeting-3/);

  const putnam = readFileSync(
    join(root, "src/routes/putnam-county-development-tracker.tsx"),
    "utf8",
  );
  assert.match(putnam, /cancelled/i);
  assert.match(putnam, /board-of-county-commissioners-meeting-3/);
  assert.doesNotMatch(putnam, /do not assume it appears on Dec\s+22/);

  const whats = readFileSync(join(root, "src/routes/whats-new.tsx"), "utf8");
  assert.match(whats, /splitSourceLabel/);
  assert.match(whats, /Open source/);

  const format = readFileSync(join(root, "src/lib/format.ts"), "utf8");
  assert.match(format, /export function splitSourceLabel/);
});

test("round-seventeen notes Collection 1408 Carr pending and chronological hearing calendar", () => {
  const meta = readFileSync(join(root, "src/lib/data/seed-meta.ts"), "utf8");
  assert.match(meta, /Dec 16: Collection 1408 Carr St pending/);
  assert.match(meta, /from \$214,990/);
  assert.match(meta, /Jan 13 Planning on calendar/);
  assert.match(meta, /Ord\. 2026-47 still first reading only/);

  const putnam = readFileSync(
    join(root, "src/routes/putnam-county-development-tracker.tsx"),
    "utf8",
  );
  assert.match(putnam, /Next dates first, then past outcomes/);
  assert.match(putnam, /planning-commission\/2027-01-13/);
  assert.match(putnam, /public hearing on the water pause \(Ord\. 2026-47\)/);
  assert.match(putnam, /reported date, not on county calendar/);

  const slug = readFileSync(join(root, "src/routes/developments/$slug.tsx"), "utf8");
  assert.match(slug, /Builder inventory changes without notice/);

  const ensure = readFileSync(join(root, "src/lib/data/ensure-seeded.server.ts"), "utf8");
  assert.match(ensure, /2026-12-(1[6789]|2[0-9])T/);
});

test("round-eighteen recheck note, CivicClerk 1499 link, and What's New anchors", () => {
  const meta = readFileSync(join(root, "src/lib/data/seed-meta.ts"), "utf8");
  assert.match(meta, /Dec 17: No new housing packets/);
  assert.match(meta, /CivicClerk event 1499/);
  assert.match(meta, /Collection from about \$214,990/);

  const putnam = readFileSync(
    join(root, "src/routes/putnam-county-development-tracker.tsx"),
    "utf8",
  );
  assert.match(putnam, /civicclerk\.com\/event\/1499/);

  const whats = readFileSync(join(root, "src/routes/whats-new.tsx"), "utf8");
  assert.match(whats, /update-\$\{u\.id\}/);
  assert.match(whats, /className="feed-item"/);
  assert.match(
    readFileSync(join(root, "src/editorial.css"), "utf8"),
    /\.feed-item \{[^}]*scroll-margin-top/,
    "linked updates must not land under the sticky header",
  );
  assert.match(whats, /opens in a new tab/);

  const ensure = readFileSync(join(root, "src/lib/data/ensure-seeded.server.ts"), "utf8");
  assert.match(ensure, /2026-12-(1[789]|2[0-9])T/);
});

test("round-nineteen Collection Mango inventory, voice stamp fix, verify a11y", () => {
  const meta = readFileSync(join(root, "src/lib/data/seed-meta.ts"), "utf8");
  assert.match(meta, /Dec 18: Collection lists 256 & 264 Mango Dr available/);
  assert.match(meta, /256 Mango Dr \(Lot 0017\) at \$266,990/);
  assert.match(meta, /264 Mango Dr \(Lot 0018\) at \$270,990/);


  const projects = readFileSync(join(root, "src/lib/data/seed-projects.ts"), "utf8");
  assert.match(projects, /256 & 264 Mango Dr listed available/);
  assert.match(projects, /slug: "collection-at-palatka"[\s\S]*?latestSummaryAt: "2026-12-2[0-9]T/);

  const ensure = readFileSync(join(root, "src/lib/data/ensure-seeded.server.ts"), "utf8");
  assert.match(ensure, /2026-12-(1[89]|2[0-9]|3[01])T1[3-6]:/);
  assert.match(ensure, /greatest\(coalesce\(latest_summary_at/);
  assert.doesNotMatch(ensure, /"2026-12-07T23:10:00\.000Z"/);

  const official = readFileSync(
    join(root, "src/components/projects/official-sources.tsx"),
    "utf8",
  );
  assert.match(official, /opens in a new tab/);
  assert.match(official, /noopener noreferrer/);

  const putnam = readFileSync(
    join(root, "src/routes/putnam-county-development-tracker.tsx"),
    "utf8",
  );
  assert.match(putnam, /Rechecked\{" "\}\s+\{CALENDAR_CHECKED\}/);
  assert.match(putnam, /minutes were still\s+unposted as of \{CALENDAR_CHECKED\}/);
});

test("round-twenty recheck, hub PUD FAQ outcomes, Nobles stamp, calendar a11y", () => {
  const meta = readFileSync(join(root, "src/lib/data/seed-meta.ts"), "utf8");
  assert.match(meta, /Dec 19: Collection Mango inventory holds/);
  assert.match(meta, /hub PUD FAQs corrected/);

  const hub = readFileSync(join(root, "src/routes/developments/index.tsx"), "utf8");
  assert.match(hub, /continued their hearing to January 22, 2027/);
  assert.match(hub, /recommended denial on December 9/);
  assert.doesNotMatch(hub, /is on the Dec 8 BOCC agenda as Meeting 1 of 2/);

  const decide = readFileSync(join(root, "src/lib/decide.ts"), "utf8");
  assert.match(decide, /\$\{COLLECTION_NOW\}/);

  const projects = readFileSync(join(root, "src/lib/data/seed-projects.ts"), "utf8");
  assert.match(projects, /slug: "nobles-crossing"[\s\S]*?latestSummaryAt: "2026-12-2[0-9]T/);

  const ensure = readFileSync(join(root, "src/lib/data/ensure-seeded.server.ts"), "utf8");
  assert.match(ensure, /2026-12-(2[0-9]|3[01])T1[3-6]:/);
  assert.match(ensure, /lots_current is distinct from \$8/);
  assert.doesNotMatch(ensure, /"2026-12-05T22:00:00\.000Z"/);

  const putnam = readFileSync(
    join(root, "src/routes/putnam-county-development-tracker.tsx"),
    "utf8",
  );
  assert.match(putnam, /Rechecked\{" "\}\s+\{CALENDAR_CHECKED\}/);
  const blankLinks = [...putnam.matchAll(/target="_blank"/g)].length;
  const newTabCues = [...putnam.matchAll(/opens in a new tab/g)].length;
  assert.equal(blankLinks, newTabCues);
});

test("round-twenty-one Collection header $266,990 and watch-digest 404 guard", () => {
  const meta = readFileSync(join(root, "src/lib/data/seed-meta.ts"), "utf8");
  assert.match(
    meta,
    /Dec 20: Collection header now says .Starting from \$266,990.; plan asks still from \$214,990/,
  );
  assert.match(meta, /Starting from \$266,990” in the community header/);
  assert.match(meta, /2026-12-20T13:30:00\.000Z/);

  const voice = readFileSync(join(root, "src/lib/data/voice-card-summaries.ts"), "utf8");
  assert.match(voice, /latestSummary: NOBLES_SUMMARY/);
  assert.match(readFileSync(join(root, "src/lib/data/nobles-crossing.ts"), "utf8"), /rechecked Dec \d+, 2026/);

  const projects = readFileSync(join(root, "src/lib/data/seed-projects.ts"), "utf8");
  assert.match(projects, /Community header shows Starting from \$266,990/);
  assert.match(projects, /occurredOn: "2026-12-20"/);

  const slug = readFileSync(join(root, "src/routes/developments/$slug.tsx"), "utf8");
  assert.match(slug, /\? COLLECTION_SEO/);

  const extras = readFileSync(join(root, "src/lib/data/seed-extras.ts"), "utf8");
  assert.match(extras, /\$\{COLLECTION_NOW\}/);

  const ensure = readFileSync(join(root, "src/lib/data/ensure-seeded.server.ts"), "utf8");
  assert.match(ensure, /2026-12-(2[0-9]|3[01])T1[3-6]:/);
  assert.match(ensure, /board seeks changes before 2nd hearing/);

  const queries = readFileSync(join(root, "src/lib/data/queries.server.ts"), "utf8");
  assert.match(queries, /shouldHideAutomatedUpdate/);
  assert.match(queries, /publicUpdateProjectFields/);
});

test("round-twenty-two recheck, PUD outcome heroes, new-tab a11y, watch- 404", () => {
  const meta = readFileSync(join(root, "src/lib/data/seed-meta.ts"), "utf8");
  assert.match(meta, /Dec 21: No new housing packets; Collection header still \$266,990/);
  assert.match(meta, /2026-12-21T13:20:00\.000Z/);

  const extras = readFileSync(join(root, "src/lib/data/seed-extras.ts"), "utf8");
  assert.match(extras, /still before county commissioners, with a limit of 160 homes recommended/);
  assert.match(extras, /Planning Commission recommended denying a third/);
  assert.doesNotMatch(extras, /Dec 8 BOCC first reading\) and PUD26-000003/);

  const slug = readFileSync(join(root, "src/routes/developments/$slug.tsx"), "utf8");
  assert.match(slug, /startsWith\("watch-"\)/);
  assert.match(slug, /throw notFound\(\)/);
  assert.match(slug, /continued first reading under draft Ordinance 2026-022 to Jan\s+22, 2027/);
  assert.match(slug, /unanimously recommended denial — advisory only/);
  assert.doesNotMatch(slug, /Dec 8 BOCC agenda listed Meeting 1 of 2/);

  for (const rel of [
    "src/routes/palatka-new-construction.tsx",
    "src/routes/east-palatka-developments.tsx",
    "src/components/projects/timeline.tsx",
    "src/routes/address.tsx",
  ]) {
    const src = readFileSync(join(root, rel), "utf8");
    const blankLinks = [...src.matchAll(/target="_blank"/g)].length;
    const newTabCues = [...src.matchAll(/opens in a new tab/g)].length;
    assert.equal(blankLinks, newTabCues, `${rel}: blankLinks=${blankLinks} cues=${newTabCues}`);
  }

  const faqs = readFileSync(join(root, "src/lib/data/project-faqs.ts"), "utf8");
  assert.match(faqs, /\$\{NOBLES_CHECKED\} builder-page check still showed/);
  assert.match(faqs, /Horton asked for up to 165 homes/);

  const ensure = readFileSync(join(root, "src/lib/data/ensure-seeded.server.ts"), "utf8");
  assert.match(ensure, /2026-12-(2[0-9]|3[01])T1[3-6]:/);

  const run = readFileSync(join(root, "src/lib/automation/run-update.server.ts"), "utf8");
  assert.match(run, /quarantined/);
  assert.match(run, /From Palatka housing sources/);
  assert.match(run, /headlineAlreadyInCurated/);
});

test("round-twenty-three Dec 22 cancel UX, Gilbert/East River outcomes, leftover a11y", () => {
  const meta = readFileSync(join(root, "src/lib/data/seed-meta.ts"), "utf8");
  assert.match(meta, /Dec 22: Putnam BOCC cancelled as posted; Collection inventory unchanged/);
  assert.match(meta, /2026-12-22T13:15:00\.000Z/);
  assert.match(meta, /Gilbert Road CPA26\/REZ26: WWTP expansion — not residential selling/);
  assert.match(meta, /transmitted large-scale plan amendment CPA26-000004/);
  assert.doesNotMatch(meta, /WWTP expansion agenda — not residential/);
  assert.match(meta, /Dec 9 Planning Commission unanimously recommended denial of PUD26-000003/);
  assert.doesNotMatch(
    meta,
    /Fullwood Wright\) is on the Dec 9 Planning Commission agenda/,
  );

  const putnam = readFileSync(
    join(root, "src/routes/putnam-county-development-tracker.tsx"),
    "utf8",
  );
  assert.match(putnam, /cancelled \(no meeting \/ no action\)/);
  assert.match(putnam, /Rechecked\{" "\}\s+\{CALENDAR_CHECKED\}/);
  assert.match(putnam, /not\s+affected by this cancellation/);

  const slug = readFileSync(join(root, "src/routes/developments/$slug.tsx"), "utf8");
  assert.match(slug, /\{NOBLES_CHECKED\}, so call before you visit/);
  assert.doesNotMatch(slug, /Dec 6, 2026 builder-page check also showed/);

  for (const rel of [
    "src/components/layout/site-footer.tsx",
    "src/components/projects/map-embed.tsx",
    "src/components/projects/county-map.tsx",
    "src/routes/storm.tsx",
  ]) {
    const src = readFileSync(join(root, rel), "utf8");
    const blankLinks = [...src.matchAll(/target="_blank"/g)].length;
    const newTabCues = [...src.matchAll(/opens in a new tab/g)].length;
    assert.equal(blankLinks, newTabCues, `${rel}: blankLinks=${blankLinks} cues=${newTabCues}`);
  }

  const ensure = readFileSync(join(root, "src/lib/data/ensure-seeded.server.ts"), "utf8");
  assert.match(ensure, /Gilbert Road CPA26\/REZ26: WWTP expansion agenda/);
});

test("round-twenty-four adds Davis Park and Cypress Landing with matching voice cards", () => {
  const projects = readFileSync(join(root, "src/lib/data/seed-projects.ts"), "utf8");
  const voice = readFileSync(join(root, "src/lib/data/voice-card-summaries.ts"), "utf8");
  const summaryFor = (src, slug) => {
    const start = src.indexOf(`slug: "${slug}"`);
    assert.notEqual(start, -1, `${slug} missing`);
    return src.slice(start).match(/latestSummary:\s*"([^"]+)"/)[1];
  };
  for (const slug of ["davis-park", "cypress-landing"]) {
    assert.equal(summaryFor(projects, slug), summaryFor(voice, slug), `${slug} copy drifted`);
  }
  assert.match(projects, /slug: "davis-park"[\s\S]*?lotsCurrent: 55[\s\S]*?sjrwmdFile: "207005-2"/);
  assert.match(
    projects,
    /slug: "cypress-landing"[\s\S]*?status: "permitting"[\s\S]*?lotsCurrent: 64[\s\S]*?sjrwmdFile: "239494-2"/,
  );
  assert.match(summaryFor(projects, "cypress-landing"), /No permit has been issued/);
  assert.match(summaryFor(projects, "davis-park"), /not shown as selling/);
  assert.match(projects, /slug: "b-and-r-east-palatka-pud"[\s\S]*?sjrwmdFile: "232741-1"/);
});

test("Collection inventory copy comes only from the shared module", () => {
  for (const rel of [
    "src/lib/data/project-faqs.ts",
    "src/lib/data/seed-extras.ts",
    "src/lib/decide.ts",
    "src/routes/palatka-new-construction.tsx",
    "src/routes/developments/index.tsx",
  ]) {
    const src = readFileSync(join(root, rel), "utf8");
    assert.match(src, /\$\{COLLECTION_NOW\}/, rel);
    assert.doesNotMatch(src, /Mango Dr|1408 Carr St/, rel);
  }
  const kits = readFileSync(join(root, "src/lib/kits.ts"), "utf8");
  assert.doesNotMatch(kits, /\$199k/);
});

test("round-twenty-four county packet links resolve and Jan 13 packet is listed", () => {
  const putnam = readFileSync(
    join(root, "src/routes/putnam-county-development-tracker.tsx"),
    "utf8",
  );
  assert.match(putnam, /year=2027&DocumentType=1&MeetingType=25&page=1/);
  assert.match(putnam, /2530\/2531/);
  for (const id of ["CPA26-000006", "CPA26-000007", "CPA26-000009", "PUD26-000008", "REZ26-000015"]) {
    assert.ok(putnam.includes(id), `${id} missing from hearing calendar`);
  }
  assert.match(putnam, /existing rental community/);

  // action=view&id=N opens a blank search form; only the stored-row repair may mention it.
  for (const rel of [
    "src/routes/putnam-county-development-tracker.tsx",
    "src/lib/data/seed-projects.ts",
    "src/lib/data/seed-meta.ts",
  ]) {
    assert.doesNotMatch(readFileSync(join(root, rel), "utf8"), /action=view&id=/, rel);
  }

  const meta = readFileSync(join(root, "src/lib/data/seed-meta.ts"), "utf8");
  const ensure = readFileSync(join(root, "src/lib/data/ensure-seeded.server.ts"), "utf8");
  const newest = [...meta.matchAll(/createdAt: "([^"]+)"/g)].map((m) => m[1]).sort().at(-1);
  assert.equal(ensure.split(newest).length - 1, 3, "last_public_update should match newest item");
});

test("previews never sync the catalog into the shared production database", () => {
  const ensure = readFileSync(join(root, "src/lib/data/ensure-seeded.server.ts"), "utf8");
  const guard = ensure.search(
    /if \(dbSource === "neon" && process\.env\.VERCEL_ENV === "preview"\) \{[\s\S]{0,200}?> 0\) return true;/,
  );
  assert.ok(guard > 0, "preview guard missing");
  assert.ok(guard < ensure.indexOf("withDbLock(CATALOG_LOCK, seedCatalog)"), "guard must run before sync");
  assert.equal(ensure.split("seedCatalog").length - 1, 2, "nothing else may start the sync");
});

test("Davis Park copy describes the DEP letter, not a construction start", () => {
  for (const rel of [
    "src/lib/data/seed-projects.ts",
    "src/lib/data/seed-meta.ts",
    "src/lib/data/project-faqs.ts",
  ]) {
    const src = readFileSync(join(root, rel), "utf8");
    assert.doesNotMatch(src, /commencement/i, rel);
    assert.match(src, /June 14, 2026/, rel);
  }
});

test("about page documents freshness grades and Florida-only gate", () => {
  const about = readFileSync(join(root, "src/routes/about.tsx"), "utf8");
  assert.match(about, /FRESHNESS_STALE_DAYS/);
  assert.match(about, /quarantined/);
  assert.match(about, /putnam-county-development-tracker/);
});

test("VOICE_CARD_BY_SLUG pins curated digests in run-update", () => {
  const voice = readFileSync(join(root, "src/lib/data/voice-card-summaries.ts"), "utf8");
  assert.match(voice, /export const VOICE_CARD_BY_SLUG/);
  assert.match(voice, /gilbert-road-tract/);
  assert.match(voice, /alford-farms/);

  const run = readFileSync(join(root, "src/lib/automation/run-update.server.ts"), "utf8");
  assert.match(run, /VOICE_CARD_BY_SLUG/);
  assert.match(run, /Update: Gilbert Road large tract/);
  assert.doesNotMatch(run, /import \{ GILBERT_ROAD_LATEST_SUMMARY \}/);
});

test("search copy for the high-impression pages fits the space Google shows", () => {
  const pages = {
    ...PAGE_SEO,
    ...GUIDE_SEO,
    ...PROJECT_SEO,
    newConstruction: NEW_HOMES_SEO,
    collection: COLLECTION_SEO,
  };
  for (const [name, { title, description }] of Object.entries(pages)) {
    assert.ok(title.length >= 45 && title.length <= 60, `${name} title ${title.length}`);
    assert.ok(
      description.length >= 130 && description.length <= 155,
      `${name} description ${description.length}`,
    );
  }
  assert.ok(NEW_HOMES_SEO.description.includes(COLLECTION_HOMES[0].price));
  assert.ok(COLLECTION_SEO.title.includes(COLLECTION_HOMES[0].price));
  assert.ok(COLLECTION_SEO.description.includes(COLLECTION_HOMES[0].price));
  assert.ok(COLLECTION_SEO.description.includes(COLLECTION_CHECKED.replace("December", "Dec")));
  assert.ok(COLLECTION_BRIEF.includes(COLLECTION_HOMES[0].price));
  assert.ok(COLLECTION_BRIEF.includes(COLLECTION_HOMES.at(-1).price));
});

test("every page prints the current utility numbers from one place", () => {
  assert.equal(CLAY.outage, "1-855-939-3840");
  assert.equal(FPL.phone, "1-888-988-8249");
  for (const rel of [
    "src/lib/kits.ts",
    "src/lib/storm.ts",
    "src/lib/decode.server.ts",
    "src/lib/data/guides-catalog.ts",
    "src/lib/data/seed-extras.ts",
  ]) {
    const src = readFileSync(join(root, rel), "utf8");
    assert.match(src, /utility-contacts"/, rel);
    assert.doesNotMatch(src, /1-8\d\d-\d{3}-\d{4}|328-1432|4OUTAGE/, rel);
  }
  const guide = readFileSync(join(root, "src/routes/guide/$slug.tsx"), "utf8");
  assert.match(guide, /faqJsonLd\(\[\.\.\.UTILITY_FAQS\]\)/);
  assert.match(guide, /<UtilityFaq \/>/);
});

test("digest signup stays readable on the homepage and in the dark footer", () => {
  const css = readFileSync(join(root, "src/editorial.css"), "utf8");
  assert.doesNotMatch(
    css,
    /:where\([^)]*\) button \{\s*color: inherit/,
    "an unlayered colour rule beats the button component's own text colour",
  );
  const form = readFileSync(join(root, "src/components/leads/digest-signup-form.tsx"), "utf8");
  const cards = [...form.matchAll(/"border border-border bg-card [^"]*"/g)].map((m) => m[0]);
  assert.equal(cards.length, 3);
  assert.ok(cards.every((c) => c.includes("text-fg")));
});
