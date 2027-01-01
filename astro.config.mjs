import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { satteriDiagramImages } from './src/lib/diagram-images.mjs';
import { satteriCodeCopy } from './src/lib/code-copy.mjs';
import fs from 'node:fs';
import path from 'node:path';

const ARTICLE_DATES = new Map(
  fs.readdirSync(path.resolve('src/content/blog'))
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const text = fs.readFileSync(path.resolve('src/content/blog', file), 'utf-8');
      const date = /^updated:\s*"?(\d{4}-\d{2}-\d{2})/m.exec(text)?.[1] ?? /^date:\s*"?(\d{4}-\d{2}-\d{2})/m.exec(text)?.[1];
      return [file.replace(/\.md$/, ''), date];
    }),
);

function articleDate(slug) {
  return ARTICLE_DATES.get(slug);
}

export default defineConfig({
  site: 'https://faenx.github.io',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  outDir: 'build',
  integrations: [
    sitemap({
      // `lastmod` is a real signal only when it is the content's own date. An
      // article reports its `updated` or `date`; every other page reports
      // nothing, rather than the moment of the build (which would tell search
      // engines that every page changes on every deploy).
      serialize(item) {
        delete item.lastmod;
        const slug = item.url.match(/\/blog\/([^/]+)\/$/)?.[1];
        const date = slug ? articleDate(slug) : undefined;
        if (date) item.lastmod = `${date}T00:00:00Z`;
        return item;
      },
    }),
  ],
  // Article diagrams: explicit dimensions and lazy loading on every
  // /blog/diagrams/*.gif image (see src/lib/diagram-images.mjs). Sätteri is
  // Astro's default Markdown processor; `hastPlugins` is its plugin hook.
  markdown: {
    processor: satteri({ hastPlugins: [satteriDiagramImages, satteriCodeCopy] }),
  },
  devToolbar: { enabled: false },
});
