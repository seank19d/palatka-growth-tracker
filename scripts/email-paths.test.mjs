import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { callRoute, createHarness } from "./helpers/email-harness.mjs";

const SITE = "https://www.palatkahomesreport.com";
const FROM = "Palatka Homes Report <digest@palatkahomesreport.com>";
const { confirmDigest, unsubscribeDigest } = await import("@/lib/digest/subscribers.server");
const { isDigestTime, sendWeeklyDigest } = await import("@/lib/digest/send.server");

let h;
beforeEach(async () => {
  h = await createHarness();
  await h.query(
    `insert into project_updates (title, body, kind, source_label)
     values ('City sets a hearing', 'The City set a public hearing on new water connections.', 'whats_new', 'City')`,
  );
});

let n = 0;
const signUp = (email) =>
  callRoute("digest/subscribe", "POST", "/api/digest/subscribe", {
    headers: { "content-type": "application/json", "x-forwarded-for": `10.0.0.${(n += 1)}` },
    body: JSON.stringify({ email }),
  });
const addReader = (email, status = "confirmed") =>
  h.query(`insert into digest_subscribers (email, status, unsubscribe_token) values ($1, $2, $3)`, [
    email,
    status,
    `unsubscribe-token-${email.split("@")[0]}`,
  ]);
const statusOf = async (email) =>
  (await h.query(`select status from digest_subscribers where email = $1`, [email]))[0]?.status;
const received = () => h.outbox.map((m) => m.to[0]).sort();
const linkIn = (mail, page) =>
  new URL(mail.text.match(new RegExp(`${SITE}/digest/${page}\\?token=[\\w-]+`))[0]);

test("signup emails a confirm link, and the link confirms on every visit", async () => {
  const res = await signUp("one@example.com");
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true, alreadyConfirmed: false });
  const [mail] = h.outbox;
  assert.equal(mail.from, FROM);
  assert.deepEqual(mail.to, ["one@example.com"]);
  assert.equal(await statusOf("one@example.com"), "pending");

  const token = linkIn(mail, "confirm").searchParams.get("token");
  assert.equal(token.length, 32);
  assert.ok(mail.html.includes(linkIn(mail, "confirm").href));
  for (let visit = 0; visit < 2; visit += 1) {
    assert.deepEqual(await confirmDigest(token), { ok: true, email: "one@example.com" });
  }
  assert.equal(await statusOf("one@example.com"), "confirmed");
  assert.equal((await confirmDigest("not-a-real-token-000000")).ok, false);
});

test("signing up again before confirming keeps the first link working", async () => {
  await signUp("two@example.com");
  await signUp("two@example.com");
  const [first, second] = h.outbox.map((m) => linkIn(m, "confirm").href);
  assert.equal(first, second);
});

test("a refused confirmation email returns 400 with an accurate reason", async () => {
  h.resend.intercept = () => h.json({ name: "validation_error", message: "no" }, 403);
  const res = await signUp("three@example.com");
  assert.equal(res.status, 400);
  assert.match((await res.json()).error, /our email setup, not your address/);
});

test("the digest goes to confirmed readers only, once each", async () => {
  await addReader("a@example.com");
  await addReader("b@example.com");
  await addReader("waiting@example.com", "pending");
  await addReader("left@example.com", "unsubscribed");

  const first = await sendWeeklyDigest();
  assert.equal(first.ok, true);
  assert.equal(first.recipientCount, 2);
  assert.deepEqual(received(), ["a@example.com", "b@example.com"]);
  assert.equal(h.outbox[0].from, FROM);

  const again = await sendWeeklyDigest();
  assert.equal(again.reason, "already_sent");
  assert.equal(h.outbox.length, 2);
});

test("overlapping digest runs never send anyone two copies", async () => {
  for (const x of ["a", "b", "c"]) await addReader(`${x}@example.com`);
  await Promise.all([sendWeeklyDigest(), sendWeeklyDigest(), sendWeeklyDigest()]);
  assert.deepEqual(received(), ["a@example.com", "b@example.com", "c@example.com"]);
});

test("a later run reaches readers the first one missed", async () => {
  assert.equal((await sendWeeklyDigest()).reason, "no_recipients");
  await addReader("a@example.com");
  h.resend.intercept = () => h.json({ name: "validation_error", message: "no" }, 403);
  const refused = await sendWeeklyDigest();
  assert.equal(refused.ok, false);
  assert.match(refused.error, /validation_error 403/);

  h.resend.intercept = null;
  await addReader("late@example.com");
  assert.equal((await sendWeeklyDigest()).recipientCount, 2);
  assert.deepEqual(received(), ["a@example.com", "late@example.com"]);
});

