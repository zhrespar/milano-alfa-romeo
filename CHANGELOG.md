# Changelog

All notable changes are documented here. Format: [Keep a Changelog](https://keepachangelog.com/), versioning: SemVer.

## [Unreleased]
### Added
- Phase 00/01: project folder architecture, CLAUDE.md project rules, documentation skeleton, ROADMAP, GitHub Actions CI (lint, typecheck, build, Playwright), Playwright smoke tests, `.env.example`, hardened `.gitignore`.
- Libraries recorded: GSAP, @gsap/react, Motion, lucide-react, Sharp, Zod, Playwright, Lighthouse CI.
- Phase 02–04: website, technical SEO, content/entity and asset audits of milanoalfaromeo.com; existing URL list; missing-information list; new image briefs.
- Phase 05–06: initial SEO, GEO, AEO strategies, crawler policy, 100-query benchmark bank, keyword map (hypotheses), redirect map, entity map, proposed sitemap.
- Phase 08: three creative concepts (Officina, Rosso Notturno, Linea) with recommendation; vector trace of the Milano Alfa wordmark; user scope decisions recorded (no measurement/Scoorpe, hours/social/email placeholders, photo rights and team consent confirmed).
- Phase 09: homepage (hero, manifesto and facts, services index, process, team, 7/24 emergency module, FAQ, location), header and mobile menu, footer, mobile action bar, GSAP progressive-enhancement motion, design tokens, business data source (Zod), JSON-LD (AutoRepair, WebSite, FAQPage), robots/sitemap gated by `SITE_ENV`, OG image, custom 404, image optimization and screenshot scripts, SEO/a11y Playwright tests, QA/performance/SEO reports.
- Design reference review (Automobili Pininfarina). 11 AI-generated illustrative images (Figma AI), optimized to AVIF/WebP; full-bleed cinematic sections; renewal-themed hero copy.
- Separate pages: /hizmetler, 8 service pages (/hizmetler/[slug]), /hakkimizda, /iletisim, /sss, each with a unique title, description, canonical, breadcrumbs and JSON-LD (Service, BreadcrumbList, FAQPage, ItemList, AboutPage, ContactPage).
- Legacy `/?page=` and `/Home/...` URLs 301 to their new equivalents (src/proxy.ts); unknown service slugs return a real 404.
- Motion: hero settle-zoom, scrubbed parallax, tile hover reveals, React view-transition route crossfade and tile→hero morph.
- /markalar (16 serviced brands, anlaşmalı sigorta şirketleri, Castrol Service Point; CollectionPage + ItemList + FAQPage JSON-LD) and /calismalarimiz (real workshop photos; ImageGallery JSON-LD). Home brand marquee; real facade photo on /hakkimizda; brand FAQs on /sss.
- Contact form on /iletisim: Zod-validated Server Action, honeypot, KVKK consent, env-selected delivery (webhook); shows a clear failure message with the phone number when no provider is configured.
- Footer redesigned on the TrairX footer pattern: brand, services, contact (phone, 7/24, address, e-mail), pages; centred legal strip with trademark note and TrairX credit.
- Homepage hero now shows a red Alfa Romeo Giulia (AI-generated, illustrative) with a lighter overlay; README rewritten with screenshots.
- Licence plates in the facade and work photos are anonymised in the image pipeline; QA screenshots recaptured.
