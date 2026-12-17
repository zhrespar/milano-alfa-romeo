# Assumptions

Every assumption must be confirmed or rejected by the client before it reaches user-facing copy or structured data.

| # | Assumption | Status | Notes |
|---|---|---|---|
| A1 | Repository lives under personal account `zhrespar` until transferred to a TrairX organization | Confirmed by user (2026-12-11) | Transfer is possible later via GitHub settings |
| A2 | Node.js 24 used in CI (`.nvmrc`); Next.js 16 requires ≥ 20.9 | Engineering choice | Local env: Node 24.10.0, npm 11.6.0 |
| A3 | Site language: Turkish (tr-TR), local Istanbul market | Assumption from current site — confirm whether English is also needed | |
| A4 | Business is an independent private service, not an authorized Alfa Romeo dealer | Site says "anlaşmalı özel servis"; no authorized claim found | Never claim "yetkili" without proof |
| A5 | Address district = Sarıyer (Maslak) | Assumption | Confirm with client |
| A6 | Facts on current site may be outdated (content from 2014–2019) | Observed | All facts need re-confirmation |
| A7 | Opening hours left empty until client sends them; not output in JSON-LD while empty | User decision 2026-12-11 | |
| A8 | Social profiles and contact emails: placeholders only, no links until user provides URLs | User decision 2026-12-11 | |
| A9 | Photo usage rights and team name/photo consent are granted | Confirmed by user 2026-12-11 | |
| A10 | No visibility measurement and no Scoorpe integration; site is built SEO/GEO/AEO-ready only | User decision 2026-12-11 | Phase 18 removed |
