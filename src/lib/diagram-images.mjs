/**
 * Build-time Sätteri hast plugin: article diagram images get explicit
 * dimensions and lazy loading.
 *
 * Article diagrams are referenced as plain markdown image links
 * (`![alt](/blog/diagrams/<slug>.gif)`), which Astro renders as bare <img>
 * tags. A browser cannot reserve space for an image without dimensions, so
 * the diagram shifts the text below it when it loads (layout shift, the CLS
 * metric in docs/web_standards_research.md). This plugin adds the size and
 * defers the load.
 *
 * Sätteri is Astro's default Markdown processor (Astro 7). A hast plugin is
 * an object with a name and an `element` visitor filtered by tag name; see
 * node_modules/@astrojs/markdown-satteri for the interface. This runs in the
 * build, not in the browser. It adds nothing to the shipped pages except
 * the attributes themselves.
 */

/** URL prefix of the rendered diagram GIFs under public/. */
const DIAGRAM_PREFIX = '/blog/diagrams/';

/**
 * Rendered size of every diagram composition. Must match CANVAS in
 * diagrams/src/theme.tsx (880x540); that file is excluded from the site's
 * tsconfig, so the value is repeated here rather than imported.
 */
export const DIAGRAM_WIDTH = 880;
export const DIAGRAM_HEIGHT = 540;

/** @type {import('@astrojs/markdown-satteri').SatteriProcessorOptions['hastPlugins'][number]} */
export const satteriDiagramImages = {
  name: 'diagram-images',
  element: {
    filter: ['img'],
    visit(node, ctx) {
      const src = node.properties?.src;
      if (typeof src !== 'string' || !src.startsWith(DIAGRAM_PREFIX)) return;
      ctx.setProperty(node, 'width', DIAGRAM_WIDTH);
      ctx.setProperty(node, 'height', DIAGRAM_HEIGHT);
      ctx.setProperty(node, 'loading', 'lazy');
      ctx.setProperty(node, 'decoding', 'async');
    },
  },
};
