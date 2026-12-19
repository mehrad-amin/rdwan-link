# RDWAN FITNESS — Bilingual Link-in-Bio Website

A lightweight, mobile-first, bilingual (Arabic / English) Link-in-Bio page designed as an official digital extension of **Rdwan Fitness** (`https://coach-rdwan.coach-rise.workers.dev`).

This project is completely independent from the existing `coach-rdwan` Cloudflare Worker and deploys as a pure static-assets site through **Cloudflare Workers Builds** and **Workers Static Assets**.

## Deployment Architecture

```text
GitHub → Workers Builds → npm run build → dist/ → npx wrangler deploy
```

- **Project / Worker name:** `rdwan-link-in-bio`
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Preview command:** `npx wrangler preview`
- **Static Assets directory:** `./dist`
- **SPA fallback:** `not_found_handling = "single-page-application"` (native in `wrangler.toml`)
- **Runtime code / backend:** None (pure static assets; no `main` script or `assets.binding`)

## Target Production Domain

`https://rdwan.coachrisepro.com`

*(Not yet deployed; no DNS records or production domains have been modified.)*

## Features

- **Authentic Rdwan Fitness Identity**: Preserves the live site's exact charcoal-and-crimson design tokens (`#1a1a1a`, `#1f1f1f`, `#ff2332`, `#e51c2a`), diagonal `-30deg` geometric accents, typography (`Cairo` + `IBM Plex Sans Arabic` for Arabic, `Oxanium` + `Outfit` for English), wordmark logo (`رضوان` / `RDWAN`), favicon, gym texture backdrop, and coach portrait cutout.
- **Bilingual Arabic / English**:
  - Defaults to **Arabic** (`lang="ar"`, `dir="rtl"`).
  - Header switcher with exact labels **`العربية`** and **`English`**.
  - Instant client-side switching without page reload.
  - Preference persisted in `localStorage` (`rdwan-bio-lang`) and applied before first paint via inline head script.
  - Dynamically updates `<html lang>`, `<html dir>`, `<title>`, and `<meta name="description">`.
- **Single-Page Focused Content**:
  - Header wordmark + language switcher.
  - Coach introduction (`RDWAN FITNESS` + approved Arabic/English bio).
  - 3 main link cards (Official Website, Onvo Profile, YouTube Channel).
  - 2 social media cards (Instagram `@rdwan_ab`, X `@rdwan_ab`).
  - Minimal footer with copyright and clickable `COACH RISE` Instagram attribution (`https://www.instagram.com/coach_rise/`).
- **Zero Backend / Minimal Dependencies**: React 19, Vite 6, Tailwind CSS v4 (JavaScript/JSX only, no TypeScript).

## Project Structure

```text
rdwan-link-in-bio/
├── docs/
│   └── CLOUDFLARE-DEPLOYMENT.md   # Cloudflare Workers Static Assets deployment guide
├── public/
│   ├── _headers                   # Security & caching headers for Workers Static Assets
│   ├── favicon.ico                # Authentic Rdwan favicon
│   └── images/
│       ├── gym-background.webp    # Optimized gym backdrop texture (56 KB)
│       ├── og-rdwan.jpg           # 1200×630 Open Graph share image (130 KB)
│       └── rdwan-avatar.webp      # Cropped 512×512 coach avatar cutout (34 KB)
├── src/
│   ├── components/
│   │   ├── BrandBackdrop.jsx      # Subtle photo, vignette, diagonal stripes & watermark
│   │   ├── CoachIntro.jsx         # Coach avatar, RDWAN FITNESS H1 & bilingual intro
│   │   ├── Footer.jsx             # Copyright & COACH RISE Instagram credit
│   │   ├── Header.jsx             # Wordmark & العربية / English pill switcher
│   │   ├── Icons.jsx              # Inline Lucide-style & social platform SVG icons
│   │   ├── MainLinks.jsx          # 3 main destination cards
│   │   └── SocialLinks.jsx        # Instagram & X cards
│   ├── content/
│   │   └── siteContent.js         # Centralized bilingual content & destination URLs
│   ├── hooks/
│   │   └── useLanguage.js         # localStorage persistence & document attribute sync
│   ├── styles/
│   │   └── main.css               # Brand design tokens, RTL/LTR styles & responsive rules
│   ├── App.jsx
│   └── main.jsx
├── index.html                     # SEO metadata, fonts, anti-flash language script
├── jsconfig.json
├── package.json
├── vite.config.js
└── wrangler.toml                  # Cloudflare Workers Static Assets configuration
```

## Local Development & Build

```bash
# Install dependencies
npm install

# Run local dev server (http://localhost:5173/)
npm run dev

# Build static production output into dist/
npm run build

# Preview built output locally (http://localhost:4173/)
npm run preview
```

## Deployment

See [docs/CLOUDFLARE-DEPLOYMENT.md](docs/CLOUDFLARE-DEPLOYMENT.md) for the exact Cloudflare Workers Builds & Static Assets setup and custom domain steps for `rdwan.coachrisepro.com`.
