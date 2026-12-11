# Crawler Policy (proposal — client decision required)

Search/answer-retrieval crawlers and AI-training crawlers serve different purposes and are controlled separately in `robots.txt`.

| Purpose | User agents (examples) | Proposed |
|---|---|---|
| Classic search | Googlebot, Bingbot, YandexBot, Applebot | Allow |
| AI search / answer retrieval | OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User | Allow (needed for AI answers to cite the site) |
| AI model training | GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot | **Client decision** — default proposal: allow (public marketing content), can be disallowed without affecting classic search |

Non-production (`SITE_ENV != production`): `Disallow: /` for all + `noindex` meta.
User-agent names change; verify against each vendor's official documentation at launch (Phase 12). `llms.txt` is optional and experimental.
