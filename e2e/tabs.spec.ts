import { test, expect, pickExampleLeague } from './fixtures/api';

test('tab switches update selection and the URL hash', async ({ page }) => {
  await pickExampleLeague(page);

  const standings = page.getByRole('tab', { name: /standings/i });
  const allPlayers = page.getByRole('tab', { name: /all players/i });
  const analyzer = page.getByRole('tab', { name: /trade analyzer/i });

  await expect(standings).toHaveAttribute('aria-selected', 'true');

  await allPlayers.click();
  await expect(allPlayers).toHaveAttribute('aria-selected', 'true');
  await expect(page).toHaveURL(/#all-players$/);

  await analyzer.click();
  await expect(analyzer).toHaveAttribute('aria-selected', 'true');
  await expect(page).toHaveURL(/#trade-analyzer$/);

  await allPlayers.click();
  await expect(allPlayers).toHaveAttribute('aria-selected', 'true');
  await expect(page).toHaveURL(/#all-players$/);
});

test('deep-linking to a tab restores it from saved league state', async ({ page }) => {
  await pickExampleLeague(page);

  // The league id is now persisted in IndexedDB for this context, so a hard
  // navigation to the analyzer hash should skip the picker and land on the tab.
  await page.goto('/#trade-analyzer');
  await expect(page.getByRole('tab', { name: /trade analyzer/i })).toHaveAttribute(
    'aria-selected',
    'true'
  );
});
