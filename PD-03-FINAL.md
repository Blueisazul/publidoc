# PD-03-FINAL — Cierre del Incidente XSS, Verificación de Producción y CI/CD

**Proyecto:** Public Document Hub (`Blueisazul/publidoc`)  
**Bloque:** `PD-03`  
**Fecha:** 2026-12-26 (UTC: 2026-12-26T14:27Z)  
**Presupuesto adicional:** `0 USD` (OSS First)  

---

## 1. Resumen ejecutivo

El incidente **P0 de XSS almacenado** queda **cerrado y verificado en producción** en ambos dominios públicos (**Vercel** y **GitHub Pages**):

- **Publicado, desplegado y verificado en producción:** Todos los commits de `PD-02` y `PD-02-HOTFIX` (`5a88844`..`07d6083`) están publicados en `origin/main` y desplegados en `https://publidoc-2b3m.vercel.app/` y `https://blueisazul.github.io/publidoc/`.
- **Verificación en vivo sobre 5 documentos críticos** (`0c8259c7` PD-02, `1224eeec`, `2c6242c8`, `74de3a07` PD-01 y `cfa88953` PD-03): **`0` `<script>`, `0` `<svg>`, `0` `<iframe>` y `0` atributos `on*=`** en `.markdown-body`, `<meta http-equiv="Content-Security-Policy">` activa en ambos hostings, cabeceras HTTP de seguridad activas en Vercel, y **paridad binaria exacta** (`Buffer.compare === 0`) en todos los `/d/{UUID}/raw.md`.
- **Descubrimiento verificado en producción:** `/robots.txt`, `/sitemap.xml` y `/llms.txt` devuelven `200 OK` en ambos dominios respetando `/` y `/publidoc/`.
- **Implementado y validado localmente (pendiente de publicación):** Se creó `.github/workflows/ci.yml` (`1ec1594`) para ejecutar pruebas automatizadas y build en Pull Requests hacia `main` sin duplicar despliegues de GitHub Pages ni modificar `deploy.yml`. No se ejecutó `git push` para este nuevo commit por respeto al límite de autorización de PD-03.

---

## 2. Estado inicial

Al iniciar PD-03:
- `HEAD` local estaba en `07d6083` (`docs(security): generar informe PD-02-HOTFIX`).
- `origin/main` había avanzado 2 commits editoriales desde Sveltia CMS (`253a46f` Create + `ea4ff98` Update del documento `cfa88953-db30-4361-8112-ab66ff6adc9a`, PD-03).
- Ramas de respaldo existentes: `backup/main-pre-rebase-6845729`, `backup/pre-hotfix-bc534e2`, `backup/pre-pd02-88ab5a9`, `backup/pre-push-86eab52`.
- Documentos reales en `origin/main`: **50 documentos** y **6 categorías**.

---

## 3. Estado Git y Tabla de Correspondencia de Commits

| Commit esperado (PD-02 / Hotfix / CMS / PD-03) | Commit encontrado | Estado real | Cambios introducidos | Riesgo de integración |
|---|---|---|---|---|
| Sanitización Markdown + `vercel.json` + SRI + `doc-actions.js` | `5a88844` | **Verificado en producción** | `astro.config.mjs`, `vercel.json`, `public/admin/index.html`, `public/js/doc-actions.js`, `src/pages/d/[id]/index.astro`, `package*.json` | Ninguno (ya en `origin/main`) |
| Descubrimiento nativo (`robots.txt`, `sitemap.xml`, `llms.txt`) | `4a51ae3` | **Verificado en producción** | `src/pages/robots.txt.ts`, `sitemap.xml.ts`, `llms.txt.ts` | Ninguno (ya en `origin/main`) |
| Pruebas aisladas y suite XSS/descubrimiento | `045f571` | **Verificado en producción** | `tests/helpers/fixture-workspace.mjs`, `tests/fixtures/security/`, `tests/phase2/3/5`, `tests/security-and-discovery.test.mjs` | Ninguno (ya en `origin/main`) |
| Protocolo autónomo e informe PD-02 | `d2a7dbe` | **Verificado en producción** | `AUTONOMOUS_DEVELOPMENT_PROTOCOL.md`, `PD-02.md` | Ninguno (ya en `origin/main`) |
| Contención HTML activo en documento PD-02 (`0c8259c7`) | `be812aa` | **Verificado en producción** | Cerca líneas 142–151 de `src/content/docs/0c8259c7-7e76-494f-8766-6cd74fa9d192.md` en bloque `html` | Ninguno (ya en `origin/main`) |
| Meta CSP independiente del hosting + Test 8 sobre `dist/` real | `98ab9ca` | **Verificado en producción** | `src/pages/d/[id]/index.astro`, `tests/security-and-discovery.test.mjs`, fixture XSS | Ninguno (ya en `origin/main`) |
| Informe `PD-02-HOTFIX.md` | `07d6083` | **Publicado en remoto** | `PD-02-HOTFIX.md` | Ninguno (ya en `origin/main`) |
| Documento PD-03 desde CMS | `253a46f`, `ea4ff98` | **Verificado en producción** | `src/content/docs/cfa88953-db30-4361-8112-ab66ff6adc9a.md` | Integrado vía fast-forward limpio |
| Workflow CI en Pull Requests (Fase G) | `1ec1594` | **Implementado y validado localmente** | `.github/workflows/ci.yml` | Muy bajo (solo `pull_request` y `workflow_dispatch`) |
| Informe `PD-03-FINAL.md` (Fase H) | Commit final local | **Implementado localmente** | `PD-03-FINAL.md` | Ninguno (solo documentación) |

