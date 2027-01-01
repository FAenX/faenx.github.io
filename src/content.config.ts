import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    domain: z.enum([
      'platform-engineering',
      'data-platform-engineering',
      'agent-systems',
      'applied-analytics',
    ]),
    description: z.string(),
    /** 'lesson' (default) follows docs/article_contract.md; 'guide' follows docs/guide_contract.md. */
    kind: z.enum(['lesson', 'guide']).default('lesson'),
    /** Canonical URL for cross-posted articles. Defaults to the portfolio URL. */
    canonicalUrl: z.string().optional(),
    keywords: z.array(z.string()).default([]),
    /** Topic tags shown on the article and its cards, each linking to /blog/tags/<tag>/. Skill names, never tool names (a test guards this). */
    tags: z.array(z.string()).default([]),
    /** URL of the LinkedIn copy of a cross-posted article; the cross-post note links to it instead of the author's profile. */
    linkedinUrl: z.string().regex(/^https:\/\/(www\.)?linkedin\.com\//, 'a LinkedIn post URL').optional(),
    /** ISO date of the last substantive change. Shown in the byline and emitted as dateModified; leave unset until the article is changed. */
    updated: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
