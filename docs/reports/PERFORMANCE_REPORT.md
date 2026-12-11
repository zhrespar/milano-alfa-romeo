# Performance Report

## 2026-12-11 — Homepage (lab data only)
Lighthouse (bundled with `@lhci/cli`), mobile form factor, local `next start`, headless Chromium. These are **lab** results on a developer machine; they are not field data. INP cannot be verified without real-user data (CrUX/RUM after launch).

| Build | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Non-production (`SITE_ENV` unset → noindex) | 100 | 100 | 100 | 69 (expected: "Page is blocked from indexing") |
| Production mode (`SITE_ENV=production`) | 100 | 100 | 100 | 100 |

Lab metrics (non-production run): LCP 1.4 s · CLS 0 · TBT 30 ms · FCP 1.4 s.

Measures in place: static prerender, self-hosted fonts with `display: swap`, a text LCP element (hero H1), CSS-only hero glow, GSAP as the only animation library, one pre-optimized image (AVIF/WebP, intrinsic size, lazy-loaded), no third-party scripts, no map iframe.

## 2026-12-11 — v2: imagery + separate pages (production mode, lab)
| Page | Perf | A11y | BP | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 100 | 100 | 100 | 100 | 0.9 s | 0 | 40 ms |
| `/hizmetler/ekspertiz` | 100 | 100 | 100 | 100 | 1.7 s | 0 | 0 ms |
Optimized imagery: 11 images × 3 widths (AVIF + WebP), 3.0 MB total on disk; each page loads only the sizes it needs.
