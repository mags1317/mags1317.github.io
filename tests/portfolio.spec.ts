import { expect, test } from '@playwright/test';
import { resume } from '../src/data/resume';

test('résumé and project navigation work at the root and on direct visits', async ({ page }, info) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Miguel Ángel García Sepúlveda');
  await expect(page.getByRole('link', { name: 'LinkedIn', exact: true })).toHaveAttribute('href', resume.linkedin);
  await expect(page.locator('a[href^="mailto:"], a[href^="tel:"]')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(await page.evaluate(() => innerWidth));
  await expect(page.getByText(resume.homepage.tagline, { exact: true })).toBeInViewport();
  await expect(page.getByText(resume.homepage.headline, { exact: true })).toBeInViewport();
  await expect(page.locator('main header').getByText(resume.homepage.intro, { exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Professional Summary' })).toBeHidden();
  await expect(page.getByText('AI-Assisted Software Engineering & Automation', { exact: false })).toBeVisible();
  await expect(page.getByText('MCP Server (September 2025)', { exact: false })).toBeVisible();
  await expect(page.getByText('Programming Foundations', { exact: false })).toHaveCount(0);
  await expect(page.getByText('Intro to Visual Studio Code', { exact: false })).toHaveCount(0);
  await expect(page.locator('ul[aria-label="Selected work"]')).toHaveCount(0);
  const experience = await page.getByRole('heading', { name: 'Professional Experience' }).boundingBox();
  const tools = await page.getByRole('heading', { name: 'Tools', exact: true }).boundingBox();
  expect(experience!.y).toBeLessThan(tools!.y);
  await expect(page.getByText(resume.location, { exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Download PDF' })).toHaveAttribute('href', '/resume.pdf');
  expect((await page.request.get('/resume.pdf')).headers()['content-type']).toContain('application/pdf');
  await expect(page.getByRole('link', { name: 'AI-Assisted Computer Vision Annotation Platform', exact: true })).toHaveAttribute('href', '/projects/computer-vision/');
  expect(await page.locator('main h2').allTextContents()).toEqual(['Professional Summary', 'Professional Experience', 'Core Competencies', 'Tools', 'Education', 'Languages', 'Certifications & Professional Development']);
  await page.screenshot({ path: info.outputPath('resume.png'), fullPage: true });

  await page.getByRole('link', { name: 'Explore experience', exact: true }).click();
  await expect(page).toHaveURL('/#experience');
  await expect(page.getByRole('heading', { name: 'Professional Experience' })).toBeInViewport();
  await page.getByRole('link', { name: 'Selected projects', exact: true }).click();
  await expect(page).toHaveURL('/projects/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Projects');
  await page.getByRole('link', { name: 'Read the case study: MiMusik' }).click();
  await expect(page).toHaveURL('/projects/mimusik/');

  for (const path of ['/projects/', '/projects/mimusik/']) {
    expect((await page.goto(path))?.status()).toBe(200);
  }
  await expect(page.getByText('Active product')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Visit MiMusik' })).toHaveAttribute('href', 'https://mi-musik.pages.dev/');
  await expect(page.locator('a[href*="whatsapp"], a[href*="wa.me"], audio')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(await page.evaluate(() => innerWidth));
  await page.screenshot({ path: info.outputPath('mimusik.png'), fullPage: true });
});

test('theme persists across reload and navigation', async ({ page }) => {
  await page.goto('/');
  const theme = page.getByRole('button', { name: 'Dark theme' });
  await expect(theme).toHaveAttribute('aria-pressed', 'false');
  await theme.click();
  await expect(page.locator('html')).toHaveClass('dark');
  await page.reload();
  await expect(theme).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Projects', exact: true }).click();
  await expect(page).toHaveURL('/projects/');
  await expect(page.locator('html')).toHaveClass('dark');
  await theme.click();
  await page.reload();
  await expect(theme).toHaveAttribute('aria-pressed', 'false');
});

test('print action opens the browser print dialog and dark mode prints legibly', async ({ page }, info) => {
  await page.addInitScript(() => {
    window.print = () => document.documentElement.setAttribute('data-print-requested', 'true');
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Dark theme' }).click();
  await page.getByRole('button', { name: 'Print / PDF' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-print-requested', 'true');
  await page.emulateMedia({ media: 'print' });
  await expect(page.getByText(resume.homepage.tagline, { exact: true })).toBeHidden();
  await expect(page.getByText(resume.homepage.headline, { exact: true })).toBeVisible();
  await expect(page.getByText(resume.location, { exact: true })).toBeVisible();
  await expect(page.locator('main header').getByText(resume.homepage.intro, { exact: true })).toBeHidden();
  await expect(page.getByRole('link', { name: /linkedin\.com\/in\// })).toHaveAttribute('href', resume.linkedin);
  await expect(page.locator('a[href^="mailto:"], a[href^="tel:"]')).toHaveCount(0);
  const experience = await page.getByRole('heading', { name: 'Professional Experience' }).boundingBox();
  const tools = await page.getByRole('heading', { name: 'Tools', exact: true }).boundingBox();
  expect(experience!.y).toBeLessThan(tools!.y);
  await expect(page.getByRole('navigation')).toBeHidden();
  await expect(page.getByRole('button', { name: 'Print / PDF' })).toBeHidden();
  await expect(page.getByRole('heading', { name: 'Professional Experience' })).toHaveCSS('color', 'rgb(0, 0, 0)');
  await expect(page.getByRole('heading', { name: 'Professional Summary' })).toBeVisible();
  for (const section of await page.locator('main section').all()) {
    await expect(section).toBeVisible();
  }
  await expect(page.getByText('Tailoring Trainings with AI', { exact: false })).toBeVisible();
  if (info.project.name === 'desktop') {
    await page.pdf({ path: info.outputPath('resume-print.pdf'), format: 'Letter' });
  }
});

test('fictional preview generates no request or navigation', async ({ page }) => {
  await page.goto('/projects/mimusik/');
  await page.getByLabel('Fictional occasion').selectOption('an imaginary graduation');
  await page.getByLabel('Song language').selectOption('English');
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  await page.getByRole('button', { name: 'Preview request' }).click();
  await expect(page.getByRole('status')).toHaveText('Song in English for an imaginary graduation.');
  await expect(page).toHaveURL('/projects/mimusik/');
  expect(requests).toEqual([]);
});

test('static résumé remains readable and demo stays disabled without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  try {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Certifications & Professional Development' })).toBeVisible();
    await page.goto('/projects/mimusik/');
    await expect(page.getByText('The preview requires JavaScript.')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Preview request' })).toBeDisabled();
  } finally {
    await page.close();
  }
});

test('project card flips accessibly and emits local events', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/projects/');
  const card = page.getByRole('article', { name: 'MiMusik' });
  const button = card.getByRole('button', { name: 'Discover the story' });
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await card.evaluate((el) => {
    el.addEventListener('project_card_flip', (event) => {
      el.setAttribute('data-test-event', JSON.stringify((event as CustomEvent).detail));
    });
  });
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(card.getByRole('button', { name: 'Back to overview' })).toHaveAttribute('aria-expanded', 'true');
  await expect(card.getByText('From idea to market.')).toBeVisible();
  await expect(card).toHaveAttribute('data-test-event', '{"project_id":"mimusik","flipped":true}');
  await expect(card.getByRole('link', { name: 'Read the case study: MiMusik' })).toBeVisible();
  await page.keyboard.press('Space');
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await expect(card.getByRole('heading', { name: 'MiMusik' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(await page.evaluate(() => innerWidth));
});

test('project card content and case study remain available without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  try {
    await page.goto('/projects/');
    await expect(page.getByText('From idea to market.')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Discover the story' })).toHaveCount(0);
    await page.getByRole('link', { name: 'Read the case study: MiMusik' }).click();
    await expect(page).toHaveURL('/projects/mimusik/');
  } finally {
    await page.close();
  }
});


test('project index exposes all three case studies and the active product link', async ({ page }) => {
  await page.goto('/projects/');
  await expect(page.locator('[data-project-card]')).toHaveCount(3);
  await expect(page.getByRole('link', { name: 'Visit MiMusik' })).toHaveAttribute('href', 'https://mi-musik.pages.dev/');
  await expect(page.getByRole('article', { name: 'Tarifa Abierta' }).getByText('In development')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(await page.evaluate(() => innerWidth));
  await page.getByRole('link', { name: 'Read the case study: AI-Assisted Computer Vision Annotation Platform' }).click();
  await expect(page).toHaveURL('/projects/computer-vision/');
  await expect(page.getByRole('heading', { name: 'Architectural contributions' })).toBeVisible();
  await expect(page.getByText('Decisions I owned:', { exact: false })).toBeVisible();
  await expect(page.getByText('Collaborative decisions:', { exact: false })).toBeVisible();
  await expect(page.getByText('Existing enterprise standards:', { exact: false })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(await page.evaluate(() => innerWidth));
  await page.getByRole('link', { name: 'All projects' }).click();
  await page.getByRole('link', { name: 'Read the case study: Tarifa Abierta' }).click();
  await expect(page).toHaveURL('/projects/tarifa-abierta/');
  await expect(page.getByRole('heading', { name: 'Project principles' })).toBeVisible();
  for (const principle of ['Lawful data access', 'Privacy by design', 'Financial sustainability', 'Transparency and reproducibility', 'Provider-independent architecture']) {
    await expect(page.getByText(principle, { exact: true })).toBeVisible();
  }
});
