import type { APIRoute } from 'astro';
import { personMarkdown } from '../data/markdownGen';

export const GET: APIRoute = () => {
  return new Response(personMarkdown(), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
