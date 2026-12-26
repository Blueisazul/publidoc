import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const prerender = true;

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const GET: APIRoute = async ({ site }) => {
  const docs = await getCollection('docs');
  const baseUrl = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const siteUrl = site ? site.toString().replace(/\/$/, '') : '';

  const sortedDocs = [...docs].sort((a, b) => {
    const timeA = (a.data.updatedAt || a.data.createdAt).getTime();
    const timeB = (b.data.updatedAt || b.data.createdAt).getTime();
    return timeB - timeA;
  });

  const latestMod = sortedDocs.length > 0
    ? (sortedDocs[0].data.updatedAt || sortedDocs[0].data.createdAt).toISOString()
    : null;

  const urlEntries: string[] = [];

  const homeLoc = escapeXml(`${siteUrl}${baseUrl}`);
  urlEntries.push(
    latestMod
      ? `  <url>\n    <loc>${homeLoc}</loc>\n    <lastmod>${latestMod}</lastmod>\n  </url>`
      : `  <url>\n    <loc>${homeLoc}</loc>\n  </url>`
  );

  for (const doc of sortedDocs) {
    const docLoc = escapeXml(`${siteUrl}${baseUrl}d/${doc.id}/`);
    const lastmod = (doc.data.updatedAt || doc.data.createdAt).toISOString();
    urlEntries.push(
      `  <url>\n    <loc>${docLoc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
    );
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urlEntries,
    '</urlset>',
    '',
  ].join('\n');

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
