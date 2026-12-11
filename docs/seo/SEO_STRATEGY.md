# SEO Strategy (initial)

Date: 2026-12-11 · Status: draft · Market: Istanbul (Maslak / Sarıyer and nearby), Turkish.
No ranking, traffic or volume figures are given: no data source is connected (Search Console access requested).

## Positioning (fact-based)
Independent private car service in Maslak since 1998 (as stated by the client) with Alfa Romeo / Lancia / Jeep parts focus and multi-brand service. **Never use "yetkili servis" / "authorized dealer"** unless documented.

## Pillars
1. **Technical foundation** — SSR semantic HTML, one H1, unique titles/descriptions, canonical, HTTPS single host, `sitemap.ts`, `robots.ts`, breadcrumbs, custom 404, OG images, noindex on non-production (`SITE_ENV`).
2. **Migration** — 301 every live `/?page=` URL to its equivalent (`REDIRECT_MAP.csv`); submit new sitemap; monitor 404s for 8 weeks.
3. **Local SEO** — consistent NAP on every page + JSON-LD; Google Business Profile alignment (client-managed); map + directions; opening hours once confirmed.
4. **Service pages** — one page per real service, direct-answer intro, included-work lists, process, FAQs.
5. **E-E-A-T** — real team (with consent), founding year, real photos, Castrol partnership (if confirmed), clear contact.
6. **Content freshness** — remove expired campaigns and stale listings.

## Title/description pattern (draft)
`{Service} Maslak | Milano Alfa` · description = what + where + differentiator + CTA (≤ 155 chars). Final copy after fact confirmation.

## Measurement
Search Console (coverage, queries), CrUX/PageSpeed for field CWV, Lighthouse CI for lab. Baseline must be captured **before** launch.

## Not doing
Keyword stuffing, hidden text, doorway pages per district, fake reviews/ratings, misleading metadata.
