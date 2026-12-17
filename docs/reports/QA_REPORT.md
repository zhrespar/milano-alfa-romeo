# QA Report

## 2026-12-11 — Homepage (feature/homepage)
| Check | Tool | Result |
|---|---|---|
| ESLint | `npm run lint` | ✅ pass |
| TypeScript | `npm run typecheck` | ✅ pass |
| Production build | `npm run build` | ✅ pass (all routes static) |
| Playwright desktop + mobile (Pixel 7) | `npm run test:e2e` | ✅ 19 passed, 1 skipped (mobile-menu test is mobile only) |
| SSR / no-JS content | Playwright, JS disabled | ✅ |
| Reduced motion | Playwright `reducedMotion: reduce` | ✅ content visible |
| Metadata, canonical, OG image, robots, sitemap | Playwright + curl | ✅ |
| JSON-LD parse + consistency with visible data | Playwright | ✅ (no hours, no ratings) |
| Keyboard: skip link, mobile menu Esc | Playwright | ✅ |
| Screenshots desktop / tablet / mobile | `scripts/screenshots.mjs` | `docs/reports/screenshots/` |
| Lighthouse | see `PERFORMANCE_REPORT.md` | lab only |

Not yet tested: Google Rich Results Test / Schema.org validator (needs a public URL), cross-browser beyond Chromium, real devices, broken-link crawl across multiple pages (only one page exists).

## 2026-12-11 — v2 (13 routes)
Lint ✅ · typecheck ✅ · build ✅ (all routes static, proxy for redirects) · Playwright: **55 passed, 1 skipped** (desktop + mobile), run twice. Covers: per-page 200 status, single H1, unique titles, canonical, valid JSON-LD; internal-link crawl with no broken links; sitemap completeness; legacy 301s; real 404 for unknown slugs; no-JS and reduced-motion visibility; skip link; mobile menu. Screenshots for 6 pages × 3 sizes are in `docs/reports/screenshots/`.
