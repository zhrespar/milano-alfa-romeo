@AGENTS.md

# Milano Alfa Romeo — Project Rules for Claude Code

Developer: **TrairX Technology**. Client site: https://milanoalfaromeo.com. Repo: `milano-alfa-romeo` (PUBLIC by user decision, 2026-12-24 — never commit confidential material).
Category: Premium Automotive Digital Experience. Core strategy: **SEO + GEO + AEO first**.

## Communication & language
- Talk to the user in **Turkish**. Code, comments, technical docs and commit messages in **English**.
- User-facing site copy in the client's **verified** target language (do not infer language from the brand name).
- After each major phase, report in Turkish: completed work, created/changed files, verified findings, real test results, branch, commit hash, repo URL, gaps, problems, next steps.

## Truthfulness (non-negotiable)
- Never invent company facts, services, prices, phone numbers, addresses, reviews, ratings, certifications or brand relationships.
- Do not assume the client is an authorized Alfa Romeo dealer/service until verified with a source.
- Separate **Verified** (with source URL + date), **Assumption**, and **Proposed marketing copy** in every doc.
- Never fabricate search volume, keyword difficulty, traffic, rankings, visibility or Scoorpe scores. Mark unverified keywords as hypotheses.
- Never report a test as passed unless it was actually run. Never show work as done in ROADMAP if it is not.
- No ranking or AI-recommendation guarantees. FAQ schema ≠ rich result guarantee. llms.txt is experimental, not a standard.
- Out of scope: visibility measurement and Scoorpe integration. Build SEO/GEO/AEO-ready only.
- AI-generated images must never be presented as the client's real facility, team or inventory.

## Approval required before
GitHub repo owner · external account access · image usage rights · unverified company info · final creative concept · homepage design acceptance · paid services · production release / v1.0.0 tag · any deployment.
Design reference URLs are optional (user may send later); a creative concept still needs approval before the homepage is built. Never modify the client's live site. Never buy servers or deploy.

## Git workflow
- Branches: `main`, `develop`, `feature/{website-audit,design-system,homepage,internal-pages,seo-geo,motion-design,performance,deployment}` — create a feature branch when its phase starts.
- Per phase: review diff → run tests → update docs (ROADMAP, CHANGELOG) → secret scan staged files → conventional commit → push → report hash & results → PR into `develop` when needed.
- Never rewrite history, never force-push, no automatic production deployment.
- Never commit: secrets, `.env*` (except `.env.example`), confidential client/TrairX docs, media without verified usage rights (`assets/originals/` is git-ignored).

## Engineering standards
- Next.js App Router (this version has breaking changes — read `node_modules/next/dist/docs/` first), React 19, TypeScript strict, Tailwind 4.
- Server Components by default; Client Components only for interaction/animation.
- Motion: GSAP + ScrollTrigger for scroll storytelling, Motion for UI micro-interactions — no duplicate libraries for the same job. Respect `prefers-reduced-motion`, keep keyboard nav, animate transform/opacity only, no CLS, never hide indexable content behind JS, content works without JS. No scroll-jacking, no loading screens.
- Three.js/WebGL only if the approved concept truly needs it.
- Images: Sharp → responsive AVIF/WebP, descriptive filenames, alt text, intrinsic sizes.
- SEO: semantic SSR HTML, unique title/description, one H1, canonical, sitemap, robots, breadcrumbs, OG images, custom 404, 301s only to truly equivalent pages. Staging/preview must be `noindex` (driven by `SITE_ENV`); verify production is not blocked.
- Structured data: JSON-LD, only verifiable types, stable `@id`s, verified `sameAs`, must match visible content. No fake ratings/reviews.
- Forms: client + server validation (Zod). Never show success if no backend is connected.
- Targets (goals, not guarantees): Lighthouse Perf 95+, SEO 100, A11y 95+, BP 95+; LCP ≤ 2.5s, INP ≤ 200ms (needs field data), CLS ≤ 0.1.
- Avoid: templates, generic SaaS look, needless rounded cards, heavy gradients, cheap animations, clutter, low-quality stock.

## Commands
`npm run dev` · `npm run lint` · `npm run typecheck` · `npm run build` · `npm run test:e2e` · `npm test` (all)

## Key docs
`docs/ROADMAP.md` (source of truth for status) · `docs/ASSUMPTIONS.md` · `docs/audit/MISSING_INFORMATION.md` · `docs/ASSET_LICENSES.md`

## Pending from user (add when received)
Social profile URLs, contact/form emails, opening hours: keep placeholders empty, never invent them.
Logo emblem resembles the Alfa Romeo biscione (Stellantis trademark): use the wordmark only until cleared.
