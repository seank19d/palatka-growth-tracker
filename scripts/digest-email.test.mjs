import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildDigestItems,
  digestSubject,
  isReaderFacingDigestItem,
  renderDigestHtml,
  renderDigestText,
} from "../src/lib/digest/build.ts";
import { digestWeekKey } from "../src/lib/digest/tokens.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

test("digestWeekKey is stable ISO week format", () => {
  assert.match(digestWeekKey(new Date("2026-12-14T12:00:00Z")), /^2026-W\d{2}$/);
});

test("isReaderFacingDigestItem rejects internal log voice", () => {
  assert.equal(
    isReaderFacingDigestItem(
      "Evening Dec 7 public-source pass",
      "Round-fourteen public-source pass found nothing.",
    ),
    false,
  );
  assert.equal(
    isReaderFacingDigestItem(
      "Dec 8 BOCC: East Palatka Horton PUD continued to Jan 22, 2027",
      "Commissioners continued the hearing after questions on turn lanes and lot size. No ordinance was adopted.",
    ),
    true,
  );
});

test("buildDigestItems maps project links and drops log rows", () => {
  const items = buildDigestItems([
    {
      id: 1,
      title: "Round-nine public-source pass",
      body: "Evening recheck found nothing new in the packets.",
      created_at: "2026-12-06T14:00:00.000Z",
      source_label: "ops",
      project_slug: null,
      project_name: null,
    },
    {
      id: 2,
      title: "Dec 10 City: Ord. 2026-47 water-capacity pause advances on first reading",
      body: "The Palatka City Commission approved Ordinance 2026-47 on first reading. Second reading is expected after the new year.",
      created_at: "2026-12-10T23:30:00.000Z",
      source_label: "Citizen Portal",
      project_slug: null,
      project_name: null,
    },
  ]);
  assert.equal(items.length, 1);
  assert.match(items[0].href, /whats-new/);
  assert.match(digestSubject(items, "2026-W51"), /Palatka housing this week/);
});

test("renderDigestHtml is news-only: unsubscribe + signup reason, no Amazon/affiliate", () => {
  const items = buildDigestItems([
    {
      id: 3,
      title: "Dec 8 BOCC: East Palatka Horton PUD continued to Jan 22, 2027",
      body: "Commissioners continued PUD26-000006 to January 22, 2027. No ordinance was adopted and there is no recorded plat.",
      created_at: "2026-12-11T18:00:00.000Z",
      source_label: "Palatka Daily News",
      project_slug: "b-and-r-east-palatka-pud",
      project_name: "BNR / D.R. Horton East Palatka PUD",
    },
  ]);
  const html = renderDigestHtml({
    items,
    weekLabel: "2026-W51",
    unsubscribeUrl: "https://www.palatkahomesreport.com/digest/unsubscribe?token=abc",
  });
  assert.match(html, /Unsubscribe/);
  assert.match(
    html,
    /You signed up for the Palatka Homes Report weekly digest at/,
  );
  assert.match(html, /palatkahomesreport\.com/);
  assert.doesNotMatch(html, /amazon\.com/i);
  assert.doesNotMatch(html, /amzn\.to/i);
  assert.doesNotMatch(html, /\/house\b/);
  assert.doesNotMatch(html, /affiliate/i);
  assert.doesNotMatch(html, /Associate/i);
  assert.doesNotMatch(html, /\$\d/);
  assert.doesNotMatch(html, /mailing address|Example St|DIGEST_MAILING/i);

  const text = renderDigestText({
    items,
    weekLabel: "2026-W51",
    unsubscribeUrl: "https://www.palatkahomesreport.com/digest/unsubscribe?token=abc",
  });
  assert.match(text, /Unsubscribe:/);
  assert.match(
    text,
    /You signed up for the Palatka Homes Report weekly digest at palatkahomesreport\.com/,
  );
  assert.doesNotMatch(text, /amazon\.com/i);
  assert.doesNotMatch(text, /affiliate/i);
  assert.doesNotMatch(text, /\/house\b/);
});

test("signup / confirm / unsubscribe routes and migration exist", () => {
  const mig = readFileSync(join(root, "migrations/0007_digest.sql"), "utf8");
  assert.match(mig, /digest_subscribers/);
  assert.match(mig, /digest_sends/);
  assert.match(mig, /digest_send_recipients/);

  const sub = readFileSync(join(root, "src/lib/digest/subscribers.server.ts"), "utf8");
  assert.match(sub, /honeypot/);
  assert.match(sub, /RATE_MAX_PER_IP/);
  assert.match(sub, /confirmDigest/);
  assert.match(sub, /unsubscribeDigest/);

  const send = readFileSync(join(root, "src/lib/digest/send.server.ts"), "utf8");
  assert.doesNotMatch(send, /DIGEST_MAILING_ADDRESS/);
  assert.doesNotMatch(send, /mailingAddress/);
  assert.doesNotMatch(send, /includeKitLink/);
  assert.match(send, /List-Unsubscribe-Post/);
  assert.match(send, /domain_unverified/);
  assert.match(send, /sendResendBatch/);

  const build = readFileSync(join(root, "src/lib/digest/build.ts"), "utf8");
  assert.match(build, /stripAffiliateUrls/);
  assert.doesNotMatch(build, /includeKitLink|mailingAddress/);
  assert.doesNotMatch(build, /Browse home essentials|Moving soon\?/);

  assert.ok(readFileSync(join(root, "src/routes/api/digest/subscribe.ts"), "utf8"));
  assert.ok(readFileSync(join(root, "src/routes/digest/confirm.tsx"), "utf8"));
  assert.ok(readFileSync(join(root, "src/routes/digest/unsubscribe.tsx"), "utf8"));
  assert.ok(readFileSync(join(root, "src/routes/api/cron/digest.ts"), "utf8"));
  assert.ok(readFileSync(join(root, "src/routes/api/internal/digest-preview.ts"), "utf8"));

  const form = readFileSync(join(root, "src/components/leads/digest-signup-form.tsx"), "utf8");
  assert.match(form, /Get the weekly Palatka housing digest/);

  const footer = readFileSync(join(root, "src/components/layout/site-footer.tsx"), "utf8");
  assert.match(footer, /DigestSignupForm/);
  const home = readFileSync(join(root, "src/components/home/editorial-home.tsx"), "utf8");
  assert.match(home, /DigestSignupForm/);
  const whats = readFileSync(join(root, "src/routes/whats-new.tsx"), "utf8");
  assert.match(whats, /DigestSignupForm/);
});

test("daily cron piggybacks Friday digest; dedicated digest cron remains", () => {
  const update = readFileSync(join(root, "src/routes/api/cron/update.ts"), "utf8");
  assert.match(update, /isFridayUtc/);
  assert.match(update, /sendWeeklyDigest/);
  const vercel = readFileSync(join(root, "vercel.json"), "utf8");
  assert.match(vercel, /\/api\/cron\/update/);
});
