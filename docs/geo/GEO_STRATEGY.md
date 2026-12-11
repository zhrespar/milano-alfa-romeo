# GEO Strategy (Generative Engine Optimization) — initial

Date: 2026-12-11 · Status: draft. No visibility guarantees. Each AI platform retrieves and ranks differently; there is no single algorithm.

## Current GEO readiness (observed)
| Signal | State |
|---|---|
| Clear entity name | ❌ 4 different names used |
| Machine-readable entity (JSON-LD) | ❌ none |
| Consistent NAP | ⚠ present only on contact page |
| Hours | ❌ missing |
| Service descriptions | ⚠ exist but on query-string URLs with no titles/H1 |
| Freshness | ❌ 2014–2015 content |
| Crawl access | ⚠ no robots.txt; sitemap broken |
| Third-party corroboration (GBP, directories, social) | unknown — to verify |

## Approach
1. **One canonical entity**: a single name, legal name, address, phones, hours, founding year — in `src/data/business.ts` feeding both visible UI and JSON-LD (`ENTITY_MAP.json`).
2. **Answer-first copy**: each page opens with a self-contained 1–2 sentence answer (who/what/where).
3. **Specific, verifiable facts** over adjectives (e.g. "101-point inspection incl. OBD diagnostics and paint-thickness measurement").
4. **Consistent off-site profile** (client action): Google Business Profile, Bing Places, Apple Business Connect, Yandex — same NAP.
5. **Crawler access**: allow search/answer crawlers; training crawlers per client decision (`CRAWLER_POLICY.md`).
6. **llms.txt**: optional, experimental — may be added as a plain summary; not a ranking factor or standard.
7. **Measure** with `QUERY_BANK.md` before/after launch (Scoorpe, once access is verified — not integrated).

## Platform notes (to be checked against official docs before launch — not re-verified in this session)
Google Search / AI Mode rely on Google's index (Googlebot); `Google-Extended` controls Gemini training use, not Search. Bing index feeds Copilot and is also used by several AI assistants. ChatGPT search uses `OAI-SearchBot`; Claude uses `Claude-SearchBot`/`Claude-User`; Perplexity uses `PerplexityBot`.
