import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  confirmFailureMessage,
  describeResendFailure,
  digestFromAddress,
  resendDomainStatus,
  sendResendBatch,
  sendResendEmail,
} from "../src/lib/digest/resend.server.ts";

const src = join(dirname(fileURLToPath(import.meta.url)), "../src");
const DEFAULT = "Palatka Homes Report <digest@palatkahomesreport.com>";
const realFetch = globalThis.fetch;
const KEYS = ["RESEND_API_KEY", "RESEND_DIGEST_FROM", "RESEND_FROM"];
const saved = Object.fromEntries(KEYS.map((k) => [k, process.env[k]]));
const json = (body, status = 200) => new Response(JSON.stringify(body), { status });

/** Acts like Resend with a sending-only key: it can send, but cannot read domains. */
let calls;
beforeEach(() => {
  for (const k of KEYS) delete process.env[k];
  process.env.RESEND_API_KEY = "re_test";
  calls = [];
  globalThis.fetch = async (url, init) => {
    calls.push({ url, body: init?.body ? JSON.parse(init.body) : null });
    if (String(url).endsWith("/domains")) {
      return json(
        { name: "restricted_api_key", message: "This API key is restricted to only send emails" },
        401,
      );
    }
    return json(String(url).endsWith("/batch") ? { data: [{ id: "b1" }] } : { id: "e1" });
  };
});
afterEach(() => {
  globalThis.fetch = realFetch;
  for (const k of KEYS) {
    if (saved[k] === undefined) delete process.env[k];
    else process.env[k] = saved[k];
  }
});

const mail = { to: "reader@example.com", subject: "Confirm", text: "Hi" };

test("a sending-only key still sends from palatkahomesreport.com", async () => {
  assert.deepEqual(await sendResendEmail(mail), { ok: true, id: "e1" });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].body.from, DEFAULT);
  assert.deepEqual(calls[0].body.to, ["reader@example.com"]);

  const batch = [{ to: ["reader@example.com"], subject: "s", html: "h", text: "t" }];
  assert.deepEqual(await sendResendBatch(batch), { ok: true, ids: ["b1"] });
  assert.equal(calls[1].body[0].from, DEFAULT);
});

test("RESEND_DIGEST_FROM wins, and the Resend test domain is never used", () => {
  process.env.RESEND_DIGEST_FROM = " News <news@palatkahomesreport.com> ";
  assert.equal(digestFromAddress(), "News <news@palatkahomesreport.com>");
  process.env.RESEND_DIGEST_FROM = "Palatka Homes Report <onboarding@resend.dev>";
  assert.equal(digestFromAddress(), DEFAULT);
  delete process.env.RESEND_DIGEST_FROM;
  process.env.RESEND_FROM = "Old <onboarding@resend.dev>";
  assert.equal(digestFromAddress(), DEFAULT);
});

test("a domain lookup the key cannot make is unknown, not unverified", async () => {
  assert.equal((await resendDomainStatus()).verified, null);
  globalThis.fetch = async () =>
    json({ data: [{ name: "palatkahomesreport.com", status: "pending" }] });
  assert.equal((await resendDomainStatus()).verified, false);
});

test("failures keep Resend's error class for the log and tell the reader the truth", async () => {
  const fail = async (name, status) => {
    globalThis.fetch = async () => json({ name, message: "details" }, status);
    return sendResendEmail(mail);
  };
  const setup = await fail("validation_error", 403);
  assert.equal(describeResendFailure(setup), "[validation_error 403] details");
  assert.match(confirmFailureMessage(setup), /our email setup, not your address/);
  const busy = await fail("rate_limit_exceeded", 429);
  assert.match(confirmFailureMessage(busy), /Try again in a few minutes/);
  const rejected = await fail("validation_error", 422);
  assert.match(confirmFailureMessage(rejected), /Check the address/);
  const badFrom = await fail("invalid_from_address", 422);
  assert.match(confirmFailureMessage(badFrom), /our email setup/);

  globalThis.fetch = async () => {
    throw new Error("socket closed");
  };
  const down = await sendResendEmail(mail);
  assert.equal(describeResendFailure(down), "[network_error] socket closed");
  assert.match(confirmFailureMessage(down), /Try again in a few minutes/);
});

test("only resend.server.ts talks to Resend", () => {
  const files = readdirSync(src, { recursive: true }).filter((f) => /\.(ts|tsx|mjs)$/.test(f));
  for (const f of files) {
    const text = readFileSync(join(src, f), "utf8");
    assert.doesNotMatch(text, /@resend\.dev/, f);
    if (!f.endsWith("resend.server.ts")) assert.doesNotMatch(text, /api\.resend\.com/, f);
  }
});
