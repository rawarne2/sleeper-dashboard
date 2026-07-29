# Placeholder fixture data

The JSON files in this directory are **placeholders** — minimal valid shapes
that satisfy the TypeScript imports in `e2e/fixtures/api.ts` and let the
Playwright config/tooling typecheck and list specs before any real specs
exist.

They do not reflect real backend responses. A later task (C2 — "Capture E2E
fixtures from backend") replaces each file with a real captured response
(e.g. via `GET /api/dashboard/league/:leagueId`, `GET /api/players/all`,
etc. against a live backend) so that mocked E2E specs exercise realistic
data shapes.

Files:
- `dashboard_league.json` — mocks `GET /api/dashboard/league/**`
- `players_all.json` — mocks `GET /api/players/all**`
- `providers.json` — mocks `GET /api/trade-analyzer/providers`
- `analyze_echo.json` — mocks `POST /api/trade-analyzer/analyze`
