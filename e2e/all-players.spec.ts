import { test, expect, pickExampleLeague } from './fixtures/api';

test('all players grid sorts and filters', async ({ page }) => {
  await pickExampleLeague(page);
  await page.getByRole('tab', { name: /all players/i }).click();
  await expect(page.getByRole('tab', { name: /all players/i })).toHaveAttribute(
    'aria-selected',
    'true'
  );

  const rows = page.locator('table tbody tr');
  await expect(rows.first()).toBeVisible();
  const total = await rows.count();
  expect(total).toBeGreaterThan(1);

  // Sort by a populated numeric column (Start%). Clicking twice flips the
  // direction desc -> asc, so the top row's player must change.
  const firstPlayer = () => rows.first().locator('td').nth(1);
  const startHeader = page.getByRole('button', { name: 'Start' });

  await startHeader.click();
  await expect(startHeader).toHaveText(/▼/); // descending applied
  const topDescending = await firstPlayer().innerText();

  await startHeader.click();
  await expect(startHeader).toHaveText(/▲/); // ascending applied
  const topAscending = await firstPlayer().innerText();

  expect(topAscending).not.toBe(topDescending);

  // A position filter narrows the grid.
  await page.getByRole('button', { name: 'QB', exact: true }).click();
  await expect(rows.first()).toBeVisible();
  await expect.poll(() => rows.count()).toBeLessThan(total);
});
