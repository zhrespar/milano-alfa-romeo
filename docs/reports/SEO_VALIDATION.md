# SEO Validation

## 2026-12-11 — Homepage
- `lang="tr"`, one H1, unique title and description, self-referencing canonical, OG image (`/opengraph-image`, 1200×630).
- `robots.txt` and meta robots are driven by `SITE_ENV`: non-production → `Disallow: /` + `noindex`. Production mode was verified locally (Allow + Sitemap line, Lighthouse SEO 100).
- `sitemap.xml` currently lists `/` only; it grows as pages are built.
- JSON-LD: `AutoRepair` (stable `@id` `/#business`), `WebSite` (`/#website`), `FAQPage` (5 visible Q&As). Opening hours and `sameAs` are omitted until provided. No ratings or reviews.
- Redirects from the old `/?page=` URLs: planned in `docs/seo/REDIRECT_MAP.csv`, to be implemented in Phase 12 once the service pages exist.
