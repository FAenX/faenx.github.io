#!/usr/bin/env node
/**
 * Render the social preview cards (Open Graph / X card) as 1200 x 630 PNGs.
 *
 * One card per published article in src/content/blog/ goes to
 * public/blog/social/<slug>.png, and the default card used by every other
 * page goes to public/social/default.png. The page <head> (Base.astro) points
 * at them through og:image and twitter:image.
 *
 * Usage: npm run social
 */
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { info } from '../src/data/data.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const ENTRY = path.resolve(__dirname, 'Root.tsx');
const ARTICLES = path.resolve(ROOT, 'src/content/blog');

const DOMAIN_LABELS: Record<string, string> = {
  'platform-engineering': 'Platform Engineering',
  'data-platform-engineering': 'Data Platform Engineering',
  'agent-systems': 'Agent Systems',
  'applied-analytics': 'Applied Analytics',
};

// The frontmatter block of a markdown article as a flat string / boolean map.
function frontmatter(file: string): Record<string, string | boolean> {
  const text = fs.readFileSync(file, 'utf8');
  const match = text.match(/^---\n([\s\S]*?)\n---/);
  if (!match) throw new Error(`${file} has no frontmatter`);
  const data: Record<string, string | boolean> = {};
  for (const line of match[1].split('\n')) {
    const m = line.match(/^([a-z]+):\s*(.*)$/);
    if (!m) continue;
    data[m[1]] = m[2] === 'false' ? false : m[2] === 'true' ? true : m[2].replace(/^"(.*)"$/, '$1');
  }
  return data;
}

async function main() {
  const serveUrl = await bundle({ entryPoint: ENTRY, publicDir: path.resolve(__dirname, 'public') });
  // Props go to both calls: a composition's defaults can depend on its props.
  const render = async (out: string, props: Record<string, string>) => {
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const composition = await selectComposition({ serveUrl, id: 'social-card', inputProps: props });
    return renderStill({ composition, serveUrl, output: out, inputProps: props, imageFormat: 'png' });
  };

  // The default card carries the name, the title and the first sentence of the profile.
  const firstSentence = `${info.about.split('. ')[0]}.`;
  await render(path.resolve(ROOT, 'public/social/default.png'), { kicker: info.title, title: info.name, author: firstSentence, line: info.title, site: 'faenx.github.io' });
  console.log('  public/social/default.png');

  const manifest: Record<string, { title: string; date: string }> = {};
  for (const file of fs.readdirSync(ARTICLES).filter((f) => f.endsWith('.md')).sort()) {
    const fm = frontmatter(path.join(ARTICLES, file));
    if (fm.draft === true) continue;
    const slug = file.replace(/\.md$/, '');
    const out = path.resolve(ROOT, 'public/blog/social', `${slug}.png`);
    // The card carries the title as it was rendered. The manifest records it
    // so a test can tell when a card is stale (a retitled article).
    manifest[slug] = { title: String(fm.title), date: String(fm.date ?? '') };
    await render(out, {
      kicker: DOMAIN_LABELS[String(fm.domain)] ?? 'Article',
      title: String(fm.title),
      author: info.name,
      line: info.title,
      site: 'faenx.github.io',
    });
    console.log(`  public/blog/social/${slug}.png`);
  }
  fs.writeFileSync(path.resolve(ROOT, 'public/blog/social/manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  console.log('  public/blog/social/manifest.json');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
