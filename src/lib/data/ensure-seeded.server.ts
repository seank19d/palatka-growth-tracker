import { dbSource, getSql, withDbLock, type Sql } from "@/lib/db";
import { SEED_GUIDES } from "./guides-catalog";
import {
  SEED_FAQS,
  SEED_MARKET,
  SEED_PRODUCTS,
  SEED_PROJECTS,
  SEED_SOURCES,
  SEED_UPDATES,
} from "./projects-catalog";
import { STORED_PROJECT_MILESTONES } from "./stored-milestones";
import { PROJECT_PINS } from "./project-pins";
import { VOICE_CARD_SUMMARIES } from "./voice-card-summaries";

const globalRef = globalThis as typeof globalThis & {
  __pgtSeedPromise__?: Promise<void>;
};

/** Any fixed number works, as long as nothing else in this database locks on it. */
const CATALOG_LOCK = 32177;

const SEED_COPY_WINS_SINCE = "2026-12-23T00:00:00.000Z";

export function ensureSeeded(): Promise<void> {
  globalRef.__pgtSeedPromise__ ??= seed()
    .then((done) => {
      // Another server is syncing. Serve what is stored and check again on the next request.
      if (!done) globalRef.__pgtSeedPromise__ = undefined;
    })
    .catch((err) => {
      globalRef.__pgtSeedPromise__ = undefined;
      throw err;
    });
  return globalRef.__pgtSeedPromise__;
}

/**
 * Two servers often start together after a deploy. Without the lock, both saw the same
 * missing rows and both inserted them.
 */
async function seed(): Promise<boolean> {
  // Vercel previews share the production database, so syncing here would publish unmerged copy.
  if (dbSource === "neon" && process.env.VERCEL_ENV === "preview") {
    const sql = await getSql();
    const rows = await sql<{ n: number }>`select count(*)::int as n from projects`;
    if ((rows[0]?.n ?? 0) > 0) return true;
  }
  return withDbLock(CATALOG_LOCK, seedCatalog);
}

async function seedCatalog(sql: Sql): Promise<void> {
  const existing = await sql<{ n: number }>`select count(*)::int as n from projects`;
  if ((existing[0]?.n ?? 0) > 0) {
    await syncMissingCatalog(sql);
    return;
  }

  for (const p of SEED_PROJECTS) {
    await sql.query(
      `insert into projects (
        slug, name, location_label, area, lat, lng, status, acres,
        lots_current, lots_rezoning, units_note, commercial_sqft, builder, developer,
        county_case, ordinance, sjrwmd_file, official_links, latest_summary, latest_summary_at,
        confidence, published, featured
      ) values (
        $1,$2,$3,$4,$5,$6,$7,$8,
        $9,$10,$11,$12,$13,$14,
        $15,$16,$17,$18,$19,$20,
        $21,$22,$23
      )`,
      [
        p.slug,
        p.name,
        p.locationLabel,
        p.area,
        p.lat,
        p.lng,
        p.status,
        p.acres,
        p.lotsCurrent,
        p.lotsRezoning,
        p.unitsNote,
        p.commercialSqft,
        p.builder,
        p.developer,
        p.countyCase,
        p.ordinance,
        p.sjrwmdFile,
        JSON.stringify(p.officialLinks),
        p.latestSummary,
        p.latestSummaryAt,
        p.confidence,
        p.published,
        p.featured,
      ],
    );
  }

  const idRows = await sql<{ id: number; slug: string }>`select id, slug from projects`;
  const idBySlug = new Map(idRows.map((r) => [r.slug, r.id]));

  for (const p of SEED_PROJECTS) {
    const projectId = idBySlug.get(p.slug);
    if (!projectId) continue;
    for (let i = 0; i < p.milestones.length; i++) {
      const m = p.milestones[i];
      await sql.query(
        `insert into project_milestones (
          project_id, occurred_on, title, body, source_url, source_label, sort_order
        ) values ($1,$2,$3,$4,$5,$6,$7)`,
        [projectId, m.occurredOn, m.title, m.body, m.sourceUrl ?? null, m.sourceLabel ?? null, i],
      );
    }
  }

  for (const u of SEED_UPDATES) {
    const projectId = u.projectSlug ? (idBySlug.get(u.projectSlug) ?? null) : null;
    await sql.query(
      `insert into project_updates (project_id, title, body, kind, source_label, created_at)
       values ($1,$2,$3,$4,$5,$6)`,
      [projectId, u.title, u.body, u.kind, u.sourceLabel, u.createdAt],
    );
  }

  for (const s of SEED_SOURCES) {
    await sql.query(`insert into sources (name, url, kind) values ($1,$2,$3)`, [
      s.name,
      s.url,
      s.kind,
    ]);
  }

  for (const g of SEED_GUIDES) await upsertGuide(sql, g);

  for (const f of SEED_FAQS) {
    await sql.query(
      `insert into faqs (question, answer, sort_order, generated) values ($1,$2,$3,false)`,
      [f.question, f.answer, f.sortOrder],
    );
  }

  for (const p of SEED_PRODUCTS) {
    await sql.query(
      `insert into affiliate_products (asin, title, category, blurb, search_query, sort_order)
       values ($1,$2,$3,$4,$5,$6)`,
      [p.asin, p.title, p.category, p.blurb, p.searchQuery, p.sortOrder],
    );
  }

  await syncMarket(sql);

  await sql.query(`insert into site_settings (key, value) values ($1,$2)`, [
    "last_public_update",
    "2027-01-01T14:02:00.000Z",
  ]);

  await sql.query(
    `insert into job_runs (job_name, started_at, finished_at, status, summary)
     values ($1,$2,$3,$4,$5)`,
    [
      "seed",
      "2026-08-01T12:00:00.000Z",
      "2026-08-01T12:00:00.000Z",
      "ok",
      "Initial public-record seed: Alford Farms, The Collection at Palatka, the resident guide, and a market snapshot.",
    ],
  );
}

