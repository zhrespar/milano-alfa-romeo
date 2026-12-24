# Asset Licenses

No asset may be placed in `public/` or committed unless its usage right is recorded here.

| Asset | Source | License / permission | Confirmed by | Date |
|---|---|---|---|---|
| Client photos on milanoalfaromeo.com (`/_data/...`) | Client website | Client grants usage rights | User (TrairX) | 2026-12-11 |
| Team names & portraits (About page) | Client website | Consent confirmed | User (TrairX) | 2026-12-11 |
| AI-generated illustrative images (11): `public/images/optimized/{hero-alfa-romeo, yenilenmis-klasik, mekanik-motor, kaporta-boya-kabini, ekspertiz-boya-olcum, ekspertiz-obd, lastik-otel, arac-teslim-anahtar, yol-yardim-cekici, oto-kuafor-pasta-cila, yedek-parca}-*.{avif,webp}` | Generated with Figma AI (gpt-image-2.5-flare) in the TrairX-side Figma file "Milano Alfa — Site Imagery"; originals in git-ignored `assets/originals/ai/` | Generated content; usage approved by user (paid Figma AI credits) | User (TrairX) | 2026-12-11 |
| `public/brand/milano-alfa-wordmark.svg` | Vector trace of the "MILANOALFA" wordmark in `/_data/_company/logo.png` (307×70) | Client logo, client-owned | User (TrairX) | 2026-12-11 |

## Notes
- The logo **emblem** (red roundel with crowned serpent / *biscione*) was **not** vectorized: it closely resembles the Alfa Romeo emblem, a registered trademark of Stellantis. The client should check permission/legal status before it is used on the new site; ideally request the original vector logo from their designer.
- The wordmark trace comes from a 70 px-high source: shapes are faithful but edges are slightly soft at large sizes. Replace with the original vector if one exists.
- Existing photos are cleared but too low-resolution (≤ 609 px) for premium full-bleed use; new photography is still recommended.
- Third-party car-maker and insurer logos remain **not cleared** (their trademarks).
- AI images are atmospheric illustrations only. They contain no people's faces, no logos and no brand-specific car designs, **except `hero-alfa-romeo`** (see below; a first hero render that showed an Alfa Romeo-style shield grille was discarded and regenerated). They are never captioned or described as the client's facility, team or vehicles. Replace them with real photography when a shoot happens.
- Check the Figma AI / model provider terms for commercial use before production (TrairX legal).
- Real photos from the client's current site (2026-12-11, rights confirmed by user): `servis-cephe` (home "other brands" banner) and 6 Galeri collages `is-*` (originals in git-ignored assets/originals/work). Signage in them shows Alfa Romeo, Lancia, Jeep and Castrol marks as they appear on the real facade. Readable licence plates are anonymised by `scripts/optimize-images.mjs` (2026-12-24); versions with readable plates remain in Git history.
- `hero-alfa-romeo` (Figma AI, gpt-image-2.5-flare, 2026-12-24) replaces `hero-atolye` at the user's request. It depicts a recognisable red Alfa Romeo Giulia, including the Alfa Romeo badge and grille (Stellantis trademarks/design). It is illustrative, not a client vehicle. **Trademark clearance is pending: confirm with the client/legal before production**, and never use it to imply authorized-dealer status.
