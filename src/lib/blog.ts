/**
 * Shared article helpers for the blog pages, feeds and markdown copies.
 *
 * Everything here reads the `blog` collection; nothing is hardcoded per page.
 * One place holds the label maps (they were copied into four files before),
 * the reading-time estimate, tag slugs and related-article matching.
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;
export type PostData = Post['data'];

export const SITE = 'https://faenx.github.io';

export const domainLabels: Record<PostData['domain'], string> = {
  'platform-engineering': 'Platform Engineering',
  'data-platform-engineering': 'Data Platform Engineering',
  'agent-systems': 'Agent Systems',
  'applied-analytics': 'Applied Analytics',
};

export const domainOrder: PostData['domain'][] = [
  'platform-engineering',
  'data-platform-engineering',
  'agent-systems',
  'applied-analytics',
];

export const kindLabels: Record<PostData['kind'], string> = {
  lesson: 'Lesson',
  guide: 'Guide',
};

/** Route of the list page for a kind: `/blog/guides/`, `/blog/lessons/`. */
export function kindPath(kind: PostData['kind']): string {
  return `/blog/${kind === 'guide' ? 'guides' : 'lessons'}/`;
}

/**
 * Route names under /blog/ that belong to the blog itself (the tag and kind
 * lists, the feeds). An article whose slug matched one would collide with them.
 */
export const RESERVED_SLUGS = ['tags', 'guides', 'lessons', 'index', 'rss', 'feed'] as const;

/** True when an article id would take one of those routes (`rss.xml` counts as `rss`). */
export function isReservedSlug(id: string): boolean {
  const stem = id.replace(/\.(xml|json)$/, '');
  return (RESERVED_SLUGS as readonly string[]).includes(stem) || id.startsWith('tags/');
}

/** Published articles, newest first. */
export async function getPosts(): Promise<Post[]> {
  return (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.localeCompare(a.data.date));
}

export function postPath(post: Pick<Post, 'id'>): string {
  return `/blog/${post.id}/`;
}

/** Number of words in the markdown body (code and tables included, frontmatter excluded). */
export function wordCount(post: Pick<Post, 'body'>): number {
  return (post.body ?? '')
    .split(/\s+/)
    .filter((w) => /[A-Za-z0-9]/.test(w)).length;
}

/** Reading time at about 225 words a minute, never below one minute. */
export function readingMinutes(post: Pick<Post, 'body'>): number {
  return Math.max(1, Math.round(wordCount(post) / 225));
}

/** ISO 8601 duration for schema.org `timeRequired`, e.g. `PT9M`. */
export function readingDuration(post: Pick<Post, 'body'>): string {
  return `PT${readingMinutes(post)}M`;
}

/** A tag as it appears in a URL: lowercase, hyphenated, no punctuation. */
export function slugifyTag(tag: string): string {
  return tag
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export interface Tag {
  slug: string;
  /** The first spelling of the tag in the collection; the display form. */
  label: string;
  posts: Post[];
}

/** Every tag across published posts, keyed by slug, with the posts that carry it. */
export function indexTags(posts: Post[]): Map<string, Tag> {
  const tags = new Map<string, Tag>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      const slug = slugifyTag(tag);
      if (!slug) continue;
      const existing = tags.get(slug);
      if (existing) {
        existing.posts.push(post);
      } else {
        tags.set(slug, { slug, label: tag, posts: [post] });
      }
    }
  }
  return tags;
}

export function tagPath(slug: string): string {
  return `/blog/tags/${slug}/`;
}

/**
 * Up to `limit` other articles, ranked by shared domain (worth more) and
 * shared tags, then by date. Empty when nothing shares anything.
 */
export function relatedPosts(post: Post, posts: Post[], limit = 3): Post[] {
  const myTags = new Set(post.data.tags.map(slugifyTag));
  return posts
    .filter((p) => p.id !== post.id)
    .map((p) => {
      let score = p.data.domain === post.data.domain ? 2 : 0;
      for (const tag of p.data.tags) if (myTags.has(slugifyTag(tag))) score += 1;
      return { post: p, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || b.post.data.date.localeCompare(a.post.data.date))
    .slice(0, limit)
    .map((r) => r.post);
}

/** The article marked `featured` in frontmatter, or none. */
export function featuredPost(posts: Post[]): Post | undefined {
  return posts.find((post) => post.data.featured);
}

/** Articles whose text links to a project page, newest first. */
export function postsAboutProject(projectId: string, posts: Post[]): Post[] {
  const link = `/projects/${projectId}/`;
  return posts.filter((post) => (post.body ?? '').includes(link));
}

/** The other parts of an article's series, in order. */
export function seriesParts(post: Post, posts: Post[]): Post[] {
  const name = post.data.series?.name;
  if (!name) return [];
  return posts
    .filter((other) => other.id !== post.id && other.data.series?.name === name)
    .sort((a, b) => (a.data.series!.order) - (b.data.series!.order));
}

/** The articles immediately before and after `post` in the date order of `posts`. */
export function neighbours(post: Post, posts: Post[]): { newer: Post | undefined; older: Post | undefined } {
  const i = posts.findIndex((p) => p.id === post.id);
  return { newer: posts[i - 1], older: posts[i + 1] };
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/** `2026-12-10` as an RFC 822 / ISO instant at midnight UTC. */
export function toIsoDate(iso: string): string {
  return `${iso}T00:00:00Z`;
}
