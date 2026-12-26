# PD-02-HOTFIX — Informe de Incidente de Seguridad XSS Almacenado

**Proyecto:** Public Document Hub (`Blueisazul/publidoc`)  
**Bloque:** `PD-02-HOTFIX` (Prioridad P0 — Incidente de Seguridad)  
**Documento causante:** `0c8259c7-7e76-494f-8766-6cd74fa9d192` (`/publidoc/d/0c8259c7-7e76-494f-8766-6cd74fa9d192/`)  
**Fecha:** 2026-12-25 (UTC: 2026-12-26T04:03Z)  
**Veredicto:** **CORREGIDO EN DESARROLLO — PENDIENTE DE PUBLICACIÓN**  

---

## 1. Causa raíz confirmada

El incidente en producción tuvo **dos causas concurrentes verificadas**:

1. **Los commits de sanitización de PD-02 no estaban publicados en `origin/main`:** Por restricción explícita del bloque PD-02 (no ejecutar `git push` ni despliegues), el repositorio remoto `origin/main` permaneció en el commit `30d0f30` **sin** el sanitizador HAST de Astro (`astro.config.mjs`), **sin** `vercel.json` y **sin** la extracción de scripts inline. Tanto GitHub Pages como Vercel seguían compilando sin sanitización HTML.
2. **HTML ejecutable fuera de bloque de código en el documento PD-02 publicado en el CMS:** Al publicarse el documento `src/content/docs/0c8259c7-7e76-494f-8766-6cd74fa9d192.md` (commit `30d0f30`), las líneas 142–151 incluyeron literalmente los vectores de prueba del fixture de seguridad (entre ellos la etiqueta `script` con `alert("xss")` y la etiqueta `svg` con `onload="alert('svg-xss')"`) **fuera de un bloque de código Markdown**. Al compilarse en producción sin sanitización, el navegador ejecutó inmediatamente ambas alertas consecutivas (`xss` y `svg-xss`).

---

## 2. Por qué la validación anterior no detectó el problema en producción

1. **Brecha entre entorno local y producción:** La suite de pruebas de PD-02 validó el sanitizador en local (`dist/` y `os.tmpdir()`), donde la sanitización sí eliminaba el 100% del HTML activo, pero esos cambios nunca fueron publicados a `origin/main`.
2. **Publicación posterior del documento `0c8259c7` en el CMS:** El documento `0c8259c7-7e76-494f-8766-6cd74fa9d192.md` fue creado en `origin/main` después de finalizar PD-02, conteniendo HTML activo sin cercar en bloque de código.
3. **Ausencia de CSP independiente del hosting:** En PD-02 la política CSP se declaró únicamente en `vercel.json`, la cual **GitHub Pages ignora por completo**.

---

## 3. Diferencia entre desarrollo y producción

| Dimensión | Desarrollo local (`main` tras hotfix) | Producción actual (`origin/main` = `30d0f30`) |
|---|---|---|
| Sanitizador Sätteri + `hast-util-sanitize` en `astro.config.mjs` | **Activo** (`5a88844`) | **Ausente** |
| `<meta http-equiv="Content-Security-Policy">` en `/d/[id]/` | **Activo** (`98ab9ca`, funciona en GitHub Pages y Vercel) | **Ausente** |
| `vercel.json` con cabeceras HTTP + CSP | **Presente** (`5a88844`) | **Ausente** |
| `0c8259c7` líneas 142–151 cercadas en bloque `html` | **Contenido** (`be812aa`) | **Sin contener (activo)** |
| Verificación sobre `0c8259c7/index.html` | **`0` `<script>` y `0` `<svg>` en `.markdown-body`** | **`2` `<script>` y `1` `<svg>` activos** (en GitHub Pages y Vercel) |

---

## 4. Correcciones implementadas

1. **Integración segura con `origin/main`:** Se creó la rama de respaldo `backup/pre-hotfix-bc534e2` y se rebasaron los 4 commits locales de PD-02 limpiamente sobre `origin/main` (`30d0f30`).
2. **Contención excepcional de `0c8259c7-7e76-494f-8766-6cd74fa9d192.md` (`be812aa`):** Se envolvieron las líneas 142–151 en un bloque de código cercado (`html`) preservando UUID, frontmatter, historial documental y legibilidad técnica. Ningún otro documento real fue modificado.
3. **Verificación y endurecimiento del pipeline Markdown (`astro.config.mjs`, `5a88844`):**
   - Pipeline real verificado en Astro 7.4.12: `Markdown fuente -> Sätteri (Rust) -> Shiki highlight -> plugin HAST publidoc-sanitize-html (elimina nodos raw + sanitize(root, sanitizeSchema) con hast-util-sanitize) -> image-marker -> heading-ids -> HTML final`.
   - Bloquea: `<script>`, `<iframe>`, `<object>`, `<embed>`, `<svg>`, `<style>`, atributos `on*=` y protocolos `javascript:`, `vbscript:`, `data:`.
   - Conserva: encabezados, párrafos, listas, tablas, citas, bloques de código (incluyendo HTML documentado escapado como `&lt;script&gt;`), enlaces `http`/`https`/`mailto`, Unicode, emojis y rutas Windows.
