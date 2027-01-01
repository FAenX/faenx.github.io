import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { info } from '../../data/data';

export async function getStaticPaths() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.map((post) => ({
    params: { slug: post.id },
  }));
}

export const GET: APIRoute = async ({ params }) => {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const post = posts.find((p) => p.id === params.slug);

  if (!post) {
    return new Response('Article not found', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  const body = post.body ?? '';
  const SITE = 'https://faenx.github.io';

  const md = `# ${post.data.title}

${post.data.description}

- Author: ${info.name} (${SITE}/emmanuel-davidson/)
- Date: ${post.data.date}
${post.data.updated ? `- Updated: ${post.data.updated}\n` : ''}- Domain: ${post.data.domain}
- Kind: ${post.data.kind}
${post.data.tags.length ? `- Topics: ${post.data.tags.join(', ')}\n` : ''}${post.data.canonicalUrl ? `- Canonical: ${post.data.canonicalUrl}\n` : ''}
---

${body}

---
Canonical: ${post.data.canonicalUrl ?? `${SITE}/blog/${post.id}/`}
`;

  return new Response(md, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