test("a week an older build recorded as skipped can still be sent", async () => {
  const { digestWeekKey } = await import("@/lib/digest/tokens");
  await h.query(
    `insert into digest_sends (week_key, subject, skipped_reason) values ($1, 'x', 'no_recipients')`,
    [digestWeekKey()],
  );
  await addReader("a@example.com");
  assert.equal((await sendWeeklyDigest()).recipientCount, 1);
});

test("one bad address does not stop the others", async () => {
  for (const x of ["a", "bad", "c"]) await addReader(`${x}@example.com`);
  h.resend.intercept = ({ emails }) =>
    emails.some((m) => m.to[0].startsWith("bad")) &&
    h.json({ name: "validation_error", message: "invalid to" }, 422);
  const result = await sendWeeklyDigest();
  assert.equal(result.ok, false);
  assert.equal(result.recipientCount, 2);
  assert.deepEqual(received(), ["a@example.com", "c@example.com"]);
});

test("when Resend never answers, the retry reuses its key and nobody is sent a second copy", async () => {
  await addReader("a@example.com");
  const keys = [];
  h.resend.intercept = ({ headers }) => {
    keys.push(headers["Idempotency-Key"]);
    throw new Error("socket closed");
  };
  assert.equal((await sendWeeklyDigest()).ok, false);
  assert.equal(keys.length, 2);
  assert.ok(keys[0]);
  assert.equal(keys[0], keys[1]);

  h.resend.intercept = null;
  assert.equal((await sendWeeklyDigest()).reason, "already_sent");
  assert.equal(h.outbox.length, 0);
});

test("the digest's unsubscribe link and one-click header both work", async () => {
  await addReader("page@example.com");
  await addReader("click@example.com");
  await sendWeeklyDigest();
  const mailTo = (email) => h.outbox.find((m) => m.to[0] === email);

  const page = linkIn(mailTo("page@example.com"), "unsubscribe");
  for (let visit = 0; visit < 2; visit += 1) {
    assert.equal((await unsubscribeDigest(page.searchParams.get("token"))).ok, true);
  }
  assert.equal(await statusOf("page@example.com"), "unsubscribed");

  const { headers } = mailTo("click@example.com");
  assert.equal(headers["List-Unsubscribe-Post"], "List-Unsubscribe=One-Click");
  const url = headers["List-Unsubscribe"].slice(1, -1);
  assert.ok(url.startsWith(`${SITE}/api/digest/unsubscribe?token=`));
  const res = await callRoute("digest/unsubscribe", "POST", url, {
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: "List-Unsubscribe=One-Click",
  });
  assert.equal(res.status, 200);
  assert.equal(await statusOf("click@example.com"), "unsubscribed");
  assert.equal((await sendWeeklyDigest()).reason, "no_recipients");
});

test("the digest cron needs the secret, then sends", async () => {
  await addReader("a@example.com");
  const call = (authorization) =>
    callRoute("cron/digest", "GET", "/api/cron/digest", { headers: { authorization } });
  assert.equal((await call("Bearer wrong")).status, 401);
  assert.equal(h.outbox.length, 0);
  const res = await call("Bearer s3cret");
  assert.equal(res.status, 200);
  assert.equal((await res.json()).recipientCount, 1);
});

test("the daily job sends the digest on Fridays from 7 a.m. Eastern, not overnight", () => {
  assert.equal(isDigestTime(new Date("2027-01-01T07:09:56Z")), false);
  assert.equal(isDigestTime(new Date("2027-01-01T12:00:00Z")), true);
  assert.equal(isDigestTime(new Date("2027-01-01T12:59:00Z")), true);
  assert.equal(isDigestTime(new Date("2027-01-02T12:00:00Z")), false);
});

test("tips and file alerts email the owner from the site's own domain", async () => {
  const post = (path, body) =>
    callRoute(path, "POST", `/api/${path}`, {
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
  const tip = await post("tips", {
    body: "A long enough tip about a new road.",
    email: "t@example.com",
  });
  assert.equal(tip.status, 200);
  const alert = await post("alerts", { email: "t@example.com", projectSlug: "alford-farms" });
  assert.equal(alert.status, 200);
  assert.equal(h.outbox.length, 2);
  for (const mail of h.outbox) {
    assert.equal(mail.from, FROM);
    assert.deepEqual(mail.to, ["owner@example.com"]);
  }
});
