import type { APIRoute } from 'astro';
import { llmsFullTxt } from '../data/markdownGen';

export const GET: APIRoute = () => {
  return new Response(llmsFullTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