/** The page date comes from the catalog, so a server restart never makes an old guide look new. */
async function upsertGuide(
  sql: Sql,
  g: (typeof SEED_GUIDES)[number],
) {
  await sql.query(
    `insert into guide_pages (
      slug, title, nav_label, excerpt, body, sort_order, last_refreshed_at, affiliate_category
    ) values ($1,$2,$3,$4,$5,$6,$7,$8)
    on conflict (slug) do update
    set title = excluded.title, nav_label = excluded.nav_label, excerpt = excluded.excerpt,
        body = excluded.body, sort_order = excluded.sort_order,
        last_refreshed_at = excluded.last_refreshed_at,
        affiliate_category = excluded.affiliate_category`,
    [
      g.slug,
      g.title,
      g.navLabel,
      g.excerpt,
      JSON.stringify(g.sections),
      g.sortOrder,
      g.updatedAt,
      g.affiliateCategory,
    ],
  );
}

/** One snapshot per date, so older ones stay as history and the newest is shown. */
async function syncMarket(sql: Sql) {
  const row = [
    SEED_MARKET.capturedOn,
    SEED_MARKET.medianSaleLow,
    SEED_MARKET.medianSaleHigh,
    SEED_MARKET.medianNote,
    SEED_MARKET.daysOnMarket,
    SEED_MARKET.sourceNote,
  ];
  const updated = await sql.query(
    `update market_snapshots
     set median_sale_low = $2, median_sale_high = $3, median_note = $4,
         days_on_market = $5, source_note = $6
     where captured_on = $1
     returning id`,
    row,
  );
  if (updated.length) return;
  await sql.query(
    `insert into market_snapshots (
      captured_on, median_sale_low, median_sale_high, median_note, days_on_market, source_note
    ) values ($1,$2,$3,$4,$5,$6)`,
    row,
  );
}

/** Remove repeats left by servers that synced at the same time, and by title rewrites. */
async function dropRepeatedRows(sql: Sql) {
  await sql.query(
    `delete from project_updates a
     using project_updates b
     where a.id < b.id
       and a.title = b.title
       and a.project_id is not distinct from b.project_id
       and a.created_at = b.created_at`,
  );
  await sql.query(
    `delete from project_milestones a
     using project_milestones b
     where a.id < b.id
       and a.project_id = b.project_id
       and a.occurred_on = b.occurred_on
       and a.title = b.title`,
  );
}

