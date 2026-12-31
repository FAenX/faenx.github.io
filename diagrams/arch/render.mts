#!/usr/bin/env node
/**
 * Render the architecture diagrams (static SVG) and run the gate on them.
 *
 *   node diagrams/arch/render.mts            write every diagram in ./index.mts, then check_arch.py
 *   node diagrams/arch/render.mts rusha-context [id ...]   only these
 *
 * Output: public/blog/diagrams/<id>.svg and src/lib/diagram-sizes.json
 * (the width and height of every rendered diagram, read by the project
 * page and the markdown image plugin so the image box is reserved before
 * the file loads).
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const ROOT = path.resolve(here, '../..');
const OUT_DIR = path.join(ROOT, 'public/blog/diagrams');
const SIZES = path.join(ROOT, 'src/lib/diagram-sizes.json');

const { diagrams } = await import('./index.mts');
const wanted = process.argv.slice(2);
const selected = wanted.length ? diagrams.filter((d) => wanted.includes(d.id)) : diagrams;
if (wanted.length && selected.length !== wanted.length) {
  console.error(`unknown id(s): ${wanted.filter((w) => !selected.some((d) => d.id === w)).join(', ')}`);
  process.exit(2);
}

const sizes = fs.existsSync(SIZES) ? JSON.parse(fs.readFileSync(SIZES, 'utf8')) : {};
for (const d of selected) {
  const svg = d.render();
  const m = /height="(\d+)"/.exec(svg);
  if (!m) throw new Error(`${d.id}: no height`);
  fs.writeFileSync(path.join(OUT_DIR, `${d.id}.svg`), svg);
  sizes[`/blog/diagrams/${d.id}.svg`] = { width: 880, height: Number(m[1]) };
  console.log(`wrote public/blog/diagrams/${d.id}.svg (${m[1]}px tall)`);
}
fs.mkdirSync(path.dirname(SIZES), { recursive: true });
fs.writeFileSync(SIZES, JSON.stringify(Object.fromEntries(Object.entries(sizes).sort(([a], [b]) => a.localeCompare(b))), null, 2) + '\n');

const files = selected.map((d) => path.join(OUT_DIR, `${d.id}.svg`));
try {
  const out = execFileSync('python3', [path.join(ROOT, 'diagrams/check_arch.py'), ...files], { encoding: 'utf8' });
  process.stdout.write(out);
} catch (exc) {
  process.stdout.write(exc.stdout ?? '');
  process.exit(1);
}
