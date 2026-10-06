import { expect, test } from '@playwright/test';

test('portfolio loads and primary navigation works', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { name: /Building intelligent systems/i })).toBeVisible();
  await expect(page.getByText('Saurabh Jaju', { exact: false }).first()).toBeVisible();
  await page.getByRole('link', { name: 'AI Lab', exact: true }).click();
  await expect(page.locator('#lab')).toBeVisible();
  await expect(page.getByRole('button', { name: /Inspect Agent node/i })).toBeVisible();
  await page.getByRole('button', { name: /Inspect Evaluation node/i }).click();
  await expect(page.getByText('ACTIVE NODE / EVALUATION')).toBeVisible();
});

test('reduced motion remains usable', async ({ browser }) => {
  const context = await browser.newContext({ baseURL: 'http://127.0.0.1:4173/saurabh-ai-portfolio/', reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('./');
  await expect(page.getByRole('heading', { name: /Let's build intelligent systems/i })).toBeVisible();
  await context.close();
});

test('AI Lab explains tool integration categories when selected', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: /Inspect Tools node/i }).click();
  await expect(page.getByRole('status')).toContainText('ACTIVE NODE / TOOLS');
  const integrations = page.locator('.tool-integrations');
  for (const tool of ['GitHub', 'APIs', 'Databases', 'Enterprise systems', 'Developer tools']) {
    await expect(integrations.getByText(tool, { exact: true })).toBeVisible();
  }
});

test('AI capabilities present the full practical engineering surface area', async ({ page }) => {
  await page.goto('./');
  const section = page.locator('#capabilities');
  for (const capability of ['GenAI', 'Agentic AI', 'RAG', 'AI Automation', 'AI Developer Tooling', 'Enterprise AI', 'Evaluation', 'Cloud AI']) {
    await expect(section.getByRole('heading', { name: capability, exact: true })).toBeVisible();
  }
  await expect(section.getByText(/production-minded AI systems/i)).toBeVisible();
  await expect(section.getByText(/quality gates/i)).toBeVisible();
});

test('technology stack is grouped by engineering domain', async ({ page }) => {
  await page.goto('./');
  const section = page.locator('#stack');
  for (const group of ['Software Engineering', 'Cloud & DevOps', 'Data', 'AI Engineering', 'Developer AI']) {
    await expect(section.getByRole('heading', { name: group, exact: true })).toBeVisible();
  }
  await expect(section.getByText('Java', { exact: true })).toBeVisible();
  await expect(section.getByText('LLMs', { exact: true })).toBeVisible();
  await expect(section.getByText('AI Evaluation', { exact: true })).toBeVisible();
});

test('project case studies show bounded evidence and real repository links', async ({ page }) => {
  await page.goto('./');
  const section = page.locator('#work');
  for (const project of ['XSD → Java → JSON Schema', 'AI / Developer Automation', 'WASOLA / API Modernization', 'Jarvis / Intelligent Assistant', 'WhatsApp Business Assistant']) {
    await expect(section.getByRole('heading', { name: project, exact: true })).toBeVisible();
  }
  await expect(section.getByRole('link', { name: 'Open repository ↗' }).first()).toHaveAttribute('href', /github\.com\/saurabhjaju2418\//);
  await expect(section.getByText(/metrics|%|\b[0-9]+x\b/i)).toHaveCount(0);
});

test('experience presents an engineering trajectory without invented metrics', async ({ page }) => {
  await page.goto('./');
  const section = page.locator('#experience');
  await expect(section.getByRole('heading', { name: /Enterprise engineering → AI engineering/i })).toBeVisible();
  await expect(section.getByText('AI ENGINEERING', { exact: true })).toBeVisible();
  await expect(section.getByText('SOFTWARE ENGINEERING', { exact: true })).toBeVisible();
  await expect(section.getByText('CLOUD / DEVOPS', { exact: true })).toBeVisible();
  await expect(section.getByText(/Java · APIs · Microservices · Enterprise integration/i)).toBeVisible();
  await expect(section.getByText(/\b[0-9]+%|\b[0-9]+ years?\b/i)).toHaveCount(0);
});

test('build log presents active work without a fabricated contribution graph', async ({ page }) => {
  await page.goto('./');
  const section = page.locator('#build-log');
  await expect(section.getByRole('heading', { name: 'Still building.' })).toBeVisible();
  await expect(section.getByText('Agentic engineering experiments')).toBeVisible();
  await expect(section.getByText('Developer automation')).toBeVisible();
  await expect(section.getByText('Portfolio system')).toBeVisible();
  await expect(section.locator('svg')).toHaveCount(0);
});

test('personal section uses original lightweight visual panels', async ({ page }) => {
  await page.goto('./');
  const section = page.locator('#personal');
  await expect(section.getByRole('heading', { name: /Engineering is the craft/i })).toBeVisible();
  await expect(section.locator('.poster')).toHaveCount(3);
  const portrait = section.getByRole('img', { name: 'Portrait of Saurabh Jaju' });
  await expect(portrait).toHaveAttribute('src', /\/assets\/saurabh-avatar\.jpg$/);
  await expect.poll(() => portrait.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  await expect(section.getByText('DUBAI')).toBeVisible();
  await expect(section.getByText('TRAVEL / 01')).toBeVisible();
  await expect(section.getByText('OMAN / 02')).toBeVisible();
});

test('contact links use the established professional destinations', async ({ page }) => {
  await page.goto('./');
  const section = page.locator('#contact');
  await expect(section.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', 'https://github.com/saurabhjaju2418');
  await expect(section.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', 'https://ae.linkedin.com/in/saurabhjaju');
  await expect(section.getByRole('link', { name: /Email/ })).toHaveAttribute('href', 'mailto:saurabhjaju2418@gmail.com');
});

test('responsive layout and AI Lab touch targets pass the viewport matrix', async ({ page }) => {
  for (const width of [360, 390, 768, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./');
    const dimensions = await page.evaluate(() => ({ document: document.documentElement.scrollWidth, viewport: window.innerWidth }));
    expect(dimensions.document, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
    const tools = page.getByRole('button', { name: /Inspect Tools node/i });
    const box = await tools.boundingBox();
    expect(box?.height, `touch target height at ${width}px`).toBeGreaterThanOrEqual(44);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./');
  const menu = page.getByRole('button', { name: 'Open navigation' });
  await menu.focus();
  await expect(menu).toBeFocused();
});

test('small informational labels meet WCAG AA contrast on the dark canvas', async ({ page }) => {
  await page.goto('./');
  const colors = await page.locator('.hero-meta, .hero-scroll, .section-number, .evolution-item small, .lab-node span, .cap-top span, .timeline span, .build-log em, .footer').evaluateAll(elements => {
    const luminance = (rgb: string) => {
      const values = rgb.match(/[\d.]+/g)?.slice(0, 3).map(Number) ?? [0, 0, 0];
      const linear = values.map(value => { const channel = value / 255; return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4; });
      return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
    };
    const background = luminance('rgb(5, 5, 5)');
    return elements.map(element => {
      const foreground = luminance(getComputedStyle(element).color);
      return (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
    });
  });
  expect(colors.length).toBeGreaterThan(0);
  expect(Math.min(...colors)).toBeGreaterThanOrEqual(4.5);
});