---

## 4. Integración realizada

- Se ejecutó `git merge --ff-only origin/main` integrando limpiamente `07d6083..ea4ff98` (0 conflictos, 0 sobrescrituras).
- Verificación de contenido: `git diff --stat origin/main..HEAD -- src/content/` **completamente vacío**. Los **50 documentos reales** y **6 categorías** se preservaron intactos.

---

## 5. Cambios técnicos de PD-03

- **Nuevo archivo `.github/workflows/ci.yml` (`1ec1594` — implementado y validado localmente, pendiente de `push`):**
  - Se dispara únicamente en `pull_request` hacia `main` y `workflow_dispatch` (evita duplicar ejecuciones en cada commit editorial del CMS sobre `main` y conserva intacto `.github/workflows/deploy.yml`).
  - Permisos de mínimo privilegio (`contents: read`).
  - Ejecuta secuencialmente en Node `22`: `npm ci` -> `npm test` -> `npm run build` -> `git diff --check`.

---

## 6. Auditoría de seguridad y vulnerabilidades transitivas

### 6.1 Controles verificados en código y en producción
1. **Sanitización en pipeline Astro 7 / Sätteri (`astro.config.mjs`):** Activa; elimina nodos `raw` y aplica `hast-util-sanitize` (`MIT`) antes de emitir HTML.
2. **Atributos de eventos y protocolos peligrosos:** Eliminados (`on*=`, `javascript:`, `vbscript:`, `data:`).
3. **Bloques de código con HTML:** Conservados como texto escapado seguro (`safe-code-example` verificado).
4. **Cero scripts inline en `/d/[id]/`:** Solo `<script src="/js/doc-actions.js" defer>` (o `/publidoc/js/doc-actions.js`).
5. **CSP dual:** `<meta http-equiv="Content-Security-Policy">` activa en **GitHub Pages y Vercel** + cabeceras HTTP de `vercel.json` activas en **Vercel**.
6. **Panel `/admin/`:** `200 OK` en ambos dominios con `noindex, nofollow`, `integrity="sha384-..."` (SRI), `config.yml` apuntando al Worker OAuth y sin secretos.

### 6.2 Análisis de vulnerabilidades transitivas (`npm audit`)
`npm audit` reporta **5 vulnerabilidades** (3 moderadas, 2 altas), **todas de build-time y sin exposición en runtime público**:

| Paquete afectado | Cadena de dependencia | Severidad | Exposición real en producción | Versión parcheada upstream | Estrategia recomendada |
|---|---|---|---|---|---|
| `css-what` (`2.0.0 - 8.0.0`) | `astro@7.4.12 -> svgo -> css-select -> css-what` | Moderada (3 advisories: GHSA-4x64/2xp8/9j36) | **Nula en runtime** (Astro SSG compila a archivos estáticos; no se ejecuta en navegador ni servidor) | `css-what@8.1.0` / `css-select@7.0.0` | **No** usar `npm audit fix --force` (degradaría a `astro@5.15.9`). Evaluar actualización controlada de `astro` a `7.5.3` (última disponible en npm) en PD-04 |
| `domutils` (`<=4.0.2`) | `astro@7.4.12 -> svgo -> css-select -> domutils` | Alta (6 advisories: GHSA-42h4/qx47/f3vc/5pwf/pvqx/67qx) | **Nula en runtime** (exclusivo de build-time vía `svgo`) | `domutils@4.1.2` | Mismo plan: actualización menor controlada de `astro` en PD-04 y verificar `npm audit` |

