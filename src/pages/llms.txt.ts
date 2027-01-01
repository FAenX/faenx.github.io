import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { llmsTxt } from '../data/markdownGen';

export const GET: APIRoute = async () => {
  const baseTxt = llmsTxt();
  const blogPosts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.localeCompare(a.data.date));

  const blogLinks = blogPosts.length > 0
    ? `\n## Articles\n${blogPosts.map((post) => `- [${post.data.title}](https://faenx.github.io/blog/${post.id}.md) — ${post.data.description}`).join('\n')}\n- Feed (RSS): https://faenx.github.io/blog/rss.xml\n- Feed (JSON): https://faenx.github.io/blog/feed.json\n- Topics: https://faenx.github.io/blog/tags/\n`
    : '';

  // Insert article links before the "Full content" section
  const updated = baseTxt.replace(
    '## Full content',
    `${blogLinks}## Full content`,
  );

  return new Response(updated, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
