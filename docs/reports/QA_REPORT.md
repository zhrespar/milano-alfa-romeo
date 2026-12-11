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
