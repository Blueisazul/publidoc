# PD-05-FINAL — Hardening, CI/CD, Búsqueda Ligera y Limpieza Técnica

**Proyecto:** Public Document Hub (`Blueisazul/publidoc`)  
**Bloque:** `PD-05`  
**Fecha:** 2026-12-26 (UTC: 2026-12-26T15:29Z)  
**Presupuesto adicional:** `0 USD` (OSS First)  

---

## 1. Resumen ejecutivo

Se ejecutó y validó localmente de extremo a extremo el bloque **PD-05** (sin `git push` ni despliegue en producción):

- **Dependencias (implementado y validado localmente):** Se actualizó `astro` de `7.4.12` a `7.5.3` (última versión estable 7.x, licencia MIT) y se declaró `engines.node >= 22.23.4` en `package.json`. Se documentó con precisión por qué permanecen las 5 alertas transitivas de build-time en `svgo@4.1.0 -> css-select@6.0.0`.
- **Búsqueda instantánea en portada (implementado y validado localmente):** Búsqueda ligera 100% JavaScript vanilla (`public/js/home-filters.js`, 0 dependencias, 0 scripts inline, 0 peticiones API) sobre título, descripción y categoría, insensible a acentos y mayúsculas, combinada con los filtros de categoría, contadores en vivo, estado vacío, limpieza con botón y tecla `Escape`, atajo `/` y compatibilidad con `<meta http-equiv="Content-Security-Policy">` en ambos `BASE_PATH`.
- **Categorías y esquema (implementado y validado localmente):** Retirado `.default('guias')` obsoleto y el campo `tags` sin uso en `src/content.config.ts` y `src/pages/d/[id]/index.astro`, manteniendo categoría única obligatoria sin tags libres. Mejorada la UI de documentos huérfanos en `src/pages/index.astro` (botón de filtro propio cuando existen, fecha, descripción y badge informativo).
- **CI/CD (implementado y validado localmente):** Consolidado `.github/workflows/ci.yml` en Pull Requests hacia `main` y `workflow_dispatch` sin duplicar builds en commits editoriales del CMS y preservando `.github/workflows/deploy.yml`.
- **Limpieza técnica (implementado y validado localmente):** Eliminado `scripts/normalize-doc.mjs` (sin referencias) y reescrito `README.md` con documentación operativa completa.
- **Integridad y pruebas (validado localmente):** 100% de las 4 suites en verde sobre los **51 documentos reales** y **6 categorías** intactas (`git diff --stat origin/main..HEAD -- src/content/` vacío).

---

## 2. Estado Git inicial y final

- **Estado inicial:** `main` en `f7d7607` (2 commits locales ahead de `origin/main` en `ea4ff98`). Al ejecutar `git fetch origin`, `origin/main` había avanzado 1 commit editorial del CMS (`0622b6e Create Documento “ed982071-1fca-4693-8938-eccfb9f05d4a”`, PD-04), llevando el catálogo real a **51 documentos** y **6 categorías**.
- **Integración segura:** Se creó rama de respaldo `backup/pre-pd05-f7d7607` y se ejecutó `git rebase origin/main` limpiamente sin conflictos (rebasando `1ec1594` -> `fb98d5b` y `f7d7607` -> `ceb7fb8`).
- **Estado final:** `main` está **7 commits locales por delante de `origin/main` (`0622b6e`)** (incluyendo `PD-05-FINAL.md`), árbol rastreado limpio, `git diff --check` exit `0`, y `git diff --stat origin/main..HEAD -- src/content/` completamente vacío.

---

## 3. Cambios realizados

| Área | Archivos | Estado |
|---|---|---|
| Dependencias y Node | `package.json`, `package-lock.json` | Implementado y validado localmente |
| Búsqueda y CSP portada | `public/js/home-filters.js` (nuevo), `src/pages/index.astro` | Implementado y validado localmente |
| Esquema y huérfanos | `src/content.config.ts`, `src/pages/d/[id]/index.astro`, `src/pages/index.astro` | Implementado y validado localmente |
| CI/CD | `.github/workflows/ci.yml` | Implementado y validado localmente |
| Limpieza y docs | `README.md`, eliminación de `scripts/normalize-doc.mjs`, `PD-05-FINAL.md` | Implementado y validado localmente |
| Pruebas | `tests/phase5-categories.test.mjs` | Implementado y validado localmente |

---

## 4. Dependencias actualizadas

- **`astro`:** `^7.4.12` -> `^7.5.3` (MIT). Compatible al 100% con `@astrojs/markdown-satteri`, `hast-util-sanitize`, Astro Content Collections, Vercel, GitHub Pages y Node `>=22.23.4`.
- **`typescript`:** mantenido en `^5.9.3` (Apache-2.0; se evitó salto mayor a `7.x` fuera de alcance).
- **`hast-util-sanitize`:** mantenido en `^5.0.0` (MIT).
- **Nuevas dependencias para búsqueda:** **0**.

---

