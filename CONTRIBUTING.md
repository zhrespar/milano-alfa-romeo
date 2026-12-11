# Contributing

## Branches
`main` (release) ← `develop` (integration) ← `feature/<area>`. Open PRs into `develop`; `develop` → `main` only for approved releases.

## Commits
[Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `chore:`, `ci:`, `test:`, `perf:`, `refactor:`, `style:`.

## Before pushing
1. `npm test` (lint, typecheck, build, e2e) passes.
2. Docs updated (`docs/ROADMAP.md`, `CHANGELOG.md`).
3. No secrets, `.env` files, confidential documents or unlicensed media staged (`git diff --cached`).
4. Never force-push or rewrite shared history.

## Content rules
Only verified business information (with source) goes into `src/data` and `src/content`. See `docs/ASSUMPTIONS.md`.
