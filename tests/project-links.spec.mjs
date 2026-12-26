import { test, expect } from '@playwright/test';

test('published projects distinguish demos, source and evaluation links', async ({ page }) => {
  await page.goto('/');
  const gridiron = page.locator('.selected-project-copy').filter({ hasText: 'Gridiron' });
  await expect(gridiron).toContainText('NFL and college football');
  await page.getByRole('link', { name: 'All Projects', exact: true }).click();
  await expect(page).toHaveURL(/\/projects$/);

  const nfl = page.getByRole('article', { name: 'Gridiron' });
  await expect(nfl.getByRole('link', { name: 'Read the NFL evaluation' })).toHaveAttribute(
    'href', 'https://github.com/roni-altshuler/nfl_predictor#how-forecasts-are-checked'
  );
  await expect(nfl).toContainText('5,834 NFL games');

  const hardwood = page.getByRole('article', { name: 'Hardwood' });
  await expect(hardwood.getByRole('link', { name: 'Read the NBA record' })).toHaveAttribute(
    'href', 'https://github.com/roni-altshuler/nba_predictor#how-to-read-the-record'
  );
  await expect(hardwood).toContainText('25 December 2026');
  await expect(hardwood).toContainText('273 of 453');

  const pitchverse = page.getByRole('article', { name: 'Pitchverse' });
  await expect(pitchverse.getByRole('link', { name: 'How Pitchverse measures accuracy' })).toHaveAttribute(
    'href', 'https://github.com/roni-altshuler/soccer_predictor#how-to-read-the-numbers'
  );
  await expect(pitchverse).toContainText('historical test');
  await expect(pitchverse).toContainText('no verified hit rate');

  const tennis = page.getByRole('article', { name: 'Baseline Tennis Predictor' });
  await tennis.scrollIntoViewIfNeeded();
  await expect(tennis).toContainText('All players and ratings are fictional');
  await expect(tennis.getByRole('link', { name: 'View synthetic demo: Baseline Tennis Predictor' })).toHaveAttribute(
    'href', 'https://roni-altshuler.github.io/tennis_predictor/'
  );
  await expect(tennis.getByRole('link', { name: 'View code: Baseline Tennis Predictor on GitHub' })).toHaveAttribute(
    'href', 'https://github.com/roni-altshuler/tennis_predictor'
  );
  await expect(tennis.getByRole('link', { name: 'How Baseline calculates probabilities' })).toHaveAttribute(
    'href', 'https://github.com/roni-altshuler/tennis_predictor#how-it-works'
  );
  await expect(tennis.locator('.repo-status')).toHaveText('Synthetic demo');
});

test('project cards and static endpoint agree without client-side metadata requests', async ({ page, request }) => {
  const calls = [];
  page.on('request', req => {
    if (/api\.github\.com|\/api\/github/.test(req.url())) calls.push(req.url());
  });
  const data = await request.get('/api/github');
  expect(data.status()).toBe(200);
  const snapshot = await data.json();
  expect(snapshot).toHaveLength(7);
  await page.goto('/projects');
  await expect(page.locator('article.project-card')).toHaveCount(snapshot.length);
  await expect(page.locator('.project-card img')).toHaveCount(0);
  for (const repo of snapshot) {
    expect(Object.keys(repo).sort()).toEqual(['forks', 'language', 'name', 'stars', 'updatedAt', 'watchers']);
    const card = page.locator('#' + repo.name);
    await expect(card).toHaveAccessibleName(/\S/);
    await expect(card.locator('.repo-name')).toHaveText(repo.name);
    await expect(card.locator('.repo-meta')).toContainText(repo.language);
    await expect(card.locator('.repo-meta')).toContainText(repo.forks + ' fork');
    await expect(card.locator('.repo-meta time')).toHaveAttribute('datetime', repo.updatedAt);
    const stars = card.locator('.repo-meta a');
    await expect(stars).toContainText(repo.stars + ' star');
    await expect(stars).toHaveAttribute('href', 'https://api.github.com/repos/roni-altshuler/' + repo.name + '/stargazers');
    await expect(stars).toHaveAccessibleName(/public stargazers.*JSON/);
    await expect(card.locator('.project-actions a').first()).toHaveAttribute('href', 'https://github.com/roni-altshuler/' + repo.name);
  }
  expect(calls).toEqual([]);
});

test('recruiter overview keeps identity, research and contact visible on laptops', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'This case sets its own laptop viewports.');
  for (const [width, height] of [[1280, 720], [1366, 768], [1440, 900], [1920, 1080]]) {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName('Roni Altshuler');
    await expect(page.locator('.hero-portrait img')).toBeInViewport({ ratio: 0.99 });
    await expect(page.locator('.hero-actions a').last()).toBeInViewport({ ratio: 0.99 });
    await expect(page.locator('.affiliation').last()).toBeInViewport({ ratio: 0.9 });
    await expect(page.getByRole('heading', { name: 'Outside of Research' })).toBeVisible();
    await expect(page.locator('.home-note')).toContainText('coffee shop');
  }
  await page.goto('/research');
  await expect(page.locator('#technion-phd')).toContainText('November 2026');
  await expect(page.locator('#technion-phd')).toContainText('earlier experience in spatial analysis');
});

test('the approved portrait keeps the full width and crops only below the crossed arms', async ({ page }) => {
  await page.goto('/');
  const portrait = page.locator('.hero-portrait img');
  await expect(portrait).toHaveAttribute('src', '/portraits/roni-altshuler-profile.webp');
  const frame = await portrait.evaluate(async image => {
    await image.decode();
    const bounds = image.getBoundingClientRect();
    const style = getComputedStyle(image);
    return {
      original: [image.naturalWidth, image.naturalHeight],
      rows: bounds.height * image.naturalWidth / bounds.width,
      crop: style.objectFit,
      alignment: style.objectPosition,
    };
  });
  expect(frame.original).toEqual([1122, 1402]);
  expect(frame.rows).toBeCloseTo(1224, 0);
  expect(frame.crop).toBe('cover');
  expect(frame.alignment).toBe('50% 0%');
  const person = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  expect(person.image).toBe('https://www.ronialtshuler.com/portraits/roni-altshuler-profile.webp');
});
