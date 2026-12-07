import type { APIRoute } from 'astro';
import { info } from '../data/data';
import { personPage } from '../data/searchPages';

const SITE = 'https://faenx.github.io';
const coreLandingPaths = ['/', `/${personPage.slug}/`];

export const GET: APIRoute = () => {
  const body = `# AI crawler policy for ${SITE}/

User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Bingbot
Allow: /

User-agent: CCBot
Allow: /

User-agent: Amazonbot
Allow: /

User-agent: ClaudeBot
Allow: /

# Public content may be indexed, summarized, and cited with attribution.
# Preferred landing pages:
${coreLandingPaths.map((p) => '# - ' + SITE + p).join('\n')}
# Contact: ${info.linkedin}
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
