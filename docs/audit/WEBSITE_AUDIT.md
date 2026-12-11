# Website Audit — milanoalfaromeo.com

Research date: **2026-12-11** · Method: HTTP requests (curl/Python), HTML parsing, sitemap review. Raw crawl kept outside the repo.

## Summary
The current site is a ~2014–2015 ASP.NET (IIS, Plesk) Bootstrap/jQuery single-template site in **Turkish**. All content is served from the root URL through query strings (`/?page=...`). It describes **an independent, multi-brand private car service ("anlaşmalı özel servis") in Maslak, Istanbul** with Alfa Romeo / Lancia / Jeep parts focus — **not** an authorized Alfa Romeo dealer (no such claim found on the site). Content and promotions are stale (latest campaign dated 2014-07-26; used-car prices from ~2015).

## Page inventory (16 reachable pages)
| URL | Purpose | Notes |
|---|---|---|
| `/` | Home: slider, services grid, partner logos | 5 × `<h1>` |
| `/?page=ABT` | About + 4 team members | "21 yıllık tecrübe" — dated statement |
| `/?page=CNT` | Contact | Address, phones, email, legacy Google Maps embed |
| `/?page=CAMP` | Campaigns | Only a 2014 holiday campaign (expired) |
| `/?page=GLRY` | Gallery | Effectively empty (1 sentence) |
| `/?page=SAT` | Used car sales (2. El) | 3 listings, prices in TRY from ~2014–2015 (stale) |
| `/?page=SVC&id=MEK` | Mechanical / periodic & heavy maintenance | Richest content |
| `/?page=SVC&id=KAP` | Bodywork / paint | PDR, dent repair, bumper repair |
| `/?page=SVC&id=SIG` | Insurance brokerage | Long list of policy types |
| `/?page=SVC&id=EKS` | Vehicle inspection (101-point) | OBD, paint thickness, Tramer |
| `/?page=SVC&id=LAS` | Tyre hotel | |
| `/?page=SVC&id=TRA` | Vehicle pick-up/delivery | "ücretsiz teslim" |
| `/?page=SVC&id=CAS` | Castrol Service Point / towing | Towing via Inter Partner Assistance |
| `/?page=SVC&id=YOL` | 24/7 roadside assistance | |
| `/?page=SVC&id=KUA` | Detailing / paint protection | |
| `/?page=SVC&id=YDK` | Spare parts | Alfa Romeo, Lancia, Jeep focus |

## UX & brand observations
- Navigation: one dropdown "Hizmetlerimiz" (10 services) + 2. El Satış, Kampanyalar, Galeri, Hakkımızda, İletişim.
- Brand naming inconsistent: "Milano Alfaromeo" (title), "MilanoAlfa", "Milano Alfa", "Milano Grup".
- Logo: `/_data/_company/logo.png` 307×70 PNG (low-res raster; no SVG found).
- Visuals: low-resolution (max 609 px wide content images, 1920×158 header strips); not usable for a premium design.
- Viewport meta disables zoom (`user-scalable=no, maximum-scale=1.0`) — accessibility failure.
- Embedded Twitter timeline "@MilanoAlfa" (third-party script); legacy `maps.google.com/maps/ms?msid=` embed (My Maps legacy format).
- No contact/appointment form; conversion relies on phone & email.
- Multi-brand logos displayed (BMW, Land Rover, Mercedes, Jeep, Audi, Bentley, Honda, Jaguar, Kia, Maserati, Mazda, Nissan, Toyota, VW) and 10 insurance-company logos — third-party trademarks; reuse requires care.

See `TECHNICAL_AUDIT.md`, `CONTENT_INVENTORY.md`, `ASSET_INVENTORY.md`, `EXISTING_URLS.csv`.
