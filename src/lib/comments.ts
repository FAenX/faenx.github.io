/**
 * Article comments and reactions, stored as public issues in this site's
 * repository and read at build time (decision in AGENTS.md, 2027-01-01).
 *
 * Nothing here runs in a browser. The page shows what the build read, and
 * links to the issue on GitHub for anyone who wants to add a comment; a
 * visitor who only reads sets no cookie and makes no request to GitHub.
 *
 * An issue belongs to an article when its body contains the article's URL.
 * The "Comment on GitHub" link prefills a new issue with that URL, so the
 * first commenter creates the match for everyone after.
 *
 * The GitHub REST API answers these reads for a public repository without a
 * token (60 requests an hour per address; this build makes a handful). Set
 * `GITHUB_TOKEN` in the environment to raise that limit; the CI build does.
 */
export const COMMENTS_REPO = 'FAenX/faenx.github.io';
const API = `https://api.github.com/repos/${COMMENTS_REPO}`;

export interface ArticleComment {
  author: string;
  authorUrl: string;
  /** `YYYY-MM-DD` */
  date: string;
  /** The comment as written on GitHub (markdown source). Kept for the plain-text copy. */
  body: string;
  /** The rendered comment: markdown turned into HTML at build time, under the rules in `renderComment`. */
  html: string;
  url: string;
}

export interface ArticleDiscussion {
  issueNumber: number;
  issueUrl: string;
  /** Thumbs-up reactions on the issue, the site's "like" count. */
  likes: number;
  comments: ArticleComment[];
}

export type Discussions = Map<string, ArticleDiscussion>;

/**
 * Renders one comment's markdown to HTML with the site's Markdown processor,
 * narrowed to what a comment written by the public may carry. Each rule is
 * checked by a test in src/data/data.test.ts against hostile input:
 *   - raw HTML is removed at the source (a <script> or an onerror attribute never reaches the page)
 *   - a link whose URL is not http(s), mailto, a path or an anchor becomes plain text
 *   - no images: an image would make every reader's browser request a third-party server
 *   - headings become bold paragraphs, so a comment never adds a heading to the page
 *   - every link carries rel="nofollow noopener noreferrer"
 */
export async function renderComment(markdown: string): Promise<string> {
  const { createSatteriMarkdownProcessor } = await import('@astrojs/markdown-satteri');
  const processor = await createSatteriMarkdownProcessor({
    gfm: true,
    syntaxHighlight: false,
    smartypants: false,
    mdastPlugins: [
      { name: 'comment-no-html', html(node, ctx) { ctx.removeNode(node); } },
    ],
    hastPlugins: [
      {
        name: 'comment-images',
        element: { filter: ['img'], visit(node, ctx) { ctx.removeNode(node); } },
      },
      {
        name: 'comment-headings',
        element: {
          filter: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
          visit(node, ctx) {
            ctx.setField(node, 'tagName', 'p');
            ctx.setProperty(node, 'className', ['comment-heading']);
          },
        },
      },
      {
        name: 'comment-links',
        element: {
          filter: ['a'],
          visit(node, ctx) {
            const href = String(node.properties?.href ?? '');
            if (!/^(https?:|mailto:|#|\/)/.test(href)) {
              ctx.setField(node, 'tagName', 'span');
              ctx.setProperty(node, 'href', null);
              return;
            }
            ctx.setProperty(node, 'rel', 'nofollow noopener noreferrer');
          },
        },
      },
    ],
  });
  const { code } = await processor.render(markdown);
  return code.trim();
}

interface Issue {
  number: number;
  html_url: string;
  title?: string;
  body?: string | null;
  comments?: number;
  pull_request?: unknown;
  reactions?: { plus_one?: number };
}

/** The shape of scripts/comment-fixture.json: the API's issues, and each issue's comments by number. */
interface Fixture {
  issues: Issue[];
  comments: Record<string, IssueComment[]>;
}

interface IssueComment {
  user: { login: string; html_url: string } | null;
  created_at: string;
  body: string | null;
  html_url: string;
}

/** The article a comment issue belongs to, from the article URL in its body; null when it names no article. */
export const slugOf = (url: string) => url.match(/\/blog\/([^/]+)\/$/)?.[1] ?? null;

/** The GitHub link that starts a comment thread for an article (a prefilled new issue). */
export function newIssueUrl(title: string, articleUrl: string): string {
  const params = new URLSearchParams({
    title: `Comments: ${title}`,
    body: `Comments for "${title}"\n\n${articleUrl}`,
  });
  return `https://github.com/${COMMENTS_REPO}/issues/new?${params}`;
}

async function getJson<T>(path: string, token?: string): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'faenx.github.io build',
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`${API}${path}`, { headers });
  if (!response.ok) throw new Error(`GitHub ${path}: ${response.status}`);
  return response.json() as Promise<T>;
}

/**
 * The issue and comments for every article that has an issue. An article with
 * no issue yet has no entry. A failed read (no network, rate limit) resolves
 * to an empty result with a warning, so a build never breaks on GitHub.
 */
export async function loadDiscussions(): Promise<Discussions> {
  const token = process.env.GITHUB_TOKEN || undefined;
  const fixture = process.env.COMMENTS_FIXTURE;
  const result: Discussions = new Map();
  try {
    // COMMENTS_FIXTURE=path.json reads the issues and comments from a file
    // (scripts/comment-fixture.json) instead of the network. Local testing only.
    const loaded: { issues: Issue[]; comments?: Record<string, IssueComment[]> } = fixture
      ? (JSON.parse((await import('node:fs')).readFileSync(fixture, 'utf8')) as Fixture)
      : { issues: await getJson<Issue[]>('/issues?state=all&per_page=100', token) };
    const issues = loaded.issues;
    const fixtureComments = loaded.comments ?? {};
    const seen = new Set<string>();
    const matching = issues
      .filter((issue) => !issue.pull_request && issue.body)
      .map((issue) => ({ issue, slug: slugOf(issue.body ?? '') }))
      .filter((entry): entry is { issue: Issue; slug: string } => entry.slug !== null && !seen.has(entry.slug) && seen.add(entry.slug) !== undefined);
    await Promise.all(matching.map(async ({ issue, slug }) => {
      const comments: IssueComment[] = fixture
        ? fixtureComments[String(issue.number)] ?? []
        : issue.comments
          ? await getJson<IssueComment[]>(`/issues/${issue.number}/comments?per_page=100`, token)
          : [];
      result.set(slug, {
        issueNumber: issue.number,
        issueUrl: issue.html_url,
        likes: issue.reactions?.plus_one ?? 0,
        comments: await Promise.all(comments.map(async (comment) => {
          const body = comment.body ?? '';
          return {
            author: comment.user?.login ?? '[deleted]',
            authorUrl: comment.user?.html_url ?? comment.html_url,
            date: comment.created_at.slice(0, 10),
            body,
            html: await renderComment(body),
            url: comment.html_url,
          };
        })),
      });
    }));
  } catch (error) {
    console.warn(`[comments] none loaded: ${(error as Error).message}`);
  }
  return result;
}

// One read per build however many article pages ask.
let cache: Promise<Discussions> | undefined;
export function discussions(): Promise<Discussions> {
  cache ??= loadDiscussions().catch(() => new Map());
  return cache;
}
