# Milano Alfa Romeo — Website

Premium automotive digital experience for Milano Alfa Romeo, developed by **TrairX Technology** with SEO, GEO, AEO and cinematic motion design.

![Milano Alfa homepage: a red Alfa Romeo Giulia in a dark workshop](docs/readme/home.jpg)

> Status: in development, not deployed. See [`docs/ROADMAP.md`](docs/ROADMAP.md) for the current phase.

## Highlights
- 15 pages: home, services (index + 8 detail pages), brands and partners, work gallery, about, FAQ and contact.
- Search and AI-answer foundations: per-page metadata, canonical URLs, sitemap, breadcrumbs and JSON-LD.
- Cinematic motion (GSAP and view transitions) that switches off under `prefers-reduced-motion`; content works without JavaScript.
- Legacy URLs from the previous site redirect with 301s.
- Contact form with server-side validation. It needs a delivery provider and never reports success without one ([details](docs/deployment/CONTACT_FORM.md)).

## Screenshots
| Services | Service detail |
|---|---|
| ![Services page](docs/readme/services.jpg) | ![Inspection service page](docs/readme/service-detail.jpg) |
| **Brands and partners** | **About** |
| ![Brands page](docs/readme/brands.jpg) | ![About page](docs/readme/about.jpg) |

**Footer**

![Footer](docs/readme/footer.jpg)

**Mobile**

<p>
  <img src="docs/readme/mobile-home.jpg" width="30%" alt="Homepage on mobile">
  <img src="docs/readme/mobile-services.jpg" width="30%" alt="Services page on mobile">
  <img src="docs/readme/mobile-contact.jpg" width="30%" alt="Contact page on mobile">
</p>

Hero and service images are AI-generated illustrations, not the client's facility or vehicles. Sources and rights: [`docs/ASSET_LICENSES.md`](docs/ASSET_LICENSES.md).

## Stack
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · GSAP/ScrollTrigger · Sharp · Zod · Playwright · Lighthouse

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
docs/            audit · strategy · design · seo · geo · references · reports · deployment · readme (screenshots)
tests/e2e        Playwright
```

## Documentation
Brief: [`docs/PROJECT_BRIEF.md`](docs/PROJECT_BRIEF.md) · Architecture: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) · Deployment: [`docs/deployment/DEPLOYMENT.md`](docs/deployment/DEPLOYMENT.md)

© TrairX Technology. All rights reserved; no licence to reuse the code, content or images is granted.
