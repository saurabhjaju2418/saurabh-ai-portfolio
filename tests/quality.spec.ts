import { expect, test } from '@playwright/test';

const viewports = [
  { name: 'desktop-1440', width: 1440, height: 1000 },
  { name: 'desktop-1280', width: 1280, height: 900 },
  { name: 'small-laptop-1024', width: 1024, height: 900 },
  { name: 'tablet-768', width: 768, height: 900 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-360', width: 360, height: 800 },
];

test.describe('portfolio quality gates', () => {
  for (const viewport of viewports) {
    test(`${viewport.name} has no horizontal overflow and renders navigation`, async ({ browser }) => {
      const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } });
      const page = await context.newPage();
      const errors: string[] = [];
      page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
      page.on('pageerror', error => errors.push(error.message));
      await page.goto('/', { waitUntil: 'networkidle' });
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.getByRole('navigation')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width + 1);
      expect(errors).toEqual([]);
      await context.close();
    });
  }

  test('mobile navigation is keyboard accessible', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const menu = page.getByRole('button', { name: 'Open navigation' });
    await menu.focus();
    await expect(menu).toBeFocused();
    await menu.press('Enter');
    await expect(page.getByRole('link', { name: 'About' })).toBeVisible();
  });

  test('all internal anchors resolve to sections', async ({ page }) => {
    await page.goto('/');
    const anchors = await page.locator('a[href^="#"]').evaluateAll(as => as.map(a => a.getAttribute('href')));
    for (const href of anchors) {
      if (href && href !== '#top') await expect(page.locator(href)).toHaveCount(1);
    }
  });

  test('reduced motion disables long-running animations', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto('/');
    const state = await page.evaluate(() => ({
      media: matchMedia('(prefers-reduced-motion: reduce)').matches,
      durations: ['.hero-glow', '.lab-orbit', '.hero-scroll span'].map(selector => getComputedStyle(document.querySelector(selector)!).animationDuration),
      scrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
    }));
    expect(state.media).toBeTruthy();
    expect(state.durations.every(value => value === '0.01ms' || value === '0s')).toBeTruthy();
    expect(state.scrollBehavior).toBe('auto');
    await context.close();
  });

  test('basic accessibility structure is present', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html[lang="en"]')).toHaveCount(1);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h2')).toHaveCount(10);
    await expect(page.locator('a[href^="mailto:"]')).toHaveCount(1);
    await expect(page.locator('a[target="_blank"][rel="noreferrer"]')).toHaveCount(23);
    // QA pass: skip link, pressed state, live-evidence links (no dead repos)
    await expect(page.getByRole('link', { name: 'Skip to content' })).toHaveCount(1);
    await expect(page.getByRole('button', { name: /Inspect Agent node/i })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('a[href="https://beacon-ctm.pages.dev/"]')).toHaveCount(3);
    await expect(page.locator('a[href="https://vaultfind.pages.dev/"]')).toHaveCount(3);
    await expect(page.getByText('330', { exact: false }).first()).toBeVisible();
  });

  test('launch checklist SEO and accessibility essentials are present', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Saurabh Jaju — AI Engineer');
    await expect(page.locator('meta[name="description"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /https:\/\//);
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveCount(1);
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
    await expect(page.locator('img:not([alt])')).toHaveCount(0);
    const robots = await page.request.get('/robots.txt');
    const robotsProjectPath = await page.request.get('/saurabh-ai-portfolio/robots.txt');
    const sitemap = await page.request.get('/sitemap.xml');
    const sitemapProjectPath = await page.request.get('/saurabh-ai-portfolio/sitemap.xml');
    expect(robots.ok() || robotsProjectPath.ok()).toBeTruthy();
    expect(sitemap.ok() || sitemapProjectPath.ok()).toBeTruthy();
  });

});

test('eye-catchy sections: diagrams, lab progress, i18n headings, day theme', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.capability .mini-flow')).toHaveCount(8);
  await expect(page.locator('.evolution-item .icon-tile')).toHaveCount(9);
  await expect(page.locator('.lab-node .lab-node-icon')).toHaveCount(8);
  await page.getByRole('button', { name: /Inspect Evaluation node/i }).click();
  await expect(page.getByText('Step 7 of 8')).toBeVisible();
  await page.getByLabel(/Language/).selectOption('hi');
  await expect(page.getByRole('heading', { name: /सिस्टम, सिर्फ़ नारे नहीं/ })).toBeVisible();
  await page.getByRole('button', { name: /दिन/ }).click(); // theme labels translate with body copy
  await expect(page.locator('html[data-theme="day"]')).toHaveCount(1);
});
