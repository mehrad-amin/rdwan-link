# Cloudflare Workers Static Assets Deployment Guide — `rdwan.coachrisepro.com`

This project builds a pure static website into `./dist` and deploys via **Cloudflare Workers Builds** using **Workers Static Assets**. It requires **no** backend, database, environment variables, secrets, Worker JavaScript entry point (`main`), or `assets.binding`.

It is completely independent from the existing production `coach-rdwan` Worker (`https://coach-rdwan.coach-rise.workers.dev`).

> **Important:** Do not overwrite, modify, or redeploy the existing `coach-rdwan` Cloudflare Worker.

## Deployment Architecture

```text
GitHub → Workers Builds → npm run build → dist/ → npx wrangler deploy
```

## Workers Builds Configuration

| Setting | Value |
| :--- | :--- |
| Project / Worker name | `rdwan-link-in-bio` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Preview command | `npx wrangler preview` |
| Static Assets directory | `./dist` |
| SPA fallback | `not_found_handling = "single-page-application"` |
| Security & cache headers | `public/_headers` (copied into `./dist/_headers` during build) |
| Node.js version | `20` or `22`+ (verified on `24.21.0`) |
| Root directory | `/` (repository root) |

## `wrangler.toml` Configuration

```toml
name = "rdwan-link-in-bio"

compatibility_date = "2026-12-01"

[assets]
directory = "./dist"
not_found_handling = "single-page-application"
```

- **No `main` script or `assets.binding`:** Requests are served directly by Cloudflare's static asset edge layer without invoking Worker runtime code.
- **No `public/_redirects`:** Unmatched routes fall back natively to `/index.html` (`200 OK`) via `not_found_handling = "single-page-application"`, avoiding redundant catch-all rewrite rules.
- **`public/_headers` preserved:** Security headers and caching rules for `/assets/*`, `/images/*`, and `/favicon.ico` remain active and are natively processed by Workers Static Assets.

## GitHub Automatic Deployments (Workers Builds)

1. Push `rdwan-link-in-bio` to its own GitHub repository (do **not** push into the existing `coach-rdwan` Worker repository).
2. Open the [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Import a repository** (Connect GitHub).
3. Select the `rdwan-link-in-bio` repository.
4. Confirm the Workers Builds settings:
   - **Project name:** `rdwan-link-in-bio`
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
   - **Preview command:** `npx wrangler preview`
5. Leave Environment Variables empty.
6. Save and allow Workers Builds to run automatically on pushes to your production branch (and generate preview deployments on branches / pull requests via `npx wrangler preview`).
7. Verify the generated `*.workers.dev` URL loads in both Arabic (`العربية`, default RTL) and English (`English`, LTR) and confirm all links work.

## Local Dry-Run Validation (No Deployment)

```bash
npm run build
npx wrangler deploy --dry-run
```

## Connecting Custom Domain: `rdwan.coachrisepro.com`

Perform these manual steps only after explicitly authorizing production domain setup:

1. In Cloudflare Dashboard, open **Workers & Pages** → select the **`rdwan-link-in-bio`** Worker.
2. Go to **Settings** → **Domains & Routes** → **Add** → **Custom Domain**.
3. Enter:
   ```text
   rdwan.coachrisepro.com
   ```
4. Confirm that **no existing Worker route or conflicting DNS record** uses `rdwan.coachrisepro.com`.
5. Complete domain activation and wait for SSL/TLS certificate provisioning.
6. Run a final live verification:
   - `https://rdwan.coachrisepro.com` loads over HTTPS without warnings.
   - Arabic RTL loads by default; switching to English LTR updates text, layout, and `<title>`, and persists after refresh.
   - All 3 main links (`coach-rdwan.coach-rise.workers.dev`, `onvo.me/rdwan_ab`, `youtu.be/ZkdlqczzIzc`), both social links (`instagram.com/rdwan_ab`, `x.com/rdwan_ab`), and the footer `COACH RISE` link (`instagram.com/coach_rise/`) open correctly in a new tab.
   - Response headers from `_headers` are present (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Cache-Control`).
   - Open Graph preview card displays `/images/og-rdwan.jpg` cleanly when shared.
