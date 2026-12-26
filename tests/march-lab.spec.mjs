import { test, expect } from '@playwright/test';

test('March Lab distinguishes actual matchups from a full bracket replay', async ({ page }) => {
  await page.goto('/projects#march_madness_predictor');
  const card = page.locator('#march_madness_predictor');
  await card.scrollIntoViewIfNeeded();
  await expect(card.getByRole('heading', { name: 'March Lab', exact: true })).toBeVisible();
  await expect(card).toContainText('The 2027 field awaits announcement.');
  await expect(card).toContainText('377 games');
  await expect(card).toContainText('269 winners given the actual matchups');
  await expect(card).toContainText('239 when earlier picks determined who advanced');
  await expect(card.getByRole('link', { name: 'View on GitHub, March Lab', exact: true })).toHaveAttribute(
    'href', 'https://github.com/roni-altshuler/march_madness_predictor'
  );
  await expect(card.locator('.repo-name')).toHaveText('march_madness_predictor');
  await expect(card.locator('.repo-meta')).toContainText('Python');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
