# Technical SEO Audit — milanoalfaromeo.com

Date: 2026-12-11. Lab observations from HTTP/HTML only (no Search Console / analytics access).

| Area | Finding | Severity |
|---|---|---|
| Stack | IIS 10 / ASP.NET 4 / Plesk; Bootstrap, jQuery, Owl Carousel, Fotorama | info |
| HTTPS | `http://` returns **200** (no redirect to HTTPS) | high |
| Host | `www.` and apex both return 200, no redirect, no canonical → duplicate hosts | high |
| robots.txt | **404** (missing) | medium |
| XML sitemap | `/sitemap.xml` exists, generated 2015-10-27 by XmlSitemapGenerator; lists `http://` MVC-style URLs (`/Home/...`) — **all 14 non-root URLs return 404** | high |
| URL structure | All pages are `/?page=XXX[&id=YYY]` query strings on `/`; not descriptive | high |
| Titles | Every page title is identical: "Milano Alfaromeo" | high |
| Meta description | Same generic description sitewide | high |
| Meta keywords | Present (ignored by Google) | info |
| Headings | Home has 5 `<h1>`; inner pages have **no** `<h1>` | high |
| Canonical | None | high |
| `lang` attribute | Missing on `<html>` (content is Turkish) | medium |
| Structured data | None (no JSON-LD / microdata) | high |
| Open Graph / Twitter cards | None | medium |
| Image alt text | Only the logo has `alt="logo"`; ~all other images lack alt | high |
| Viewport | Zoom disabled | high (a11y) |
| Broken resources | `/_data/_company/header_images/05.jpg` failed to load (timeout/no response) during audit | low |
| Stale content | 2014 campaign, ~2015 used-car listings with old TRY prices, "21 yıllık" (implies text from ~2019) | high (trust/E-E-A-T) |
| Performance | Home HTML 27 KB; ~1 MB of images on home (carousel PNGs 250–290 KB each, unoptimized PNG); 7 render-blocking CSS files | medium |
| Third-party | Twitter widget, legacy Google Maps embed | low |

## Migration implications
- The `/?page=` URLs are the only live content URLs; they must 301 to new clean URLs. Query-string redirects need rules matching on query (`page`, `id`), not path → see `../seo/REDIRECT_MAP.csv`.
- Old `/Home/...` sitemap URLs are already 404; redirecting them is optional (low value) but cheap — included.
- Consolidate to a single HTTPS host (production team decides www vs apex).
