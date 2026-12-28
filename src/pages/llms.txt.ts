import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const docs = await getCollection('docs');
  const rawCategories = await getCollection('categories');

  const baseUrl = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const siteUrl = site ? site.toString().replace(/\/$/, '') : '';

  const categories = [...rawCategories].sort((a, b) => {
    const orderA = a.data.order ?? 0;
    const orderB = b.data.order ?? 0;
    if (orderA !== orderB) return orderA - orderB;
    return a.data.name.localeCompare(b.data.name, 'es');
  });

  const docsByCategory = new Map<string, typeof docs>();
  for (const cat of categories) {
    docsByCategory.set(cat.id, []);
  }

  const uncategorized: typeof docs = [];
  for (const doc of docs) {
    const catId = doc.data.category;
    if (catId && docsByCategory.has(catId)) {
      docsByCategory.get(catId)!.push(doc);
    } else {
      uncategorized.push(doc);
    }
  }

  const sortByUpdated = (list: typeof docs) =>
    list.sort((a, b) => {
      const timeA = (a.data.updatedAt || a.data.createdAt).getTime();
      const timeB = (b.data.updatedAt || b.data.createdAt).getTime();
      return timeB - timeA;
    });

  const lines: string[] = [
    '# Public Document Hub',
    '',
    '> Public static Markdown documentation hub. Every document is published with a stable UUID v4 URL and a verbatim raw Markdown endpoint (`/d/{uuid}/raw.md`) suitable for standard HTTP clients and AI tools.',
    '',
    `- Home: ${siteUrl}${baseUrl}`,
    `- Catalog JSON: ${siteUrl}${baseUrl}index.json`,
    `- Sitemap: ${siteUrl}${baseUrl}sitemap.xml`,
    `- Total documents: ${docs.length}`,
    '',
  ];

  for (const cat of categories) {
    const catDocs = sortByUpdated(docsByCategory.get(cat.id) || []);
    if (catDocs.length === 0) continue;

    lines.push(`## ${cat.data.name}`);
    if (cat.data.description) {
      lines.push('');
      lines.push(cat.data.description);
    }
    lines.push('');

    for (const doc of catDocs) {
      const rawUrl = `${siteUrl}${baseUrl}d/${doc.id}/raw.md`;
      const desc = doc.data.description ? `: ${doc.data.description}` : '';
      lines.push(`- [${doc.data.title}](${rawUrl})${desc}`);
    }
    lines.push('');
  }

  if (uncategorized.length > 0) {
    sortByUpdated(uncategorized);
    lines.push('## Otros documentos');
    lines.push('');
    for (const doc of uncategorized) {
      const rawUrl = `${siteUrl}${baseUrl}d/${doc.id}/raw.md`;
      const desc = doc.data.description ? `: ${doc.data.description}` : '';
      lines.push(`- [${doc.data.title}](${rawUrl})${desc}`);
    }
    lines.push('');
  }

  return new Response(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
