# Creative Directions

Status: **3 concepts drafted 2026-12-11. Awaiting approval.** At the user's request these were drafted before design reference URLs arrived. References can still refine the chosen concept.

## Shared constraints (all concepts)
- **Positioning:** an independent private car service in Maslak since 1998 that specialises in Italian cars. Copy must never say or imply "yetkili servis" or an authorized dealer.
- **Brand marks:** no Alfa Romeo, Stellantis, Castrol or other third-party logos unless cleared. Use the Milano Alfa wordmark (`public/brand/milano-alfa-wordmark.svg`). The serpent emblem is excluded until legally cleared.
- **Language:** Turkish (`tr-TR`).
- **Imagery:** real client photos (rights confirmed) are allowed but low-resolution (≤ 609 px), so layouts must work with **few, small images** until a new shoot happens (`NEW_IMAGE_BRIEFS.md`).
- **Technical:** Server Components by default, content visible without JS, `prefers-reduced-motion` respected, no scroll-jacking and no loading screen.
- **Fonts:** self-hosted via `next/font` with an open licence (SIL OFL), at most 2 families.

---

## Concept A — "Officina" (editorial workshop craft)
**Idea:** the site reads like a printed Italian motoring magazine about one workshop. It is quiet, precise and confident: craft over spectacle.
- **Palette:** Carbon `#0E0E0F`, Graphite `#1C1C1E`, Warm ivory `#F3EEE6`, Stone `#B9B2A7`, Rosso `#B3122E` (used sparingly: CTAs, rules, index numbers), Brushed silver `#C9CCD1`.
- **Typography:** display *Bodoni Moda* (high-contrast Italian serif, tall and tight); text and UI *Instrument Sans*. Large numerals for "1998", "101 nokta" and "7/24".
- **Layout:** 12-column editorial grid with asymmetric blocks and generous margins. Hairline rules instead of cards. Each section is a numbered chapter (01 Mekanik, 02 Kaporta…).
- **Homepage composition:** (1) full-viewport hero: dark, with the headline revealed line by line and the emergency phone always visible; (2) "Since 1998" manifesto with real facts; (3) indexed service list with hover image reveals; (4) process in 4 steps; (5) the people behind it (team, consent confirmed); (6) Maslak location band with map, address and hours; (7) FAQ; (8) closing CTA (call / appointment request).
- **Motion:** GSAP masked line reveals for headings, clip-path image reveals, subtle parallax (≤ 8 %) on photos, a count-up on key numbers. Motion (library) for hover and menu micro-interactions only. Every effect falls back to static content.
- **Imagery:** duotone or monochrome treatment with a red accent unifies the existing low-res photos. Images sit at medium size in the grid, never stretched full-bleed.
- **Mobile:** a single column with chapter numbers kept; sticky bottom bar with "Ara" and "Yol tarifi"; the menu is a full-screen typographic overlay.
- **SEO/performance:** text-led, so the LCP element is the headline text (fast). Low JS. Best fit for answer-first copy and FAQs. **Risk:** least "wow" until new photography exists.

## Concept B — "Rosso Notturno" (cinematic night)
**Idea:** the workshop after dark, with red light on black. It feels like an automotive film trailer.
- **Palette:** Deep black `#070708`, Night `#121214`, Signal red `#D0102B`, Bordeaux `#5E0F1C`, Off-white `#ECE8E1`, Silver `#A9ADB3`.
- **Typography:** display *Big Shoulders Display* (condensed, industrial, all caps); text *Inter Tight*.
- **Layout:** full-screen stacked scenes, with oversized type cutting across images.
- **Homepage composition:** (1) a full-screen silent video loop (workshop ambience) with a poster image; (2) pinned "scene" sections per service; (3) horizontal strip of services; (4) a large red emergency module for 7/24 roadside assistance; (5) location; (6) CTA.
- **Motion:** heavier GSAP ScrollTrigger use: pinned scenes, scrubbed video, light-sweep effects.
- **Imagery:** depends on **new video and high-res photography**. The current images cannot carry this concept.
- **Mobile:** scenes become vertical cards; the video is replaced by its poster image on slow connections.
- **SEO/performance:** highest risk. A video LCP and pinned sections are hard to keep at Lighthouse 95+ and CLS ≤ 0.1, and there is a risk of feeling like scroll-jacking. Not buildable without a shoot.

## Concept C — "Linea" (light Italian minimalism)
**Idea:** a gallery-like, light, ultra-minimal site with typography and white space doing all the work.
- **Palette:** Paper `#F7F5F1`, Ink `#151515`, Mid grey `#8A8A8A`, Metallic silver `#CFCFCF`, Rosso `#A3122A` (as a single accent).
- **Typography:** *Manrope* for both display (very large, light weight) and text.
- **Layout:** wide margins, centred column, large type-only sections.
- **Homepage composition:** (1) a typographic hero with no image; (2) services as a large text list; (3) facts; (4) location; (5) CTA.
- **Motion:** minimal: fades and small translate reveals only.
- **Imagery:** very little, which suits the current assets.
- **Mobile:** excellent, essentially the same as desktop.
- **SEO/performance:** the best scores and the fastest build. **Risk:** reads less "premium automotive" and less cinematic, and comes closer to a generic SaaS look, which the brief wants to avoid.

---

## Recommendation: **Concept A — "Officina"**, with one element borrowed from B
1. **It fits the real business.** Craft, a 1998 heritage, real people and real expertise are exactly the verifiable facts that build trust (E-E-A-T) and that AI answer engines can quote.
2. **It works with today's assets.** Typography-led editorial layouts make the existing low-res photos look intentional. New photography improves it later without a redesign.
3. **It is the strongest SEO/GEO/AEO fit.** Text is the LCP element, answer-first chapters suit it, and JS stays minimal, so Lighthouse 95+ is realistic.
4. **It is premium and Italian without imitation.** Bodoni, the rosso accent and editorial rhythm carry the identity without using Alfa Romeo trademarks.
5. **Borrowed from B:** the dark, low-key hero and the red emergency (7/24) module, for a cinematic first impression.

Next step after approval: `DESIGN_SYSTEM.md` (tokens, type scale, grid, components), `MOTION_SYSTEM.md`, then `HOMEPAGE_BLUEPRINT.md`, and only then implementation.
