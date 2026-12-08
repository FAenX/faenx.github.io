import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.localeCompare(a.data.date));

  const domainLabels: Record<string, string> = {
    'platform-engineering': 'Platform Engineering',
    'data-platform-engineering': 'Data Platform Engineering',
    'agent-systems': 'Agent Systems',
    'applied-analytics': 'Applied Analytics',
  };

  const SITE = 'https://faenx.github.io';

  const md = `# Articles — Emmanuel K. Davidson

Field notes from building production platforms, data infrastructure, and agent systems. Each piece starts with a specific failure or decision and works backward to the principle.

${posts.map((post) => `### [${post.data.title}](${SITE}/blog/${post.id}.md)

${post.data.description}

${post.data.date} · ${domainLabels[post.data.domain]}`).join('\n\n')}

---
Canonical: ${SITE}/blog/
`;

  return new Response(md, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