## 5. Resultado `npm audit` antes y después

| Momento | Total | Moderadas | Altas | Cadena exacta |
|---|---:|---:|---:|---|
| Antes (`astro@7.4.12`) | 5 | 3 (`css-what`) | 2 (`domutils`) | `astro -> svgo -> css-select -> css-what / domutils` |
| Después (`astro@7.5.3`) | 5 | 3 (`css-what`) | 2 (`domutils`) | `astro@7.5.3 -> svgo@4.1.0 -> css-select@6.0.0 -> css-what@7.0.0 / domutils@3.2.2` |

- **Causa exacta de persistencia:** Aunque existen versiones parcheadas de `css-select@7.0.0`, `css-what@8.1.0` y `domutils@4.1.2`, **`svgo@4.1.0` (la última versión publicada de `svgo`) aún declara rangos sobre `css-select@^6.0.0` y `css-what@^7.0.0`**.
- **Por qué no se forzó corrección:** `npm audit fix --force` degradaría Astro a `5.15.9` (breaking change inaceptable), y forzar `overrides` sobre `css-select@7` / `css-what@8` dentro de `svgo@4` rompe compatibilidad mayor de API sin garantía de estabilidad.
- **Exposición real sin minimizar riesgo:** No hay ejecución en runtime público (sitio 100% estático), pero **sí existe superficie en build-time** si se procesaran SVG maliciosos o profundamente anidados durante `astro build` (riesgo de consumo elevado de CPU / desbordamiento de pila en compilación). Debe vigilarse una futura versión de `svgo` / `astro` que actualice `css-select`.

---

## 6. Auditoría de seguridad (regresión tras Astro `7.5.3`)

Verificado localmente sobre fixtures XSS aislados y sobre los **51 documentos reales compilados en `dist/`**:
- Sanitización HTML en Sätteri + `hast-util-sanitize`: **intacta** (`0` `<script>`, `<iframe>`, `<object>`, `<embed>`, `<svg>`, `<style>`, `on*=`, `javascript:`, `vbscript:`, `data:`).
- Bloques de código con HTML escapado: **conservados**.
- Scripts inline en portada (`/`) y documentos (`/d/[id]/`): **`0`** (solo scripts externos `public/js/home-filters.js` y `public/js/doc-actions.js`).
- `<meta http-equiv="Content-Security-Policy">` (`script-src 'self'`): presente tanto en `/` como en `/d/[id]/` (protege **GitHub Pages** y **Vercel**).
- `vercel.json` y SRI SHA-384 en `public/admin/index.html`: **intactos**.
- Paridad binaria de `/d/{uuid}/raw.md`: **exacta (`Buffer.compare === 0`)** en los 51 documentos reales.

---

## 7. CI/CD

- `.github/workflows/ci.yml` (`fb98d5b`): ejecuta `npm ci`, `npm test`, `npm run build` y `git diff --check` en `pull_request` hacia `main` y `workflow_dispatch`, con `permissions: contents: read`, Node `22`, sin acciones de terceros innecesarias y sin duplicar builds en commits editoriales del CMS.
- `.github/workflows/deploy.yml`: conservado sin cambios (despliegue dual Vercel + GitHub Pages intacto).
- **Decisión estratégica pendiente:** Definir si GitHub Pages permanece como espejo automático en cada commit o pasa a modo manual (`workflow_dispatch`) dejando Vercel como único despliegue automático.

---

## 8. Arquitectura de búsqueda

- **Implementación:** `public/js/home-filters.js` (JavaScript vanilla puro, 0 dependencias, 0 API, 0 indexación de cuerpo Markdown).
- **Campos indexados en atributos `data-*` del DOM estático:** título (`data-title`), descripción (`data-description`) y nombre de categoría (`data-category-name`).
- **Capacidades verificadas en pruebas automatizadas:**
  - Filtrado instantáneo con normalización NFD (insensible a acentos y mayúsculas/minúsculas).
  - Combinación simultánea con pestañas de categoría (incluyendo `Otros documentos` para huérfanos).
  - Actualización en vivo del contador global (`#header-doc-count`), badges de filtros y badges de grupos.
  - Ocultamiento de grupos sin coincidencias durante búsqueda activa y mensaje de estado vacío (`#search-empty-state`) con botón de restablecimiento.
  - Accesibilidad por teclado: `Escape` limpia la búsqueda, `/` enfoca el buscador, `ArrowLeft`/`ArrowRight` navegan pestañas, región `aria-live="polite"`.
  - Compatible con `BASE_PATH=/` y `BASE_PATH=/publidoc`.

---

## 9. Categorías y esquema

- `src/content.config.ts`: categoría única obligatoria (`z.string().trim().min(1)`), retirado `.default('guias')` obsoleto (verificado que los 51 documentos reales definen `category`) y retirado el campo `tags` sin uso.
- `src/pages/d/[id]/index.astro`: retirado el bloque muerto de renderizado de `tags`.
- `src/pages/index.astro`: si existen documentos huérfanos, aparecen en `#group-uncategorized` con botón de filtro propio (`data-category="uncategorized"`), fecha de actualización, descripción y badge informativo `Categoría sin asignar en catálogo: <slug>`.

