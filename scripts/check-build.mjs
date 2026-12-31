#!/usr/bin/env node
/**
 * Build-output guard: rules from docs/web_standards_research.md that depend on
 * the rendered HTML rather than on src/data, so they cannot live in
 * src/data/data.test.ts.
 *
 * Checks every HTML page under build/ for:
 *   - every <img> has a non-empty alt, a numeric width and a numeric height
 *     (errors; a missing dimension is a layout shift waiting to happen)
 *   - images other than the first on a page carry loading="lazy" (warning)
 *   - a unique, non-empty <title> and a meta description (errors)
 *
 * Usage: npm run check:build   (after npm run build)
 * Exits 1 when any error is found. Warnings never fail the build.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('.');
const BUILD = path.join(ROOT, 'build');

function htmlFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) htmlFiles(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

const files = htmlFiles(BUILD).sort();
if (files.length === 0) {
  console.error('check:build: no HTML files under build/. Run `npm run build` first.');
  process.exit(1);
}

const errors = [];
const warnings = [];
const titles = new Map();

for (const file of files) {
  const rel = path.relative(BUILD, file);
  const html = fs.readFileSync(file, 'utf8');

  const title = (html.match(/<title>([\s\S]*?)<\/title>/) ?? [])[1]?.trim() ?? '';
  if (!title) errors.push(`${rel}: empty or missing <title>`);
  else if (titles.has(title)) errors.push(`${rel}: <title> duplicates ${titles.get(title)}: "${title}"`);
  else titles.set(title, rel);

  if (!/<meta\s+name="description"\s+content="[^"]+"/.test(html)) errors.push(`${rel}: missing meta description`);

  const imgs = html.match(/<img\b[^>]*>/g) ?? [];
  imgs.forEach((tag, i) => {
    const where = `${rel}: ${tag.slice(0, 80)}`;
    if (!/\balt="[^"]+"/.test(tag)) errors.push(`${where}: missing alt text`);
    if (!/\bwidth="\d+"/.test(tag)) errors.push(`${where}: missing width`);
    if (!/\bheight="\d+"/.test(tag)) errors.push(`${where}: missing height`);
    if (i > 0 && !/loading="lazy"/.test(tag)) warnings.push(`${where}: below the first image but not loading="lazy"`);
  });
}

for (const w of warnings) console.log(`warning: ${w}`);
for (const e of errors) console.error(`error: ${e}`);
console.log(`\ncheck:build: ${files.length} pages, ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
