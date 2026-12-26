import { expect, test } from '@playwright/test';

async function ready(page, route) {
  await page.goto(route);
  await page.waitForFunction(() => document.querySelector('.menu-button')?.style.visibility === 'visible');
}
async function checkStaticCue(page, card, property = 'border-color') {
  await card.scrollIntoViewIfNeeded();
  await page.mouse.move(1, 1);
  const initial = await card.evaluate((el, prop) => getComputedStyle(el).getPropertyValue(prop), property);
  for (const fraction of [0.3, 0.7]) {
    const box = await card.boundingBox();
    const y = Math.max(100, Math.min(box.y + box.height * 0.5, page.viewportSize().height - 24));
    await page.mouse.move(box.x + box.width * fraction, y);
    await expect(card).not.toHaveCSS(property, initial);
    await expect(card).toHaveCSS('transform', 'none');
    await expect(card.locator('svg').first().or(card.locator('img').first()).first()).toHaveCSS('transform', 'none');
  }
  await page.mouse.move(1, 1);
  await expect(card).toHaveCSS(property, initial);
  await expect(card).toHaveCSS('transform', 'none');
}

test('research and software panels show stationary outlines on hover', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Hover is checked with a mouse.');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  for (const [route, selector] of [['/research', '#technion-phd'], ['/projects', '#nfl_predictor'], ['/', '.current-research']]) {
    await ready(page, route);
    await checkStaticCue(page, page.locator(selector));
  }
});

test('affiliations and contact links show hover rings and support keyboard activation', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Hover is checked with a mouse.');
  await ready(page, '/');
  const affiliation = page.locator('.affiliation').first();
  await checkStaticCue(page, affiliation, 'box-shadow');
  await affiliation.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/research#technion-phd$/);
  await ready(page, '/contact');
  await checkStaticCue(page, page.locator('.contact-channel').first(), 'box-shadow');
});

test('motion preferences stop transitions without removing focus or hover cues', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Preference changes are checked on desktop.');
  await ready(page, '/projects');
  const card = page.locator('#motorsportverse');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(card).toHaveCSS('transition-duration', '0s');
  await checkStaticCue(page, card);
  await page.getByRole('link', { name: 'GitHub profile' }).focus();
  await page.keyboard.press('Tab');
  await expect(card.getByRole('link')).toBeFocused();
  await expect(card.getByRole('link')).toHaveCSS('outline-style', 'solid');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(card).not.toHaveCSS('transition-duration', '0s');
  await expect(card).toHaveCSS('transform', 'none');
});

test('touch navigation stays usable without tilting the reading panels', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === 'desktop', 'Touch input is checked at both mobile widths.');
  await ready(page, '/');
  await page.locator('.affiliation').first().tap();
  await expect(page).toHaveURL(/\/research#technion-phd$/);
  const card = page.locator('#technion-phd');
  await card.locator('h2').tap();
  await expect(card).toHaveCSS('transform', 'none');
  await expect(card.locator('a')).toBeVisible();
});
