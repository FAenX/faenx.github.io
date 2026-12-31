/**
 * Build-time Sätteri hast plugin: article diagram images get explicit
 * dimensions and lazy loading.
 *
 * A diagram is referenced as a plain markdown image link
 * (`![alt](/blog/diagrams/<id>.svg)`), which Astro renders as a bare <img>
 * tag. A browser cannot reserve space for an image without dimensions, so the
 * diagram shifts the text below it when it loads (layout shift, the CLS
 * metric in docs/web_standards_research.md). This plugin adds the size and
 * defers the load.
 *
 * Sätteri is Astro's default Markdown processor (Astro 7). A hast plugin is
 * an object with a name and an `element` visitor filtered by tag name; see
 * node_modules/@astrojs/markdown-satteri for the interface. This runs in the
 * build, not in the browser. It adds nothing to the shipped pages except
 * the attributes themselves.
 */

import recordedSizes from './diagram-sizes.json';

/** URL prefix of the rendered diagrams under public/. */
const DIAGRAM_PREFIX = '/blog/diagrams/';

/** The width and height attributes for a diagram URL, so the page reserves its box before it loads. */
export function diagramSize(url) {
  if (typeof url !== 'string' || !url.endsWith('.svg')) {
    throw new Error(`not an architecture figure: ${url}`);
  }
  const size = recordedSizes[url];
  if (!size) throw new Error(`no recorded size for ${url}; run node diagrams/arch/render.mts`);
  return size;
}

/** @type {import('@astrojs/markdown-satteri').SatteriProcessorOptions['hastPlugins'][number]} */
export const satteriDiagramImages = {
  name: 'diagram-images',
  element: {
    filter: ['img'],
    visit(node, ctx) {
      const src = node.properties?.src;
      if (typeof src !== 'string' || !src.startsWith(DIAGRAM_PREFIX)) return;
      const size = diagramSize(src);
      ctx.setProperty(node, 'width', size.width);
      ctx.setProperty(node, 'height', size.height);
      ctx.setProperty(node, 'loading', 'lazy');
      ctx.setProperty(node, 'decoding', 'async');
    },
  },
};