---

## 7. Pruebas (Fase D — Validación secuencial local)

Ejecutadas estrictamente de forma secuencial sobre los **50 documentos reales**:
- `npm ci`: **EXIT 0** (186 paquetes).
- `npm test`: **EXIT 0**:
  - `tests/phase2-validation.test.mjs`: **10/10 PASSED** (50 documentos productivos intactos, paridad binaria exacta, colección vacía, 1 doc, `BASE_PATH`).
  - `tests/phase3-sveltia-lifecycle.test.mjs`: **100% PASSED** (ciclo de vida en `os.tmpdir()`, SRI y `config.yml`).
  - `tests/phase5-categories.test.mjs`: **5/5 PASSED** (categorías, vacías, huérfanos, portada).
  - `tests/security-and-discovery.test.mjs`: **8/8 PASSED** (incluyendo Test 8 auditando los **50 documentos reales compilados en `dist/d/*/index.html`** con `0` HTML ejecutable).
- `git diff --check`: **EXIT 0**.

---

## 8. Resultado del build

- `npm run build` (ejecutado secuencialmente tras `npm test`): **EXIT 0**.
- **51 páginas construidas en `14.44s`** (portada + 50 documentos HTML) + 50 `/d/{UUID}/raw.md` + `/robots.txt` + `/sitemap.xml` + `/llms.txt`.

---

## 9. Integridad de documentos

- **50/50 documentos reales** y **6/6 categorías** preservados en `src/content/`.
- Paridad binaria exacta (`Buffer.compare === 0`) verificada en local para los 50 documentos y en producción HTTP (Vercel y GitHub Pages) para las 5 muestras críticas (`0c8259c7`: 37,638 B; `1224eeec`: 674,406 B; `2c6242c8`: 663,798 B; `74de3a07`: 81,309 B; `cfa88953`: 110,258 B).

---

## 10. Estado de producción y 11. Estado de ambos hostings

Verificación HTTP de solo lectura ejecutada el **2026-12-26T14:21Z**:

| Ruta / Documento | Vercel (`https://publidoc-2b3m.vercel.app`) | GitHub Pages (`https://blueisazul.github.io/publidoc`) | Estado |
|---|---|---|---|
| `0c8259c7` (PD-02) HTML + `raw.md` | `200` · `0` `<script>`/`<svg>`/`on*=` · CSP HTTP + Meta · `raw` bit-exacto | `200` · `0` `<script>`/`<svg>`/`on*=` · Meta CSP · `raw` bit-exacto | **Verificado en producción** |
| `1224eeec` HTML + `raw.md` | `200` · `0` `<script>`/`<svg>`/`on*=` · CSP HTTP + Meta · `raw` bit-exacto | `200` · `0` `<script>`/`<svg>`/`on*=` · Meta CSP · `raw` bit-exacto | **Verificado en producción** |
| `2c6242c8` HTML + `raw.md` | `200` · `0` `<script>`/`<svg>`/`on*=` · CSP HTTP + Meta · `raw` bit-exacto | `200` · `0` `<script>`/`<svg>`/`on*=` · Meta CSP · `raw` bit-exacto | **Verificado en producción** |
| `74de3a07` (PD-01) HTML + `raw.md` | `200` · `0` `<script>`/`<svg>`/`on*=` · CSP HTTP + Meta · `raw` bit-exacto | `200` · `0` `<script>`/`<svg>`/`on*=` · Meta CSP · `raw` bit-exacto | **Verificado en producción** |
| `cfa88953` (PD-03) HTML + `raw.md` | `200` · `0` `<script>`/`<svg>`/`on*=` · CSP HTTP + Meta · `raw` bit-exacto | `200` · `0` `<script>`/`<svg>`/`on*=` · Meta CSP · `raw` bit-exacto | **Verificado en producción** |
| `/robots.txt` | `200` (`text/plain; charset=utf-8`, 96 B) | `200` (`text/plain; charset=utf-8`, 119 B) | **Verificado en producción** |
| `/sitemap.xml` | `200` (`application/xml`, 7,874 B) | `200` (`application/xml`, 8,129 B) | **Verificado en producción** |
| `/llms.txt` | `200` (`text/plain; charset=utf-8`, 5,243 B) | `200` (`text/plain; charset=utf-8`, 5,503 B) | **Verificado en producción** |
| `/admin/` | `200` · SRI SHA-384 + `noindex, nofollow` | `200` · SRI SHA-384 + `noindex, nofollow` | **Verificado en producción** |
| `/admin/config.yml` | `200` · Worker OAuth correcto · 0 secretos | `200` · Worker OAuth correcto · 0 secretos | **Verificado en producción** |

