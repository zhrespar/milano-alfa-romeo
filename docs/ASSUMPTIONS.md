# Assumptions

Every assumption must be confirmed or rejected by the client before it reaches user-facing copy or structured data.

| # | Assumption | Status | Notes |
|---|---|---|---|
| A1 | Repository lives under personal account `zhrespar` until transferred to a TrairX organization | Confirmed by user (2026-12-11) | Transfer is possible later via GitHub settings |
| A2 | Node.js 24 used in CI (`.nvmrc`); Next.js 16 requires ≥ 20.9 | Engineering choice | Local env: Node 24.10.0, npm 11.6.0 |
