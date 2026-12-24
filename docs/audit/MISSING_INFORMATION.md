# Missing Information & Client Questions

Priority questions for the client (via TrairX). Nothing below may be invented.

## Critical (blocks content & schema)
1. Official legal company name and trade name to use publicly ("Milano Alfa"? "Milano Grup"?).
2. Is the business an **authorized** Alfa Romeo / Stellantis service, or independent? (Site says "anlaşmalı özel servis".)
3. Current address, phone, emergency phone, email — still valid?
4. Opening hours (weekday / Saturday / Sunday / holidays).
5. Current service list — which of the 11 services are still offered? Is insurance brokerage licensed (agency name/number)?
6. Castrol Service Point and Inter Partner Assistance towing — still active?
7. Is used-car sales still active? Will there be a live inventory (source/feed)?
8. Brands serviced today (multi-brand list) and any specialisation claims we may make.
9. Verified social profiles (Google Business Profile, Instagram, X, Facebook, YouTube, LinkedIn) for `sameAs`.
10. Target language(s): Turkish only, or also English?

## Assets
11. Vector logo + brand guidelines (colours, fonts).
12. Permission to use existing photos; consent of named staff.
13. Possibility of a professional photo/video shoot.
14. Permission to show insurer and car-maker logos (default: no).

## Conversion & integrations
15. Contact/appointment form recipient email and preferred provider; WhatsApp Business number (if any).
16. Analytics/consent tool preferences (KVKK compliance), Search Console access.
17. Domain/host decision (www vs apex) — production team.

## Design
18. Premium reference website URLs (required before Phase 07/08).

## Added 2026-12-11 — brands and partners (/markalar)
- Confirm the insurance partner list. Shown with current trade names: Allianz (ex Koç Allianz), Anadolu, AXA (ex AXA Oyak), Doğa, Generali, Mapfre, Quick, Sompo (ex Sompo Japan). **Held back:** Güneş Sigorta (merged into Türkiye Sigorta) and ERGO Sigorta. Set `confirmed` in src/data/brands.ts.
- Confirm the Castrol Service Point status is still active.
- ~~Work photos show readable licence plates~~ Done 2026-12-24: anonymised in the image pipeline. Earlier commits in the public repository still contain the original versions.
