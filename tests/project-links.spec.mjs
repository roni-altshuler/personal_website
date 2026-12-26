import { test, expect } from '@playwright/test';

test('repository cards explain their results and limitations without demo links', async ({ page }) => {
  await page.goto('/');
  const gridiron = page.locator('.selected-project-copy').filter({ hasText: 'Gridiron' });
  await expect(gridiron).toContainText('NFL and college football');
  await page.getByRole('link', { name: 'All Projects', exact: true }).click();
  await expect(page).toHaveURL(/\/projects$/);

  await expect(page.getByRole('main')).not.toContainText(/GitHub snapshot|Code ahead of demo|Published|View demo|I build forecasting/i);
  const raceiq = page.getByRole('article', { name: 'RaceIQ (Formula 1)', exact: true });
  await expect(raceiq).toHaveAttribute('id', 'f1_predictions');
  await expect(raceiq).toContainText('interactive circuit maps and estimated elevation profiles for selected 2026 Grand Prix venues');
  await expect(raceiq).toContainText('fictional race');
  await expect(raceiq).toContainText('pit strategy lab');
  await expect(raceiq).toContainText('no verified race-winner forecasts');
  await expect(page.getByRole('main')).not.toContainText(/motorsportverse/i);
  await expect(page.locator('a[href*="motorsportverse"]')).toHaveCount(0);
  const nfl = page.getByRole('article', { name: 'Gridiron' });
  await expect(nfl).toContainText('5,834 NFL games');
  await expect(nfl).toContainText('Elo scored slightly better');
  const hardwood = page.getByRole('article', { name: 'Hardwood' });
  await expect(hardwood).toContainText('25 December 2026');
  await expect(hardwood).toContainText('273 of 453');
  await expect(hardwood).toContainText('inconclusive against Elo');
  const pitchverse = page.getByRole('article', { name: 'Pitchverse' });
  await expect(pitchverse).toContainText('historical test');
  await expect(pitchverse).toContainText('no verified hit rate');
  await expect(page.getByRole('article', { name: 'SongAnalyzer' })).toContainText('exploratory');
  const tennis = page.getByRole('article', { name: 'Tennis Predictor', exact: true });
  await expect(tennis).toContainText('All players and ratings are fictional');
  await expect(tennis).toContainText('synthetic data');
  await expect(tennis).toContainText('no real-world accuracy record');
});

test('featured and full project cards show only language, stars and forks in the metadata row', async ({ page, request }) => {
  const repositories = await (await request.get('/api/github')).json();
  for (const [route, count] of [['/', 2], ['/projects', 7]]) {
    await page.goto(route);
    const cards = page.locator('.project-card');
    await expect(cards).toHaveCount(count);
    await expect(cards.locator('time, .repo-push')).toHaveCount(0);
    for (const card of await cards.all()) {
      await expect(card).not.toContainText(/\b(?:pushed|updated)\b/i);
      const name = (await card.locator('.repo-name').innerText()).trim();
      const repo = repositories.find(entry => entry.name === name);
      await expect(card.locator('.repo-meta > span')).toHaveText([
        repo.language, /^\d+ stars?$/, /^\d+ forks?$/,
      ]);
    }
  }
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
  expect(snapshot.map(repo => repo.name)).not.toContain('motorsportverse');
  expect(snapshot.filter(repo => repo.name === 'f1_predictions')).toEqual([
    {
      name: 'f1_predictions', language: 'Python',
      stars: expect.any(Number), forks: expect.any(Number), watchers: expect.any(Number),
      updatedAt: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/),
    },
  ]);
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
    expect(Date.parse(repo.updatedAt)).not.toBeNaN();
    await expect(card.locator('.repo-meta')).toContainText(repo.stars + ' star');
    const action = card.getByRole('link');
    await expect(action).toHaveCount(1);
    await expect(action).toHaveText('View on GitHub');
    await expect(action).toHaveAccessibleName('View on GitHub, ' + await card.getByRole('heading').innerText());
    await expect(action).toHaveAttribute('href', 'https://github.com/roni-altshuler/' + repo.name);
  }
  expect(calls).toEqual([]);
});

test('old and current project bookmarks reach the same standalone RaceIQ link', async ({ page }) => {
  for (const anchor of ['motorsportverse', 'f1_predictions']) {
    await page.goto('/projects#' + anchor);
    const card = page.locator('#f1_predictions');
    await expect(card.locator('h2')).toBeInViewport();
    await expect(page.locator(':target')).toHaveAttribute('id', anchor);
    const link = card.getByRole('link');
    await expect(link).toHaveCount(1);
    await expect(link).toHaveText('View on GitHub');
    await expect(link).toHaveAttribute('href', 'https://github.com/roni-altshuler/f1_predictions');
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  }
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
  await expect(page.locator('#technion-phd')).toContainText('Second-year PhD student');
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