async function syncMissingCatalog(sql: Sql) {
  const have = await sql<{ slug: string }>`select slug from projects`;
  const slugs = new Set(have.map((r) => r.slug));
  for (const p of SEED_PROJECTS) {
    if (slugs.has(p.slug)) continue;
    await sql.query(
      `insert into projects (
        slug, name, location_label, area, lat, lng, status, acres,
        lots_current, lots_rezoning, units_note, commercial_sqft, builder, developer,
        county_case, ordinance, sjrwmd_file, official_links, latest_summary, latest_summary_at,
        confidence, published, featured
      ) values (
        $1,$2,$3,$4,$5,$6,$7,$8,
        $9,$10,$11,$12,$13,$14,
        $15,$16,$17,$18,$19,$20,
        $21,$22,$23
      )`,
      [
        p.slug,
        p.name,
        p.locationLabel,
        p.area,
        p.lat,
        p.lng,
        p.status,
        p.acres,
        p.lotsCurrent,
        p.lotsRezoning,
        p.unitsNote,
        p.commercialSqft,
        p.builder,
        p.developer,
        p.countyCase,
        p.ordinance,
        p.sjrwmdFile,
        JSON.stringify(p.officialLinks),
        p.latestSummary,
        p.latestSummaryAt,
        p.confidence,
        p.published,
        p.featured,
      ],
    );
    const idRows = await sql<{ id: number }>`select id from projects where slug = ${p.slug}`;
    const projectId = idRows[0]?.id;
    if (!projectId) continue;
    for (let i = 0; i < p.milestones.length; i++) {
      const m = p.milestones[i];
      await sql.query(
        `insert into project_milestones (
          project_id, occurred_on, title, body, source_url, source_label, sort_order
        ) values ($1,$2,$3,$4,$5,$6,$7)`,
        [projectId, m.occurredOn, m.title, m.body, m.sourceUrl ?? null, m.sourceLabel ?? null, i],
      );
    }
  }

  const idRows = await sql<{ id: number; slug: string }>`select id, slug from projects`;
  const idBySlug = new Map(idRows.map((r) => [r.slug, r.id]));

  const updateRows = await sql<{ title: string }>`select title from project_updates`;
  const titles = new Set(updateRows.map((r) => r.title));
  for (const u of SEED_UPDATES) {
    if (titles.has(u.title)) {
      // Draft copy from an unmerged preview may already be stored under this title.
      if (u.createdAt >= SEED_COPY_WINS_SINCE) {
        await sql.query(
          `update project_updates set body = $2, source_label = $3
           where title = $1 and (body is distinct from $2 or source_label is distinct from $3)`,
          [u.title, u.body, u.sourceLabel],
        );
      }
      continue;
    }
    const projectId = u.projectSlug ? (idBySlug.get(u.projectSlug) ?? null) : null;
    await sql.query(
      `insert into project_updates (project_id, title, body, kind, source_label, created_at)
       values ($1,$2,$3,$4,$5,$6)`,
      [projectId, u.title, u.body, u.kind, u.sourceLabel, u.createdAt],
    );
  }

  const faqRows = await sql<{ question: string }>`select question from faqs`;
  const questions = new Set(faqRows.map((r) => r.question));
  for (const f of SEED_FAQS) {
    if (questions.has(f.question)) {
      await sql.query(`update faqs set answer = $2, sort_order = $3 where question = $1`, [
        f.question,
        f.answer,
        f.sortOrder,
      ]);
      continue;
    }
    await sql.query(
      `insert into faqs (question, answer, sort_order, generated) values ($1,$2,$3,false)`,
      [f.question, f.answer, f.sortOrder],
    );
  }

  // Keep guide copy current, and add guides that are new to the catalog.
  for (const g of SEED_GUIDES) await upsertGuide(sql, g);

  await sql.query(
    `update projects
     set latest_summary = replace(latest_summary, 'this tracker', 'this report'),
         units_note = replace(units_note, 'this tracker', 'this report')
     where coalesce(latest_summary, '') like '%this tracker%'
        or coalesce(units_note, '') like '%this tracker%'`,
  );
  await sql.query(
    `update project_updates
     set body = replace(body, 'this tracker', 'this report')
     where body like '%this tracker%'`,
  );

  // Voice / catalog copy: pin human summaries so automation digests cannot re-bot them.
  // Stamp latest_summary_at from the matching seed project (never rewind to an older date).
  for (const row of VOICE_CARD_SUMMARIES) {
    const seedStamp =
      SEED_PROJECTS.find((p) => p.slug === row.slug)?.latestSummaryAt ?? row.checkedAt ?? null;
    await sql.query(
      `update projects
       set latest_summary = $2,
           latest_summary_at = case
             when $3::timestamptz is null then latest_summary_at
             else greatest(coalesce(latest_summary_at, $3::timestamptz), $3::timestamptz)
           end,
           units_note = coalesce($4, units_note),
           location_label = coalesce($5, location_label),
           status = coalesce($6, status),
           acres = coalesce($7, acres),
           lots_current = coalesce($8, lots_current),
           lots_rezoning = coalesce($9, lots_rezoning),
           builder = coalesce($10, builder),
           developer = coalesce($11, developer),
           county_case = coalesce($12, county_case),
           sjrwmd_file = coalesce($13, sjrwmd_file),
           confidence = coalesce($14, confidence),
           ordinance = coalesce($15, ordinance),
           updated_at = now()
       where slug = $1
         and (
           coalesce(latest_summary, '') is distinct from $2
           or ($4::text is not null and coalesce(units_note, '') is distinct from $4)
           or ($5::text is not null and coalesce(location_label, '') is distinct from $5)
           or ($6::text is not null and status is distinct from $6)
           or ($7::float8 is not null and acres is distinct from $7::float8)
           or ($8::int is not null and lots_current is distinct from $8::int)
           or ($9::int is not null and lots_rezoning is distinct from $9::int)
           or ($10::text is not null and coalesce(builder, '') is distinct from $10)
           or ($11::text is not null and coalesce(developer, '') is distinct from $11)
           or ($12::text is not null and coalesce(county_case, '') is distinct from $12)
           or ($13::text is not null and coalesce(sjrwmd_file, '') is distinct from $13)
           or ($14::text is not null and confidence is distinct from $14)
           or ($15::text is not null and coalesce(ordinance, '') is distinct from $15)
           or ($3::timestamptz is not null and (
             latest_summary_at is null or latest_summary_at < $3::timestamptz
           ))
         )`,
      [
        row.slug,
        row.latestSummary,
        seedStamp,
        row.unitsNote ?? null,
        row.locationLabel ?? null,
        row.status ?? null,
        row.acres ?? null,
        row.lotsCurrent ?? null,
        row.lotsRezoning ?? null,
        row.builder ?? null,
        row.developer ?? null,
        row.countyCase ?? null,
        row.sjrwmdFile ?? null,
        row.confidence ?? null,
        row.ordinance ?? null,
      ],
    );
  }

  for (const [slug, pin] of Object.entries(PROJECT_PINS)) {
    await sql.query(
      `update projects set lat = $2::float8, lng = $3::float8, updated_at = now()
       where slug = $1
         and (lat is distinct from $2::float8 or lng is distinct from $3::float8)`,
      [slug, pin.lat, pin.lng],
    );
  }

  // Keep seed milestones current for catalog projects (insert missing titles only).
  for (const p of SEED_PROJECTS) {
    const idRows = await sql<{ id: number }>`select id from projects where slug = ${p.slug}`;
    const projectId = idRows[0]?.id;
    if (!projectId) continue;
    // Refresh official links so dead Planning URLs and agenda deep links stay current.
    // The column is text: a jsonb cast would re-space it, so every restart would look like a change.
    await sql.query(
      `update projects
       set official_links = $2::text, updated_at = now()
       where id = $1
         and official_links is distinct from $2::text`,
      [projectId, JSON.stringify(p.officialLinks)],
    );
    const have = await sql<{ title: string }>`
      select title from project_milestones where project_id = ${projectId}
    `;
    const titles = new Set(have.map((r) => r.title));
    for (let i = 0; i < p.milestones.length; i++) {
      const m = p.milestones[i];
      if (titles.has(m.title)) continue;
      await sql.query(
        `insert into project_milestones (
          project_id, occurred_on, title, body, source_url, source_label, sort_order
        ) values ($1,$2,$3,$4,$5,$6,$7)`,
        [projectId, m.occurredOn, m.title, m.body, m.sourceUrl ?? null, m.sourceLabel ?? null, i],
      );
    }
  }

  await sql.query(
    `delete from project_milestones
     where title = 'Construction commencement notice filed'
       and project_id = (select id from projects where slug = 'davis-park')`,
  );
  // Stored before the catalog had better entries: a vaguer copy of the November 4 vote, and
  // a note that Alford Farms' permit was still open months after it was issued.
  await sql.query(
    `delete from project_milestones m
     using projects p
     where p.id = m.project_id
       and (p.slug, m.title) in (
         ('b-and-r-east-palatka-pud', 'Planning Commission recommends approval'),
         ('alford-farms', 'Permit review still active')
       )`,
  );

  // Quarantine every auto-generated watch page (WV Remington Place, TN Gradeview, etc.).
  // Human-curated concept/watch rows (east-river-road, gilbert) stay published.
  await sql.query(
    `update projects
     set published = false, updated_at = now()
     where published = true
       and (
         slug like 'watch-%'
         or location_label ilike '%auto-detected%'
         or location_label ilike '%quarantined%'
       )`,
  );

  // Gilbert is not a verified residential rezoning.
  await sql.query(
    `update projects
     set status = 'concept', confidence = 'watch', updated_at = now()
     where slug = 'gilbert-road-tract'
       and (status is distinct from 'concept' or confidence is distinct from 'watch')`,
  );

  // East River Road: rumored ~189 is not a confirmed lot count — clear both fields.
  await sql.query(
    `update projects
     set lots_current = null,
         lots_rezoning = null,
         status = 'concept',
         confidence = 'watch',
         updated_at = now()
     where slug = 'east-river-road'
       and (
         lots_current is not null
         or lots_rezoning is not null
         or status is distinct from 'concept'
         or confidence is distinct from 'watch'
       )`,
  );

  // PUD26-000006: keep PC-recommended 160 in lots_current; never store the 189
  // applicant-desire figure in lots_rezoning (that label implies entitlement).
  await sql.query(
    `update projects
     set lots_current = 160,
         lots_rezoning = null,
         updated_at = now()
     where slug = 'b-and-r-east-palatka-pud'
       and (lots_current is distinct from 160 or lots_rezoning is not null)`,
  );

  // PUD26-000003: draft staff maxima stay in copy only until final action.
  await sql.query(
    `update projects
     set lots_current = null,
         lots_rezoning = null,
         updated_at = now()
     where slug = 'fulwood-wright-east-river'
       and (lots_current is not null or lots_rezoning is not null)`,
  );

  // Collapse Gilbert digests + drop wrong-state What's New noise.
  await sql.query(
    `delete from project_updates
     where source_label = 'Automated digest'
       and (
         project_id in (select id from projects where slug = 'gilbert-road-tract')
         or body ilike '%charleston gazette%'
         or body ilike '%herald-dispatch%'
         or body ilike '%wsaz%'
         or body ilike '%wchs%'
         or body ilike '%remington place%'
         or body ilike '%winfield%'
         or body ilike '%gradeview%'
         or body ilike '%gainesboro%'
         or body ilike '%theucnow%'
         or body ilike '%west virginia%'
         or title ilike '%gradeview%'
         or title ilike '%remington%'
       )`,
  );

  for (const m of STORED_PROJECT_MILESTONES) {
    await sql.query(
      `insert into project_milestones (
         project_id, occurred_on, title, body, source_url, source_label, sort_order
       )
       select id, $2::date, $3, $4, $5, $6, 1 from projects p
       where slug = $1
         and not exists (
           select 1 from project_milestones m where m.project_id = p.id and m.title = $3
         )`,
      [m.slug, m.occurredOn, m.title, m.body, m.sourceUrl, m.sourceLabel],
    );
  }

  // Keep a single Gilbert Road What's New note (drop older duplicates).
  await sql.query(
    `delete from project_updates
     where project_id in (select id from projects where slug = 'gilbert-road-tract')
       and id not in (
         select max(id) from project_updates
         where project_id in (select id from projects where slug = 'gilbert-road-tract')
       )`,
  );
  // Also collapse the old bot title that used to stack on the homepage.
  await sql.query(`
    delete from project_updates
    where id in (
      select id from (
        select u.id,
               row_number() over (order by u.created_at desc) as rn
        from project_updates u
        join projects p on p.id = u.project_id
        where p.slug = 'gilbert-road-tract'
          and u.title = 'Update: Gilbert Road large tract'
      ) ranked
      where rn > 1
    )
  `);

  // Retire the agenda-only city note once the conditional-approval note exists.
  await sql.query(
    `delete from project_updates
     where title = 'City agenda: 503 E Harris St and 1273 Old Jacksonville Rd'
       and exists (
         select 1 from project_updates
         where title = 'City Commission: conditional annexation at Harris St & Old Jacksonville Rd'
       )`,
  );

  // East River Road is a corridor index for published PUD26 cases — drop pre-match rumor copy.
  await sql.query(
    `delete from project_updates
     where title = 'Second Horton site remains unconfirmed in county ordinances'`,
  );
  await sql.query(
    `delete from project_milestones
     where project_id in (select id from projects where slug = 'east-river-road')
       and (
         title ilike '%189-home%'
         or body ilike '%have not matched it to a published PUD%'
         or body ilike '%No ordinance number is attached in our file yet%'
       )`,
  );
  await sql.query(
    `update project_updates
     set body = $2
     where title = $1`,
    [
      "Planning Commission recommends PUD26-000006 (up to 160 homes)",
      "On November 4, 2026 the Putnam County Planning Commission recommended approval of PUD26-000006 for BNR Palatka LLC / D.R. Horton — a single-family subdivision of up to 160 homes on about 55.5 acres in East Palatka, converting a proposed manufactured-home park plan. Reported conditions include 5,000 sq ft / 50-foot minimum lots, a 160-unit cap, and turn lanes with Phase 1 infrastructure. BOCC makes the final call; this site has not confirmed an ordinance number yet. The East River Road corridor index points here and to PUD26-000003 — it is not a separate unmatched rumor file.",
    ],
  );
  await sql.query(
    `update projects
     set name = 'BNR / D.R. Horton East Palatka PUD', updated_at = now()
     where slug = 'b-and-r-east-palatka-pud'
       and name is distinct from 'BNR / D.R. Horton East Palatka PUD'`,
  );

  // Rewrite log-style What's New titles/bodies so public readers do not see
  // internal "round-N public-source pass" wording.
  const whatsNewRewrites: [string, string, string][] = [
    [
      "Dec 5 evening recheck: builders unchanged; PUD26 still awaiting BOCC",
      "Dec 5: Collection and Nobles steady; PUD26 still awaiting BOCC",
      "Century Complete still listed The Collection from $198,888 at 2706 Cecille Ave with Carr Street move-in inventory, and Nobles Crossing still showed the sold-out / new-releases banner with plans from about $304,990. No new Alford Farms plat or SJRWMD decision appeared after the September transfer/amenity permits. PUD26-000006 remained a Planning Commission recommendation without a confirmed BOCC ordinance.",
    ],
    [
      "Round-three Dec 5 pass: Collection/Nobles steady; PUD26 still no BOCC ordinance",
      "Dec 5: Collection still from $198,888; Dec 9 Planning notice appears",
      "The Collection still advertised from $198,888 at 2706 Cecille Ave with 1408 Carr St move-in inventory; Nobles Crossing still showed Sold Out / New Releases Coming Soon from about $304,990. No newer Alford Farms SJRWMD decision or recorded plat appeared after 224892-2 / 224892-3. PUD26-000006 remained a Nov 4 Planning Commission recommendation without a BOCC ordinance. A separate Dec 9 Planning Commission notice listed CPA26-000006 / CPA26-000007 / PUD26-000003 — different case numbers from PUD26-000006.",
    ],
    [
      "Round-four Dec 5 late pass: no new signed packets; Dec 22 BOCC still ahead",
      "Dec 5: City Dec 10 agenda posted; no signed annexation packets yet",
      "No independently opened mayor-signed ordinance packets for 503 E Harris St / 1273 Old Jacksonville Rd beyond the Nov 12 survey/signature-path update. The City Dec 10 CivicClerk agenda was posted before that meeting occurred. Putnam’s regular BOCC remained listed for Dec 22 with no confirmed ordinance for PUD26-000006. Collection still from $198,888 (1408 Carr St move-in); Nobles still Sold Out / New Releases from about $304,990.",
    ],
    [
      "Round-five Dec 6 pass: water agenda noted; builders and PUD26 unchanged",
      "Dec 6: Water agenda noted; builders and PUD26 unchanged",
      "Collection still from $198,888 at 2706 Cecille Ave with 1408 Carr St move-in inventory; Nobles Crossing still Sold Out / New Releases from about $304,990. No newer Alford Farms SJRWMD decision or recorded plat after 224892-2 / 224892-3. PUD26-000006 still lacked a BOCC ordinance. Dec 9 Planning notice listed CPA26-000006 / CPA26-000007 / PUD26-000003 separately from PUD26-000006. City Dec 10 water-capacity first reading was still ahead.",
    ],
    [
      "Round-six Dec 6 pass: Dec 8/9 packets published; builders steady",
      "Dec 6: Putnam posts Dec 8 BOCC and Dec 9 Planning packets",
      "Putnam’s file viewer published the Dec 8 BOCC agenda (PUD26-000006 first reading; Gilbert WWTP CPA/REZ) and the Dec 9 Planning Commission agenda (PUD26-000003 Fullwood Wright; CPA26-000006 River Villas / CPA26-000007 Pilothouse). Collection still from $198,888 with 1408 Carr St move-in; Nobles still Sold Out / New Releases from about $304,990. No newer Alford Farms SJRWMD decision or recorded plat. City Dec 10 water-capacity first reading remained upcoming.",
    ],
    [
      "Round-nine Dec 6 afternoon: no new packets; card/index accuracy fixes",
      "Dec 6: East River Road index tied to published PUD26 cases",
      "No newer Putnam Dec 8/9 packets, no Dec 22 agenda yet, and City Dec 10 still agenda-only for Ordinance 2026-47. Collection still from $198,888 with 1408 Carr St move-in; Nobles still Sold Out / New Releases. Directory cards now keep full builder names (no “D.R.” truncation), and the East River Road index no longer claims the corridor is unmatched to a PUD case.",
    ],
    [
      "Round-ten Dec 6 evening: still no new packets; hearing calendar clarity",
      "Dec 6: Hearing calendar names River Villas and Pilothouse",
      "Putnam Dec 8/9 packets and City Dec 10 Ord. 2026-47 materials were unchanged. Collection still from $198,888 with 1408 Carr St move-in; Nobles still Sold Out / New Releases; Alford SJRWMD still 224892-1/2/3. The hearing calendar now shows posted meeting times and names CPA26-000006 River Villas / CPA26-000007 Pilothouse; project File facts no longer leave empty grey grid cells.",
    ],
    [
      "Round-eleven Dec 6 night: no new packets; Nobles selling copy corrected",
      "Dec 6: Nobles copy notes sold-out banner; East Palatka FAQ names PUD26 cases",
      "Putnam still showed Dec 8 BOCC packets 6401/6400 and Dec 9 Planning packet 6399 — no Dec 22 agenda. City Dec 10 remained agenda/packet only for Ord. 2026-47. Collection still from $198,888 with 1408 Carr St move-in; Nobles still Sold Out / New Releases from about $304,990. Hub and kit copy no longer say Nobles is simply “listed as selling” while the builder page shows the sold-out banner; East Palatka FAQ names the published PUD26 cases.",
    ],
    [
      "Round-twelve Dec 6 night: agenda deep links; fix dead Planning URL",
      "Dec 6: Agenda packet deep links; Planning & Zoning URL fixed",
      "Hearing calendar and project Verify links now open the posted Putnam Dec 8/9 packets directly. The broken putnam-fl.gov/241/Planning-Zoning URL is replaced with the live Planning & Zoning department page. Builders and Alford SJRWMD IDs were unchanged at that check.",
    ],
    [
      "Dec 7 evening: CivicClerk Dec 10 files move to 2522/2523; Ord. 2026-47 unchanged",
      "Dec 7: CivicClerk Dec 10 files move to 2522/2523; Ord. 2026-47 still agenda-only",
      "City of Palatka CivicClerk event 1488 re-posted the Dec 10 agenda/packet again (files 2522/2523). Ordinance 2026-47 remained first reading on the agenda — same CMW_20261202 draft — before the meeting. The larger packet also adds FDEP sewer-grant Amendment No. 2 / Resolution 2026-R-204 wastewater rehab materials (not new-home inventory).",
    ],
    [
      "Gilbert Road CPA26/REZ26: WWTP expansion agenda — not residential selling",
      "Gilbert Road CPA26/REZ26: WWTP expansion — not residential selling",
      "At the Dec 8, 2026 Putnam BOCC meeting, commissioners transmitted large-scale plan amendment CPA26-000004 (draft Ordinance 2026-023) to the state and moved companion rezoning REZ26-000013 (draft Ordinance 2026-024) to a later hearing for about 220.97 acres at 135 Gilbert Road — Agriculture to Public Facilities / Public use, Heavy (P-2) to expand the county wastewater treatment plant beyond 500,000 gpd. That is a Type 4 community facility, not a residential PUD and not homes for sale. The treatment-plant project was not approved at that stage. This site keeps one Gilbert watch note — older duplicate digests are collapsed.",
    ],
    [
      "East River Road index now points to published PUD26 cases",
      "East River Road index now points to published PUD26 cases",
      "This page is a corridor index, not a separate entitlement. The Horton / Putnam County Blvd corridor matches published PUD26-000006 (BNR Palatka LLC / D.R. Horton agent; PC recommended 160 units; Dec 8 BOCC continued first reading under draft Ordinance 2026-022 to Jan 22, 2027). Separately, Dec 9 Planning Commission unanimously recommended denial of PUD26-000003 (Fullwood Wright) on about 175 acres along East River Road / Fulwood Road — advisory only; BOCC decides later. Open those project pages for case IDs — do not treat older rumor lot counts as entitlements here.",
    ],
  ];
  for (const [oldTitle, newTitle, body] of whatsNewRewrites) {
    await sql.query(
      `update project_updates
       set title = $2, body = $3
       where title = $1`,
      [oldTitle, newTitle, body],
    );
  }

  // Keep Dec 7 CivicClerk note body reader-facing even if title already matches.
  await sql.query(
    `update project_updates
     set body = $2
     where title = $1
       and body ilike '%public-source pass%'`,
    [
      "Dec 7: City re-posts Dec 10 packet for Ord. 2026-47 (still 1st reading)",
      "City of Palatka CivicClerk event 1488 re-posted the Dec 10 Commission agenda/packet (files 2519/2521, replacing 2517/2518). The Ordinance 2026-47 attachment is labeled Potable Water Permit Moratorium_CMW_20261202; agenda wording for the temporary potable-water capacity / connection pause was unchanged, and the meeting had not yet occurred — first reading on the agenda only, not an adopted ordinance.",
    ],
  );

  // The county viewer ignores action=view&id=N and shows a blank search form,
  // so point stored milestones at the agenda search that lists the packet.
  await sql.query(
    `update project_milestones
     set source_url = $2
     where source_url = $1`,
    [
      "https://apps.putnam-fl.com/bocc/putFileUploadViewer/main.php?action=view&id=6401",
      "https://apps.putnam-fl.com/bocc/putFileUploadViewer/main.php?request=SEARCHUPLOADS&step=search&year=2026&DocumentType=1&MeetingType=1&page=1",
    ],
  );

  // Update BNR Dec 8 milestone from "scheduled" to continuance outcome.
  await sql.query(
    `update project_milestones
     set title = $2, body = $3, source_label = $4, source_url = $5
     where title = $1`,
    [
      "BOCC first reading scheduled (Meeting 1 of 2)",
      "BOCC continues first reading to Jan 22, 2027",
      "Dec 8, 2026 BOCC left PUD26-000006 / draft Ordinance 2026-022 pending after Meeting 1 of 2 and voted to return Jan 22, 2027. Horton asked for up to 165 homes / 4,500 sq ft lots; no ordinance adopted.",
      "Palatka Daily News Dec 11, 2026",
      "https://www.palatkadailynews.com/articles/local-news/board-seeks-changes-before-2nd-hearing-about-east-palatka-subdivision/",
    ],
  );
  // The county retired this URL. Rows outside SEED_PROJECTS never get their links refreshed above.
  const planningUrls = [
    "https://www.putnam-fl.gov/241/Planning-Zoning",
    "https://www.putnam-fl.gov/departments/development-services/planning-and-zoning/",
  ];
  await sql.query(
    `update project_milestones set source_url = $2 where source_url = $1`,
    planningUrls,
  );
  await sql.query(
    `update projects
     set official_links = replace(official_links, $1, $2), updated_at = now()
     where position($1 in official_links) > 0`,
    planningUrls,
  );

  await sql.query(
    `update project_milestones
     set title = $2, body = $3, source_label = $4, source_url = $5
     where title = $1`,
    [
      "Planning Commission hearing scheduled",
      "Planning Commission recommends denial",
      "Dec 9, 2026 Planning Commission unanimously recommended denial of PUD26-000003 for Fullwood Wright Properties, LLC — about 175 acres on East River Road / Fulwood Road. Advisory only; BOCC decides. CPA26-000006 / CPA26-000007 deferred to Jan 13.",
      "Citizen Portal (Dec 9 meeting record)",
      "https://citizenportal.ai/articles/12830064/florida/putnam-county/putnam-planning-commission-recommends-denial-of-540-home-subdivision-plan",
    ],
  );

  await sql.query(
    `update site_settings
     set value = '2027-01-01T14:02:00.000Z'
     where key = 'last_public_update'
       and (value is null or value < '2027-01-01T14:02:00.000Z')`,
  );

  // Retire automated digests that rehash the Dec 11 Daily News story already
  // logged in curated What's New, and detach any remaining auto digests from
  // quarantined watch-* / unpublished projects (avoids /developments/watch-* 404s).
  await sql.query(
    `delete from project_updates
     where source_label = $1
       and (
         title ilike '%board seeks changes before 2nd hearing%'
         or body ilike '%board seeks changes before 2nd hearing%'
       )`,
    ["Automated digest"],
  );
  await sql.query(
    `update project_updates u
     set project_id = null,
         title = case
           when u.title like 'Update: %' then 'From Palatka housing sources'
           else u.title
         end
     from projects p
     where u.project_id = p.id
       and u.source_label = $1
       and (p.slug like 'watch-%' or p.published = false)`,
    ["Automated digest"],
  );

  await syncMarket(sql);
  await dropRepeatedRows(sql);
  await syncSources(sql);
  await syncProducts(sql);
}

