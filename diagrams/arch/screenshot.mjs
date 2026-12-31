#!/usr/bin/env node
/**
 * Rasterize architecture diagrams over the site's page colors, for visual review.
 *
 *   node diagrams/arch/screenshot.mjs <id> [<id> ...]
 *
 * Writes build/arch-shots/<id>.png: the same diagram on the dark page, the
 * dark card, the white card and the light page. Uses the headless Chrome that
 * Remotion downloaded and puppeteer-core, which Remotion already depends on.
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'build/arch-shots');
const BGS = ['#0f1412', '#ffffff'];
const SCALE = 0.6; // small enough to read in one look
const exe = execSync('ls node_modules/.remotion/chrome-headless-shell/*/linux-arm64/*/headless_shell').toString().trim().split('\n')[0];
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({ executablePath: exe, headless: 'shell', args: ['--no-sandbox', '--disable-gpu'], timeout: 30000 });
try {
  for (const id of process.argv.slice(2)) {
    const svg = fs.readFileSync(path.join(ROOT, 'public/blog/diagrams', `${id}.svg`), 'utf8');
    const cells = BGS.map((bg) => `<div style="background:${bg};padding:12px">${svg}</div>`).join('');
    const html = `<html><body style="margin:0;display:grid;grid-template-columns:1fr 1fr;gap:6px;background:#888;width:max-content">${cells}</body></html>`;
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'load' });
    await page.setViewport({ width: 1800, height: 2200, deviceScaleFactor: SCALE });
    const png = path.join(OUT, `${id}.png`);
    await page.screenshot({ path: png, fullPage: true });
    console.log(png);
    await page.close();
  }
} finally {
  await browser.close();
}
