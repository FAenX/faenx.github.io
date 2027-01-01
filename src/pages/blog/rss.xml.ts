import type { APIRoute } from 'astro';
import { info } from '../../data/data';
import {
  SITE, domainLabels, escapeXml, getPosts, postPath, toIsoDate,
} from '../../lib/blog';

const TITLE = 'Articles — Emmanuel K. Davidson';
const DESCRIPTION = 'Technical articles on platform engineering, data platforms, agent systems, and applied analytics.';
const SELF = `${SITE}/blog/rss.xml`;

/**
 * RSS 2.0 feed at /blog/rss.xml, one item per published article, newest first.
 * The article page is the item's link and GUID, so an edit (`updated`) changes
 * pubDate's sibling but never the GUID readers deduplicate on.
 */
export const GET: APIRoute = async () => {
  const posts = await getPosts();

  const items = posts.map((post) => {
    const url = `${SITE}${postPath(post)}`;
    return [
      '    <item>',
      `      <title>${escapeXml(post.data.title)}</title>`,
      `      <link>${escapeXml(url)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
      `      <description>${escapeXml(post.data.description)}</description>`,
      `      <pubDate>${new Date(toIsoDate(post.data.date)).toUTCString()}</pubDate>`,
      post.data.updated ? `      <lastBuildDate>${new Date(toIsoDate(post.data.updated)).toUTCString()}</lastBuildDate>` : null,
      `      <author>${escapeXml(info.email)} (${escapeXml(info.name)})</author>`,
      `      <category>${escapeXml(domainLabels[post.data.domain])}</category>`,
      ...post.data.tags.map((tag) => `      <category>${escapeXml(tag)}</category>`),
      '    </item>',
    ].filter((line): line is string => line !== null).join('\n');
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${TITLE}</title>
    <link>${SITE}/blog/</link>
    <atom:link rel="self" type="application/rss+xml" href="${SELF}"/>
    <description>${DESCRIPTION}</description>
    <language>en-gb</language>
    <lastBuildDate>${new Date(posts[0] ? toIsoDate(posts[0].data.updated ?? posts[0].data.date) : Date.now()).toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