async function syncProducts(sql: Sql) {
  const have = await sql<{ title: string }>`select title from affiliate_products`;
  const titles = new Set(have.map((r) => r.title));
  for (const p of SEED_PRODUCTS) {
    if (titles.has(p.title)) {
      await sql.query(
        `update affiliate_products
         set asin = $2, category = $3, blurb = $4, search_query = $5, sort_order = $6
         where title = $1`,
        [p.title, p.asin, p.category, p.blurb, p.searchQuery, p.sortOrder],
      );
      continue;
    }
    await sql.query(
      `insert into affiliate_products (asin, title, category, blurb, search_query, sort_order)
       values ($1,$2,$3,$4,$5,$6)`,
      [p.asin, p.title, p.category, p.blurb, p.searchQuery, p.sortOrder],
    );
  }
  // Associates rules: never leave last-known / seeded prices on the shelf when
  // Creators API has not refreshed them recently. UI falls back to check-price CTA.
  await sql.query(
    `update affiliate_products
     set price_label = null
     where price_label is not null
       and (
         last_synced_at is null
         or last_synced_at < now() - interval '24 hours'
       )`,
  );
}

async function syncSources(sql: Sql) {
  const have = await sql<{ id: number; name: string; url: string; kind: string; enabled: boolean }>`
    select id, name, url, kind, enabled from sources
  `;
  const byName = new Map(have.map((r) => [r.name, r]));
  const seedNames = new Set(SEED_SOURCES.map((s) => s.name));
  for (const s of SEED_SOURCES) {
    const row = byName.get(s.name);
    if (!row) {
      await sql.query(`insert into sources (name, url, kind, enabled) values ($1,$2,$3,true)`, [
        s.name,
        s.url,
        s.kind,
      ]);
      continue;
    }
    if (row.url !== s.url || row.kind !== s.kind || !row.enabled) {
      await sql.query(
        `update sources set url = $2, kind = $3, last_error = null, enabled = true where id = $1`,
        [row.id, s.url, s.kind],
      );
    }
  }
  // Retire removed seed rows (e.g. old per-topic Google News feeds) so they stop fetching.
  for (const row of have) {
    if (!seedNames.has(row.name) && row.enabled) {
      await sql.query(`update sources set enabled = false where id = $1`, [row.id]);
    }
  }
}

export async function syncAffiliateProducts() {
  const sql = await getSql();
  await syncProducts(sql);
}
