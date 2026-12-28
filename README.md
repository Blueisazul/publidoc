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

El servidor de desarrollo se inicia en `http://localhost:4321/publidoc/` (configuración predeterminada `SITE_URL=https://blueisazul.github.io` y `BASE_PATH=/publidoc`). Para probar en raíz (`/`) o en otro entorno autohospedado, sobrescribe `SITE_URL` y `BASE_PATH`:

```bash
SITE_URL=http://localhost:4321 BASE_PATH=/ npm run dev
```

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
| `/` | Portada con búsqueda instantánea, filtros por categoría y acciones por tarjeta (`Leer documento`, `Ver Markdown (raw)` y `Descargar .md`) |
| `/d/{uuid}/` | Vista HTML sanitizada del documento con tabla de contenidos estática (para documentos con ≥ 2 secciones `h2`/`h3`), descarga `.md`, metadatos SEO/OG y botones de copiado |
| `/d/{uuid}/raw.md` | Archivo Markdown original (`text/markdown; charset=utf-8`), entrega binaria bit-exacta con frontmatter intacto |
| `/index.json` | Catálogo JSON estático y determinista (`schemaVersion: "1.0"`) con metadatos y URLs canónicas para clientes HTTP y agentes de IA |
| `/robots.txt` | Reglas de rastreo público (excluye `/publidoc/admin/`) y referencia al sitemap |
| `/sitemap.xml` | Índice XML de URLs públicas válidas con `lastmod` |
| `/llms.txt` | Índice Markdown ligero para clientes HTTP y agentes de IA (con enlace a `/index.json`) |
| `/admin/` | Panel administrativo Sveltia CMS (`noindex, nofollow`) |

---

## 7. Seguridad

- **Sanitización HTML en build-time (`astro.config.mjs`):** Plugin HAST nativo sobre Sätteri + `hast-util-sanitize` (MIT). Elimina `<script>`, `<iframe>`, `<object>`, `<embed>`, `<svg>`, `<style>`, atributos `on*=` y protocolos `javascript:`, `vbscript:` y `data:` en el HTML renderizado, conservando bloques de código escapados y Markdown seguro.
- **Integridad de `raw.md`:** La sanitización aplica únicamente al HTML; `/d/{uuid}/raw.md` entrega el Markdown original sin alterar. Los consumidores externos que conviertan `raw.md` a HTML deben aplicar su propia sanitización.
- **Defensa en profundidad (CSP e integridad local):**
  - `<meta http-equiv="Content-Security-Policy">` (`script-src 'self'`, 0 scripts inline) en portada y documentos.
  - Autoalojamiento local de Sveltia CMS (`public/admin/vendor/sveltia-cms.js`) con verificación SHA-384 en `npm run cms:verify` y `npm test` (eliminada la dependencia CDN de `unpkg.com`).
  - Exclusión de `/publidoc/admin/` del rastreo público en `robots.txt` y `<meta name="robots" content="noindex, nofollow">`.
  - **Limitación conocida de GitHub Pages:** GitHub Pages no permite definir cabeceras HTTP personalizadas (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` ni `frame-ancestors` vía HTTP CSP). La metaetiqueta CSP mitiga la ejecución de scripts no autorizados, pero **no sustituye** cabeceras HTTP como `frame-ancestors` o `X-Frame-Options`; por ello la defensa principal contra XSS recae en la sanitización HAST en build-time y la ausencia total de scripts inline.

---

## 8. Despliegue, CI/CD y reconstrucción (GitHub Pages)

- **Hosting oficial único:** **GitHub Pages** (`https://blueisazul.github.io/publidoc/`), desplegado automáticamente desde `main` mediante `.github/workflows/deploy.yml` (`SITE_URL=https://blueisazul.github.io`, `BASE_PATH=/publidoc`). Ver [ADR-001](docs/adr/ADR-001-retiro-vercel-consolidacion-github-pages.md) sobre la retirada de Vercel.
- **CI en Pull Requests (`.github/workflows/ci.yml`):** Ejecuta `npm ci`, `npm run cms:verify`, `npm test`, `npm run build` y `git diff --check` en cada PR hacia `main` y bajo `workflow_dispatch`, sin duplicar builds en commits editoriales del CMS.
- **Reconstrucción desde cero:**
  ```bash
  git clone https://github.com/Blueisazul/publidoc.git
  cd publidoc
  npm ci
  npm run cms:verify
  npm test
  npm run build
  ```
  El resultado en `dist/` es estático y portable a cualquier servidor HTTP ajustando `SITE_URL` y `BASE_PATH`.

---

## 9. Rollback

- **Revert seguro en Git (sin `force push`):**
  ```bash
  git revert <commit_sha>
  git push origin main
  ```
  El push dispara automáticamente `.github/workflows/deploy.yml` y republica el estado anterior en GitHub Pages sin alterar documentos editoriales del CMS.
