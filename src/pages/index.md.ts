import type { APIRoute } from 'astro';
import { homeMarkdown } from '../data/markdownGen';

export const GET: APIRoute = () => {
  return new Response(homeMarkdown(), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
