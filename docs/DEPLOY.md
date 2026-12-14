# Deploy

This app is TanStack Start (Vite) on Vercel with Postgres (Neon). The live preview uses an embedded PGLite database so it runs without credentials.

GitHub repo `seank19d/palatka-growth-tracker` is linked to the Vercel project **palatka-growth**. Pushes to `main` auto-deploy.

## Platform injects

- `DATABASE_URL` — Neon Postgres. Migrations in `migrations/` apply on `npm run build`.
- Auth broker credentials for Google / X sign-in.
- `XAI_API_KEY` — optional; enables automatic summaries.

Do not commit a `.env` file.

## Set these in the host’s environment UI

| Variable | Required | Purpose |
| --- | --- | --- |
| `CRON_SECRET` | Yes, in production | Shared secret for `/api/cron/update`. Required — the route returns 401 without it. Vercel Cron sends `Authorization: Bearer …` when this is set. |
| `AMAZON_ASSOCIATE_TAG` | For monetization | Amazon Associates tag (`phr0dc-20`). Already falls back in code. |
| `AMAZON_CREDENTIAL_ID` | Optional | Creators API credential ID from Associates Central → Tools → Creators API. Needs ~10 shipped sales in 30 days. |
| `AMAZON_CREDENTIAL_SECRET` | Optional | Creators API secret (shown once). |
| `AMAZON_CREDENTIAL_VERSION` | Optional | Usually `3.1` for the US. Token endpoint is chosen from this. |
| `ADMIN_EMAILS` | Recommended | Comma-separated emails allowed into `/admin`. If unset, **any signed-in user** can open the console (useful in preview). |
| `RESEND_API_KEY` | Optional | Email on scrape failure + weekly digest / confirm mail. |
| `ALERT_EMAIL` | Optional | Inbox for those alerts. |
| `RESEND_DIGEST_FROM` | For weekly digest | e.g. `Palatka Homes Report <digest@palatkahomesreport.com>` after Resend domain verify. |
| `DIGEST_MAILING_ADDRESS` | Required for weekly send | CAN-SPAM postal address in digest footers. Send skips when unset. |
| `VITE_PLAUSIBLE_DOMAIN` | Optional | If set, loads Plausible on public pages. |
| `VITE_SOVRN_API_KEY` | Optional | Sovrn Commerce (vglnk) public client key. Code falls back to the live campaign key. |

Vercel Analytics can be enabled on the project in the Vercel UI; no code change required.

## Cron

`vercel.json` registers a once-daily job (Vercel Hobby allows one run per day):

```
0 12 * * *  →  /api/cron/update
```

Until cron is live, use the admin **Force source refresh** button.

## First launch checklist

1. Deploy. Confirm `/` renders Alford Farms and the living guide.
2. Set `CRON_SECRET` and `AMAZON_ASSOCIATE_TAG`.
3. Sign in with an `ADMIN_EMAILS` account, open `/admin`, run a refresh, confirm `job_runs` shows `ok` or a logged source error (errors are expected if a county CMS blocks bots).
4. Confirm `/sitemap.xml` and `/robots.txt`.

## Local / preview

`npm run dev` binds the app for the in-browser preview. Schema + seed load automatically into PGLite. Restarting the preview resets that in-memory database and re-seeds.
