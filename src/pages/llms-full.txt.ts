import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { llmsFullTxt } from '../data/markdownGen';

export const GET: APIRoute = async () => {
  const blogPosts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.localeCompare(a.data.date));

  const blogSections = blogPosts.map((post) => {
    const body = post.body ?? '';
    return `# ${post.data.title}

${post.data.description}

- Date: ${post.data.date}
- Domain: ${post.data.domain}

---

${body}

---
Canonical: https://faenx.github.io/blog/${post.id}/`;
  });

  const sections = [llmsFullTxt(), ...blogSections];
  return new Response(sections.join('\n\n---\n\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