---

## 10. Limpieza técnica

- Eliminado `scripts/normalize-doc.mjs` (verificado previamente con 0 referencias en `package.json`, workflows, `src/` y `tests/`).
- Declarado `"engines": { "node": ">=22.23.4" }` en `package.json`.
- Reescrito `README.md` con documentación operativa completa sin secretos ni rutas privadas del equipo.

---

## 11. Pruebas y build (validación secuencial)

Ejecución secuencial completa sobre los **51 documentos reales**:
1. `npm ci`: **EXIT 0** (190 paquetes en 34s).
2. `npm test`: **EXIT 0**:
   - `phase2-validation.test.mjs`: **10/10 PASSED** (51 documentos productivos intactos).
   - `phase3-sveltia-lifecycle.test.mjs`: **100% PASSED**.
   - `phase5-categories.test.mjs`: **6/6 PASSED** (incluyendo pruebas comportamentales de búsqueda instantánea, acentos, mayúsculas, combinación con categorías, contadores, estado vacío, huérfanos, `Escape` y `BASE_PATH=/publidoc`).
   - `security-and-discovery.test.mjs`: **8/8 PASSED** (incluyendo Test 8 auditando los **51 documentos reales compilados en `dist/d/*/index.html`** con `0` HTML ejecutable).
3. `npm run build`: **EXIT 0** (**52 páginas construidas en `12.76s`**).
4. `npm audit`: **EXIT 1** (5 alertas transitivas build-time documentadas en la Sección 5).
5. `git diff --check`: **EXIT 0**.

---

## 12. Integridad documental

- **51/51 documentos reales** y **6/6 categorías** intactos (`git diff --stat origin/main..HEAD -- src/content/` vacío).
- **51/51 `/d/{uuid}/raw.md`** con paridad binaria exacta (`Buffer.compare === 0`).

---

## 13. Commits generados (locales, sin push)

- `fb98d5b` — `ci: agregar workflow de validacion de pruebas y seguridad en pull requests`
- `ceb7fb8` — `docs: generar informe final PD-03-FINAL`
- `fbb1af7` — `chore(deps): actualizar astro a 7.5.3 y declarar engines.node`
- `0b00cfc` — `feat(search): implementar busqueda instantanea en portada con JS vanilla y CSP estricta`
- `5493c85` — `refactor(schema): exigir categoria sin default obsoleto y retirar campo tags sin uso`
- `c624408` — `docs: actualizar README operativo y retirar script obsoleto normalize-doc`
- Commit final local de `PD-05-FINAL.md`.

---

## 14. Estado de publicación

- **Implementado y validado localmente:** Sí (100% de cambios de PD-05 y CI de PD-03).
- **Publicado en `origin/main`:** **NO** (pendiente de autorización expresa para `git push origin main`).
- **Desplegado y verificado en producción:** **NO** para los cambios de PD-05 (la mitigación XSS de PD-02/Hotfix sí permanece publicada y verificada en producción desde `07d6083`).

---

## 15. Riesgos residuales

1. Persisten 5 alertas transitivas build-time en `svgo@4.1.0 -> css-select@6.0.0` hasta actualización upstream de `svgo`/`astro`.
2. La búsqueda instantánea y el CSP de portada aún no están verificados en navegador en producción hasta autorizar publicación.
3. Despliegue dual (Vercel + GitHub Pages) sigue activo en cada commit editorial del CMS.

---

## 16. Rollback

Una vez publicados estos commits, cualquier componente puede revertirse de forma granular sin `force push`:
```bash
git revert --no-commit fb98d5b^..HEAD
git commit -m "revert: rollback PD-05"
git push origin main
```
O bien revertir un commit individual (p. ej. `git revert 0b00cfc` para la búsqueda o `git revert fbb1af7` para Astro `7.5.3`) y/o promover el despliegue previo desde Vercel.

---

## 17. Decisiones pendientes del usuario

1. Autorizar `git push origin main` para publicar los 7 commits locales (CI de PD-03 + bloque completo PD-05).
2. Decidir si consolidar Vercel como único despliegue automático o mantener GitHub Pages en paralelo.

---

## 18. Siguiente bloque recomendado (PD-06)

**PD-06 — Publicación Controlada de PD-05, Verificación en Producción y Mejoras Editoriales**
- Publicación controlada de PD-05 y verificación HTTP/CSP en vivo en Vercel y GitHub Pages (portada con búsqueda, `home-filters.js`, `ci.yml` en PR de prueba).
- Monitorización de actualización upstream de `svgo`/`astro` para cerrar las 5 alertas build-time de `npm audit`.
- Evaluación de mejoras ligeras opcionales: índice de contenidos (TOC) automático en documentos largos (`/d/[id]/`) y prueba de verificación de `/uploads/` con fixture aislado.
