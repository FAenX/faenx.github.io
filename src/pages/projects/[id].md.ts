import type { APIRoute } from 'astro';
import { projects } from '../../data/data';
import { projectMarkdown } from '../../data/markdownGen';

export function getStaticPaths() {
  return projects.map((project) => ({
    params: { id: project.id },
  }));
}

export const GET: APIRoute = ({ params }) => {
  return new Response(projectMarkdown(params.id as string), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
};
