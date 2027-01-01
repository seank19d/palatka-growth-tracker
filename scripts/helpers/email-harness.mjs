/**
 * Runs the site's real email code against an in-memory Postgres and a fake Resend.
 * Import this before any "@/..." module.
 */
import { existsSync, readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { PGlite } from "@electric-sql/pglite";

const src = fileURLToPath(new URL("../../src/", import.meta.url));
const DB_STUB = `data:text/javascript,${encodeURIComponent(
  'export const dbSource = "pglite"; export const getSql = async () => globalThis.__emailTestSql;',
)}`;

registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "@/lib/db") return { url: DB_STUB, shortCircuit: true };
    if (!specifier.startsWith("@/")) return next(specifier, context);
    const base = src + specifier.slice(2);
    const file = [base, `${base}.ts`, `${base}.tsx`].find((f) => existsSync(f));
    return next(pathToFileURL(file ?? base).href, context);
  },
});

const json = (body, status = 200) => new Response(JSON.stringify(body), { status });

export async function createHarness() {
  const db = new PGlite();
  await db.exec(
    readFileSync(new URL("../../migrations/0007_digest.sql", import.meta.url), "utf8") +
      `create table projects (id serial primary key, slug text, name text);
       create table project_updates (
         id serial primary key, project_id int, title text, body text, kind text,
         source_label text, created_at timestamptz not null default now());
       create table file_alerts (
         id serial primary key, email text, project_slug text, source_path text,
         unsubscribed_at timestamptz);
       create table site_messages (
         id serial primary key, kind text, email text, name text, body text, source_path text);`,
  );
  const query = async (text, params = []) => (await db.query(text, params)).rows;
  const sql = (strings, ...values) =>
    query(
      strings.reduce((out, part, i) => out + `$${i}` + part),
      values,
    );
  sql.query = query;
  globalThis.__emailTestSql = sql;

  Object.assign(process.env, {
    RESEND_API_KEY: "re_test",
    ALERT_EMAIL: "owner@example.com",
    CRON_SECRET: "s3cret",
  });
  delete process.env.RESEND_DIGEST_FROM;

  /** Every email Resend accepted, one entry per recipient. */
  const outbox = [];
  const resend = {
    /** Return a Response or throw to fail a send; return nothing to accept it. */
    intercept: null,
  };
  globalThis.fetch = async (url, init) => {
    const path = new URL(url).pathname;
    if (path === "/domains") return json({ name: "restricted_api_key", message: "no" }, 401);
    const emails = [JSON.parse(init.body)].flat();
    const failure = resend.intercept?.({ path, emails, headers: init.headers });
    if (failure) return failure;
    outbox.push(...emails);
    const ids = emails.map((_, i) => ({ id: `re_${outbox.length}_${i}` }));
    return json(path.endsWith("/batch") ? { data: ids } : ids[0]);
  };

  return { db, query, outbox, resend, json };
}

/** Call a server route the way the site does. */
export async function callRoute(path, method, url, init = {}) {
  const { Route } = await import(`@/routes/api/${path}`);
  const request = new Request(new URL(url, "https://www.palatkahomesreport.com"), {
    method,
    ...init,
  });
  return Route.options.server.handlers[method]({ request });
}
