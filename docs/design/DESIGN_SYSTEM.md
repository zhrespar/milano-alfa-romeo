# Design System — "Officina" (+ Rosso Notturno elements)

Approved by user: 2026-12-11 (Concept A + B hero and emergency module).

## Colour tokens (`src/app/globals.css` → Tailwind `@theme`)
| Token | Hex | Use |
|---|---|---|
| `carbon` | #0E0E0F | Dark sections, hero background |
| `graphite` | #1C1C1E | Raised dark surfaces |
| `ivory` | #F3EEE6 | Light section background |
| `stone` | #6F6A63 | Secondary text on ivory (AA on ivory) |
| `ash` | #A8A39B | Secondary text on carbon (AA on carbon) |
| `rosso` | #B3122E | Accent: CTAs, rules, index numbers (AA with white text) |
| `rosso-glow` | #D0102B | Hero light sweep, emergency module (from B) |
| `silver` | #C9CCD1 | Hairlines on dark |

Contrast: ivory on carbon is about 16:1; stone on ivory and ash on carbon are both ≥ 4.5:1. White on rosso is ≥ 6:1.

## Typography
- Display: **Bodoni Moda** (OFL), weights 400–700 plus italic, `latin` and `latin-ext` subsets (Turkish).
- Text/UI: **Instrument Sans** (OFL), weights 400–600.
- Fluid scale with `clamp()`: display-xl 3.5–9rem, display-l 2.5–5.5rem, h2 2–3.5rem, h3 1.25–1.75rem, body 1–1.125rem, eyebrow 0.75rem uppercase with 0.2em tracking.

## Grid & spacing
12 columns, `max-w-[1440px]`, gutters `clamp(1.25rem, 4vw, 4rem)`. Section rhythm `clamp(5rem, 12vw, 10rem)`. Hairline rules (1px) instead of cards. No rounded corners except the focus ring.

## Components
Wordmark · Header (transparent over the hero, solid after scrolling) · full-screen typographic menu overlay (mobile) · Eyebrow + chapter number · CTA (solid rosso / outline) · Service index row · Fact numeral · Emergency module · NAP block · FAQ (`<details>`, works without JS) · Mobile action bar (Ara / Yol tarifi).

## Imagery rule
Only authentic client photos (currently the team photo). Existing service photos are generic stock, so they are **not used**. The service index is typographic until a new shoot.
