# Motion System

- **Library choice:** GSAP + ScrollTrigger handle the reveals; CSS transitions handle hovers and the menu. *Motion* is not shipped on the homepage, to keep JS low (decided 2026-12-11; revisit for page transitions).
- **Principles:** animate transform and opacity only; never hide indexable text before hydration. Text is visible in the SSR HTML, and JS adds the `js-motion` class before animating, so there is no flash of hidden text for no-JS users or crawlers.
- **`prefers-reduced-motion: reduce`:** all GSAP timelines are skipped and the CSS light sweep stops.

| Effect | Where | Spec |
|---|---|---|
| Line reveal | Hero H1, section H2 | yPercent 110 → 0, mask by line wrapper, 0.9s `power3.out`, stagger 0.08 |
| Light sweep (B) | Hero background | CSS radial red glow drifting, 14s loop, opacity ≤ 0.35 |
| Fade-up | Paragraphs, rows | y 24 → 0, opacity 0 → 1, 0.7s, ScrollTrigger start "top 85%" |
| Clip reveal | Team image | clip-path inset 0 0 100% 0 → 0, 1.1s |
| Count-up | Fact numerals | 0 → value, 1.4s, final value in the SSR text |
| Hover | Service rows | rosso rule grows (scaleX), arrow shifts 4px, 0.3s CSS |
