# Cloudflare Pages Deployment Guide — `rdwan.coachrisepro.com`

This project builds a pure static website into `dist/`. It requires **no** backend, database, environment variables, secrets, or Worker runtime, and is completely independent from the existing production Rdwan Fitness Worker (`https://coach-rdwan.coach-rise.workers.dev`).

> **Important:** Do not overwrite, modify, or redeploy the existing `coach-rdwan` Cloudflare Worker.

## Build Configuration

| Setting | Value |
| :--- | :--- |
| Framework preset | Vite (or None) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js version | `20` or `22`+ (project verified on `24.21.0`) |
| Root directory | `/` (or the project folder path if inside a monorepo) |
| Cloudflare Pages config | `wrangler.toml`, `public/_headers`, `public/_redirects` (copied into `dist/`) |

## Option A: Deploy via Cloudflare Dashboard (Git Integration — Recommended)

1. Push `rdwan-link-in-bio` to its own GitHub/GitLab repository (do **not** push into the existing `coach-rdwan` Worker repo).
2. Open the [Cloudflare Dashboard](https://dash.cloudflare.com/) and go to **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the `rdwan-link-in-bio` repository.
4. Set:
   - **Project name:** `rdwan-link-in-bio`
   - **Production branch:** `main`
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Leave Environment Variables empty.
6. Click **Save and Deploy**.
7. Verify the generated `*.pages.dev` preview URL loads in both Arabic (`العربية`, default RTL) and English (`English`, LTR) and confirm all links work.

## Option B: Direct Upload via Wrangler CLI

```bash
npm run build
npx wrangler pages deploy dist --project-name=rdwan-link-in-bio
```

*(Only run this command when you are explicitly ready to deploy to production.)*

## Connecting Custom Domain: `rdwan.coachrisepro.com`

Perform these manual steps only after verifying the `*.pages.dev` deployment:

1. In Cloudflare Dashboard, open **Workers & Pages** → select **`rdwan-link-in-bio`**.
2. Go to the **Custom domains** tab.
3. Click **Set up a custom domain**.
4. Enter:
   ```text
   rdwan.coachrisepro.com
   ```
5. Click **Continue**.
6. If `coachrisepro.com` is already an active DNS zone in the same Cloudflare account:
   - Cloudflare will automatically propose the proxied `CNAME` record (`rdwan` → `rdwan-link-in-bio.pages.dev`).
   - Review that **no existing Worker route or conflicting DNS record** uses `rdwan.coachrisepro.com`.
   - Click **Activate domain**.
7. If `coachrisepro.com` DNS is managed externally or in another Cloudflare account:
   - Add a `CNAME` record for host **`rdwan`** pointing to your project's **`<project-name>.pages.dev`** hostname.
8. Wait for SSL/TLS certificate provisioning (usually 1–5 minutes) until the domain status shows **Active**.
9. Run a final live verification:
   - `https://rdwan.coachrisepro.com` loads over HTTPS without warnings.
   - Arabic RTL loads by default; switching to English LTR updates text, layout, and `<title>`, and persists after refresh.
   - All 3 main links (`coach-rdwan.coach-rise.workers.dev`, `onvo.me/rdwan_ab`, `youtu.be/ZkdlqczzIzc`), both social links (`instagram.com/rdwan_ab`, `x.com/rdwan_ab`), and the footer `COACH RISE` link (`instagram.com/coach_rise/`) open correctly in a new tab.
   - Open Graph preview card displays `/images/og-rdwan.jpg` cleanly when pasted into Instagram/WhatsApp/X.
