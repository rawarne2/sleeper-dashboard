import { test, expect, pickExampleLeague } from './fixtures/api';

test('analyzes a trade and renders graded results', async ({ page, mockApi }) => {
  await pickExampleLeague(page);
  await page.getByRole('tab', { name: /trade analyzer/i }).click();

  // Two team dropdowns (side A, then side B). Pick a different team for each;
  // side B disables the team already chosen on side A, so use a later option.
  const teamSelects = page.locator('select', { hasText: 'Select a team' });
  await teamSelects.nth(0).selectOption({ index: 1 });
  await teamSelects.nth(1).selectOption({ index: 2 });

  // Add one player to each side (first option is the placeholder).
  await page.locator('#trade-side-a-asset-select').selectOption({ index: 1 });
  await page.locator('#trade-side-b-asset-select').selectOption({ index: 1 });

  if (!mockApi) {
    // Live only: pin the deterministic, free "echo" provider before analyzing.
    // In the mocked project the analyze route is stubbed, so this is skipped.
    await page.getByRole('button', { name: /AI Settings/i }).click();
    await page.getByLabel('Provider').selectOption('echo');
  }

  await page.getByRole('button', { name: /analyze trade/i }).click();

  // The captured analyze fixture has winner side_b with letter grades D+/B+.
  const results = page.locator('#trade-analyzer-results');
  await expect(results).toBeVisible();
  await expect(results.getByLabel('Trade grade B+').first()).toBeVisible();
  await expect(results.getByLabel('Trade grade D+').first()).toBeVisible();
});
