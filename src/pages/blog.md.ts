import type { APIRoute } from 'astro';
import { SITE, domainLabels, getPosts, kindLabels, readingMinutes } from '../lib/blog';

export const GET: APIRoute = async () => {
  const posts = await getPosts();

  const md = `# Articles — Emmanuel K. Davidson

Field notes from building production platforms, data infrastructure, and agent systems. Each piece starts with a specific failure or decision and works backward to the principle.

Feeds: ${SITE}/blog/rss.xml (RSS), ${SITE}/blog/feed.json (JSON Feed). Topics: ${SITE}/blog/tags/

${posts.map((post) => `### [${post.data.title}](${SITE}/blog/${post.id}.md)

${post.data.description}

${post.data.date} · ${domainLabels[post.data.domain]} · ${kindLabels[post.data.kind]} · ${readingMinutes(post)} min read${post.data.tags.length ? ` · ${post.data.tags.join(', ')}` : ''}`).join('\n\n')}

---
Canonical: ${SITE}/blog/
`;

  return new Response(md, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