4. **Defensa en profundidad independiente del hosting (`src/pages/d/[id]/index.astro`, `98ab9ca`):**
   - Añadida etiqueta `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' https:; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'" />` directamente en el HTML generado de cada documento.
   - Combinada con `public/js/doc-actions.js` externo (0 scripts inline en `/d/[id]/`), protege tanto en **GitHub Pages** como en **Vercel** o servidores autohospedados.

---

## 5. Dependencias OSS y Licencias

| Paquete | Versión | Licencia | Rol y alcance |
|---|---|---|---|
| `hast-util-sanitize` | `^5.0.0` | MIT | Sanitización HAST en build-time (0 bytes en cliente, sin servicios externos ni telemetría) |
| `astro` / `@astrojs/markdown-satteri` | `^7.4.12` | MIT | Generador estático y procesador Markdown nativo |
| `typescript` | `^5.9.3` | Apache-2.0 | Tipado estático |

---

## 6. Pruebas de regresión y evidencias del HTML generado

Ejecución secuencial completa (`npm ci` -> `npm test` -> `npm run build` -> `npm audit` -> `git diff --check`):

- `npm ci`: **EXIT 0** (186 paquetes instalados).
- `npm test`: **EXIT 0** (4 suites completas):
  - `tests/phase2-validation.test.mjs`: **10/10 PASSED** (incluyendo los 49 documentos reales).
  - `tests/phase3-sveltia-lifecycle.test.mjs`: **100% PASSED** (aislado en `os.tmpdir()`).
  - `tests/phase5-categories.test.mjs`: **5/5 PASSED** (aislado en `os.tmpdir()`).
  - `tests/security-and-discovery.test.mjs`: **8/8 PASSED**:
    - Test 1–3: Neutraliza `<script>`, `<iframe>`, `<object>`, `<embed>`, `<svg>`, `<style>`, `on*=`, `javascript:`, `vbscript:`, `data:`; conserva Markdown seguro y bloques de código con HTML escapado (`safe-code-example`); verifica `<meta http-equiv="Content-Security-Policy">` y exactamente 1 `<script src="/js/doc-actions.js" defer>`.
    - Test 4: `raw.md` conserva el archivo fuente original byte a byte (`Buffer.compare === 0`).
    - Test 5–6: Verifica escenarios **Vercel (`/`)** y **GitHub Pages (`BASE_PATH=/publidoc`)** con sanitización, meta CSP, script externo prefijado y `robots.txt`/`sitemap.xml`/`llms.txt`.
    - Test 7: Verifica cabeceras de seguridad en `vercel.json`.
    - Test 8: **Audita los 49 documentos reales compilados en `dist/d/*/index.html`** (incluyendo `0c8259c7`, `1224eeec`, `2c6242c8`, `74de3a07`), confirmando **`0` elementos o atributos ejecutables** en `.markdown-body`.
- `npm run build`: **EXIT 0** (50 páginas construidas en `9.53s`).
- `git diff --check`: **EXIT 0**.
- `npm audit`: 5 vulnerabilidades transitivas preexistentes de build-time (`css-what`, `domutils` vía `astro -> svgo -> css-select`; no ejecutables en producción).

### Evidencia directa en `dist/d/0c8259c7-7e76-494f-8766-6cd74fa9d192/index.html`

```json
{
  "id": "0c8259c7-7e76-494f-8766-6cd74fa9d192",
  "hasMetaCsp": true,
  "pageScripts": ["<script src=\"/js/doc-actions.js\" defer>"],
  "scriptsInBody": 0,
  "svgsInBody": 0,
  "iframesInBody": 0,
  "escapedAlertInCodeBlock": true,
  "rawByteExact": true,
  "rawBytes": 37638
}
```

---

## 7. Integridad del Markdown raw y advertencia a consumidores externos

- **Verificado:** `/d/{uuid}/raw.md` mantiene paridad binaria exacta (`Buffer.compare === 0`) para los **49 documentos reales** (incluyendo documentos extensos de hasta 674 KB) y se entrega como `text/markdown; charset=utf-8` sin ejecución de JavaScript.
- **Riesgo documentado para consumidores externos:** Debido a que `/d/{uuid}/raw.md` entrega intencionalmente el Markdown fuente original sin sanitizar (p. ej. `1224eeec` y `2c6242c8` contienen HTML embebido pegado), cualquier consumidor externo que convierta `raw.md` a HTML **debe aplicar su propia sanitización HTML** antes de renderizarlo en un navegador.

