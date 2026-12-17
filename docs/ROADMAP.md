# Roadmap

Legend: ✅ done · 🟡 in progress · ⬜ not started · ⛔ blocked. Only work that was actually done is marked ✅.

**Current phase:** PHASE 10/13 — remaining internal pages (KVKK, cookies, conditional pages) and conversion (contact form).

| Phase | Branch | Status |
|---|---|---|
| 00 Environment Inspection & GitHub Initialization | main | ✅ |
| 01 Project Architecture & Documentation | main | ✅ |
| 02 Existing Website Discovery & Technical Audit | feature/website-audit | ✅ initial audit (no GSC/analytics data) |
| 03 Business Entity & Content Extraction | feature/website-audit | 🟡 extracted; client confirmation pending |
| 04 Visual Asset Inventory & Optimization | feature/website-audit | 🟡 (inventory only; optimization blocked on usage rights) |
| 05 SEO, GEO & AEO Strategy | feature/seo-geo | 🟡 initial draft (100-query bank, keyword hypotheses, redirect map) |
| 06 Sitemap & Page-Level Content Architecture | feature/seo-geo | 🟡 initial draft |
| 07 Design Reference Analysis | feature/homepage | ✅ Pininfarina reviewed (DESIGN_REFERENCES.md) |
| 08 Creative Direction & Design System | feature/design-system | ✅ Concept A + B elements approved 2026-12-11; tokens in DESIGN_SYSTEM.md |
| 09 Homepage Implementation | feature/homepage | ✅ accepted by user 2026-12-11 |
| 10 Internal Pages Implementation | feature/homepage | 🟡 /hizmetler, 8 service pages, /hakkimizda, /iletisim, /sss done; KVKK/cookie pages, conditional pages (sigorta, ikinci el) pending |
| 11 Motion Design & Interactions | feature/motion-design | ⬜ |
| 12 Technical SEO & Structured Data | feature/homepage | 🟡 legacy 301s, sitemap, breadcrumbs, Service/FAQ/Breadcrumb JSON-LD done; external validators pending (needs a public URL) |
| 13 Conversion Functionality | feature/contact-form | 🟡 contact form built; delivery provider and KVKK text pending |
| 14 Performance & Accessibility Optimization | feature/performance | ⬜ |
| 15 Final Quality Assurance | develop | ⬜ |
| 16 Production Preparation & GitHub Release | feature/deployment | ⬜ (v1.0.0 tag needs approval) |
| 17 Technical Handover to TrairX | main | ⬜ |
| 18 Post-Launch Scoorpe Visibility Measurement Plan | — | ❌ removed from scope (user decision 2026-12-11) |

## Phase details (tasks · dependencies · acceptance criteria)

### 00 — Environment & GitHub
Tasks: inspect Node/npm/libs/Next config/git/gh auth/orgs; create PRIVATE repo; push `main` + `develop`.
Acceptance: private repo exists, both branches pushed, owner approved by user. **Done** — owner `zhrespar` (personal; no TrairX org access available), approved by user.

### 01 — Architecture & Docs
Tasks: folder tree, CLAUDE.md, docs skeleton, CI, smoke tests, .gitignore/.env.example.
Depends: 00. Acceptance: CI config present; lint/typecheck/build/e2e run locally.

### 02 — Website Discovery & Technical Audit
Tasks: crawl public pages, URL list, status codes, meta, headings, canonical, robots, sitemap, schema, links, alt text, perf snapshot.
Depends: site reachable. Acceptance: WEBSITE_AUDIT, TECHNICAL_AUDIT, EXISTING_URLS.csv filled with sourced data.

### 03 — Business Entity & Content
Tasks: extract verified facts (name, activity, location, contact, hours, brand relationships) with source + date; list missing info.
Acceptance: CONTENT_INVENTORY + ENTITY_MAP.json + MISSING_INFORMATION with Verified/Assumption split.

### 04 — Visual Assets
Tasks: inventory every image/video (URL, size, format, weight, quality, use, rights). Optimize only rights-cleared assets (Sharp → AVIF/WebP). Write NEW_IMAGE_BRIEFS.
Blocked: usage rights confirmation from client.

### 05 — SEO/GEO/AEO Strategy
Tasks: SEO_STRATEGY, GEO_STRATEGY, AEO_STRATEGY, CRAWLER_POLICY, KEYWORD_MAP (hypotheses), QUERY_BANK (≥100), REDIRECT_MAP.
Acceptance: no fabricated metrics; every keyword flagged hypothesis until data exists.

### 06 — Sitemap & Content Architecture
Tasks: page list with URL, intent, H1, meta, sections, links, schema, conversion goal.
Acceptance: every existing valuable URL mapped.

### 07 — Design References — needs URLs from user.
### 08 — Creative Direction — 3 concepts → user approves one.
### 09–14 — Build (homepage after approval, internal pages, motion, technical SEO, forms, perf/a11y).
### 15 — QA — real Playwright, Lighthouse, schema validation, screenshots (desktop/tablet/mobile).
### 16 — Release prep — Dockerfile, .dockerignore, health check, final PR; v1.0.0 tag after approval.
### 17 — Handover — HANDOVER, DEPLOYMENT (VPS, Docker, managed Next.js), ROLLBACK.
### 18 — Scoorpe plan — measure → fix → publish → re-measure using QUERY_BANK.

## Open blockers
See `docs/audit/MISSING_INFORMATION.md`.
