import { test, expect, pickExampleLeague } from './fixtures/api';

test('first visit shows the league picker and loads standings', async ({ page }) => {
  // pickExampleLeague asserts the first-visit dialog is visible, then chooses
  // the captured "Salt Factory" league.
  await pickExampleLeague(page);

  // Standings is the default tab once a league is chosen.
  await expect(page.getByRole('tab', { name: /standings/i })).toHaveAttribute(
    'aria-selected',
    'true'
  );
  await expect(page.getByRole('tablist')).toBeVisible();

  // Real content from the captured bundle: the first team's manager name.
  await expect(page.getByText('cahron').first()).toBeVisible();
});
