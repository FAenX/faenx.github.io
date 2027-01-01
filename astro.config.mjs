import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { satteriDiagramImages } from './src/lib/diagram-images.mjs';
import { satteriCodeCopy } from './src/lib/code-copy.mjs';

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
      serialize(item) {
        item.lastmod = new Date().toISOString();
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
