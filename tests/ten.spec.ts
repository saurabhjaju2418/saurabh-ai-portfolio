import { expect, test } from '@playwright/test';

test('10/10 pass: hero photo, résumé, OG png', async ({ page }) => {
  await page.goto('/');
  const photo = page.getByRole('img', { name: 'Portrait of Saurabh Jaju' });
  await expect(photo).toBeVisible();
  await expect(photo).toHaveAttribute('width', '760');
  const resume = page.getByRole('link', { name: /Download résumé/ });
  await expect(resume).toHaveAttribute('download', /Saurabh-Jaju-Resume\.pdf/);
  const href = await resume.getAttribute('href');
  // Résumé is embedded as a data URI so it ships in the text-only snapshot push.
  expect(href).toMatch(/^data:application\/pdf;base64,/);
  expect(href!.length).toBeGreaterThan(10000);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og\.png$/);
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveCount(1);
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute('content', /7 live products/);
  await expect(page.locator('meta[name="twitter:image:alt"]')).toHaveAttribute('content', /7 live products/);
  await expect(page.locator('.hero-proof')).toHaveAttribute('aria-label', /7 live products/);
  const og = await page.request.get('/og.png');
  expect(og.ok()).toBeTruthy();
});

test('10/10 pass: Hindi and Arabic translate body copy, English stays default', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByText(/private document vault where documents never leave/i)).toBeVisible();
  await page.getByLabel(/Language/).selectOption('hi');
  await expect(page.locator('html')).toHaveAttribute('lang', 'hi');
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await expect(page.locator('#work').getByText(/प्राइवेट डॉक्यूमेंट वॉल्ट/)).toBeVisible();
  await expect(page.getByText(/रिज़्यूमे डाउनलोड करें/)).toBeVisible();
  await page.getByLabel(/Language/).selectOption('ar');
  await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('#work').getByText(/خزنة مستندات خاصة/)).toBeVisible();
  await expect(page.getByText(/تنزيل السيرة الذاتية/)).toBeVisible();
});

test('10/10 pass: day theme primary button contrast + no overflow with photo', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: /Day/ }).click();
  await expect(page.locator('html[data-theme="day"]')).toHaveCount(1);
  await page.waitForTimeout(500);
  const color = await page.locator('.button.primary').evaluate(el => getComputedStyle(el).color);
  expect(color).toBe('rgb(255, 255, 255)');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
});

test('10/10 pass: real Beacon + VaultFind screenshots load in Work', async ({ page }) => {
  await page.goto('/');
  for (const name of [/Screenshot of the live Beacon/, /Screenshot of the live VaultFind/]) {
    const img = page.locator('#work').getByRole('img', { name });
    await img.scrollIntoViewIfNeeded();
    await expect(img).toBeVisible();
    await expect(img).toHaveAttribute('loading', 'lazy');
    await expect(img).toHaveAttribute('width', '960');
    await expect(img).toHaveAttribute('height', '600');
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  }
  await expect(page.locator('#work').getByText('Live app — real screenshot of the public landing page')).toHaveCount(2);
});

test('plain-English flow summary on all seven project cards', async ({ page }) => {
  await page.goto('/');
  const flows = page.locator('#work .plain-flow');
  await expect(flows).toHaveCount(7);
  for (const title of ['Beacon', 'VaultFind', 'Resilient Order Fulfillment', 'Progressive Delivery', 'Jazz UI Kit', 'Jazz Love Mosaic', 'Jazz OS']) {
    await expect(page.locator('#work').getByRole('heading', { name: new RegExp(title) })).toBeVisible();
  }
  await expect(flows.first().getByText('In plain English')).toBeVisible();
  await expect(flows.first().locator('ol li')).toHaveCount(3);
  await expect(page.locator('#work').getByText(/NOT LIVE/)).toHaveCount(0);
  await expect(page.locator('body')).not.toContainText(/WASOLA/i);
});
