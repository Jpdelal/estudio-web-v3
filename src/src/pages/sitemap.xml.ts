import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SERVICES, SITE } from '../data/managementGourmet';

export const prerender = true;

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');
  const paths = [
    '/',
    '/blog/',
    ...SERVICES.map(({ id }) => `/servicios/${id}/`),
    '/privacidad/',
    ...posts.map(({ slug }) => `/blog/${slug}/`).sort(),
  ];
  const entries = paths.map((path) => {
    const url = new URL(path, SITE.url).href.replaceAll('&', '&amp;');
    return `  <url><loc>${url}</loc></url>`;
  });
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
