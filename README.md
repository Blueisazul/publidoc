# Public Document Hub (`publidoc`)

Plataforma web estática, ligera y Open Source para almacenar, administrar, organizar, publicar y compartir documentos Markdown con URLs públicas permanentes (UUID v4) y exportación Markdown íntegra (`/d/{uuid}/raw.md`) para personas y agentes de Inteligencia Artificial.

---

## 1. Arquitectura

- **Generador estático:** [Astro](https://astro.build/) (`output: 'static'`, procesador Markdown nativo **Sätteri**).
- **Fuente de verdad (SSOT):** Repositorio GitHub (`src/content/docs/` y `src/content/categories/`). Sin base de datos ni backend tradicional.
- **Administración editorial:** Sveltia CMS SPA autoalojado localmente (`public/admin/vendor/sveltia-cms.js`, versión fijada `0.266.0`, licencia MIT, verificada por SHA-384) sin dependencia en tiempo de ejecución de `unpkg.com`, autenticado vía Cloudflare Worker OAuth (`worker/`).
- **Búsqueda y filtrado:** JavaScript vanilla en cliente (`public/js/home-filters.js`) sobre el DOM estático, sin dependencias ni servicios SaaS.
- **Descubrimiento nativo:** Endpoints estáticos en build-time para `/robots.txt`, `/sitemap.xml` y `/llms.txt`.

---

## 2. Requisitos

- **Node.js:** `>= 22.23.4` (declarado en `package.json#engines.node`).
- **npm:** `>= 9.6.5`.
- **Git:** para control de versiones y sincronización con los commits editoriales del CMS.

---

## 3. Instalación y desarrollo local

```bash
npm ci
npm run dev
```

El servidor de desarrollo se inicia en `http://localhost:4321`.

---

## 4. Pruebas y compilación

Ejecuta las validaciones de forma **secuencial** (no en paralelo):

```bash
npm ci
npm test
npm run build
npm audit
git diff --check
```

Las suites de pruebas (`tests/`) se ejecutan en workspaces temporales aislados (`os.tmpdir()`) usando `tests/fixtures/` y nunca modifican `src/content/`.

---

## 5. Administración editorial (Sveltia CMS autoalojado) y Categorías

- **Panel:** `/admin/` (configurado en `public/admin/config.yml`, cargando `./vendor/sveltia-cms.js` de forma relativa para compatibilidad con `/` y `/publidoc/`).
- **Verificación y actualización de Sveltia CMS:**
  - Verificar integridad local: `npm run cms:verify` (comprueba el hash SHA-384 de `public/admin/vendor/sveltia-cms.js` y la presencia de `LICENSE.sveltia-cms.txt`).
  - Actualizar versión: editar `SVELTIA_VERSION` y `EXPECTED_SHA384` en `scripts/sync-sveltia-cms.mjs` (y `tests/phase3-sveltia-lifecycle.test.mjs`), ejecutar `npm run cms:sync` y validar con `npm test && npm run build`.
- **Dependencias externas que permanecen en `/admin/`:** API de GitHub (almacenamiento SSOT) y Cloudflare Worker OAuth (`autumn-silence-2cb3.sabinorthr.workers.dev`) para el intercambio de token. No existe dependencia de CDN para cargar el CMS.
- **Identificadores inmutables:** Cada documento recibe un `UUID v4` no editable (`slug.template: "{{uuid}}"`, `editable: false`), garantizando que editar el título nunca rompe la URL pública.
- **Categorías:** Colección administrable en `src/content/categories/*.md` (`name`, `description`, `order`). Cada documento tiene **exactamente una categoría obligatoria** (sin tags libres). Si una categoría en uso se elimina, la portada agrupa automáticamente los documentos huérfanos en **Otros documentos** sin ocultarlos.

---

## 6. Endpoints públicos

| Ruta | Descripción |
|---|---|
| `/` | Portada con búsqueda instantánea (título, descripción, categoría) y filtros por categoría |
| `/d/{uuid}/` | Vista HTML sanitizada del documento con tabla de contenidos estática (para documentos con ≥ 2 secciones `h2`/`h3`), metadatos SEO/OG y botones de copiado |
| `/d/{uuid}/raw.md` | Archivo Markdown original (`text/markdown; charset=utf-8`), entrega binaria bit-exacta con frontmatter intacto |
| `/robots.txt` | Reglas de rastreo público (excluye `/admin/`) y referencia al sitemap |
| `/sitemap.xml` | Índice XML de URLs públicas válidas con `lastmod` |
| `/llms.txt` | Índice Markdown ligero para clientes HTTP y agentes de IA |
| `/admin/` | Panel administrativo Sveltia CMS (`noindex, nofollow`) |

---

## 7. Seguridad

- **Sanitización HTML en build-time (`astro.config.mjs`):** Plugin HAST nativo sobre Sätteri + `hast-util-sanitize` (MIT). Elimina `<script>`, `<iframe>`, `<object>`, `<embed>`, `<svg>`, `<style>`, atributos `on*=` y protocolos `javascript:`, `vbscript:` y `data:` en el HTML renderizado, conservando bloques de código escapados y Markdown seguro.
- **Integridad de `raw.md`:** La sanitización aplica únicamente al HTML; `/d/{uuid}/raw.md` entrega el Markdown original sin alterar. Los consumidores externos que conviertan `raw.md` a HTML deben aplicar su propia sanitización.
- **Defensa en profundidad (CSP y SRI):**
  - `<meta http-equiv="Content-Security-Policy">` (`script-src 'self'`, 0 scripts inline) en portada y documentos, efectiva tanto en **GitHub Pages** como en **Vercel**.
  - Cabeceras HTTP adicionales en `vercel.json` (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `CSP`).
  - Autoalojamiento local de Sveltia CMS (`public/admin/vendor/sveltia-cms.js`) con verificación SHA-384 en `npm run cms:verify` y `npm test` (eliminada la dependencia CDN de `unpkg.com`).

---

## 8. Despliegue, CI/CD y limitaciones del hosting dual

- **CI en Pull Requests (`.github/workflows/ci.yml`):** Ejecuta `npm ci`, `npm test`, `npm run build` y `git diff --check` en cada PR hacia `main` y bajo `workflow_dispatch`, sin duplicar builds en commits editoriales del CMS.
- **Hosting principal (Vercel):** Despliega automáticamente desde `main` en raíz (`/`) aplicando las cabeceras HTTP de `vercel.json`.
- **Hosting secundario (GitHub Pages — `.github/workflows/deploy.yml`):** Despliega automáticamente desde `main` bajo `BASE_PATH=/publidoc`. **Limitación:** GitHub Pages no admite cabeceras HTTP personalizadas (`vercel.json` es ignorado), por lo que depende de la sanitización HAST y de `<meta http-equiv="Content-Security-Policy">`.

---

## 9. Rollback

- **Revert seguro en Git (sin `force push`):**
  ```bash
  git revert <commit_sha>
  git push origin main
  ```
- **Rollback inmediato en Vercel:** Promover el despliegue previo saludable desde el panel de Vercel mientras se aplica el `git revert` en `main`.
