import { spawn, execFileSync } from 'node:child_process';
import { chromium } from '@playwright/test';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';

const url = 'http://127.0.0.1:4322';
const output = 'dist/resume.pdf';
const server = spawn(process.execPath, ['node_modules/.bin/astro', 'preview', '--host', '127.0.0.1', '--port', '4322', '--strictPort'], { stdio: 'inherit' });
let browser;
try {
  for (let i = 0; ; i++) {
    if (server.exitCode !== null) throw new Error('Preview server exited');
    if (await fetch(url).then(r => r.ok).catch(() => false)) break;
    if (i === 100) throw new Error('Preview server did not start');
    await delay(100);
  }
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined });
  const page = await browser.newPage({ colorScheme: 'light' });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: output, format: 'Letter', preferCSSPageSize: true, tagged: true, printBackground: true });
  const extracted = execFileSync('pdftotext', [output, '-'], { encoding: 'utf8' }).replace(/\s+/g, ' ');
  for (const required of ['Miguel Ángel García Sepúlveda', 'Guadalajara, Mexico', 'Tech Lead', 'Tech Mahindra', 'Oct 2025', 'Tekzenit Mexico', 'Sep 2025', 'Professional Experience', 'Core Competencies', 'Terraform', 'GitHub Copilot', 'LinkedIn'.toLowerCase(), 'Certifications & Professional Development']) {
    if (!extracted.toLowerCase().includes(required.toLowerCase())) throw new Error('Missing PDF text: ' + required);
  }
  if (extracted.indexOf('Professional Experience') > extracted.indexOf('Core Competencies')) throw new Error('Unexpected PDF reading order');
  const pageCount = Number(execFileSync('pdfinfo', [output], { encoding: 'utf8' }).match(/^Pages:\s+(\d+)/m)?.[1]);
  if (pageCount !== 2) throw new Error('Unexpected PDF page count: ' + pageCount);
  console.log(`Validated ${output} (${pageCount} pages; selectable text and reading order checked).`);
} finally {
  await browser?.close();
  if (server.exitCode === null) {
    server.kill();
    await once(server, 'exit');
  }
}
