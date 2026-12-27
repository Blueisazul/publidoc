import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { sanitize, defaultSchema } from 'hast-util-sanitize';

const sanitizeSchema = {
  ...defaultSchema,
  protocols: {
    ...defaultSchema.protocols,
    href: ['http', 'https', 'mailto'],
    src: ['http', 'https'],
  },
  attributes: {
    ...defaultSchema.attributes,
    pre: [...(defaultSchema.attributes?.pre || []), 'className'],
    code: [...(defaultSchema.attributes?.code || []), 'className'],
    span: [...(defaultSchema.attributes?.span || []), 'className'],
  },
};

function createSanitizeHastPlugin() {
  return {
    name: 'publidoc-sanitize-html',
    raw(node, ctx) {
      ctx.removeNode(node);
    },
    after(root, ctx) {
      const sanitized = sanitize(root, sanitizeSchema);
      if (sanitized && sanitized.type === 'root') {
        ctx.replaceNode(root, sanitized);
      }
    },
  };
}

function resolveBasePath() {
  const raw = process.env.BASE_PATH;
  if (!raw || !raw.trim()) {
    return '/publidoc';
  }
  const trimmed = raw.trim();
  if (trimmed === '/') {
    return '/';
  }
  const withLeadingSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeadingSlash.replace(/\/+$/, '');
}

function resolveSiteUrl(basePath) {
  const rawInput = process.env.SITE_URL && process.env.SITE_URL.trim()
    ? process.env.SITE_URL.trim()
    : 'https://blueisazul.github.io';

  const normalized = (rawInput.startsWith('http://') || rawInput.startsWith('https://')
    ? rawInput
    : `https://${rawInput}`).replace(/\/+$/, '');

  // Evita duplicaciones como /publidoc/publidoc/ si SITE_URL incluye el mismo BASE_PATH
  if (basePath !== '/' && normalized.endsWith(basePath)) {
    return normalized.slice(0, -basePath.length);
  }

  return normalized;
}

const resolvedBasePath = resolveBasePath();
const resolvedSiteUrl = resolveSiteUrl(resolvedBasePath);

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: resolvedSiteUrl,
  base: resolvedBasePath,
  trailingSlash: 'ignore',
  markdown: {
    processor: satteri({
      hastPlugins: [createSanitizeHastPlugin()],
    }),
  },
  build: {
    format: 'directory',
  },
});
