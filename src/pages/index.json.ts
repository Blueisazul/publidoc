import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const docs = await getCollection('docs');
  const categories = await getCollection('categories');

  const categoryNameById = new Map<string, string>();
  for (const cat of categories) {
    categoryNameById.set(cat.id, cat.data.name);
  }

  const baseUrl = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const siteUrl = site ? site.toString().replace(/\/$/, '') : '';
  const canonicalBase = `${siteUrl}${baseUrl}`;

  // Orden determinista: updatedAt descendente; desempate estable por UUID ascendente
  const sortedDocs = [...docs].sort((a, b) => {
    const timeA = (a.data.updatedAt || a.data.createdAt).getTime();
    const timeB = (b.data.updatedAt || b.data.createdAt).getTime();
    if (timeB !== timeA) return timeB - timeA;
    return a.id.localeCompare(b.id, 'en');
  });

  const documents = sortedDocs.map((doc) => {
    const description =
      typeof doc.data.description === 'string' && doc.data.description.trim().length > 0
        ? doc.data.description.trim()
        : null;

    return {
      id: doc.id,
      title: doc.data.title,
      description,
      category: doc.data.category,
      categoryName: categoryNameById.get(doc.data.category) ?? null,
      createdAt: doc.data.createdAt ? doc.data.createdAt.toISOString() : null,
      updatedAt: doc.data.updatedAt ? doc.data.updatedAt.toISOString() : null,
      htmlUrl: `${canonicalBase}d/${doc.id}/`,
      rawUrl: `${canonicalBase}d/${doc.id}/raw.md`,
    };
  });

  // Se omite generatedAt intencionadamente para garantizar builds deterministas bit a bit
  const payload = {
    schemaVersion: '1.0',
    siteUrl: canonicalBase,
    totalDocuments: documents.length,
    documents,
  };

  return new Response(`${JSON.stringify(payload, null, 2)}\n`, {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
