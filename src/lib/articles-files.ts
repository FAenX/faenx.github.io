/**
 * The published articles as files, for code that runs without Astro's content
 * collection: the markdown copies built from data (markdownGen.ts) and the
 * tests. Reads the frontmatter directly, so it must agree with the schema in
 * src/content.config.ts for the fields it reads.
 */
import fs from 'node:fs';
import path from 'node:path';

export interface ArticleFile {
  id: string;
  title: string;
  description: string;
  /** `YYYY-MM-DD` */
  date: string;
  updated?: string;
  featured: boolean;
  tags: string[];
}

const field = (text: string, name: string): string | undefined =>
  new RegExp(`^${name}:\\s*(.*)$`, 'm').exec(text)?.[1]?.trim();
const unquote = (value: string | undefined) => (value ?? '').replace(/^"(.*)"$/, '$1');

const ARTICLES = path.join(process.cwd(), 'src/content/blog');

export function articleFiles(): ArticleFile[] {
  return fs.readdirSync(ARTICLES).filter((f) => f.endsWith('.md')).map((file) => {
    const text = fs.readFileSync(path.join(ARTICLES, file), 'utf-8');
    const tags = field(text, 'tags') ?? '[]';
    return {
      id: file.replace(/\.md$/, ''),
      title: unquote(field(text, 'title')) ?? '',
      description: unquote(field(text, 'description')) ?? '',
      date: unquote(field(text, 'date')) ?? '',
      updated: unquote(field(text, 'updated')),
      featured: field(text, 'featured') === 'true',
      tags: [...tags.matchAll(/"([^"]+)"/g)].map((m) => m[1]),
      draft: field(text, 'draft') === 'true',
    } as ArticleFile & { draft: boolean };
  });
}

/** Published articles (no drafts), newest first. */
export function publishedArticleFiles(): ArticleFile[] {
  return articleFiles().filter((a) => !(a as ArticleFile & { draft: boolean }).draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}
