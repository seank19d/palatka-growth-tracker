# Palatka Homes Report

Independent public report on planned and active housing in **Palatka**, **East Palatka**, and **Putnam County, Florida** — plus a practical living guide for people moving here.

**Live:** [palatkahomesreport.com](https://www.palatkahomesreport.com)

No renderings-as-promises. Status is based on public records (rezoning, plats, permits) and attributed news.

## What’s on the site

- **Developments** — Alford Farms, Trailway, and other pipeline communities with status, maps, and source links
- **Living guide** — climate, insurance, schools, flooding, and moving-to-Palatka notes
- **What’s new** — dated updates as county and news sources change
- **Admin** — signed-in refresh of public sources (optional)

## Stack

React 19, TanStack Start, Vite, Tailwind v4. Postgres via Neon when `DATABASE_URL` is set; otherwise an embedded PGLite database (seeded from the catalogs in `src/lib/data`).

## Deploy

This repo is linked to Vercel. Pushes to `main` auto-deploy. Custom domain: **palatkahomesreport.com** (www is primary; apex redirects).

Set these in the Vercel project if you want persistence, cron, and sign-in:

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Recommended in production | Neon (or other Postgres). Without it, each serverless instance uses ephemeral PGLite. |
| `CRON_SECRET` | Required for cron | Bearer token for `GET /api/cron/update` (once daily, see `vercel.json`). Route returns 401 if unset. |
| `AMAZON_ASSOCIATE_TAG` | For monetization | Appended to affiliate product URLs. |
| `ADMIN_EMAILS` | Recommended | Comma-separated emails allowed on `/admin`. If unset, any signed-in user can open it. |
| `XAI_API_KEY` | Optional | Grok summaries of new source items. |
| `RESEND_API_KEY` / `ALERT_EMAIL` | For form + scrape alerts | Email tip/file-alert submissions and scrape failures. Set `ALERT_EMAIL` to your inbox (e.g. seank19d@gmail.com). |
| `RESEND_DIGEST_FROM` | Optional | From address for every email the site sends. Default `Palatka Homes Report <digest@palatkahomesreport.com>`. The domain must be verified in the Resend account that owns `RESEND_API_KEY`; a sending-only key is fine. |
| `VITE_PLAUSIBLE_DOMAIN` | Optional | Plausible analytics. |
| `VITE_SOVRN_API_KEY` | Optional | Sovrn Commerce (vglnk) public client key. Built-in fallback is the live campaign key. |

Sign-in (Google / X) works when the host injects Better Auth + Grok auth broker credentials. Public pages do not require it.

## Local

```bash
npm install
npm run dev
```

Schema and seed load automatically into PGLite. `npm run build` must succeed before a Vercel deploy.

## Cron

`vercel.json` registers two jobs. On the Hobby plan each one starts at some point within its hour:

```
0 12 * * *  →  /api/cron/update   (daily)
0 13 * * 5  →  /api/cron/digest   (Fridays)
```

The job writes What’s New when Palatka-area housing sources move. On **Fridays from 12:00 UTC** it also sends the weekly housing digest. The Friday job runs the digest again, and only reaches confirmed readers who have not had that week's email. A public page load will kick the daily job if the last run started more than 26 hours ago. GitHub Actions is a backup only if `CRON_SECRET` is set on the repo.

### Weekly digest

- Signup UI on home, What’s New, and the footer → double opt-in confirm email → Friday **news-only** digest from the past 7 days of reader-facing What’s New (no Amazon / affiliate / product links).
- One-click unsubscribe (`List-Unsubscribe` + `List-Unsubscribe-Post`) plus a short “you signed up…” footer.
- Admin preview / test send: `GET|POST /api/internal/digest-preview` with `Authorization: Bearer $CRON_SECRET`.
- Each run logs `[digest] weekly result` with the number of people sent to.