---

## 12. Riesgos residuales

1. **Vulnerabilidades transitivas build-time (`css-what`, `domutils`):** Sin riesgo en runtime público, pero conviene evaluar actualización menor de `astro` a `7.5.3` en PD-04.
2. **Despliegue dual activo (Vercel + GitHub Pages):** Sigue generando builds en GitHub Actions en cada commit del CMS hasta decisión estratégica del propietario.
3. **Verificación visual autenticada de `/admin/`:** `/admin/` sirve `200 OK` con SRI SHA-384 válido, pero el flujo interactivo de login con sesión GitHub real requiere comprobación manual del propietario.
4. **Consumidores externos de `raw.md`:** Cualquier cliente externo que convierta `raw.md` a HTML debe sanitizarlo por su cuenta.

---

## 13. Plan de publicación y Rollback (para commits locales de PD-03)

### Commits pendientes de publicación (solo CI y documentación — producción ya está protegida contra XSS)
- `1ec1594` — `ci: agregar workflow de validacion de pruebas y seguridad en pull requests` (`.github/workflows/ci.yml`)
- Commit local final de `PD-03-FINAL.md`
- **Impacto sobre Vercel y GitHub Pages:** Nulo sobre el sitio público (`src/` y `public/` no cambiaron). Solo activa validación automática en Pull Requests hacia `main`.

### Procedimiento de rollback seguro
- Para revertir el workflow de CI sin `force push`:
  ```bash
  git revert 1ec1594
  git push origin main
  ```
- Para rollback de emergencia del bloque de seguridad completo (si se requiriera en el futuro): `git revert --no-commit 5a88844^..07d6083` (conservando `be812aa`) o promover un despliegue previo en Vercel.

---

## 14. Decisiones pendientes del usuario

1. Autorizar `git push origin main` para publicar `.github/workflows/ci.yml` (`1ec1594`) y `PD-03-FINAL.md`.
2. Decidir si se mantiene GitHub Pages como espejo activo en cada push o si se consolida Vercel como único entorno público (dejando `deploy.yml` solo como `workflow_dispatch`).
3. Confirmar manualmente el acceso normal a `/admin/` en navegador tras el despliegue con SRI.

---

## 15. Siguiente bloque recomendado (PD-04)

Con el incidente **P0 cerrado y verificado en producción**, se recomienda **PD-04 — Higiene de Dependencias, Búsqueda Ligera en Portada y Limpieza Técnica** (presupuesto `0 USD`, OSS First):

1. **Seguridad y mantenimiento:** Evaluar actualización menor de `astro` (`7.4.12` -> `7.5.3`) para verificar resolución limpia de las 5 alertas transitivas de `npm audit`, y declarar `engines.node` en `package.json`.
2. **Búsqueda y descubrimiento:** Añadir búsqueda instantánea en portada (JS vanilla 100% cliente, 0 dependencias externas) filtrando por título, descripción y categoría sobre los 50+ documentos.
3. **Experiencia CMS y esquema:** Alinear `src/content.config.ts` (retirar `.default('guias')` obsoleto y decidir si exponer `tags` en `public/admin/config.yml`) y completar la UI de documentos huérfanos en `src/pages/index.astro`.
4. **Calidad de documentación y limpieza:** Reescribir `README.md` con guía operativa real (arquitectura, ejecución local, pruebas, seguridad y despliegue) y retirar `scripts/normalize-doc.mjs` (código muerto apuntando a `ee1ebcb3`).
