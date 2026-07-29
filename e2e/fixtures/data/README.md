# E2E fixture data

The JSON files in this directory are **real backend responses** captured from a
locally-seeded backend (task C2). The mocked Playwright project fulfills every
`/api/*` route from these files, so they are real-shaped and contain enough data
for the UI to render (12 teams in standings, rows in the player grid, and a
gradeable trade).

Captured from example league `1333945997071515648` ("Salt Factory", season
**2026**, **superflex** dynasty, **tep**) via an in-process Starlette
`TestClient` against a dedicated seeded SQLite DB. The `dashboard_league.json`
bundle is the full response (rosters reference every player id in `data.players`,
so it is intentionally not trimmed); `players_all.json` is trimmed to the first
50 players to keep the repo light.

Files:
- `dashboard_league.json` — mocks `GET /api/dashboard/league/**`
  (`?season=2026&league_format=superflex&is_redraft=false&tep_level=tep`)
- `players_all.json` — mocks `GET /api/players/all**` (trimmed to 50 players)
- `providers.json` — mocks `GET /api/trade-analyzer/providers`
- `analyze_echo.json` — mocks `POST /api/trade-analyzer/analyze` (`provider: echo`)

## Refreshing these fixtures

Run from the **backend** repo (`sleeper-backend/`) with its venv. Seed a
dedicated DB, then capture the four responses in-process.

```bash
# 1. Seed a dedicated SQLite DB (network; ~3-8 min: Sleeper players, KTC values,
#    the 3 example leagues' rosters/users/research, and NFL week stats).
unset TEST_DATABASE_URI
export DATABASE_URL="sqlite:///$(pwd)/e2e_seed.db"
.venv/bin/python scripts/seed_three_leagues.py --reset

# 2. Capture the four responses via an in-process TestClient. REDIS_URL='' forces
#    the compute path (no Redis needed). Point OUT at this directory and hit:
#      GET  /api/dashboard/league/1333945997071515648?season=2026&league_format=superflex&is_redraft=false&tep_level=tep
#      GET  /api/players/all?league_format=superflex&is_redraft=false&tep_level=tep&season=2026&league_id=1333945997071515648   (trim players to 50)
#      GET  /api/trade-analyzer/providers
#      POST /api/trade-analyzer/analyze   {league_id, season:"2026", side_a/side_b:{roster_id, player_ids, pick_ids}, provider:"echo"}
export REDIS_URL=''
# ...write each response to this directory as the matching *.json file...

# 3. Delete the seed DB afterwards (do not commit it): rm -f e2e_seed.db*
```

Optionally cross-check the two envelope shapes against the committed contract
models: `web.schemas.DashboardLeagueResponse.model_validate(...)` and
`web.schemas.PlayersAllResponse.model_validate(...)`.
