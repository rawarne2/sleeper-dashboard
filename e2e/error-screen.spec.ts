import { test, expect } from './fixtures/api';

test('backend unreachable with empty cache shows the error screen', async ({ page }) => {
  // Registered after the fixture mocks, so this abort wins (routes are LIFO).
  await page.route('**/api/**', (route) => route.abort());
  await page.goto('/');
  await page
    .getByRole('dialog')
    .getByRole('button', { name: /Salt Factory/ })
    .first()
    .click();
  await expect(page.getByRole('button', { name: /retry/i })).toBeVisible();
});
