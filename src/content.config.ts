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
    /** Canonical URL for cross-posted articles. Defaults to the portfolio URL. */
    canonicalUrl: z.string().optional(),
    keywords: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
