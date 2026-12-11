# Design References

## Automobili Pininfarina — https://www.automobili-pininfarina.com/
Shared by the user on 2026-12-11. Reviewed in a browser at 1440×900 and mobile width. The user likes its palette; our dark carbon/ivory/rosso palette is kept.

| Aspect | Observation | What we take (original implementation, nothing copied) |
|---|---|---|
| Layout | Stacked full-viewport chapters, each led by one cinematic image or video | Full-bleed image sections (hero, "Yenilenme" band, emergency module, page heroes) |
| Hero | Autoplay muted video, centred minimal header, a single line plus a scroll cue | Full-bleed hero image with a slow settle-zoom, left-aligned editorial headline, scroll cue |
| Typography | Wide-tracked uppercase sans for titles, small body copy | Our Bodoni display + Instrument Sans; wide-tracked uppercase eyebrows |
| Image treatment | Dark gradients over the photos so the type stays readable; photography carries the emotion | Gradient scrims on every image; imagery shows the *work* (renewal, craft) |
| Navigation | Minimal header, MENU on the left, logo centred | Minimal transparent header that turns solid on scroll; full-screen mobile menu |
| Motion | Slow fades, parallax between chapters, sections reveal on scroll | GSAP parallax, hero zoom, masked line reveals, view-transition morph from service tile to service hero |
| Conversion | Two CTAs per product section ("Learn more" / "Make enquiry") | Two CTAs per key section (service / call or directions), plus a CTA band on every page |
| Weakness to avoid | Heavy video and third-party social feed hurt performance | Static AVIF/WebP images, no autoplay video, no third-party embeds |
