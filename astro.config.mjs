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

function resolveSiteUrl() {
  // 1. Variable explícita SITE_URL
  if (process.env.SITE_URL) {
    const raw = process.env.SITE_URL.trim().replace(/\/$/, '');
    return raw.startsWith('http://') || raw.startsWith('https://') ? raw : `https://${raw}`;
  }

  // 2. Entorno de producción en Vercel
  if (process.env.VERCEL_ENV === 'production') {
    if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
      return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim().replace(/\/$/, '')}`;
    }
    return 'https://publidoc-2b3m.vercel.app';
  }

  // 3. Entorno de Vista Previa (Preview) en Vercel
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL.trim().replace(/\/$/, '')}`;
  }

  // 4. Compilación de producción estándar (CI o npm run build local)
  if (process.env.NODE_ENV === 'production' && !process.env.ASTRO_DEV) {
    return 'https://publidoc-2b3m.vercel.app';
  }

  // 5. Entorno de desarrollo local (Astro dev corre sobre HTTP en puerto 4321)
  return 'http://localhost:4321';
}

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: resolveSiteUrl(),
  base: process.env.BASE_PATH || '/',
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
