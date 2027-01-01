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
 *   - every page carries the site footer (error)
 *   - the sitemap gives article pages their own date and other pages none (errors)
 *   - every internal link (href="/..." or src="/...") resolves to a built page
 *     or file (errors; a renamed route would otherwise break silently)
 *   - /blog/rss.xml and /blog/feed.json exist and list one entry per published
 *     article, and every article page links to both as alternates (errors)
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

  if (!html.includes('id="site-footer"')) errors.push(`${rel}: missing the site footer`);

  const imgs = html.match(/<img\b[^>]*>/g) ?? [];
  imgs.forEach((tag, i) => {
    const where = `${rel}: ${tag.slice(0, 80)}`;
    if (!/\balt="[^"]+"/.test(tag)) errors.push(`${where}: missing alt text`);
    if (!/\bwidth="\d+"/.test(tag)) errors.push(`${where}: missing width`);
    if (!/\bheight="\d+"/.test(tag)) errors.push(`${where}: missing height`);
    if (i > 0 && !/loading="lazy"/.test(tag)) warnings.push(`${where}: below the first image but not loading="lazy"`);
  });
}

/**
 * Sitemap dates: an article page carries its `updated` or `date` from the
 * frontmatter as lastmod; every other page carries no lastmod at all.
 */
function checkSitemapDates(errors) {
  const sitemapFile = fs.readdirSync(BUILD).find((f) => /^sitemap-\d+\.xml$/.test(f));
  if (!sitemapFile) { errors.push('sitemap: not found under build/'); return; }
  const xml = fs.readFileSync(path.join(BUILD, sitemapFile), 'utf8');
  const articles = fs.readdirSync(path.join(ROOT, 'src/content/blog')).filter((f) => f.endsWith('.md'));
  const seen = new Set();
  for (const m of xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]*)<\/lastmod>)?/g)) {
    const [, loc, lastmod] = m;
    // Only an article's own page counts; /blog/guides/ and /blog/tags/ are lists.
    const candidate = loc.match(/\/blog\/([^/]+)\/$/)?.[1];
    const slug = candidate && articles.includes(`${candidate}.md`) ? candidate : undefined;
    if (slug) seen.add(slug);
    if (!slug) { if (lastmod) errors.push(`sitemap: ${loc} has a lastmod (${lastmod}); only articles carry one`); continue; }
    const fm = fs.readFileSync(path.join(ROOT, 'src/content/blog', `${slug}.md`), 'utf8');
    const expected = /^updated:\s*"?(\d{4}-\d{2}-\d{2})/m.exec(fm)?.[1] ?? /^date:\s*"?(\d{4}-\d{2}-\d{2})/m.exec(fm)?.[1];
    if (!lastmod || new Date(lastmod).toISOString() !== new Date(`${expected}T00:00:00Z`).toISOString()) errors.push(`sitemap: ${loc} lastmod ${lastmod ?? 'missing'} (expected ${expected})`);
  }
  for (const a of articles) {
    const slug = a.replace(/\.md$/, '');
    if (!seen.has(slug)) errors.push(`sitemap: article ${slug} missing`);
  }
}

/**
 * Internal links: every href or src that starts with a single "/" must point at
 * a built page (a directory's index.html), a built file, or a route the site
 * serves from elsewhere (none today). Anchors and query strings are ignored.
 */
function checkInternalLinks(errors) {
  const seen = new Set();
  for (const file of htmlFiles(BUILD)) {
    const html = fs.readFileSync(file, 'utf8');
    for (const m of html.matchAll(/\b(?:href|src)="(\/[^"#?]*)/g)) {
      const target = m[1];
      const key = `${path.relative(BUILD, file)} -> ${target}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const abs = path.join(BUILD, decodeURIComponent(target));
      const isDir = fs.existsSync(abs) && fs.statSync(abs).isDirectory();
      const ok = isDir
        ? fs.existsSync(path.join(abs, 'index.html'))
        : fs.existsSync(abs) || fs.existsSync(`${abs}.html`);
      if (!ok) errors.push(`broken internal link: ${key}`);
    }
  }
}

/**
 * Feeds: one entry per published article in each feed, and autodiscovery on
 * every article page. `published` counts the non-draft articles in src/content.
 */
function checkFeeds(errors) {
  const src = path.join(ROOT, 'src/content/blog');
  const published = fs.readdirSync(src).filter((f) => f.endsWith('.md'))
    .filter((f) => !/^draft:\s*true$/m.test(fs.readFileSync(path.join(src, f), 'utf8'))).length;

  const rssPath = path.join(BUILD, 'blog/rss.xml');
  const jsonPath = path.join(BUILD, 'blog/feed.json');
  if (!fs.existsSync(rssPath) || !fs.existsSync(jsonPath)) {
    errors.push('blog/rss.xml or blog/feed.json: missing feed');
    return;
  }
  const rss = fs.readFileSync(rssPath, 'utf8');
  const items = (rss.match(/<item>/g) ?? []).length;
  if (items !== published) errors.push(`blog/rss.xml: ${items} items for ${published} published articles`);
  if (/<&(?!amp;|lt;|gt;|quot;|apos;)/.test(rss)) errors.push('blog/rss.xml: unescaped ampersand');
  let json;
  try {
    json = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  } catch (e) {
    errors.push(`blog/feed.json: not valid JSON (${e.message})`);
    return;
  }
  if (json.version !== 'https://jsonfeed.org/version/1.1') errors.push('blog/feed.json: not a JSON Feed 1.1 document');
  if (json.items?.length !== published) errors.push(`blog/feed.json: ${json.items?.length} items for ${published} published articles`);

  for (const slug of fs.readdirSync(src).map((f) => f.replace(/\.md$/, ''))) {
    const page = path.join(BUILD, 'blog', slug, 'index.html');
    if (!fs.existsSync(page)) continue;
    const html = fs.readFileSync(page, 'utf8');
    for (const href of ['/blog/rss.xml', '/blog/feed.json']) {
      if (!html.includes(`href="${href}"`)) errors.push(`blog/${slug}/index.html: missing feed alternate ${href}`);
    }
  }
}

checkFeeds(errors);
checkInternalLinks(errors);
checkSitemapDates(errors);

/** The footer is the one place on every page that offers the feeds and the contact link. */
console.log(`\ncheck:build: ${files.length} pages, ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
