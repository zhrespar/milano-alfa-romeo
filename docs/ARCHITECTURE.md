# Architecture

## Overview
Statically-optimized Next.js 16 App Router site, Server Components by default; client islands only for motion and interaction.

## Layers
- `src/data/` — typed, single source of truth for business entity data (name, address, hours, contacts, services). Validated with Zod. Feeds UI **and** JSON-LD so both always match.
- `src/content/` — page copy (verified only).
- `src/components/seo/` — JSON-LD, breadcrumbs, metadata helpers.
- `src/components/sections/` — page sections (server).
- `src/components/animations/` — client-only motion wrappers (GSAP/ScrollTrigger, Motion) with reduced-motion fallbacks.
- `src/app/` — routes, `sitemap.ts`, `robots.ts`, `not-found.tsx`, `opengraph-image`.

## Indexing control
`SITE_ENV=production` → indexable robots + sitemap. Any other value → `noindex` meta and `Disallow: /`.

## Quality gates
CI (`.github/workflows/ci.yml`): `npm ci` → ESLint → `tsc --noEmit` → `next build` → Playwright (desktop + mobile). Least-privilege `contents: read`. No deployment step.

## Decisions log
- 2026-12-11: GSAP for scroll storytelling, Motion for component micro-interactions; no WebGL unless the approved concept requires it.
