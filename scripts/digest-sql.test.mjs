import assert from "node:assert/strict";
import { test } from "node:test";
import { PGlite } from "@electric-sql/pglite";

/**
 * Reproduce the production Resend alert:
 *   syntax error at or near "digest"
 * caused by interpolating AUTO_LABEL into sql.query() as a plain string.
 */
test("unquoted Automated digest in DELETE is invalid SQL", async () => {
  const db = new PGlite();
  await db.exec(`
    create table project_updates (
      id serial primary key,
      source_label text,
      body text,
      title text
    );
  `);

  const autoLabel = "Automated digest";
  const broken = `delete from project_updates
       where source_label = ${autoLabel}
         and body ilike '%west virginia%'`;

  await assert.rejects(
    () => db.query(broken),
    (err) => {
      assert.match(String(err?.message ?? err), /digest/i);
      return true;
    },
  );

  await db.query(
    `delete from project_updates
     where source_label = $1
       and body ilike '%west virginia%'`,
    [autoLabel],
  );

  await db.close();
});
