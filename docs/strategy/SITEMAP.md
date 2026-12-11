# Proposed Sitemap & Page Architecture

Status: **implemented 2026-12-11** for /, /hizmetler, 8 service pages, /hakkimizda, /iletisim, /sss (conditional pages and legal pages not built yet), pending client answers in `../audit/MISSING_INFORMATION.md`. Language: **Turkish** (the current site and market are Turkish; English version only if the client confirms). Pages marked *(conditional)* are built only if the service is confirmed active.

```
/                                   Ana sayfa
/hizmetler                          Hizmetler (hub)
  /hizmetler/periyodik-bakim-mekanik
  /hizmetler/kaporta-boya
  /hizmetler/ekspertiz
  /hizmetler/lastik-otel
  /hizmetler/arac-teslim-alma
  /hizmetler/yol-yardim       (incl. Castrol Service Point, if confirmed)
  /hizmetler/oto-kuafor-boya-koruma
  /hizmetler/yedek-parca
/alfa-romeo-bakim-onarim            (conditional: specialist page, wording must not imply "yetkili")
/sigorta                            (conditional: licensing confirmed)
/ikinci-el                          (conditional: live inventory available)
/hakkimizda
/iletisim                           NAP, map, hours, form
/sss                                FAQ hub (only real customer questions)
/kvkk  /cerez-politikasi            Legal (KVKK)
/404
```

## Page specs
| URL | Purpose / intent | Primary topic (hypothesis) | H1 (draft) | Schema | Conversion |
|---|---|---|---|---|---|
| `/` | Brand + local discovery, navigational/commercial | Maslak oto servis, Alfa Romeo özel servis | Maslak'ta 1998'den beri özel oto servis* | WebSite, AutoRepair (Organization @id), WebPage | Call / appointment request |
| `/hizmetler` | Service discovery | oto servis hizmetleri Maslak | Hizmetlerimiz | WebPage, BreadcrumbList, ItemList of Service | Choose service |
| `/hizmetler/periyodik-bakim-mekanik` | Commercial/transactional | periyodik bakım Maslak | Periyodik bakım ve mekanik onarım | Service (provider → @id), BreadcrumbList, FAQPage (if real FAQs) | Appointment |
| `/hizmetler/kaporta-boya` | Commercial | kaporta boya, boyasız göçük düzeltme | Kaporta, boya ve boyasız göçük onarımı | Service | Quote request |
| `/hizmetler/ekspertiz` | Commercial/info | oto ekspertiz Maslak, 101 nokta kontrol | 101 noktada oto ekspertiz | Service | Appointment |
| `/hizmetler/lastik-otel` | Commercial | lastik oteli İstanbul | Lastik otel ve mevsimlik lastik saklama | Service | Call |
| `/hizmetler/arac-teslim-alma` | Commercial | aracı adresten alan servis | Aracınızı adresinizden alıp teslim ediyoruz | Service | Request pick-up |
| `/hizmetler/yol-yardim` | Urgent/transactional | 7/24 yol yardım Maslak | 7/24 yol yardım ve çekici | Service | **Call emergency line** |
| `/hizmetler/oto-kuafor-boya-koruma` | Commercial | oto kuaför, boya koruma | Oto kuaför ve boya koruma | Service | Appointment |
| `/hizmetler/yedek-parca` | Commercial | Alfa Romeo yedek parça İstanbul | Alfa Romeo, Lancia ve Jeep yedek parça | Service | Call / parts enquiry |
| `/hakkimizda` | Trust / entity | Milano Alfa hakkında | 1998'den bugüne Milano Alfa | AboutPage, Organization | → services |
| `/iletisim` | Navigational/local | Milano Alfa adres telefon | İletişim ve yol tarifi | ContactPage, AutoRepair | Call, directions, form |
| `/sss` | Informational / AEO | — | Sıkça sorulan sorular | FAQPage (no rich-result guarantee) | → service pages |

\* Headlines are drafts; final copy in Phase 06/08 after facts are confirmed.

## Content blocks per service page (template)
1. H1 + one-sentence direct answer (what, where, for whom).
2. What is included (real list from current site).
3. Process / steps (how the visit works).
4. Brands serviced (confirmed list, text — no third-party logos).
5. FAQ (3–6 real questions).
6. NAP + hours + CTA. 7. Related services (internal links).

## Internal linking
Home → hub → each service; every service → 2–3 related services + contact; footer NAP on all pages; breadcrumbs on all non-home pages.
