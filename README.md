# Milano Alfa Romeo — Website

Premium automotive digital experience for Milano Alfa Romeo, developed by **TrairX Technology** with SEO, GEO, AEO and cinematic motion design.

> Status: early development. See [`docs/ROADMAP.md`](docs/ROADMAP.md) for the current phase.

## Stack
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · GSAP/ScrollTrigger · Motion · Sharp · Zod · Playwright · Lighthouse CI

## Requirements
- Node.js ≥ 20.9 (CI uses the version in `.nvmrc`)
- npm

## Getting started
```bash
npm ci
cp .env.example .env.local   # then edit values
npm run dev                  # http://localhost:3000
```

## Scripts
| Script | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / serve |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript validation |
| `npm run test:e2e` | Playwright (needs a prior `npm run build`) |
| `npm test` | Lint + typecheck + build + e2e |

## Environment variables
See [`.env.example`](.env.example). `SITE_ENV=production` is the only value that allows search-engine indexing.

## Structure
```
src/app          routes (App Router)
src/components   animations · layout · sections · seo · ui
src/content      page copy (verified content only)
src/data         structured business data (single source of truth)
src/lib src/hooks src/types
public/images/optimized   licensed, optimized images only
assets/originals          git-ignored originals pending rights verification
docs/            audit · strategy · design · seo · geo · references · reports · deployment
tests/e2e        Playwright
```

## Documentation
Brief: [`docs/PROJECT_BRIEF.md`](docs/PROJECT_BRIEF.md) · Architecture: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) · Deployment: [`docs/deployment/DEPLOYMENT.md`](docs/deployment/DEPLOYMENT.md)

Private repository — © TrairX Technology. Not for public distribution.
