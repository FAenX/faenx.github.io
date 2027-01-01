import type { APIRoute } from 'astro';
import { info } from '../../data/data';
import { SITE, domainLabels, getPosts, postPath, toIsoDate } from '../../lib/blog';

const HOME = `${SITE}/blog/`;
const FEED = `${SITE}/blog/feed.json`;

/**
 * JSON Feed 1.1 at /blog/feed.json, the same items as rss.xml. The body is the
 * canonical markdown, which is what this site already publishes for readers
 * that prefer text over rendered HTML.
 */
export const GET: APIRoute = async () => {
  const posts = await getPosts();

  const feed = {
    version: 'https://jsonfeed.org/version/1.1',
    title: 'Articles — Emmanuel K. Davidson',
    home_page_url: HOME,
    feed_url: FEED,
    feed_icon: `${SITE}/logo.png`,
    description: 'Technical articles on platform engineering, data platforms, agent systems, and applied analytics.',
    language: 'en',
    authors: [{ name: info.name, url: `${SITE}/emmanuel-davidson/`, avatar: `${SITE}/logo.png` }],
    items: posts.map((post) => ({
      id: `${SITE}${postPath(post)}`,
      url: `${SITE}${postPath(post)}`,
      title: post.data.title,
      summary: post.data.description,
      content_text: post.body ?? '',
      image: `${SITE}/blog/social/${post.id}.png`,
      date_published: toIsoDate(post.data.date),
      ...(post.data.updated ? { date_modified: toIsoDate(post.data.updated) } : {}),
      authors: [{ name: info.name, url: `${SITE}/emmanuel-davidson/` }],
      tags: [domainLabels[post.data.domain], ...post.data.tags],
      language: 'en',
    })),
  };

  return new Response(JSON.stringify(feed, null, 2), {
    headers: { 'Content-Type': 'application/feed+json; charset=utf-8' },
  });
};
