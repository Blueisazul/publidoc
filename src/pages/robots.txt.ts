import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const baseUrl = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const siteUrl = site ? site.toString().replace(/\/$/, '') : '';
  const sitemapUrl = `${siteUrl}${baseUrl}sitemap.xml`;

  const lines = [
    'User-agent: *',
    `Allow: ${baseUrl}`,
    `Disallow: ${baseUrl}admin/`,
    '',
    `Sitemap: ${sitemapUrl}`,
    '',
  ];

  return new Response(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