---

## 8. Compatibilidad con GitHub Pages y Vercel

- **GitHub Pages (`BASE_PATH=/publidoc`):** Verificado mediante build local reproducible en Test 6. **Limitación documentada:** GitHub Pages no permite configurar cabeceras HTTP personalizadas (`Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`). Por ello, la protección en GitHub Pages descansa en **dos capas independientes del hosting**: (1) sanitización HAST en build-time (`astro.config.mjs`) y (2) `<meta http-equiv="Content-Security-Policy">` incrustada en cada página `/d/[id]/index.html`.
- **Vercel (`/`):** Cuenta además con la tercera capa de cabeceras HTTP declaradas en `vercel.json` (incluyendo `frame-ancestors 'none'`, `X-Frame-Options: DENY` y `X-Content-Type-Options: nosniff`).

---

## 9. Riesgos residuales

1. **Producción sigue vulnerable hasta publicar estos commits:** Verificación HTTP de solo lectura (sin navegador autenticado) confirmó el 2026-12-26T04:03Z que tanto `https://blueisazul.github.io/publidoc/d/0c8259c7-7e76-494f-8766-6cd74fa9d192/` como `https://publidoc-2b3m.vercel.app/d/0c8259c7-7e76-494f-8766-6cd74fa9d192/` siguen sirviendo `activeScriptsInBody: 2` y `activeSvgsInBody: 1` sin CSP.
2. **Prueba de navegador headless local:** No se añadió Playwright/Chromium para no introducir dependencias pesadas; se recomienda verificación visual en ventana privada tras publicar.
3. **Documentos históricos `1224eeec` y `2c6242c8`:** Permanecen intactos en `src/content/docs/`, pero quedan 100% neutralizados en HTML al desplegar `5a88844` + `98ab9ca`.

---

## 10. Estado Git (local, sin push)

- Rama `main`: **6 commits locales por delante de `origin/main` (`30d0f30`)** (más este commit de documentación):
  - `5a88844` — `fix: sanitizar contenido Markdown renderizado y endurecer cabeceras`
  - `4a51ae3` — `feat: generar robots.txt, sitemap.xml y llms.txt nativos`
  - `045f571` — `test: aislar validaciones del contenido CMS y agregar pruebas XSS y descubrimiento`
  - `d2a7dbe` — `docs: definir protocolo de desarrollo autónomo e informe PD-02`
  - `be812aa` — `fix(security): contener HTML activo en documento PD-02 (0c8259c7)`
  - `98ab9ca` — `fix(security): agregar meta CSP independiente del hosting y auditoria XSS de todos los docs`
- Ramas de respaldo locales: `backup/pre-pd02-88ab5a9`, `backup/pre-hotfix-bc534e2`.

---

## 11. Instrucciones de publicación y rollback

### Publicación (requiere autorización explícita del usuario)
1. Verificar que no hayan entrado commits nuevos del CMS antes de publicar:
   ```bash
   git fetch origin
   git status -sb
   ```
   Si `origin/main` avanzó por el CMS, ejecutar `git rebase origin/main` y re-ejecutar `npm test && npm run build`.
2. Publicar:
   ```bash
   git push origin main
   ```
3. Esperar a que finalicen los despliegues en **Vercel** y **GitHub Actions (GitHub Pages)**.
4. Verificar en producción (vía `curl` / script HTTP de solo lectura antes de abrir en navegador):
   - `0` `<script>` y `0` `<svg>` en `.markdown-body` de `0c8259c7`, `1224eeec` y `2c6242c8` en **ambos** dominios.
   - Presencia de `<meta http-equiv="Content-Security-Policy">` en ambos dominios y cabeceras HTTP de `vercel.json` en Vercel.
   - `200 OK` en `/robots.txt`, `/sitemap.xml`, `/llms.txt` y `/d/0c8259c7-.../raw.md`.

### Rollback seguro (si surgiera alguna regresión tras publicar)
- **Opción A (revert limpio sin `force push`):**
  ```bash
  git revert --no-commit 5a88844^..HEAD
  git commit -m "revert: rollback PD-02 y PD-02-HOTFIX"
  git push origin main
  ```
- **Opción B (rollback instantáneo en Vercel):** Promover el despliegue previo en el dashboard de Vercel mientras se corrige en Git.
- **Nota:** No revertir `be812aa` (contención del documento `0c8259c7`) salvo que la sanitización permanezca activa.

---

## 12. Veredicto final

**CORREGIDO EN DESARROLLO — PENDIENTE DE PUBLICACIÓN**
