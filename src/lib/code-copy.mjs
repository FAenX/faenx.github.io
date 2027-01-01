/**
 * Build-time Sätteri hast plugin: every code block gets a Copy button.
 *
 * Markdown renders a fenced block as a bare <pre>. This wraps it in
 * <div class="code-block"> with a <button class="copy-code"> as a sibling of
 * the <pre>, so the button's own text is never part of what gets copied. The
 * click handler is the inline script on the article page; this plugin only
 * adds markup, and loads nothing.
 *
 * Sätteri is Astro's default Markdown processor (Astro 7). A hast plugin is
 * an object with a name and an `element` visitor filtered by tag name, with
 * `wrapNode` to put a parent around a node; see the diagram plugin beside
 * this file for the same pattern.
 */

/** @type {import('@astrojs/markdown-satteri').SatteriProcessorOptions['hastPlugins'][number]} */
export const satteriCodeCopy = {
  name: 'code-copy',
  element: {
    filter: ['pre'],
    visit(node, ctx) {
      const hasCode = node.children?.some((child) => child.type === 'element' && child.tagName === 'code');
      if (!hasCode) return;
      ctx.wrapNode(node, {
        type: 'element',
        tagName: 'div',
        properties: { className: ['code-block'] },
        children: [
          {
            type: 'element',
            tagName: 'button',
            properties: { type: 'button', className: ['copy-code'], ariaLabel: 'Copy code' },
            children: [{ type: 'text', value: 'Copy' }],
          },
        ],
      });
    },
  },
};
