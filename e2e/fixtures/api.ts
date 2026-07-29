import { readFileSync } from 'node:fs';
import { test as base, expect } from '@playwright/test';
import type { ApiOptions } from '../../playwright.config';

// Load the captured fixtures at runtime. Static JSON imports would require ESM
// import attributes (`with { type: 'json' }`) under this `"type": "module"`
// package on Node 20+, so read + parse instead to stay transform-agnostic.
const loadJson = (name: string) =>
  JSON.parse(readFileSync(new URL(`./data/${name}`, import.meta.url), 'utf8'));

const bundle = loadJson('dashboard_league.json');
const playersAll = loadJson('players_all.json');
const providers = loadJson('providers.json');
const analyze = loadJson('analyze_echo.json');

export const test = base.extend<ApiOptions>({
  mockApi: [true, { option: true }],
  page: async ({ page, mockApi }, use) => {
    if (mockApi) {
      await page.route('**/api/dashboard/league/**', (r) => r.fulfill({ json: bundle }));
      await page.route('**/api/players/all**', (r) => r.fulfill({ json: playersAll }));
      await page.route('**/api/trade-analyzer/providers', (r) => r.fulfill({ json: providers }));
      await page.route('**/api/trade-analyzer/analyze', (r) => r.fulfill({ json: analyze }));
      await page.route('**/api/trade-analyzer/feedback', (r) => r.fulfill({ json: { status: 'success' } }));
      await page.route('**/api/ktc/refresh**', (r) => r.fulfill({ status: 429, json: { error: 'mocked out' } }));
    }
    await use(page);
  },
});
export { expect };

/** First-visit helper. Fresh Playwright contexts have empty IndexedDB
 *  (sleeper-players-db) and localStorage (sleeper_client_id), so the
 *  league-picker dialog always shows — no manual storage reset needed. */
export async function pickExampleLeague(page: import('@playwright/test').Page, name = /Salt Factory/) {
  await page.goto('/');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name }).first().click();
}
