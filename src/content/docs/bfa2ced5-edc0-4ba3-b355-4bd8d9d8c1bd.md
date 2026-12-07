---
title: F2-IF-FORMA
category: minsa
description: ''
createdAt: 2026-12-07T02:46:00.000Z
updatedAt: 2026-12-07T02:46:00.000Z
---

Ran inspect Git baseline and scan palette references
Ran compute exact WCAG 2.2 AA contrast ratios for #4DC6E2
Edited ADR-02-backend-framework.md
Edited ADR-03-database-engine.md
Edited ADR-04-geospatial-and-territorial-limits.md
Edited ADR-05-search-strategy.md
Edited ADR-06-data-model-and-traceability.md
Edited ADR-07-frontend-architecture.md
Edited ADR-08-deployment-and-zero-budget-hosting.md
Edited ADR-09-data-acquisition-and-update-strategy.md
Edited ADR-10-cartography-and-map-rendering.md
Edited ADR-11-publication-retention-and-traceability.md
Edited sanvia-design-system.md
Edited design-tokens.md
Edited accessibility.md
Edited component-guidelines.md
Edited page-specifications.md
Edited publication-and-retention-policy.md
Edited ux-ui-and-api-contracts.md
Edited data-model.md
Edited deployment-and-hosting-evaluation.md
Edited security-privacy-model.md
Edited f2-design-report.md
Edited decision-register.md
Edited owner-decision-brief.md
Edited F2-DECISION-REVIEW.md
Edited PROJECT_CONTEXT.md
Edited ROADMAP.md
Edited ARCHITECTURE.md
Edited SECURITY.md
Edited README.md
Edited CHANGELOG.md
Ran check git diff and remaining #0F5C6E references
Ran run full validation suite across all 43 active files
Ran stage 30 files, commit, push, and verify origin/main

# Informe Final — Formalización de Decisiones, Respaldo Documental y Transición F2 → F3 (SANVIA)

**Fecha:** `2026-12-06`  
**Resultado global del bloque:** **`COMPLETADA Y VERIFICADA`**  
**Restricciones respetadas:** `0` código funcional implementado, `0` dependencias instaladas, `0` infraestructura desplegada y `0` datos IGN descargados.

---

## 1. Decisiones formalizadas y documentos actualizados

| Bloque de decisión (`2026-12-06`) | Estado | Documentos formalizados |
| :--- | :---: | :--- |
| **Núcleo F3:** `Django + DRF` (`DEC-01`), `PostgreSQL + PostGIS` (`DEC-03`), `17` entidades en 3 capas + 4 dimensiones de estado + `AuditEvent` *append-only* (`DEC-10`), `HTTPX/BS4/Pydantic/pandas/pytest` + `Cron`/`Task Scheduler`/`GitHub Actions` (`DEC-05`/`14`) | **`COMPLETADA Y VERIFICADA`** | [ADR-02](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/decisions/ADR-02-backend-framework.md), [ADR-03](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/decisions/ADR-03-database-engine.md), [ADR-06](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/decisions/ADR-06-data-model-and-traceability.md), [ADR-09](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/decisions/ADR-09-data-acquisition-and-update-strategy.md), [data-model.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/architecture/data-model.md) |
| **ADR-11 / `SUSTITUIDO` — Opción 1:** ocultos por defecto en `GET /api/v1/documents`; consulta histórica explícita vía `include_superseded=true` o relaciones normativas; advertencia **`DOCUMENTO SUSTITUIDO — NO VIGENTE`**; enlace a sucesora; `noindex`; conservación íntegra de versiones, relaciones y auditoría | **`COMPLETADA Y VERIFICADA`** | [ADR-11](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/decisions/ADR-11-publication-retention-and-traceability.md), [publication-and-retention-policy.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/architecture/publication-and-retention-policy.md), [ux-ui-and-api-contracts.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/architecture/ux-ui-and-api-contracts.md), [page-specifications.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/design-system/page-specifications.md) |
| **Geografía, búsqueda y cartografía:** `ADR-04` (`DEC-07`, IGN diferido), `ADR-05` (`DEC-09`) y `ADR-10` (`DEC-08`: **`MapLibre GL JS + PMTiles`** compacto `<25 MiB` + vista Lista obligatoria) | **`COMPLETADA Y VERIFICADA`** | [ADR-04](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/decisions/ADR-04-geospatial-and-territorial-limits.md), [ADR-05](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/decisions/ADR-05-search-strategy.md), [ADR-10](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/decisions/ADR-10-cartography-and-map-rendering.md) |
| **Frontend y hosting — Paquete 1 (`DEC-02`/`DEC-04`):** `Vue 3 + TypeScript + Vite + Tailwind CSS v4`; `Cloudflare Pages/Workers + Render Free Web + Neon Free PostGIS + GitHub Actions` (conservando sus cuotas, límites y *cold starts* de ~`50–60 s` documentados; sin desplegar) | **`COMPLETADA Y VERIFICADA`** | [ADR-07](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/decisions/ADR-07-frontend-architecture.md), [ADR-08](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/decisions/ADR-08-deployment-and-zero-budget-hosting.md), [deployment-and-hosting-evaluation.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/architecture/deployment-and-hosting-evaluation.md), [ARCHITECTURE.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/ARCHITECTURE.md) |
| **Color principal aprobado `#4DC6E2`** *(reemplazando `#0F5C6E` como color principal; emparejado con `#121212` [`9.36:1`] en botones/superficies y derivado cian oscuro accesible `#0E6B82` [`6.10:1` sobre `#FFFFFF`] para enlaces/foco WCAG 2.2 AA)* | **`COMPLETADA Y VERIFICADA`** | [sanvia-design-system.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/design-system/sanvia-design-system.md), [design-tokens.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/design-system/design-tokens.md), [component-guidelines.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/design-system/component-guidelines.md), [accessibility.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/design-system/accessibility.md), [ADR-07](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/decisions/ADR-07-frontend-architecture.md) |
| **Gobernanza, continuidad y transición F2 → F3** | **`COMPLETADA Y VERIFICADA`** | [decision-register.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/decisions/decision-register.md), [owner-decision-brief.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/decisions/owner-decision-brief.md), [F2-DECISION-REVIEW.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/audits/F2-DECISION-REVIEW.md), [f2-design-report.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/architecture/f2-design-report.md), [security-privacy-model.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/architecture/security-privacy-model.md), [PROJECT_CONTEXT.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/PROJECT_CONTEXT.md), [ROADMAP.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/ROADMAP.md), [SECURITY.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/SECURITY.md), [README.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/README.md), [CHANGELOG.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/CHANGELOG.md) |
| **Decisiones no seleccionadas / pospuestas:** `DEC-06` (OCR masivo), orientación rabia/mordeduras, `FastAPI`, `Nuxt 4` SSR (ruta futura `Topología B`), `React`, `#0F5C6E`, `Opciones 2 y 3` de `SUSTITUIDO` | **`DESCARTADA CON JUSTIFICACIÓN`** *(o **`PENDIENTE` / pospuesta** para `DEC-06` y rabia)* | Conservadas en sus ADR y registro sin alterar alcance MVP |

---

## 2. Estado final de F2 y F3, con justificación

- **F2 — Arquitectura y diseño funcional:** **`COMPLETADA Y VERIFICADA`** *(cerrada formalmente el `2026-12-06`)*.
  - *Justificación:* `11/11` ADRs (`ADR-01`–`ADR-11`, cubriendo las `13` decisiones activas del MVP; `DEC-06` pospuesta) aprobados expresamente por el propietario y formalizados; `0` enlaces/anclas rotos; `12/12` diagramas Mermaid válidos; respaldo en `origin/main` verificado (`6df20a7`).
- **F3 — Adquisición y procesamiento de información:** **`PARCIAL` — Iniciada / Autorizada (`2026-12-06`), sin implementación iniciada todavía**.
  - *Condiciones registradas explícitamente:* F3 comienza con el núcleo arquitectónico aprobado (`ADR-01`–`ADR-11`), toda implementación futura deberá respetar los ADR aprobados, las tareas dependientes de IGN siguen **diferidas/bloqueadas**, los controles manuales de GitHub siguen **pendientes**, y el inicio de F3 **no** autoriza desplegar servicios, asumir costes ni descargar datos no autorizados.

---

## 3. Validaciones ejecutadas y resultados

### Validaciones documentales y de repositorio ejecutadas (`COMPLETADA Y VERIFICADA`)

| Validación | Resultado real |
| :--- | :--- |
| `git diff --check` y `git diff --cached --check` | **`0` errores** (solo advertencias estándar `LF` → `CRLF` en Windows). |
| Integridad de enlaces relativos y anclas (`43` archivos activos / `40` Markdown) | `671` enlaces relativos y `59` externos analizados → **`0` archivos rotos, `0` anclas rotas**. |
| Validación de bloques Mermaid | **`12/12` válidos**, `0` incidencias. |
| Consistencia ADR / DEC / contexto / roadmap | `11/11` ADRs (`ADR-01`–`ADR-11`) en estado **`Aprobado`**; `DEC-06` pospuesta; F2 cerrada y F3 iniciada coherentemente en todos los documentos. |
| Verificación de paleta `#4DC6E2` y contraste WCAG 2.2 AA (cálculo matemático Python) | `#4DC6E2` presente en `14` documentos; `#0F5C6E` eliminado como color principal aprobado (solo citado como referencia histórica de reemplazo); `#4DC6E2` sobre `#121212` = **`9.36:1`** (AAA) y derivado `#0E6B82` sobre `#FFFFFF` = **`6.10:1`** (AA). |
| Ausencia de secretos, rutas locales y datos sensibles | **`0`** rutas Windows, **`0`** usuarios SO, **`0`** correos personales, **`0`** móviles, **`0`** tokens/secretos. |
| `.gitignore`, exclusión XML e integridad `LICENSE` | `renipress-dcat-metadata.xml` ignorado en `.gitignore:65`, ausente en índice y en `origin/main` (`XML in origin/main tree: False`); `LICENSE` SHA-256 intacto (`cfc7749b...3d30`). |
| Ausencia de implementación / dependencias / descargas | **`0`** archivos de código, manifiestos de dependencias, `.zip` o `.pmtiles`. |

### Pruebas no aplicables todavía (`PENDIENTE` hasta F3–F9)
- Pruebas unitarias/integración (`pytest`), migraciones Django/PostgreSQL/PostGIS, endpoints REST `/api/v1/*`, conectores y auditoría WCAG 2.2 AA en navegador: **no ejecutadas ni marcadas como aprobadas** porque todavía no existe implementación funcional.

---

## 4. Archivos incluidos en el commit (`30` archivos, preparados por ruta explícita)

- **Nuevos (`2` — provenientes de `F2-DECISION-GATE`):** [docs/audits/F2-DECISION-REVIEW.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/audits/F2-DECISION-REVIEW.md), [docs/decisions/owner-decision-brief.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/decisions/owner-decision-brief.md).
- **Modificados (`28` — los `7` de `F2-DECISION-GATE` + `10` ADRs aprobados + `6` `docs/architecture/*` + `5` `docs/design-system/*`):**
  - Raíz (`6`): [ARCHITECTURE.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/ARCHITECTURE.md), [CHANGELOG.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/CHANGELOG.md), [PROJECT_CONTEXT.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/PROJECT_CONTEXT.md), [README.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/README.md), [ROADMAP.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/ROADMAP.md), [SECURITY.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/SECURITY.md).
  - Decisiones (`11`): [decision-register.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/decisions/decision-register.md) y `ADR-02` a `ADR-11`.
  - Arquitectura (`6`): `data-model.md`, `deployment-and-hosting-evaluation.md`, `f2-design-report.md`, `publication-and-retention-policy.md`, `security-privacy-model.md`, `ux-ui-and-api-contracts.md`.
  - Sistema de Diseño (`5`): `accessibility.md`, `component-guidelines.md`, `design-tokens.md`, `page-specifications.md`, `sanvia-design-system.md`.
- **Excluido (`1`):** `docs/research/source-samples/renipress-dcat-metadata.xml` (permanece solo en disco local vía `.gitignore:65`).

---

## 5. Hash del commit y resultado real del push

- **Rama:** `main` (`main...origin/main`)
- **Hash del commit:** **`6df20a71c9ffd24a68042f614ab11a4f368e7911`** (`6df20a7`, padre `f503276af9af6de88bc7370d61dbeac57cd16bca`)
- **Mensaje:** `docs(sanvia): formalize approved F2 decisions and F2-to-F3 transition`
- **Resultado de `git push origin main`:** **`COMPLETADA Y VERIFICADA`** (`f503276..6df20a7  main -> main`, `30 files changed, 474 insertions(+), 237 deletions(-)`).
- **Verificación posterior (`git fetch origin` + API pública de GitHub):**
  - `HEAD` = `origin/main` = `6df20a71c9ffd24a68042f614ab11a4f368e7911` (`43` archivos en `origin/main`; `XML in origin/main tree: False`).
  - GitHub API (`pushed_at: 2026-12-07T01:50:15Z`): `license: Apache-2.0`, `protected: False`.
  - Árbol de trabajo local: **limpio** (únicamente `!! docs/research/source-samples/renipress-dcat-metadata.xml`).

---

## 6. Pendientes

| Pendiente | Estado | Alcance / Impacto |
| :--- | :---: | :--- |
| **Configuración manual de seguridad en GitHub** (protección de `main`, *Secret Scanning*, *Push Protection*) | **`PENDIENTE`** | Gestión manual del propietario (`protected: False` verificado hoy). |
| **Descarga e inspección de `DISTRITOS_LIMITES.zip` (IGN)** | **`BLOQUEADA`** *(diferida por el propietario)* | No bloquea el arranque de F3; bloquea la validación punto-en-polígono `ST_Contains` en F4 hasta autorización independiente. |
| **OCR masivo (`DEC-06`) y orientación rabia/mordeduras** | **`PENDIENTE`** *(pospuestas fuera del MVP)* | Requieren revisión legal/sanitaria y benchmark antes de cualquier activación futura. |
| **Creación de cuentas externas y despliegue en Paquete 1** | **`BLOQUEADA`** *(no autorizada por el inicio de F3)* | Requiere autorización específica posterior antes de F9. |

---

## 7. Incidencias o discrepancias encontradas

1. **Contraste WCAG 2.2 AA del color principal aprobado `#4DC6E2` (resuelta documentalmente):** El cálculo matemático determinó que `#4DC6E2` sobre `#FFFFFF` arroja `2.00:1` (insuficiente para texto o anillo sobre fondo blanco), mientras que `#4DC6E2` con texto oscuro `#121212` alcanza **`9.36:1`** (PASS AAA). Para respetar estrictamente tanto la aprobación de `#4DC6E2` como `WCAG 2.2 AA`, se formalizó `#4DC6E2` como color principal de marca y botones primarios con texto `#121212`, emparejado con su derivado cian oscuro accesible `#0E6B82` (`6.10:1` sobre `#FFFFFF`) para enlaces textuales y `focus-ring`.
2. **Alcance de archivos respaldados:** Además de los `9` archivos locales preexistentes de `F2-DECISION-GATE`, la formalización requerida por la Sección 3 actualizó `21` archivos documentales adicionales (`ADR-02`–`ADR-11`, `docs/architecture/*` y `docs/design-system/*`), consolidándose los `30` archivos estrictamente documentales en el commit `6df20a7` para evitar dejar cambios de formalización sin respaldo ni incoherencias con `origin/main`.
3. **Sin discrepancias Git ni de seguridad:** La base inicial coincidió exactamente con `f503276` y no existió ninguna modificación ajena al alcance.

---

## 8. Próximo bloque de trabajo recomendado

**Primer bloque técnico de F3 — Inicialización del esqueleto backend y pipeline de ingesta en local (Windows, sin despliegue ni descargas IGN):** crear la estructura modular `backend/` con `Django + DRF`, entorno local reproducible (`pyproject.toml`/`requirements` fijados), modelos iniciales y migraciones de las `17` entidades (`ADR-06`, con las 4 dimensiones de estado y `AuditEvent` *append-only*), interfaz `SourceConnector` (`ADR-09`) y pruebas unitarias offline con `pytest` + `Pydantic` + `SQLite` sobre fixtures controlados.

---

# Registro de Decisiones Pendientes — SANVIA

> **Estado:** Actualizado el `2026-12-06` tras la **formalización de decisiones de F2 y transición F2 → F3** (`ADR-01`–`ADR-11` **`Aprobado`** cubriendo las `13` decisiones activas del MVP; `DEC-06` pospuesta; **F2 cerrada formalmente** y **F3 iniciada/autorizada** todavía sin código ni dependencias instaladas).
> **Regla fundamental:** Los `11` ADRs del MVP ([ADR-01](./ADR-01-software-license.md)–[ADR-11](./ADR-11-publication-retention-and-traceability.md)) han sido **aprobados por decisión expresa del propietario** (`DEC-11` el `2026-12-04`; `DEC-01`–`DEC-05`, `DEC-07`–`DEC-10` y `DEC-12`–`DEC-14` el `2026-12-06`, bajo **Paquete 1**, color principal **`#4DC6E2`** y **Opción 1** para `SUSTITUIDO`). `DEC-06` (OCR masivo) y la orientación sobre mordeduras/rabia continúan **pospuestas**. Todavía **no existe código funcional, dependencias instaladas ni servicios desplegados**; IGN (`DISTRITOS_LIMITES.zip`) sigue **diferido** y los controles manuales de GitHub siguen **pendientes**.

## Convenciones

- **Estados posibles:** `Pendiente de investigación` | `En investigación (F1)` | `Investigada en F1 — pendiente de ADR en F2` | `Investigada en F1 — pendiente de validación/benchmark` | `ADR propuesto — pendiente de aprobación del propietario` | `Aprobada (con ADR)` | `Diferida`.
- **Prioridad:** `Crítica` (bloquea diseño base, legalidad o seguridad) | `Alta` (define componentes centrales) | `Media` (puede detallarse después del núcleo).
- **Documentos relacionados:** [PROJECT_CONTEXT.md](../../PROJECT_CONTEXT.md), [ROADMAP.md](../../ROADMAP.md), [ARCHITECTURE.md](../../ARCHITECTURE.md), [f2-design-report.md](../architecture/f2-design-report.md), [data-model.md](../architecture/data-model.md), [deployment-and-hosting-evaluation.md](../architecture/deployment-and-hosting-evaluation.md), [publication-and-retention-policy.md](../architecture/publication-and-retention-policy.md), [BLOCK-00-repository-audit.md](../audits/BLOCK-00-repository-audit.md), [feasibility-report.md](../research/feasibility-report.md).

---

## Matriz de decisiones pendientes

| ID | Decisión | Categoría | Prioridad | Fase objetivo | Estado actual (`2026-12-06`) | Insumo F1 / ADR | Requiere ADR |
| :--- | :--- | :--- | :---: | :---: | :--- | :--- | :---: |
| **DEC-01** | Framework backend | Arquitectura / Stack | Alta | F2 | **Aprobada (con ADR)** — `Django + DRF` (`2026-12-06`) | [oss-evaluation.md](../research/oss-evaluation.md), [ADR-02](./ADR-02-backend-framework.md) | Sí (`ADR-02` Aprobado) |
| **DEC-02** | Framework frontend | Arquitectura / Stack | Alta | F2 | **Aprobada (con ADR)** — Paquete 1: `Vue 3 + TS + Vite + Tailwind v4` + `#4DC6E2` (`2026-12-06`) | [oss-evaluation.md](../research/oss-evaluation.md), [sanvia-design-system.md](../design-system/sanvia-design-system.md), [ADR-07](./ADR-07-frontend-architecture.md) | Sí (`ADR-07` Aprobado) |
| **DEC-03** | Base de datos | Datos / Persistencia | Crítica | F2 | **Aprobada (con ADR)** — `PostgreSQL + PostGIS` + `SQLite` dev (`2026-12-06`) | [oss-evaluation.md](../research/oss-evaluation.md), [geospatial-research.md](../research/geospatial-research.md), [ADR-03](./ADR-03-database-engine.md) | Sí (`ADR-03` Aprobado) |
| **DEC-04** | Arquitectura de despliegue | Infraestructura | Alta | F2 | **Aprobada (con ADR)** — Paquete 1 / `Topología A` US\$0 sin tarjeta (`2026-12-06`, sin desplegar) | [deployment-and-hosting-evaluation.md](../architecture/deployment-and-hosting-evaluation.md), [ADR-08](./ADR-08-deployment-and-zero-budget-hosting.md) | Sí (`ADR-08` Aprobado) |
| **DEC-05** | Sistema de adquisición de datos | Ingesta / Fuentes | Crítica | F2 | **Aprobada (con ADR)** — `HTTPX + BS4 + Pydantic + pandas + pytest` (`2026-12-06`) | [source-inventory.md](../research/source-inventory.md), [ADR-09](./ADR-09-data-acquisition-and-update-strategy.md) | Sí (`ADR-09` Aprobado) |
| **DEC-06** | Motor OCR y procesamiento documental | Procesamiento / OCR | Crítica | Post-MVP *(pospuesta)* | **Diferida** *(OCR masivo pospuesto por el propietario)* | [oss-evaluation.md](../research/oss-evaluation.md), [legal-research.md](../research/legal-research.md) | Sí *(post-MVP)* |
| **DEC-07** | Sistema de georreferenciación | Geografía / Directorio | Crítica | F2 | **Aprobada (con ADR)** — `7` estados + anti-clúster; IGN diferido (`2026-12-06`) | [geospatial-research.md](../research/geospatial-research.md), [ADR-04](./ADR-04-geospatial-and-territorial-limits.md) | Sí (`ADR-04` Aprobado) |
| **DEC-08** | Proveedor cartográfico | Geografía / Licencias | Alta | F2 | **Aprobada (con ADR)** — `MapLibre GL JS + PMTiles` `<25 MiB` + Lista (`2026-12-06`) | [geospatial-research.md](../research/geospatial-research.md), [ADR-10](./ADR-10-cartography-and-map-rendering.md) | Sí (`ADR-10` Aprobado) |
| **DEC-09** | Sistema de búsqueda | Consulta / Normativa | Alta | F2 | **Aprobada (con ADR)** — `PostgreSQL FTS + unaccent + pg_trgm` (`2026-12-06`) | [oss-evaluation.md](../research/oss-evaluation.md), [ADR-05](./ADR-05-search-strategy.md) | Sí (`ADR-05` Aprobado) |
| **DEC-10** | Modelo de datos | Datos / Trazabilidad | Crítica | F2 | **Aprobada (con ADR)** — `17` entidades + 3 capas + 4 dim. + `AuditEvent` (`2026-12-06`) | [data-model.md](../architecture/data-model.md), [ADR-06](./ADR-06-data-model-and-traceability.md) | Sí (`ADR-06` Aprobado) |
| **DEC-11** | Licencia del software | Legalidad / Gobernanza | Crítica | Primer ADR de F2 | **Aprobada (con ADR)** — **`Apache-2.0`** (`2026-12-04`, formalizada en [LICENSE](../../LICENSE)) | [legal-research.md](../research/legal-research.md), [ADR-01](./ADR-01-software-license.md) | Sí (`ADR-01` Aprobado) |
| **DEC-12** | Política de publicación y validación de información | Calidad / Editorial | Crítica | F2 | **Aprobada (con ADR)** — Ciclo 9 etapas + Opción 1 `SUSTITUIDO` (`2026-12-06`) | [publication-and-retention-policy.md](../architecture/publication-and-retention-policy.md), [ADR-11](./ADR-11-publication-retention-and-traceability.md) | Sí (`ADR-11` Aprobado) |
| **DEC-13** | Política de conservación de documentos y datos | Gobernanza / Legalidad | Alta | F2 | **Aprobada (con ADR)** — `SHA-256`, metadatos+enlaces, retirada `<15 min` (`2026-12-06`) | [publication-and-retention-policy.md](../architecture/publication-and-retention-policy.md), [ADR-11](./ADR-11-publication-retention-and-traceability.md) | Sí (`ADR-11` Aprobado) |
| **DEC-14** | Estrategia de actualización de fuentes | Operación / Mantenimiento | Alta | F2 | **Aprobada (con ADR)** — `Cron`/`Task Scheduler`/`GH Actions` + `SHA-256` (`2026-12-06`) | [source-inventory.md](../research/source-inventory.md), [ADR-09](./ADR-09-data-acquisition-and-update-strategy.md) | Sí (`ADR-09` Aprobado) |

---

## Detalle de cada decisión (formalizado al `2026-12-06` — `ADR-01`–`ADR-11` aprobados; `DEC-06` pospuesta)

### DEC-01 — Framework backend
- **Qué se decidió (`2026-12-06`):** **`Aprobada`** ([ADR-02](./ADR-02-backend-framework.md)) — Monolito modular **`Django` + `Django REST Framework (DRF)`** (`BSD-3-Clause`) actuando como API REST `/api/v1/*`, capa de dominio/ingesta (`Pydantic`) y backoffice interno aislado (`Django Admin`). Alternativa evaluada no seleccionada: `FastAPI + SQLAlchemy + Alembic`.
- **Dependencias:** `DEC-02` (`ADR-07`), `DEC-03` (`ADR-03`), `DEC-04` (`ADR-08`), `DEC-05` (`ADR-09`), `DEC-10` (`ADR-06`).

### DEC-02 — Framework frontend
- **Qué se decidió (`2026-12-06`):** **`Aprobada`** ([ADR-07](./ADR-07-frontend-architecture.md) — **Paquete 1**) — Frontend independiente estático en monorepo bajo mismo dominio con **`Vue 3 + TypeScript + Vite + Tailwind CSS v4`** (`@tailwindcss/vite`) y **color principal de identidad visual `#4DC6E2`** (reemplazando `#0F5C6E`; emparejado con `#121212` `9.36:1` en botones/superficies y `#0E6B82` `6.10:1` en enlaces/foco sobre blanco conforme a WCAG 2.2 AA). `Nuxt 4` queda como ruta evolutiva futura no seleccionada para el arranque US\$0.
- **Dependencias:** `DEC-01` (`ADR-02`), `DEC-04` (`ADR-08`), `DEC-08` (`ADR-10`).

### DEC-03 — Base de datos
- **Qué se decidió (`2026-12-06`):** **`Aprobada`** ([ADR-03](./ADR-03-database-engine.md)) — **`PostgreSQL` + `PostGIS`** (`psycopg 3`) en producción/staging (sobre `Neon Free PostGIS` en Paquete 1), con **`SQLite`** únicamente para pruebas unitarias locales rápidas en Windows de lógica no espacial.
- **Dependencias:** `DEC-04` (`ADR-08`), `DEC-07` (`ADR-04`), `DEC-09` (`ADR-05`), `DEC-10` (`ADR-06`).

### DEC-04 — Arquitectura de despliegue
- **Qué se decidió (`2026-12-06`):** **`Aprobada`** ([ADR-08](./ADR-08-deployment-and-zero-budget-hosting.md) — **Paquete 1 / `Topología A`**) — **`Cloudflare Pages/Workers`** + **`Render Free Web`** + **`Neon Free PostGIS`** + **`GitHub Actions`**, estrictamente US\$0 sin tarjeta, manteniendo documentadas sus cuotas y límites (*cold starts* `~50–60 s` en Render Free, tope `25 MiB`/archivo en Pages, `10 ms` CPU en Workers, `1 GB`/`100 CU-h` en Neon). `Topología B` queda como ruta futura de migración; sin despliegue autorizado todavía.
- **Dependencias:** `DEC-01` (`ADR-02`), `DEC-02` (`ADR-07`), `DEC-03` (`ADR-03`), `DEC-08` (`ADR-10`).

### DEC-05 — Sistema de adquisición de datos
- **Qué se decidió (`2026-12-06`):** **`Aprobada`** ([ADR-09](./ADR-09-data-acquisition-and-update-strategy.md)) — Conectores Python desacoplados bajo interfaz `SourceConnector` con **`HTTPX + BeautifulSoup4 + Pydantic + pandas + pytest`**, escribiendo exclusivamente en staging (`IngestionRun`/`Evidence`/`ValidationIssue`). Descartados `Scrapy` y `Playwright` en el MVP; excluidas fuentes sin licencia verificada (`REUNIS`, `DIGEMID`, `GEOMINSA`, `GEOIDEP`, `IMAGEN_1..3`).
- **Dependencias:** `DEC-10` (`ADR-06`), `DEC-12` y `DEC-13` (`ADR-11`), `DEC-14` (`ADR-09`).

### DEC-06 — Motor OCR y procesamiento documental
- **Qué debe decidirse:** Cadena de extracción para PDFs nativos y eventual OCR en español.
- **Estado actual (pospuesta por el propietario — sin ADR en el MVP):** `pypdf` + `pdfplumber` para PDFs nativos (`PyMuPDF` prohibido/descartado por `AGPL-3.0`); `Tesseract 5.5.5` (`Apache-2.0`) y `OCRmyPDF` (`MPL-2.0`, requiere revisión legal de `Ghostscript` `AGPL-3.0`) permanecen **diferidos** fuera del MVP.
- **Dependencias:** Revisión legal humana (`F1-02`), benchmark en español en fase posterior.

### DEC-07 — Sistema de georreferenciación
- **Qué se decidió (`2026-12-06`):** **`Aprobada`** ([ADR-04](./ADR-04-geospatial-and-territorial-limits.md)) — Taxonomía de `7` estados de confianza con flag `is_mappable`, `NORTE=Latitud`/`ESTE=Longitud`, bloqueo de clústeres multi-UBIGEO y anomalías `>500 km`, prohibición de centroides y de `Nominatim` masivo, y revisión prioritaria con `QGIS` offline. **Compuerta diferida:** descarga e inspección de `DISTRITOS_LIMITES.zip` del IGN permanecen **diferidas/bloqueadas** hasta autorización independiente.
- **Dependencias:** `DEC-03` (`ADR-03`), `DEC-08` (`ADR-10`), autorización futura IGN antes de validación poligonal en F4.

### DEC-08 — Proveedor cartográfico
- **Qué se decidió (`2026-12-06`):** **`Aprobada`** ([ADR-10](./ADR-10-cartography-and-map-rendering.md)) — **`MapLibre GL JS + PMTiles`** (`@protomaps/basemaps`, `BSD-3-Clause` + datos OSM `ODbL 1.0` con atribución visible) con **`PMTiles` compacto compatible con el límite de `25 MiB` de `Cloudflare Pages`** y **vista de Lista accesible obligatoria** cuando la cartografía no sea viable o falte WebGL. Prohibido usar `tile.openstreetmap.org` o `Nominatim` público.
- **Dependencias:** `DEC-02` (`ADR-07`), `DEC-04` (`ADR-08`), `DEC-07` (`ADR-04`).

### DEC-09 — Sistema de búsqueda
- **Qué se decidió (`2026-12-06`):** **`Aprobada`** ([ADR-05](./ADR-05-search-strategy.md)) — Búsqueda nativa en **`PostgreSQL FTS`** (`spanish` + `unaccent`) + **`pg_trgm`** e índices `GIN`/`B-tree` (`SQLite FTS5` solo en pruebas unitarias locales); descartados `Elasticsearch` y `OpenSearch`; `Meilisearch` solo contingencia futura.
- **Dependencias:** `DEC-03` (`ADR-03`), `DEC-10` (`ADR-06`).

### DEC-10 — Modelo de datos
- **Qué se decidió (`2026-12-06`):** **`Aprobada`** ([ADR-06](./ADR-06-data-model-and-traceability.md) y [data-model.md](../architecture/data-model.md)) — Modelo relacional normalizado en **`17` entidades** y **3 capas** (`crudo → normalizado/revisión → publicado`), cuatro dimensiones de estado documental (`processing_status`, `review_status`, `validity_status`, `publication_status`), `AuditEvent` *append-only* y soporte `django-simple-history`/`django-fsm-2`.
- **Dependencias:** `DEC-01` (`ADR-02`), `DEC-03` (`ADR-03`), `DEC-12` y `DEC-13` (`ADR-11`).

### DEC-11 — Licencia del software
- **Qué se decidió (`2026-12-04`):** **`Aprobada`** ([ADR-01](./ADR-01-software-license.md) y [LICENSE](../../LICENSE)) — **`Apache License 2.0 (Apache-2.0)`** (detectada automáticamente en GitHub). Aplica exclusivamente al código fuente propio de SANVIA.

### DEC-12 — Política de publicación y validación de información
- **Qué se decidió (`2026-12-06`):** **`Aprobada`** ([ADR-11](./ADR-11-publication-retention-and-traceability.md) y [publication-and-retention-policy.md](../architecture/publication-and-retention-policy.md)) — Ciclo de vida de **9 etapas** con 4 dimensiones de estado, prohibición de auto-publicación, de inferir vigencia por HTTP `200` y de sobrescritura silenciosa, y **Opción 1 aprobada para `SUSTITUIDO`**: ocultos por defecto en `GET /api/v1/documents`, consulta histórica explícita mediante `include_superseded=true` o relaciones normativas, advertencia prominente `DOCUMENTO SUSTITUIDO — NO VIGENTE`, enlace a norma sucesora y `noindex`. *(Orientación rabia/mordeduras sigue pospuesta.)*
- **Dependencias:** `DEC-05` (`ADR-09`), `DEC-10` (`ADR-06`), `DEC-13` (`ADR-11`).

### DEC-13 — Política de conservación de documentos y datos
- **Qué se decidió (`2026-12-06`):** **`Aprobada`** ([ADR-11](./ADR-11-publication-retention-and-traceability.md)) — Snapshots `ODC-By` con `SHA-256` fuera de Git, normativa mediante metadatos propios + enlaces oficiales sin redistribuir PDFs, `AuditEvent` *append-only*, backups `pg_dump` cifrados y protocolo de retirada de emergencia `<15 min`.
- **Dependencias:** `DEC-03` (`ADR-03`), `DEC-04` (`ADR-08`), `DEC-10` (`ADR-06`), `DEC-12` (`ADR-11`).

### DEC-14 — Estrategia de actualización de fuentes
- **Qué se decidió (`2026-12-06`):** **`Aprobada`** ([ADR-09](./ADR-09-data-acquisition-and-update-strategy.md)) — Orquestación ligera mediante **`Cron` / `Task Scheduler` / `GitHub Actions` programado** con detección idempotente por `ETag`, `Last-Modified` y **`SHA-256`**. Descartados `Celery`, `RQ` y `APScheduler`.
- **Dependencias:** `DEC-04` (`ADR-08`), `DEC-05` (`ADR-09`), `DEC-12` (`ADR-11`).

---

## Decisiones operativas y de alcance del propietario (fuera de ADRs)

### Decisiones ya confirmadas por el propietario (`2026-12-03` a `2026-12-06`)

1. **Aprobación de `DEC-11` (`2026-12-04`):** Adoptar **`Apache License 2.0 (Apache-2.0)`** mediante [ADR-01-software-license.md](./ADR-01-software-license.md) (`Aprobado`) y [LICENSE](../../LICENSE).
2. **Aprobación de `ADR-02` a `ADR-11`, color `#4DC6E2`, Opción 1 `SUSTITUIDO`, Paquete 1, cierre de F2 e inicio de F3 (`2026-12-06`):** Formalizados todos los ADRs técnicos del MVP (`DEC-01`–`DEC-05`, `DEC-07`–`DEC-10`, `DEC-12`–`DEC-14`), cerrando F2 y habilitando el inicio de F3 *(sin autorizar todavía despliegue en producción, costes ni descarga de datos no autorizados)*.
3. **Alcance confirmado del MVP (`2026-12-03`, vigente):**

| Componente | Decisión confirmada |
| :--- | :--- |
| Directorio de establecimientos | **INCLUIR** |
| Biblioteca normativa con metadatos y enlaces oficiales | **INCLUIR** |
| Orientación sobre mordeduras y profilaxis antirrábica | **POSPONER** |
| OCR masivo (`DEC-06`) | **POSPONER** |
| Integraciones sin licencia o autorización verificada | **NO IMPLEMENTAR por ahora** |

### Acciones y autorizaciones aún pendientes / diferidas del propietario

- **Controles de seguridad en GitHub (gestión manual del propietario — PENDIENTE):** Configurar manualmente en GitHub la protección de rama en `main` (`protected: false`), *Secret Scanning* y *Push Protection*.
- **Compuerta de autorización del IGN (DIFERIDA / BLOQUEADA para F4):** Descarga e inspección técnica local (fuera de Git) de `DISTRITOS_LIMITES.zip` (`ODC-By`) expresamente diferida; no descargar ni incorporar hasta autorización independiente.
- **Despliegue externo y publicación pública:** El inicio de F3 **no** autoriza desplegar infraestructura, crear cuentas externas, asumir costes ni publicar datos sanitarios.
- **Desambiguación opcional de *Convocatorias de Trabajo*:** Confirmar si `convocatoriasdetrabajo.com` corresponde a la referencia prevista en `F1-05`.

---

# Política de Seguridad — SANVIA

> **Estado:** Línea base inicial definida en Fase F0 (`BLOCK-00`), actualizada el `2026-12-06` tras la formalización de decisiones de F2 y transición F2 → F3 (sin alterar controles ni instrucciones de reporte).
> **Contexto:** Este repositorio ([Blueisazul/salud-publica-platform](https://github.com/Blueisazul/salud-publica-platform)) es **público**. Toda persona que contribuya debe tratar cualquier archivo agregado al historial de Git como potencialmente visible de forma permanente.

## 1. Alcance actual

Estado real verificado de fases en el workspace local:

- **F0 (Auditoría e inicialización):** completada y respaldada en `origin/main` (`280b276`).
- **F1 (Investigación y viabilidad):** cerrada formalmente y respaldada en `origin/main` (entregables en `280b276` y acta de cierre formal en `f503276`, excluyendo `docs/research/source-samples/renipress-dcat-metadata.xml`).
- **F2 (Arquitectura y diseño funcional):** **cerrada formalmente el `2026-12-06`** (`ADR-01`–`ADR-11` y diseño de seguridad/privacidad aprobados por el propietario; `Apache-2.0` detectada por GitHub; IGN diferido).
- **F3 (Adquisición y procesamiento):** **iniciada / autorizada el `2026-12-06`** *(núcleo arquitectónico aprobado; todavía sin código ejecutable, dependencias instaladas ni servicios desplegados; controles manuales de GitHub aún **pendientes** del propietario)*.

SANVIA todavía no cuenta con código ejecutable, servicios desplegados ni dependencias instaladas. Esta política mantiene los controles preventivos mínimos vigentes durante F2 y previos a cualquier implementación en F3+.

## 2. Reglas obligatorias de seguridad en el repositorio

1. **Cero secretos en Git:** Queda estrictamente prohibido commitear archivos `.env`, tokens, claves API, contraseñas, certificados privados (`*.pem`, `*.key`, `*.p12`) o credenciales de servicios externos.
2. **Privacidad y datos de salud (PII/PHI):** Queda prohibido subir al repositorio datos personales identificables, historiales clínicos, formularios de pacientes o volcados reales con información sensible.
3. **Verificación previa al commit:** Antes de registrar cambios, revisar `git status` y `git diff` para confirmar que no se incluyan archivos temporales, credenciales ni datos sensibles.
4. **Uso de `.gitignore`:** Respetar y mantener actualizado [.gitignore](./.gitignore) conforme evolucionen las herramientas aprobadas en F2+.
5. **Sin servicios externos ni dependencias no autorizadas:** No incorporar credenciales, servicios pagos ni dependencias sin revisión previa y aprobación correspondiente.

## 3. Controles recomendados en GitHub (para el propietario del repositorio)

Durante la auditoría `BLOCK-00` se observó que la rama `main` no tiene protección activa (`protected: false`). Como buena práctica de gobernanza en GitHub (fuera del alcance de modificación automática de F0), se recomienda que el propietario configure cuando corresponda:

- Protección de la rama `main` (evitar *force-push* y eliminaciones accidentales).
- Activación de *Secret Scanning* y *Push Protection* de GitHub.
- Activación de *Dependabot alerts* una vez que existan manifiestos de dependencias en F3+.
- Habilitación de *GitHub Security Advisories* privados para recepción de reportes.

## 4. Cómo reportar un problema de seguridad

Si detectas una vulnerabilidad, un secreto expuesto accidentalmente o un riesgo de privacidad en este repositorio:

- **No abras un Issue público** con detalles explotables ni reproduzcas el valor de un secreto expuesto.
- **Contacta directamente al propietario del repositorio** (`Blueisazul` en GitHub) o utiliza *GitHub Private Vulnerability Reporting* una vez habilitado en la pestaña *Security* del repositorio.
- Incluye únicamente: ubicación del archivo o componente afectado, descripción del riesgo, impacto estimado y pasos mínimos para reproducir o verificar.

## 5. Evolución de esta política

El diseño de seguridad, RBAC, minimización de datos y amenazas del MVP se detalla en [docs/architecture/security-privacy-model.md](./docs/architecture/security-privacy-model.md) (aprobado como línea base de F2 el `2026-12-06`, pendiente de implementación en F3+ y auditoría pre-lanzamiento en **F9**; controles manuales en GitHub aún pendientes del propietario; ver [ROADMAP.md](./ROADMAP.md) y [docs/audits/BLOCK-00-repository-audit.md](./docs/audits/BLOCK-00-repository-audit.md)).

---

# Roadmap de SANVIA

> **Estado del documento:** Actualizado el `2026-12-06` tras la **formalización de decisiones de F2 y transición F2 → F3**: F0 y F1 cerradas y respaldadas (`280b276` + `f503276`), **`ADR-01`–`ADR-11` aprobados** (`Apache-2.0`, Paquete 1, color principal `#4DC6E2`, Opción 1 para `SUSTITUIDO`; `DEC-06` pospuesta), **F2 cerrada formalmente** y **F3 iniciada/autorizada** *(todavía sin código funcional, dependencias instaladas ni despliegue; IGN diferido y controles manuales de GitHub pendientes)*.
> **Convención:** No se incluyen porcentajes de avance ni fechas estimadas de finalización; el avance se gobierna por criterios de aceptación verificados y autorización expresa entre fases.

## Resumen de fases

| Fase | Nombre | Dependencias principales | Estado actual |
| :--- | :--- | :--- | :--- |
| **F0** | Auditoría e inicialización | Ninguna | **Completada y respaldada** (`BLOCK-00` verificado y publicado en `origin/main`, commit `280b276`) |
| **F1** | Investigación de fuentes, OSS y viabilidad | Cierre verificado de F0 | **`Cerrada formalmente y respaldada`** (`2026-12-04`; veredicto histórico preservado: `VIABLE CON CONDICIONES` / `F1 SUPERADA CON CONDICIONES`; `6/6` entregables en `280b276` y cierre formal en `f503276`, excluyendo `renipress-dcat-metadata.xml`) |
| **F2** | Arquitectura y diseño funcional | Cierre formal de F1 + autorización expresa | **`Cerrada formalmente (`2026-12-06`)`** (`ADR-01`–`ADR-11` **`Aprobado`** bajo Paquete 1, `#4DC6E2` y Opción 1 `SUSTITUIDO`; `DEC-06` pospuesta; IGN diferido; GitHub manual pendiente) |
| **F3** | Adquisición y procesamiento de información | F2 cerrada formalmente + ADRs aprobados | **`Iniciada / Autorizada (`2026-12-06`)`** *(núcleo arquitectónico aprobado; sin código, dependencias ni despliegue todavía)* |
| **F4** | Directorio sanitario y georreferenciación | F2, F3 | **No iniciada** |
| **F5** | Biblioteca documental y gestión normativa | F2, F3 | **No iniciada** |
| **F6** | Orientación ciudadana | F2, F4, F5 | **No iniciada** |
| **F7** | Actualización y administración | F3, F4, F5 | **No iniciada** |
| **F8** | Inteligencia asistida y expansión | F5, F6, F7 | **No iniciada** |
| **F9** | Calidad, publicación y lanzamiento | F3–F8 (según alcance MVP definido en F2) | **No iniciada** |

---

## F0 — Auditoría e inicialización

- **Objetivo:** Verificar con evidencia el estado real del repositorio, sincronizar el entorno local con `origin`, identificar riesgos y decisiones abiertas, y establecer la base documental y de gobernanza de SANVIA sin desarrollar funcionalidades.
- **Alcance:** Auditoría de Git, estructura, entorno, tecnologías existentes, calidad y seguridad inicial; creación de documentación fundacional (`PROJECT_CONTEXT.md`, `ROADMAP.md`, `ARCHITECTURE.md`, `BLOCK-00-repository-audit.md`, `decision-register.md`, `.gitignore`, `SECURITY.md`, `CONTRIBUTING.md`, `CHANGELOG.md`) y ampliación breve de `README.md` conservando `# SANVIA`.
- **Dependencias:** Acceso al repositorio remoto [Blueisazul/salud-publica-platform](https://github.com/Blueisazul/salud-publica-platform) y autorización del propietario.
- **Entregables:**
  - [docs/audits/BLOCK-00-repository-audit.md](./docs/audits/BLOCK-00-repository-audit.md)
  - [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md)
  - [ROADMAP.md](./ROADMAP.md)
  - [ARCHITECTURE.md](./ARCHITECTURE.md)
  - [docs/decisions/decision-register.md](./docs/decisions/decision-register.md)
  - [README.md](./README.md), [.gitignore](./.gitignore), [SECURITY.md](./SECURITY.md), [CONTRIBUTING.md](./CONTRIBUTING.md), [CHANGELOG.md](./CHANGELOG.md)
- **Criterios de aceptación:** Repositorio local clonado y vinculado a `origin/main`; historial previo preservado y título `# SANVIA` conservado en `README.md`; hechos diferenciados de hipótesis; riesgos y decisiones pendientes registrados (sin licencia definitiva seleccionada); documentos verificados en existencia, consistencia y enlaces internos; cero funcionalidades implementadas y cero commits/pushes no autorizados.
- **Riesgos conocidos:** Repositorio público sin protección en `main` ni licencia definida (`DEC-11`); ausencia de herramientas de contenedores/BD/OCR en el host actual.
- **Estado:** Completada y respaldada en `origin/main` (`BLOCK-00` verificado; commit `280b2764604ba9ea796a68f9b292beef9bcff152`).

---

## F1 — Investigación de fuentes, OSS y viabilidad

- **Objetivo:** Investigar con evidencia las fuentes oficiales de salud pública del Perú, analizar el marco jurídico, las herramientas *open-source*, la calidad geoespacial y el ecosistema comparable para determinar la viabilidad de un MVP con presupuesto inicial de US\$0 antes de diseñar arquitectura.
- **Alcance ejecutado:**
  - `INV-01` (`F1-01`): Inventario y verificación de `16` fuentes oficiales peruanas y comparación empírica de dos cortes mensuales de RENIPRESS (`30-10-2026` y `30-11-2026`).
  - `INV-04` (`F1-02`): Investigación legal peruana (protección de datos, transparencia, D.L. N.° 822, delitos informáticos, responsabilidad sanitaria/piloto de rabia y evaluación comparativa de `DEC-11`).
  - `INV-02` (`F1-03`): Evaluación de `31` herramientas/componentes OSS en `10` categorías con pruebas locales reversibles sin instalación.
  - `INV-03` (`F1-04`): Investigación geoespacial integral (calidad espacial RENIPRESS, fuentes oficiales IGN/INEI/GEOMINSA/GEOIDEP, políticas OSM/Nominatim, `PMTiles` y trazabilidad).
  - `INV-05` (`F1-05`): Análisis competitivo y de productos existentes (Perú, referentes internacionales y soluciones OSS reutilizables).
  - Consolidación (`F1-06`): Informe integral de viabilidad y propuesta de alcance MVP.
- **Dependencias:** Cierre verificado de F0 y autorización expresa del usuario para iniciar F1.
- **Entregables verificados en disco:**
  - [docs/research/source-inventory.md](./docs/research/source-inventory.md) (`INV-01` / `F1-01`) + [docs/research/source-samples/README.md](./docs/research/source-samples/README.md)
  - [docs/research/legal-research.md](./docs/research/legal-research.md) (`INV-04` / `F1-02`)
  - [docs/research/oss-evaluation.md](./docs/research/oss-evaluation.md) (`INV-02` / `F1-03`)
  - [docs/research/geospatial-research.md](./docs/research/geospatial-research.md) (`INV-03` / `F1-04`)
  - [docs/research/competitive-analysis.md](./docs/research/competitive-analysis.md) (`INV-05` / `F1-05`)
  - [docs/research/feasibility-report.md](./docs/research/feasibility-report.md) (`F1-06` — Informe integral de viabilidad)
- **Criterios de aceptación:** `6/6` entregables de investigación aceptados y respaldados en `origin/main` (commit `280b2764604ba9ea796a68f9b292beef9bcff152`, `2026-12-04`, excluyendo `docs/research/source-samples/renipress-dcat-metadata.xml` del respaldo público por redistribución pendiente de autorización); veredicto histórico de viabilidad preservado (`VIABLE CON CONDICIONES`); cero código de producción implementado ni dependencias instaladas; diferimiento de `DEC-11` al primer ADR de F2 y alcance inicial de F2 confirmados por el propietario; cierre formal de F1 e inicio de F2 autorizados por el propietario. **Controles de seguridad en GitHub pendientes de activación manual por el propietario:** protección de rama `main` (`protected: false` verificado), *Secret Scanning* y *Push Protection* (no verificables sin sesión administrativa autenticada).
- **Riesgos conocidos (permanecen vigentes para fases posteriores):** Licencias no verificadas en `GEOMINSA`/`GEOIDEP`/`Gob.pe` guías/`IMAGEN_1..3` y derechos reservados en `REUNIS`; brecha geográfica y duplicidad en RENIPRESS (`25.71%` activos sin coord., `483` clústeres, `20` `>500 km`); necesidad de revisión profesional sanitaria y legal para el piloto de rabia (pospuesto); benchmark OCR y cobertura `2026` de `DISTRITOS_LIMITES.zip` (IGN) pendientes.
- **Veredicto histórico y estado formal:** **`Cerrada formalmente (`2026-12-04`)`** *(veredicto histórico preservado: `VIABLE CON CONDICIONES` / `F1 SUPERADA CON CONDICIONES`; condiciones y bloqueos de F3–F6 intactos)*.

---

## F2 — Arquitectura y diseño funcional

- **Objetivo:** Definir la arquitectura técnica, el modelo de datos canónico y los flujos funcionales y editoriales de SANVIA dentro del alcance inicial confirmado, resolviendo mediante ADRs las decisiones abiertas registradas en [docs/decisions/decision-register.md](./docs/decisions/decision-register.md) (iniciando con **`ADR-01`** para **`DEC-11` — Licencia del software**).
- **Alcance inicial confirmado por el propietario (`2026-12-03`):**

  | Componente | Decisión confirmada |
  | :--- | :--- |
  | Directorio de establecimientos | **INCLUIR** |
  | Biblioteca normativa con metadatos y enlaces oficiales | **INCLUIR** |
  | Orientación sobre mordeduras y profilaxis antirrábica | **POSPONER** |
  | OCR masivo | **POSPONER** |
  | Integraciones sin licencia o autorización verificada | **NO IMPLEMENTAR por ahora** |

  *(Este alcance confirmado orienta el diseño de F2, pero **no autoriza todavía la publicación de datos sanitarios, el piloto antirrábico ni la aprobación de un stack tecnológico**.)*
- **Actividades en curso y previstas en F2:**
  - Primer ADR completado y **`Aprobado`** (`2026-12-04`): [docs/decisions/ADR-01-software-license.md](./docs/decisions/ADR-01-software-license.md) (`DEC-11`: **`Apache-2.0`**, formalizada en [LICENSE](./LICENSE)).
  - Diseño integral del MVP y Sistema de Diseño SANVIA redactados en estado **`Propuesto`** (`2026-12-04` a `2026-12-05`): [ARCHITECTURE.md](./ARCHITECTURE.md) (5 diagramas Mermaid), `docs/architecture/` ([f2-design-report.md](./docs/architecture/f2-design-report.md), [data-model.md](./docs/architecture/data-model.md), [security-privacy-model.md](./docs/architecture/security-privacy-model.md), [ux-ui-and-api-contracts.md](./docs/architecture/ux-ui-and-api-contracts.md), [deployment-and-hosting-evaluation.md](./docs/architecture/deployment-and-hosting-evaluation.md), [publication-and-retention-policy.md](./docs/architecture/publication-and-retention-policy.md)), `docs/design-system/` ([sanvia-design-system.md](./docs/design-system/sanvia-design-system.md), [design-tokens.md](./docs/design-system/design-tokens.md), [component-guidelines.md](./docs/design-system/component-guidelines.md), [accessibility.md](./docs/design-system/accessibility.md), [page-specifications.md](./docs/design-system/page-specifications.md)) y **`10` ADRs técnicos en estado `Propuesto`**: [ADR-02](./docs/decisions/ADR-02-backend-framework.md) (`DEC-01`), [ADR-03](./docs/decisions/ADR-03-database-engine.md) (`DEC-03`), [ADR-04](./docs/decisions/ADR-04-geospatial-and-territorial-limits.md) (`DEC-07`), [ADR-05](./docs/decisions/ADR-05-search-strategy.md) (`DEC-09`), [ADR-06](./docs/decisions/ADR-06-data-model-and-traceability.md) (`DEC-10`), [ADR-07](./docs/decisions/ADR-07-frontend-architecture.md) (`DEC-02`), [ADR-08](./docs/decisions/ADR-08-deployment-and-zero-budget-hosting.md) (`DEC-04`), [ADR-09](./docs/decisions/ADR-09-data-acquisition-and-update-strategy.md) (`DEC-05`/`DEC-14`), [ADR-10](./docs/decisions/ADR-10-cartography-and-map-rendering.md) (`DEC-08`) y [ADR-11](./docs/decisions/ADR-11-publication-retention-and-traceability.md) (`DEC-12`/`DEC-13`). (`DEC-06` pospuesta fuera del MVP.)
  - **Formalización de aprobaciones y cierre de F2 (`2026-12-06`):** El propietario aprobó **`ADR-02`–`ADR-11`** (sumados a `ADR-01` / `Apache-2.0`): núcleo F3 (`Django + DRF`, `PostgreSQL + PostGIS`, `17` entidades en 3 capas + 4 dimensiones + `AuditEvent`, `HTTPX/BS4/Pydantic/pandas/pytest` + `Cron`/`Task Scheduler`/`GitHub Actions`), **Opción 1 para `SUSTITUIDO`** (`ADR-11`), `ADR-04`/`05`, `MapLibre GL JS + PMTiles` compacto `<25 MiB` + Lista (`ADR-10`), **Paquete 1** (`Vue 3 + TS + Vite + Tailwind CSS v4` + `Cloudflare Pages/Workers + Render Free Web + Neon Free PostGIS + GitHub Actions`) y color principal **`#4DC6E2`**.
  - **Pendientes trasladados sin bloquear el cierre de F2:** (1) configuración manual de seguridad en GitHub a cargo del propietario (`main` protegida, *Secret Scanning*, *Push Protection*); (2) descarga e inspección de `DISTRITOS_LIMITES.zip` (IGN) **diferida/bloqueada** para tareas dependientes de F4.
- **Dependencias:** Cierre formal de F1, respaldo Git (`280b276` y `f503276` en `origin/main`) y autorización expresa del propietario *(cumplidas)*.
- **Entregables completados:** [ADR-01](./docs/decisions/ADR-01-software-license.md)–[ADR-11](./docs/decisions/ADR-11-publication-retention-and-traceability.md) (`Aprobado`) + [LICENSE](./LICENSE), [ARCHITECTURE.md](./ARCHITECTURE.md), `docs/architecture/`, `docs/design-system/` (`#4DC6E2`), [docs/audits/F2-DECISION-REVIEW.md](./docs/audits/F2-DECISION-REVIEW.md) y [docs/decisions/owner-decision-brief.md](./docs/decisions/owner-decision-brief.md).
- **Criterios de aceptación:** Decisiones críticas (`DEC-01`–`DEC-14`, con `DEC-06` pospuesta) aprobadas y formalizadas; controles de privacidad, confianza geográfica y límites sanitarios integrados en el diseño; paquete tecnológico coherente definido sin ambigüedad; validaciones documentales aprobadas y respaldo Git autorizado.
- **Riesgos conocidos (vigentes para F3–F9):** Cuotas y *cold starts* (`~50–60 s`) de `Topología A` / Paquete 1 y tope `25 MiB` en `Cloudflare Pages` para `PMTiles`; compuerta IGN diferida antes de validación poligonal en F4; controles manuales de GitHub aún pendientes del propietario (`protected: false`).
- **Estado:** **`Cerrada formalmente (`2026-12-06`)`** *(`ADR-01`–`ADR-11` aprobados; F3 autorizada para iniciar sin despliegue ni implementación iniciada todavía)*.

---

## F3 — Adquisición y procesamiento de información

- **Objetivo:** Implementar el pipeline trazable de ingesta de fuentes oficiales, almacenamiento crudo/versionado y procesamiento documental/OCR con control de calidad.
- **Alcance:** Conectores de adquisición según fuentes aprobadas en F1/F2, preservación de evidencia original (metadatos, fechas, hashes), pipeline de extracción/OCR, validación automática de esquemas y colas de revisión ante baja confianza.
- **Dependencias:** Arquitectura, modelo de datos y políticas aprobadas en F2.
- **Entregables:** Módulos de ingesta y procesamiento documental/OCR, pruebas automatizadas sobre muestras representativas, registro de linaje de fuentes y documentación operativa.
- **Criterios de aceptación:** Trazabilidad verificable desde cada registro procesado hasta su documento/fuente original; errores de ingesta y baja confianza OCR detectados y aislados sin sobrescribir datos validados; cobertura de pruebas definida en F2 superada.
- **Riesgos conocidos:** Errores silenciosos de OCR en tablas o escaneos degradados; caídas o cambios de estructura en fuentes externas; consumo elevado de recursos en procesamiento por lotes.
- **Estado actual:** **`Iniciada / Autorizada (`2026-12-06`)`** — Comienza con el núcleo arquitectónico aprobado (`ADR-01`–`ADR-11`), pero **todavía sin código implementado, sin dependencias instaladas ni servicios desplegados**. Todas las tareas futuras deberán respetar estrictamente los ADR aprobados; las tareas dependientes de `DISTRITOS_LIMITES.zip` (IGN) siguen **bloqueadas/diferidas**, los controles manuales de GitHub siguen **pendientes**, y el inicio de F3 **no** autoriza desplegar servicios, asumir costes ni descargar datos no autorizados.

---

## F4 — Directorio sanitario y georreferenciación

- **Objetivo:** Construir y validar el directorio estructurado de establecimientos sanitarios con georreferenciación verificable y consulta cartográfica confiable.
- **Alcance:** Catálogo de establecimientos, normalización de direcciones, geocodificación con registro de precisión/fuente, visualización y búsqueda geográfica conforme a `DEC-07` y `DEC-08`, y mecanismos de verificación de ubicaciones.
- **Dependencias:** F2 (modelo de datos y ADRs cartográficos) y F3 (datos ingeridos y trazables).
- **Entregables:** API/capa de consulta del directorio sanitario, pipeline de normalización/georreferenciación, interfaz de consulta geográfica y pruebas de precisión y regresión.
- **Criterios de aceptación:** Cada establecimiento muestra fuente oficial, última fecha de verificación y nivel de precisión geográfica; las ubicaciones ambiguas o no verificadas se señalan explícitamente y no se presentan como validadas.
- **Riesgos conocidos:** Coordenadas erróneas que conduzcan a un centro inexistente o mal ubicado; duplicidad de registros entre distintas fuentes oficiales; límites de uso o licencias de proveedores cartográficos.
- **Estado inicial:** No iniciada.

---

## F5 — Biblioteca documental y gestión normativa

- **Objetivo:** Proveer una biblioteca estructurada de normativa y documentación oficial sanitaria con búsqueda confiable, clasificación temática y control de vigencia.
- **Alcance:** Indexación textual y por metadatos (`DEC-09`), gestión de versiones y estados de vigencia (vigente, modificada, derogada), enlaces verificables a publicaciones oficiales y relaciones entre normas y servicios.
- **Dependencias:** F2 y F3 (procesamiento documental y modelo normativo).
- **Entregables:** Repositorio/índice normativo, interfaz de búsqueda y consulta documental, metadatos de vigencia y pruebas de integridad de búsqueda.
- **Criterios de aceptación:** Los documentos muestran estado de vigencia, fecha de publicación y enlace a la fuente oficial; la búsqueda devuelve resultados consistentes y verificables sin alterar el texto normativo original.
- **Riesgos conocidos:** Normativa derogada presentada como vigente; pérdida de contexto en fragmentación de documentos largos; derechos de redistribución de textos oficiales.
- **Estado inicial:** No iniciada.

---

## F6 — Orientación ciudadana

- **Objetivo:** Ofrecer flujos claros, accesibles y seguros para que la ciudadanía localice servicios oficiales, requisitos administrativos y documentación sanitaria pertinente.
- **Alcance:** Interfaz ciudadana accesible, recorridos de orientación informativa basados exclusivamente en fuentes verificadas, avisos visibles de límites no clínicos y derivación explícita a canales oficiales de atención y emergencia.
- **Dependencias:** F2 (diseño UX y política editorial), F4 (directorio sanitario) y F5 (biblioteca normativa).
- **Entregables:** Interfaz de orientación ciudadana, guías de contenido con descargos claros, pruebas de accesibilidad y validación de cumplimiento de límites no médicos.
- **Criterios de aceptación:** Ningún flujo emite diagnósticos ni recomendaciones médicas; toda orientación enlaza a fuentes oficiales verificadas; cumplimiento de criterios básicos de accesibilidad y claridad lingüística definidos en F2.
- **Riesgos conocidos:** Interpretación errónea por parte del usuario como consejo clínico (responsabilidad sanitaria); lenguaje técnico inaccesible; exposición accidental de información personal si existen formularios abiertos.
- **Estado inicial:** No iniciada.

---

## F7 — Actualización y administración

- **Objetivo:** Dotar al proyecto de herramientas de administración, revisión humana, publicación controlada y monitoreo continuo de vigencia de fuentes.
- **Alcance:** Panel/flujos de moderación y publicación (`DEC-12`), auditoría de cambios, alertas de frescura o fallos de ingesta (`DEC-14`), control de acceso y permisos administrativos, y políticas de respaldo y conservación (`DEC-13`).
- **Dependencias:** F3, F4 y F5.
- **Entregables:** Flujos administrativos y de publicación con control de permisos, bitácora de auditoría, alertas de frescura de datos y procedimientos documentados de mantenimiento.
- **Criterios de aceptación:** Separación clara entre datos en borrador/revisión y datos publicados; registro auditable de aprobaciones y ediciones; detección automatizada de fuentes desactualizadas o rotas.
- **Riesgos conocidos:** Acumulación de deuda operativa en revisión manual; vulnerabilidades de autenticación/autorización en interfaces administrativas; pérdida de historial ante actualizaciones destructivas.
- **Estado inicial:** No iniciada.

---

## F8 — Inteligencia asistida y expansión

- **Objetivo:** Evaluar e incorporar, solo si resulta seguro, trazable y financieramente viable, capacidades de asistencia inteligente (por ejemplo, búsqueda semántica o asistencia sobre documentos oficiales) y extensiones planificadas.
- **Alcance:** Evaluación estricta de riesgos de alucinación y responsabilidad sanitaria, diseño de recuperación estrictamente anclada a fuentes oficiales con citas obligatorias, salvaguardas de rechazo ante consultas médicas personales y expansión modular validada.
- **Dependencias:** F5, F6 y F7 estables y con fuentes verificadas.
- **Entregables:** Evaluación de riesgos específica de IA sanitaria, prototipo controlado con evaluación de fidelidad a fuentes, salvaguardas auditadas y decisión de habilitación.
- **Criterios de aceptación:** Respuestas verificablemente fundamentadas en fuentes oficiales vigentes con citas explícitas; rechazo consistente de consultas de diagnóstico/tratamiento; tasa de error evaluada bajo umbral aprobado antes de cualquier exposición pública.
- **Riesgos conocidos:** Alucinaciones con impacto en salud pública; dependencia de APIs pagas o cerradas; filtración de datos personales introducidos por usuarios en consultas libres.
- **Estado inicial:** No iniciada.

---

## F9 — Calidad, publicación y lanzamiento

- **Objetivo:** Verificar de forma integral la calidad técnica, seguridad, privacidad, cumplimiento legal/editorial y estabilidad operativa de SANVIA antes de su publicación pública.
- **Alcance:** Pruebas integrales (funcionales, carga, seguridad, accesibilidad), auditoría previa a lanzamiento, revisión humana de políticas legales/descargos/licencia, documentación de despliegue y operación, y plan de respuesta a incidentes.
- **Dependencias:** Fases del alcance MVP completadas (F3–F7 como mínimo, y F8 solo si fue aprobada).
- **Entregables:** Informe de auditoría pre-lanzamiento, checklist de seguridad y privacidad, runbooks operativos, documentación pública de usuario y autorización formal de publicación.
- **Criterios de aceptación:** Ausencia de vulnerabilidades críticas o altas abiertas; datos iniciales verificados contra fuentes oficiales; licencia y descargos aprobados; procedimientos de respaldo, monitoreo y rollback probados.
- **Riesgos conocidos:** Publicación prematura con datos sin verificar o descargos incompletos; picos de demanda no probados; ausencia de responsable operativo tras el lanzamiento.
- **Estado inicial:** No iniciada.

---

# SANVIA

**SANVIA** es una plataforma independiente de orientación y acceso informativo a servicios públicos de salud del Perú. Busca transformar información oficial dispersa (establecimientos sanitarios, normativa y rutas de orientación) en información comprensible, verificable y trazable para la ciudadanía.

> **Estado actual:** Fases `F0` (`280b276`), `F1` (`VIABLE CON CONDICIONES`, `280b276`/`f503276`) y **`F2 — Arquitectura y diseño funcional` (`Cerrada formalmente el 2026-12-06`)** completadas: **`ADR-01`–`ADR-11` aprobados** (`Apache-2.0`, Paquete 1, color principal **`#4DC6E2`**, Opción 1 para `SUSTITUIDO`; `DEC-06` pospuesta; IGN diferido; controles manuales de GitHub pendientes). Fase **`F3 — Adquisición y procesamiento`** **iniciada / autorizada el `2026-12-06`**.
> **Aviso importante:** Este repositorio contiene únicamente **auditoría, investigación, gobernanza y arquitectura formalmente aprobada**. **Todavía no existe producto funcional, código ejecutable, dependencias instaladas, base de datos desplegada ni servicios operativos.**

## Límites del proyecto

SANVIA **no** diagnostica, prescribe ni realiza triaje clínico excluyente, **no** sustituye al personal sanitario ni a los canales oficiales de emergencia (como la **Línea 113 Salud**), **no** garantiza disponibilidad de vacunas o servicios en tiempo real y **no** representa al MINSA ni a SUSALUD.

## Alcance inicial confirmado para F2

El propietario confirmó el siguiente alcance inicial para el diseño de F2 *(sin autorizar todavía la publicación de datos sanitarios, el piloto antirrábico ni la aprobación de un stack tecnológico)*:

| Componente | Decisión confirmada |
| :--- | :--- |
| Directorio de establecimientos | **INCLUIR** |
| Biblioteca normativa con metadatos y enlaces oficiales | **INCLUIR** |
| Orientación sobre mordeduras y profilaxis antirrábica | **POSPONER** |
| OCR masivo | **POSPONER** |
| Integraciones sin licencia o autorización verificada | **NO IMPLEMENTAR por ahora** |

## Documentación del proyecto

### Gobernanza y línea base (F0)
- [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md) — Identidad, visión, límites, estado de viabilidad y condiciones para F2.
- [ROADMAP.md](./ROADMAP.md) — Fases `F0`–`F9`, estados verificados, entregables y criterios de aceptación.
- [ARCHITECTURE.md](./ARCHITECTURE.md) — Arquitectura aprobada del MVP con 5 diagramas Mermaid (sin código implementado ni servicios desplegados todavía).
- [docs/decisions/decision-register.md](./docs/decisions/decision-register.md) — Registro de decisiones `DEC-01`–`DEC-14` (`13` aprobadas en `ADR-01`–`ADR-11`; `DEC-06` pospuesta).
- [docs/decisions/owner-decision-brief.md](./docs/decisions/owner-decision-brief.md) | [docs/audits/F2-DECISION-REVIEW.md](./docs/audits/F2-DECISION-REVIEW.md) — Paquete de resolución y auditoría técnica de decisiones F2 (`F2-DECISION-GATE`).
- ADRs aprobados (`Estado: Aprobado`): [ADR-01](./docs/decisions/ADR-01-software-license.md) (`DEC-11`) | [ADR-02](./docs/decisions/ADR-02-backend-framework.md) (`DEC-01`) | [ADR-03](./docs/decisions/ADR-03-database-engine.md) (`DEC-03`) | [ADR-04](./docs/decisions/ADR-04-geospatial-and-territorial-limits.md) (`DEC-07`) | [ADR-05](./docs/decisions/ADR-05-search-strategy.md) (`DEC-09`) | [ADR-06](./docs/decisions/ADR-06-data-model-and-traceability.md) (`DEC-10`) | [ADR-07](./docs/decisions/ADR-07-frontend-architecture.md) (`DEC-02`, Paquete 1 + `#4DC6E2`) | [ADR-08](./docs/decisions/ADR-08-deployment-and-zero-budget-hosting.md) (`DEC-04`, Paquete 1) | [ADR-09](./docs/decisions/ADR-09-data-acquisition-and-update-strategy.md) (`DEC-05`/`DEC-14`) | [ADR-10](./docs/decisions/ADR-10-cartography-and-map-rendering.md) (`DEC-08`) | [ADR-11](./docs/decisions/ADR-11-publication-retention-and-traceability.md) (`DEC-12`/`DEC-13`, Opción 1 `SUSTITUIDO`).
- Diseño detallado F2 (`Estado: Aprobado`, sin implementación todavía): [Informe Integral de Diseño F2](./docs/architecture/f2-design-report.md) | [Modelo de Datos](./docs/architecture/data-model.md) | [Seguridad y Privacidad](./docs/architecture/security-privacy-model.md) | [UX/UI y Contratos API](./docs/architecture/ux-ui-and-api-contracts.md) | [Despliegue US\$0](./docs/architecture/deployment-and-hosting-evaluation.md) | [Publicación y Conservación](./docs/architecture/publication-and-retention-policy.md).
- Sistema de Diseño SANVIA (`Estado: Aprobado`, Tailwind CSS v4 + color principal `#4DC6E2`, sin instalación todavía): [Sistema de Diseño](./docs/design-system/sanvia-design-system.md) | [Tokens](./docs/design-system/design-tokens.md) | [Componentes](./docs/design-system/component-guidelines.md) | [Accesibilidad WCAG 2.2 AA](./docs/design-system/accessibility.md) | [Especificación de Páginas](./docs/design-system/page-specifications.md).
- [docs/audits/BLOCK-00-repository-audit.md](./docs/audits/BLOCK-00-repository-audit.md) — Auditoría técnica inicial del repositorio y matriz de riesgos.
- [SECURITY.md](./SECURITY.md) | [CONTRIBUTING.md](./CONTRIBUTING.md) | [CHANGELOG.md](./CHANGELOG.md)

### Investigación y viabilidad (F1)
- [docs/research/source-inventory.md](./docs/research/source-inventory.md) — `INV-01` (`F1-01`): inventario y verificación de `16` fuentes oficiales peruanas + [muestras RENIPRESS](./docs/research/source-samples/README.md).
- [docs/research/legal-research.md](./docs/research/legal-research.md) — `INV-04` (`F1-02`): marco jurídico peruano, licencias, privacidad y evaluación comparativa de `DEC-11`.
- [docs/research/oss-evaluation.md](./docs/research/oss-evaluation.md) — `INV-02` (`F1-03`): evaluación de `31` herramientas OSS y enfoques arquitectónicos proporcionales.
- [docs/research/geospatial-research.md](./docs/research/geospatial-research.md) — `INV-03` (`F1-04`): calidad espacial de RENIPRESS, límites oficiales IGN, OSM/`PMTiles` y trazabilidad.
- [docs/research/competitive-analysis.md](./docs/research/competitive-analysis.md) — `INV-05` (`F1-05`): ecosistema peruano, referentes internacionales y soluciones OSS reutilizables.
- [docs/research/feasibility-report.md](./docs/research/feasibility-report.md) — `F1-06`: informe integral de viabilidad, propuesta de alcance MVP y condiciones para F2.

## Licencia

El código fuente de SANVIA se licencia bajo **Apache License 2.0 (`Apache-2.0`)**, formalizada con el texto oficial íntegro en [LICENSE](./LICENSE) y aprobada por decisión expresa del propietario el `2026-12-04` en [docs/decisions/ADR-01-software-license.md](./docs/decisions/ADR-01-software-license.md) (`DEC-11` en [docs/decisions/decision-register.md](./docs/decisions/decision-register.md)). Esta licencia aplica exclusivamente al código fuente de SANVIA; los conjuntos de datos oficiales (`ODC-By`, `ODbL`), documentos normativos (`D.L. N.° 822`) y servicios externos conservan sus propias licencias y condiciones de uso.

---

# Contexto del Proyecto — SANVIA

> **Estado del documento:** Actualizado el `2026-12-06` tras la **formalización de decisiones de F2 y transición F2 → F3** (`ADR-01`–`ADR-11` **`Aprobado`** bajo Paquete 1, color principal `#4DC6E2` y Opción 1 para `SUSTITUIDO`; **F2 cerrada formalmente** y **F3 iniciada/autorizada** todavía sin código, dependencias instaladas ni servicios desplegados).
> **Última actualización:** 2026-12-06.

## 1. Identidad y estado de continuidad

- **Nombre del proyecto:** SANVIA
- **Repositorio GitHub:** [Blueisazul/salud-publica-platform](https://github.com/Blueisazul/salud-publica-platform) *(conserva el slug inicial; renombrado internamente a SANVIA en `d48edbf`)*.
- **Jurisdicción inicial verificada en F1:** Perú.
- **Estado por fases:**
  - **F0 (Auditoría e inicialización):** Completada y respaldada en `origin/main` (commit `280b276`).
  - **F1 (Investigación y viabilidad):** **`Cerrada formalmente y respaldada (`2026-12-04`, respaldo completo en `f503276`)`** — `6/6` entregables de investigación (`INV-01` a `INV-05` + `F1-06`) aceptados y respaldados en `origin/main` (línea base `280b276` y acta de cierre formal en `f503276`, excluyendo `docs/research/source-samples/renipress-dcat-metadata.xml` del respaldo público); veredicto histórico preservado: **`VIABLE CON CONDICIONES`**.
  - **F2 (Arquitectura y diseño funcional):** **`Cerrada formalmente (`2026-12-06`)`** — Línea base documental reconciliada respaldada en `origin/main` (`f503276`) y decisiones formalizadas por aprobación expresa del propietario: **`11/11` ADRs del MVP aprobados** ([ADR-01](./docs/decisions/ADR-01-software-license.md)–[ADR-11](./docs/decisions/ADR-11-publication-retention-and-traceability.md)), bajo **Paquete 1** (`Django + DRF`, `PostgreSQL + PostGIS`, `17` entidades, `HTTPX/BS4/Pydantic/pandas/pytest`, `Vue 3 + TS + Vite + Tailwind CSS v4`, `MapLibre GL JS + PMTiles` `<25 MiB` + Lista, `Cloudflare Pages/Workers + Render Free Web + Neon Free PostGIS + GitHub Actions`), **color principal `#4DC6E2`** y **Opción 1** para `SUSTITUIDO`; `DEC-06` (OCR masivo) y orientación rabia/mordeduras siguen **pospuestas**.
  - **F3 (Adquisición y procesamiento):** **`Iniciada / Autorizada (`2026-12-06`)`** — Habilitada con el núcleo arquitectónico aprobado, respetando estrictamente `ADR-01`–`ADR-11`. **Condiciones vigentes:** tareas dependientes de IGN (`DISTRITOS_LIMITES.zip`) siguen **diferidas/bloqueadas**, configuración manual de GitHub sigue **pendiente**, y el inicio de F3 **no** autoriza todavía desplegar servicios, asumir costes ni descargar datos no autorizados.
  - **F4–F9:** No iniciadas.
- **Estado técnico real:** **Stack arquitectónico aprobado (`ADR-01`–`ADR-11`)**, pero **todavía sin código fuente implementado, sin dependencias instaladas, sin base de datos desplegada ni servicios operativos**.
- **Licencia (`DEC-11`):** **`Apache License 2.0 (Apache-2.0)`** — **aprobada por decisión expresa del propietario el `2026-12-04`** en [docs/decisions/ADR-01-software-license.md](./docs/decisions/ADR-01-software-license.md) y formalizada con el texto oficial íntegro en [LICENSE](./LICENSE). Aplica exclusivamente al código fuente de SANVIA (separada de datos `ODC-By`/`ODbL`, normativa bajo `D.L. N.° 822` y servicios externos).

## 2. Visión y propósito

SANVIA busca ser una plataforma independiente de orientación y acceso informativo a servicios públicos de salud del Perú, transformando información oficial dispersa en información comprensible, verificable y trazable para la ciudadanía. Sus dominios objetivo abarcan:

1. **Adquisición de información oficial:** Ingesta controlada y verificable de fuentes gubernamentales con licencia verificada.
2. **Procesamiento documental y OCR:** Extracción estructurada solo cuando exista respaldo legal y calidad probada.
3. **Gestión de fuentes y trazabilidad:** Registro del origen, vigencia, fecha de corte, captura y hash de evidencia.
4. **Directorio de establecimientos sanitarios:** Catálogo de IPRESS activas con búsqueda y filtros por `UBIGEO`, sector y categoría.
5. **Georreferenciación confiable:** Visualización con **estados explícitos de confianza geográfica**, ocultando pines dudosos o inconsistentes.
6. **Biblioteca normativa:** Índice de metadatos y enlaces a normas oficiales con control humano de vigencia.
7. **Orientación ciudadana:** Guías informativas revisadas dentro de límites no clínicos estrictos *(el módulo de orientación sobre mordeduras y profilaxis antirrábica queda **pospuesto** fuera del alcance inicial de F2 y no está aprobado para desarrollo ni publicación en esta etapa; requerirá validación sanitaria y legal antes de cualquier publicación futura)*.
8. **Administración y actualización:** Backoffice de revisión humana, aprobaciones y auditoría de cambios.

## 3. Límites estrictos y no-objetivos

Para proteger a la ciudadanía y controlar riesgos legales y sanitarios, SANVIA **NO**:

- **No proporciona diagnóstico médico, triaje clínico excluyente ni prescripción terapéutica.**
- **No sustituye al personal sanitario, a la Línea 113 Salud ni a los canales oficiales de emergencia.**
- **No representa al MINSA, SUSALUD ni a ninguna entidad estatal.**
- **No garantiza disponibilidad en tiempo real de vacunas, citas ni horarios en una IPRESS concreta.**
- **No almacena cuentas ciudadanas, datos clínicos ni consultas/geolocalización personal en el MVP** (privacidad por diseño conforme a `Ley N.° 29733` y `D.S. N.° 016-2024-JUS`).
- **No incorpora servicios SaaS pagos obligatorios ni extrae fuentes sin licencia verificada** (`REUNIS`, `DIGEMID`, `GEOMINSA`/`GEOIDEP` sin autorización, fotografías `IMAGEN_1..3` de RENIPRESS).

## 4. Conclusiones principales de viabilidad (F1)

Según [docs/research/feasibility-report.md](./docs/research/feasibility-report.md):

- **Viabilidad del MVP:** **`VIABLE CON CONDICIONES`** bajo estrategia *OSS-first* y presupuesto inicial de **US\$0 en licencias**, reconociendo expresamente que **software gratuito no equivale a operación gratuita** (requiere hosting productivo proporcional, revisión editorial/sanitaria humana y cumplimiento legal).
- **Fuentes con base verificada para el MVP:** **RENIPRESS en PNDA (`SRC-01`, `ODC-By`)** filtrando `ESTADO = 'ACTIVO'` (`27,101` registros), corregido el mapeo `NORTE = Latitud` / `ESTE = Longitud` y aplicando `7` estados de confianza; **metadatos + enlaces a `Gob.pe/MINSA` (`SRC-04`)** respetando `robots.txt` y Art. 9.b del `D.L. N.° 822`; y evaluación de `DISTRITOS_LIMITES.zip` del **IGN (`ODC-By`, `2023-08-01`)** previa comprobación de cobertura `2026`.
- **Candidatos OSS evaluados (aún NO aprobados; pendientes de ADR en F2):** `Django` vs. `FastAPI`, `PostgreSQL + PostGIS + FTS` (y `SQLite` local), `Vue 3 + TypeScript`, `MapLibre GL JS` / `Leaflet` + `PMTiles` estático de Perú, `HTTPX` / `Requests` + `Beautiful Soup`, `Pydantic` + `pandas` + `pytest`, `django-simple-history` + `django-fsm-2` (+ evaluar `Wagtail`) y `QGIS` solo como herramienta offline de QA.
- **Restricciones legales y sanitarias críticas:** El módulo de orientación sobre mordeduras y profilaxis antirrábica queda **pospuesto** fuera del alcance inicial de F2 y, en cualquier fase futura, su publicación seguirá bloqueada hasta completar verificación normativa consolidada (`NTS N.° 131-MINSA/2017/DGIESP` + `RM N.° 1176-2023-MINSA`), revisión profesional sanitaria y validación legal de descargos. El **OCR masivo** también queda **pospuesto** hasta contar con revisión legal (`D.L. N.° 822` / `Ghostscript` `AGPL-3.0`) y benchmark en español, y toda integración sin licencia o autorización verificada queda excluida por ahora.

### Alcance inicial confirmado para F2 (`2026-12-03`)

| Componente | Decisión confirmada |
| :--- | :--- |
| Directorio de establecimientos | **INCLUIR** |
| Biblioteca normativa con metadatos y enlaces oficiales | **INCLUIR** |
| Orientación sobre mordeduras y profilaxis antirrábica | **POSPONER** |
| OCR masivo | **POSPONER** |
| Integraciones sin licencia o autorización verificada | **NO IMPLEMENTAR por ahora** |

> **Alcance de esta confirmación:** Acota el diseño de F2, pero **no autoriza todavía la publicación de datos sanitarios, el piloto antirrábico ni la aprobación de un stack tecnológico**.

## 5. Principios rectores y metodología

1. **Basado en evidencia:** Diferenciar hechos verificados, inferencias, hipótesis y decisiones pendientes.
2. **Trazabilidad de extremo a extremo:** Toda ficha y norma publicada debe mostrar origen, fecha de corte y estado de revisión.
3. **Privacidad y seguridad por diseño:** Ver [SECURITY.md](./SECURITY.md) y [docs/research/legal-research.md](./docs/research/legal-research.md).
4. **OSS-first con decisiones formales (ADR):** Ninguna herramienta se integra sin ADR aprobado en F2 ([decision-register.md](./docs/decisions/decision-register.md)).
5. **Avance controlado por autorización expresa:** Ver [ROADMAP.md](./ROADMAP.md) y [CONTRIBUTING.md](./CONTRIBUTING.md).

## 6. Estado de transición F2 → F3 y condiciones pendientes

- **Hitos completados y verificados (`2026-12-04` a `2026-12-06`):**
  1. Exclusión permanente de `docs/research/source-samples/renipress-dcat-metadata.xml` vía `.gitignore` (copia local conservada).
  2. Respaldo Git de la línea base F0–F1 (`280b276`) y de la documentación reconciliada de F2 (`f503276af9af6de88bc7370d61dbeac57cd16bca`, `Apache-2.0` detectada en GitHub).
  3. **Aprobación expresa de `ADR-01`–`ADR-11`** (`DEC-11` el `2026-12-04`; `DEC-01`–`DEC-05`, `DEC-07`–`DEC-10`, `DEC-12`–`DEC-14`, **Paquete 1**, color **`#4DC6E2`** y **Opción 1 `SUSTITUIDO`** el `2026-12-06`), **cierre formal de F2** e **inicio autorizado de F3**.
- **Pendientes y compuertas que siguen abiertas durante F3:**
  1. **Controles manuales de seguridad en GitHub (PENDIENTE):** Protección de la rama `main` (`protected: false`), *Secret Scanning* y *Push Protection* a cargo del propietario.
  2. **Compuerta del IGN (DIFERIDA / BLOQUEADA para F4):** Descarga e inspección técnica local de `DISTRITOS_LIMITES.zip` (`ODC-By`) expresamente diferida; no descargar ni incorporar sin autorización posterior.
  3. **Restricciones operativas de F3:** El inicio de F3 autoriza estructurar y desarrollar el pipeline conforme a `ADR-01`–`ADR-11` en el siguiente bloque técnico, pero **no** autoriza desplegar servicios externos, asumir costes ni descargar datos no autorizados.

## 7. Documentación relacionada

- [README.md](./README.md) | [ROADMAP.md](./ROADMAP.md) | [ARCHITECTURE.md](./ARCHITECTURE.md) | [CHANGELOG.md](./CHANGELOG.md) | [LICENSE](./LICENSE)
- [SECURITY.md](./SECURITY.md) | [CONTRIBUTING.md](./CONTRIBUTING.md)
- [docs/audits/BLOCK-00-repository-audit.md](./docs/audits/BLOCK-00-repository-audit.md) | [docs/audits/F2-DECISION-REVIEW.md](./docs/audits/F2-DECISION-REVIEW.md) | [docs/decisions/owner-decision-brief.md](./docs/decisions/owner-decision-brief.md) | [docs/decisions/decision-register.md](./docs/decisions/decision-register.md) | [ADR-01](./docs/decisions/ADR-01-software-license.md) | [ADR-02](./docs/decisions/ADR-02-backend-framework.md) | [ADR-03](./docs/decisions/ADR-03-database-engine.md) | [ADR-04](./docs/decisions/ADR-04-geospatial-and-territorial-limits.md) | [ADR-05](./docs/decisions/ADR-05-search-strategy.md) | [ADR-06](./docs/decisions/ADR-06-data-model-and-traceability.md) | [ADR-07](./docs/decisions/ADR-07-frontend-architecture.md) | [ADR-08](./docs/decisions/ADR-08-deployment-and-zero-budget-hosting.md) | [ADR-09](./docs/decisions/ADR-09-data-acquisition-and-update-strategy.md) | [ADR-10](./docs/decisions/ADR-10-cartography-and-map-rendering.md) | [ADR-11](./docs/decisions/ADR-11-publication-retention-and-traceability.md)
- [docs/architecture/f2-design-report.md](./docs/architecture/f2-design-report.md) | [docs/architecture/data-model.md](./docs/architecture/data-model.md) | [docs/architecture/security-privacy-model.md](./docs/architecture/security-privacy-model.md) | [docs/architecture/ux-ui-and-api-contracts.md](./docs/architecture/ux-ui-and-api-contracts.md) | [docs/architecture/deployment-and-hosting-evaluation.md](./docs/architecture/deployment-and-hosting-evaluation.md) | [docs/architecture/publication-and-retention-policy.md](./docs/architecture/publication-and-retention-policy.md)
- [docs/design-system/sanvia-design-system.md](./docs/design-system/sanvia-design-system.md) | [design-tokens.md](./docs/design-system/design-tokens.md) | [component-guidelines.md](./docs/design-system/component-guidelines.md) | [accessibility.md](./docs/design-system/accessibility.md) | [page-specifications.md](./docs/design-system/page-specifications.md)
- [docs/research/source-inventory.md](./docs/research/source-inventory.md) | [docs/research/legal-research.md](./docs/research/legal-research.md) | [docs/research/oss-evaluation.md](./docs/research/oss-evaluation.md) | [docs/research/geospatial-research.md](./docs/research/geospatial-research.md) | [docs/research/competitive-analysis.md](./docs/research/competitive-analysis.md) | [docs/research/feasibility-report.md](./docs/research/feasibility-report.md)

---

# Changelog — SANVIA

Este archivo registra cronológicamente los hitos relevantes del proyecto siguiendo [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). **Todos los hitos bajo `[Unreleased]` corresponden exclusivamente a auditoría, investigación y gobernanza documental; todavía no existe implementación funcional ni código ejecutable.**

## [Unreleased]

### Transición F2 → F3 — Formalización de decisiones aprobadas (`ADR-02`–`ADR-11`), cierre de F2 e inicio autorizado de F3 (`2026-12-06`, gobernanza y documentación; sin código, dependencias ni despliegues)
- **Changed**
  - [docs/decisions/ADR-02-backend-framework.md](./docs/decisions/ADR-02-backend-framework.md) a [ADR-11-publication-retention-and-traceability.md](./docs/decisions/ADR-11-publication-retention-and-traceability.md) y [docs/decisions/decision-register.md](./docs/decisions/decision-register.md): formalizados como **`Aprobado`** por decisión expresa del propietario (`2026-12-06`): núcleo F3 (`Django + DRF`, `PostgreSQL + PostGIS`, `17` entidades en 3 capas + 4 dimensiones + `AuditEvent`, `HTTPX/BS4/Pydantic/pandas/pytest` + `Cron`/`Task Scheduler`/`GitHub Actions`), **Opción 1 para `SUSTITUIDO`** (`ADR-11`: ocultos por defecto en `/api/v1/documents`, consulta histórica vía `include_superseded=true` o relaciones normativas, advertencia `DOCUMENTO SUSTITUIDO — NO VIGENTE`, sucesora y `noindex`), geografía/búsqueda (`ADR-04`/`05`), `MapLibre GL JS + PMTiles` compacto `<25 MiB` + vista Lista (`ADR-10`), **Paquete 1** (`Vue 3 + TypeScript + Vite + Tailwind CSS v4` + `Cloudflare Pages/Workers + Render Free Web + Neon Free PostGIS + GitHub Actions`) y color principal **`#4DC6E2`** (reemplazando `#0F5C6E`).
  - [docs/design-system/sanvia-design-system.md](./docs/design-system/sanvia-design-system.md), [design-tokens.md](./docs/design-system/design-tokens.md), [component-guidelines.md](./docs/design-system/component-guidelines.md), [accessibility.md](./docs/design-system/accessibility.md) y [page-specifications.md](./docs/design-system/page-specifications.md): formalizado `#4DC6E2` como color principal (emparejado con `#121212` `9.36:1` en botones/superficies y derivado cian oscuro `#0E6B82` `6.10:1` para enlaces/foco sobre blanco conforme a WCAG 2.2 AA) y advertencia `DOCUMENTO SUSTITUIDO — NO VIGENTE`.
  - [docs/architecture/data-model.md](./docs/architecture/data-model.md), [deployment-and-hosting-evaluation.md](./docs/architecture/deployment-and-hosting-evaluation.md), [f2-design-report.md](./docs/architecture/f2-design-report.md), [publication-and-retention-policy.md](./docs/architecture/publication-and-retention-policy.md), [security-privacy-model.md](./docs/architecture/security-privacy-model.md), [ux-ui-and-api-contracts.md](./docs/architecture/ux-ui-and-api-contracts.md), [docs/audits/F2-DECISION-REVIEW.md](./docs/audits/F2-DECISION-REVIEW.md), [docs/decisions/owner-decision-brief.md](./docs/decisions/owner-decision-brief.md), [ARCHITECTURE.md](./ARCHITECTURE.md), [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md), [ROADMAP.md](./ROADMAP.md), [SECURITY.md](./SECURITY.md) y [README.md](./README.md): actualizados con el **cierre formal de F2** y el **inicio autorizado de F3**, manteniendo `DEC-06` pospuesta, descarga de `DISTRITOS_LIMITES.zip` (IGN) **diferida**, controles manuales de GitHub **pendientes**, y `renipress-dcat-metadata.xml` excluido.
- **Note**
  - Sin código implementado, sin dependencias instaladas, sin base de datos desplegada ni servicios operativos todavía.

### Fase F2 — `F2-DECISION-GATE`: Revisión técnica integral y paquete de decisiones para el propietario (`2026-12-06`, auditoría y documentación previa a la formalización)
- **Added**
  - [docs/audits/F2-DECISION-REVIEW.md](./docs/audits/F2-DECISION-REVIEW.md): auditoría consolidada de los 4 grupos de ADRs (`ADR-02`–`ADR-11`), verificación OSS-first contra fuentes primarias (`PyPI`/`npm`/`GitHub`, `2026-12-06`), análisis del paquete acoplado frontend/hosting (`ADR-07` + `ADR-08` + `ADR-10`), análisis de la decisión pendiente sobre documentos `SUSTITUIDO` (`ADR-11`) y revisión de seguridad y gobernanza.
  - [docs/decisions/owner-decision-brief.md](./docs/decisions/owner-decision-brief.md): paquete ejecutivo de decisión para el propietario con matriz consolidada de `ADR-02`–`ADR-11` clasificada por compuerta de fase (bloqueante F3 / pre-F4–F5 / paquete acoplado pre-F6–F9), paquetes tecnológicos coherentes (`Paquete 1` US\$0 sin tarjeta vs. `Paquete 2` producción estable) y lista compacta de aprobación.
- **Changed**
  - [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md), [ROADMAP.md](./ROADMAP.md), [SECURITY.md](./SECURITY.md), [README.md](./README.md), [ARCHITECTURE.md](./ARCHITECTURE.md) y [docs/decisions/decision-register.md](./docs/decisions/decision-register.md): actualizadas las referencias heredadas del estado anterior al respaldo para reflejar el commit remoto verificado **`f503276`** (`F1` cerrada y respaldada; `F2` en curso, no cerrada; `F3` `BLOQUEADA / NO INICIADA`; `ADR-01` aprobado y `ADR-02`–`ADR-11` propuestos).
- **Note**
  - Respaldo documental previo verificado en `origin/main` en el commit `f503276af9af6de88bc7370d61dbeac57cd16bca` (`docs(sanvia): back up reconciled F2 documentation`, `31` archivos, `Apache-2.0` detectada por GitHub, `renipress-dcat-metadata.xml` excluido). Los cambios de `F2-DECISION-GATE` se conservan locales para revisión del propietario (sin `commit` ni `push`).

### Fase F2 — Segunda Ola de Decisiones Arquitectónicas (`2026-12-05`, propuesta documental; sin código, sin despliegues y F3 bloqueada)
- **Added**
  - [docs/architecture/deployment-and-hosting-evaluation.md](./docs/architecture/deployment-and-hosting-evaluation.md): evaluación comparativa con fuentes primarias de alojamiento US\$0 en 5 categorías de coste (`Neon`, `Render`, `Supabase`, `Cloudflare Pages/Workers/R2`, `Oracle Always Free`, `Koyeb`, `PythonAnywhere`, `GitHub Actions`) y topologías bajo mismo dominio vs. dominios separados.
  - [docs/architecture/publication-and-retention-policy.md](./docs/architecture/publication-and-retention-policy.md): ciclo editorial de 9 etapas con diagrama Mermaid, matriz de estados y transiciones para normativa y establecimientos, política de hashes `SHA-256`, `AuditEvent` *append-only*, backups y protocolo de retirada de emergencia.
  - Cuatro ADRs técnicos en estado **`Propuesto`**: [ADR-08](./docs/decisions/ADR-08-deployment-and-zero-budget-hosting.md) (`DEC-04`), [ADR-09](./docs/decisions/ADR-09-data-acquisition-and-update-strategy.md) (`DEC-05` y `DEC-14`), [ADR-10](./docs/decisions/ADR-10-cartography-and-map-rendering.md) (`DEC-08`) y [ADR-11](./docs/decisions/ADR-11-publication-retention-and-traceability.md) (`DEC-12` y `DEC-13`).
- **Changed**
  - [docs/decisions/decision-register.md](./docs/decisions/decision-register.md), [ARCHITECTURE.md](./ARCHITECTURE.md), [docs/architecture/f2-design-report.md](./docs/architecture/f2-design-report.md), [ROADMAP.md](./ROADMAP.md), [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md) y [README.md](./README.md): actualizados con los `10` ADRs técnicos en estado `Propuesto` (`ADR-02`–`ADR-11`), manteniendo F2 en curso sin cierre, F3 bloqueada, `LICENSE`/`ADR-01` intactos y compuerta IGN sin ejecutar.
- **Note**
  - Sin instalaciones, sin descargas de datasets ni ZIP del IGN, sin creación de cuentas externas, sin cambios en GitHub y sin `commit` ni `push`.

### Fase F2 — `DEC-02`: Frontend Desacoplado, Sistema de Diseño SANVIA y Tailwind CSS v4 (`2026-12-04`, propuesta documental; sin instalación ni código funcional)
- **Added**
  - [docs/decisions/ADR-07-frontend-architecture.md](./docs/decisions/ADR-07-frontend-architecture.md): `ADR-07` en estado **`Propuesto`** para `DEC-02`, evaluando frontend desacoplado en monorepo bajo mismo dominio vía proxy inverso, comparando `Nuxt 4 + Vue 3 + TypeScript` (híbrido SSR/cliente recomendado), `Vue 3 + TypeScript + Vite` (respaldo estático) y `React 19 + TypeScript`, junto con `Tailwind CSS v4.3.5` (`@tailwindcss/vite`, `MIT`).
  - [docs/design-system/sanvia-design-system.md](./docs/design-system/sanvia-design-system.md), [design-tokens.md](./docs/design-system/design-tokens.md), [component-guidelines.md](./docs/design-system/component-guidelines.md), [accessibility.md](./docs/design-system/accessibility.md) y [page-specifications.md](./docs/design-system/page-specifications.md): sistema de diseño tokenizado en 5 capas inspirado en la estructura visual de referencia (adaptado a salud pública, corrigiendo `radius.md = 22369600px` a `14px`/`9999px`), paleta semántica con `24/24` pares validados matemáticamente contra WCAG 2.2 AA, guía de componentes con 7 estados interactivos, pruebas de aceptación WCAG 2.2 AA y especificación de páginas y 8 estados generales del MVP.
- **Changed**
  - [docs/architecture/ux-ui-and-api-contracts.md](./docs/architecture/ux-ui-and-api-contracts.md): añadida Sección 5 sobre comunicación frontend desacoplado ↔ API bajo mismo dominio, CORS/CSRF, cabeceras de seguridad, variables de entorno, caché HTTP, *rate limiting* y recuperación accesible ante errores de red.
  - [ARCHITECTURE.md](./ARCHITECTURE.md), [docs/decisions/ADR-02-backend-framework.md](./docs/decisions/ADR-02-backend-framework.md), [docs/architecture/f2-design-report.md](./docs/architecture/f2-design-report.md), [docs/decisions/decision-register.md](./docs/decisions/decision-register.md), [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md), [ROADMAP.md](./ROADMAP.md) y [README.md](./README.md): actualizados para reflejar el frontend independiente propuesto (`ADR-07` / `DEC-02`) y los enlaces a `docs/design-system/`.
- **Note**
  - `DEC-02` / `ADR-07` permanecen en estado `Propuesto`; Tailwind CSS está evaluado y especificado (no instalado); no existe aplicación frontend funcional ni se ejecutó `commit` o `push`.

### Fase F2 — Bloque Integral F2: Reconciliación, Arquitectura y Diseño del MVP (`2026-12-04`, solo diseño y documentación; sin código funcional ni stack aprobado)
- **Added**
  - [docs/architecture/f2-design-report.md](./docs/architecture/f2-design-report.md): informe integral de diseño F2 (reconciliación, estado observable de GitHub, inventario de respaldo con plan de commits, evaluación OSS C.1–C.6, patrón de conectores de adquisición, estrategia geoespacial e informe de no disponibilidad local de `DISTRITOS_LIMITES.zip` del IGN).
  - [docs/architecture/data-model.md](./docs/architecture/data-model.md): modelo de datos inicial en 17 entidades, diagrama ER Mermaid, separación crudo/normalizado/validado y reglas de calidad RENIPRESS y Biblioteca Normativa.
  - [docs/architecture/security-privacy-model.md](./docs/architecture/security-privacy-model.md): modelo de seguridad, RBAC, minimización de datos y matriz proporcional de amenazas del MVP.
  - [docs/architecture/ux-ui-and-api-contracts.md](./docs/architecture/ux-ui-and-api-contracts.md): flujos UX/UI del Directorio y Biblioteca Normativa y contratos REST `/api/v1/*`.
  - ADRs técnicos en estado **`Propuesto`** (`5`): [ADR-02](./docs/decisions/ADR-02-backend-framework.md) (`DEC-01`), [ADR-03](./docs/decisions/ADR-03-database-engine.md) (`DEC-03`), [ADR-04](./docs/decisions/ADR-04-geospatial-and-territorial-limits.md) (`DEC-07`), [ADR-05](./docs/decisions/ADR-05-search-strategy.md) (`DEC-09`) y [ADR-06](./docs/decisions/ADR-06-data-model-and-traceability.md) (`DEC-10`).
- **Changed**
  - [CONTRIBUTING.md](./CONTRIBUTING.md): eliminada la nota obsoleta de F0 sobre licencia pendiente, reflejando `Apache-2.0` con enlaces a [LICENSE](./LICENSE) y [ADR-01](./docs/decisions/ADR-01-software-license.md).
  - [ARCHITECTURE.md](./ARCHITECTURE.md): consolidada la arquitectura propuesta del MVP con los 5 diagramas Mermaid exigidos (contexto, componentes, adquisición/validación, entidades y despliegue conceptual).
  - [docs/decisions/decision-register.md](./docs/decisions/decision-register.md), [ROADMAP.md](./ROADMAP.md), [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md) y [README.md](./README.md): actualizados con los enlaces y estados de `ADR-02`–`ADR-06` (`Propuesto`) y `docs/architecture/`.
- **Note**
  - No se aprobó ningún ADR técnico, no se instalaron dependencias, no se implementó código funcional, no se modificó `DEC-11`/`LICENSE`, no se incluyó `renipress-dcat-metadata.xml` y no se realizó `commit` ni `push`.

### Fase F2 — `F2-DEC11`: Formalización de la licencia `Apache-2.0` (`2026-12-04`, gobernanza y documentación; sin implementación funcional)
- **Added**
  - [LICENSE](./LICENSE): incorporado el texto oficial íntegro de **Apache License, Version 2.0** (`https://www.apache.org/licenses/LICENSE-2.0.txt`, sin modificaciones ni titularidad de copyright inventada).
- **Changed**
  - [docs/decisions/ADR-01-software-license.md](./docs/decisions/ADR-01-software-license.md): actualizado a estado **`Aprobado`** (`2026-12-04`) registrando la adopción de `Apache-2.0` por decisión expresa del propietario, sus consecuencias y la conservación de `MIT` y `AGPL-3.0` como alternativas evaluadas no seleccionadas.
  - [docs/decisions/decision-register.md](./docs/decisions/decision-register.md): `DEC-11` actualizada a **`Aprobada (con ADR)`** con enlace a `ADR-01` y `LICENSE` (sin alterar los estados abiertos de `DEC-01`–`DEC-10` y `DEC-12`–`DEC-14`).
  - [README.md](./README.md), [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md), [ARCHITECTURE.md](./ARCHITECTURE.md) y [ROADMAP.md](./ROADMAP.md): reconciliados para reflejar la adopción de `Apache-2.0` en `LICENSE`, preservando ausencia de stack aprobado, ausencia de software funcional, alcance MVP confirmado y controles de seguridad de GitHub a cargo manual del propietario.
- **Note**
  - Decisión de gobernanza y documentación únicamente (sin código funcional ni dependencias instaladas). No se creó archivo `NOTICE` por no existir aún código ni avisos de terceros aplicables. Cambios locales pendientes de revisión y commit/push por el propietario.

### Fase F1 → F2 — Respaldo Git verificado, cierre formal de F1, inicio formal de F2 y `ADR-01` propuesto (`2026-12-04`)
- **Added**
  - [docs/decisions/ADR-01-software-license.md](./docs/decisions/ADR-01-software-license.md): primer ADR de F2 en estado **`Propuesto`** dedicado a `DEC-11` (licencia del software SANVIA), comparando `Apache-2.0`, `MIT` y `AGPL-3.0` con verificación actualizada de licencias y separación código/datos/documentos/servicios (`DEC-11` permanece abierta y sin archivo `LICENSE`).
- **Changed**
  - **Respaldo Git verificado:** Línea base documental F0–F1 (`18` archivos) confirmada en `origin/main` mediante commit `280b2764604ba9ea796a68f9b292beef9bcff152` (`docs: preserve SANVIA F0-F1 baseline and research`), excluyendo `docs/research/source-samples/renipress-dcat-metadata.xml` vía `.gitignore`.
  - [ROADMAP.md](./ROADMAP.md), [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md), [README.md](./README.md), [ARCHITECTURE.md](./ARCHITECTURE.md) y [docs/decisions/decision-register.md](./docs/decisions/decision-register.md): registrados el **cierre formal de F1** (preservando el veredicto histórico `VIABLE CON CONDICIONES` y todos los bloqueos de F3–F6), el **inicio formal de F2** con `ADR-01` (`Propuesto`) y el estado real de seguridad en GitHub (`main` `protected: false`; *Secret Scanning* y *Push Protection* pendientes de activación manual).
- **Note**
  - No se aprobó ninguna licencia, no se creó `LICENSE`, no se aprobó ningún stack tecnológico y no se implementó código funcional.

### Transición F1 → F2 — Exclusión de muestra XML condicionada previa al respaldo Git (`2026-12-04`)
- **Changed**
  - [.gitignore](./.gitignore): añadida regla específica para excluir `docs/research/source-samples/renipress-dcat-metadata.xml` del respaldo público en Git (conservando la copia local sin eliminarla y sin ignorar el resto de `source-samples/`).
  - [docs/research/source-samples/README.md](./docs/research/source-samples/README.md), [docs/research/source-inventory.md](./docs/research/source-inventory.md), [docs/research/feasibility-report.md](./docs/research/feasibility-report.md) y [docs/research/legal-research.md](./docs/research/legal-research.md): sustituidos los enlaces relativos al archivo XML excluido por enlaces directos a la ficha oficial verificada en PNDA, aclarando que la copia local queda fuera del respaldo público por redistribución pendiente de autorización.

### Transición F1 → F2 — Conciliación documental posterior a `F1-COHERENCIA` (`2026-12-03`, respaldo Git aún pendiente del propietario)
- **Changed**
  - [docs/decisions/decision-register.md](./docs/decisions/decision-register.md): registrado el diferimiento expreso de **`DEC-11`** al **primer ADR de F2** por decisión del propietario (manteniendo `DEC-11` abierta, sin licencia seleccionada ni archivo `LICENSE` y conservando intacto el insumo técnico de `F1-02`); registrado el alcance inicial confirmado de F2.
  - [README.md](./README.md), [ROADMAP.md](./ROADMAP.md), [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md) y [ARCHITECTURE.md](./ARCHITECTURE.md): conciliados para reflejar **`DEC-11`** diferida al primer ADR de F2 y el **alcance inicial confirmado de F2** (`INCLUIR` directorio de establecimientos y biblioteca normativa con metadatos y enlaces oficiales; `POSPONER` orientación sobre mordeduras/profilaxis antirrábica y OCR masivo; `NO IMPLEMENTAR por ahora` integraciones sin licencia o autorización verificada), preservando F1 sin cierre formal, F2 `PENDIENTE DE AUTORIZACIÓN` y cero stack/ADRs aprobados.
  - [docs/audits/BLOCK-00-repository-audit.md](./docs/audits/BLOCK-00-repository-audit.md): sanitizadas todas las rutas absolutas locales que exponían el nombre de usuario del equipo mediante `[RUTA_LOCAL_REDACTADA]`, sin alterar hashes, comandos ni conclusiones técnicas.
- **Note**
  - No se realizó respaldo Git (`commit`/`push`), no se creó `LICENSE` ni ADRs, no se cerró formalmente F1 ni se inició F2.

### Fase F1 — Cierre administrativo y reconciliación documental (`2026-12-02`, pendiente de respaldo Git por el propietario)
- **Changed**
  - [docs/research/source-inventory.md](./docs/research/source-inventory.md): anonimizados dos datos de contacto públicos (correo nominal de la ficha PNDA de SUSALUD y número telefónico repetido citado como ejemplo de anomalía) preservando entidad, fuente y trazabilidad estadística.
  - [ROADMAP.md](./ROADMAP.md): actualizado el estado real de F0 (`Completada localmente`), F1 (`F1 SUPERADA CON CONDICIONES`, listando `INV-01` a `INV-05` y `F1-06`) y F2 (`PENDIENTE DE AUTORIZACIÓN`).
  - [README.md](./README.md) y [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md): actualizados con el estado de F1, veredicto de viabilidad (`VIABLE CON CONDICIONES`), enlaces a los seis entregables de investigación y aviso explícito de ausencia de producto funcional.
  - [ARCHITECTURE.md](./ARCHITECTURE.md): actualizada la línea base conceptual con los candidatos OSS evaluados en F1 (aún no aprobados) y las restricciones legales y de fuentes verificadas.
  - [docs/decisions/decision-register.md](./docs/decisions/decision-register.md): actualizados los estados de `DEC-01`–`DEC-14` con los insumos de F1, manteniendo todas las decisiones pendientes de ADR en F2 y `DEC-11` pendiente de decisión expresa del propietario.

### Fase F1 — Investigación y viabilidad (`2026-12-01` a `2026-12-02`, solo documentación e investigación)
- **Added**
  - `F1-06` (`2026-12-02`) — [docs/research/feasibility-report.md](./docs/research/feasibility-report.md): informe integral de viabilidad consolidando `INV-01` a `INV-05`, matriz de viabilidad en 12 áreas, propuesta de alcance MVP (`INCLUIR`/`POSPONER`/`NO DESARROLLAR`), análisis de 6 tipos de coste y condiciones para autorizar F2 (`F1 SUPERADA CON CONDICIONES`).
  - `F1-05` / `INV-05` (`2026-12-02`) — [docs/research/competitive-analysis.md](./docs/research/competitive-analysis.md): análisis del ecosistema peruano, desambiguación de *Convocatorias de Trabajo* (`convocatoriasdetrabajo.com`), 4 referentes internacionales (`NHS.uk`, `Healthdirect Australia`, `CNES`, `GOV.UK`) y soluciones OSS reutilizables (`Wagtail`, `django-simple-history`, `django-reversion`, `django-fsm-2`).
  - `F1-04` / `INV-03` (`2026-12-02`) — [docs/research/geospatial-research.md](./docs/research/geospatial-research.md): análisis empírico geoespacial de RENIPRESS (`483` clústeres duplicados, `20` desviaciones `>500 km`, confirmación `NORTE=Latitud`/`ESTE=Longitud`), límites oficiales IGN (`ODC-By`), políticas OSM/Nominatim, `PMTiles`, taxonomía de `7` estados de confianza y modelo conceptual de trazabilidad de `17` metadatos.
  - `F1-03` / `INV-02` (`2026-12-02`) — [docs/research/oss-evaluation.md](./docs/research/oss-evaluation.md): evaluación de `31` herramientas OSS en `10` categorías con versiones y licencias verificadas, `3` pruebas locales reversibles sin instalación (`pandas`, `Pydantic`, `SQLite FTS5`) y comparativa de `3` enfoques arquitectónicos.
  - `F1-02` / `INV-04` (`2026-12-02`) — [docs/research/legal-research.md](./docs/research/legal-research.md): investigación del marco jurídico peruano (`Ley 29733`/`D.S. 016-2024-JUS`, `TUO Ley 27806`/`D.S. 007-2024-JUS`, `D.L. 822`, `Ley 30096`, `Ley 26842`, `NTS 131-MINSA/2017`), licencias por fuente y evaluación comparativa de `DEC-11`.
  - `F1-01` / `INV-01` (`2026-12-01`) — [docs/research/source-inventory.md](./docs/research/source-inventory.md) y [docs/research/source-samples/README.md](./docs/research/source-samples/README.md) (junto con el resumen comparativo propio JSON `30-10` vs. `30-11-2026` de RENIPRESS y enlace oficial al metadato DCAT XML en PNDA, cuya copia local se excluyó del respaldo público el `2026-12-04`).

### Fase F0 — `BLOCK-00: Repository Audit & Project Initialization` (`2026-12-01`, pendiente de respaldo Git por el propietario)
- **Added**
  - [docs/audits/BLOCK-00-repository-audit.md](./docs/audits/BLOCK-00-repository-audit.md), [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md), [ROADMAP.md](./ROADMAP.md), [ARCHITECTURE.md](./ARCHITECTURE.md), [docs/decisions/decision-register.md](./docs/decisions/decision-register.md), [.gitignore](./.gitignore), [SECURITY.md](./SECURITY.md), [CONTRIBUTING.md](./CONTRIBUTING.md) y [CHANGELOG.md](./CHANGELOG.md).
- **Changed**
  - [README.md](./README.md): ampliado conservando el título original `# SANVIA`.
- **Preserved**
  - Historial previo en `main` (`2952dff` → `d48edbf`) y vínculo con `origin` conservados íntegramente.

---

## Historial inicial previo en `main` (verificado en auditoría)

- `d48edbf` (2026-12-01): `Rename project from 'salud-publica-platform' to 'SANVIA'` — actualización de `README.md` a `# SANVIA`.
- `2952dff` (2026-12-01): `Initial commit` — creación inicial de `README.md`.

---

# Arquitectura del MVP — SANVIA (Diseño Aprobado F2)

> **Estado arquitectónico actual:** **DISEÑO F2 FORMALMENTE APROBADO (`2026-12-06`, F2 CERRADA; F3 INICIADA/AUTORIZADA) — SIN CÓDIGO FUNCIONAL, SIN DEPENDENCIAS INSTALADAS, SIN BASE DE DATOS DESPLEGADA NI SERVICIOS OPERATIVOS TODAVÍA.**
> - **Licencia aprobada (`DEC-11`):** **`Apache-2.0`** ([ADR-01](./docs/decisions/ADR-01-software-license.md), [LICENSE](./LICENSE)).
> - **ADRs técnicos en estado `Aprobado` (`10`, `2026-12-06`):** [ADR-02](./docs/decisions/ADR-02-backend-framework.md) (`DEC-01`), [ADR-03](./docs/decisions/ADR-03-database-engine.md) (`DEC-03`), [ADR-04](./docs/decisions/ADR-04-geospatial-and-territorial-limits.md) (`DEC-07`, IGN diferido), [ADR-05](./docs/decisions/ADR-05-search-strategy.md) (`DEC-09`), [ADR-06](./docs/decisions/ADR-06-data-model-and-traceability.md) (`DEC-10`), [ADR-07](./docs/decisions/ADR-07-frontend-architecture.md) (`DEC-02`, Paquete 1 + `#4DC6E2`), [ADR-08](./docs/decisions/ADR-08-deployment-and-zero-budget-hosting.md) (`DEC-04`, Paquete 1 / `Topología A`), [ADR-09](./docs/decisions/ADR-09-data-acquisition-and-update-strategy.md) (`DEC-05`/`DEC-14`), [ADR-10](./docs/decisions/ADR-10-cartography-and-map-rendering.md) (`DEC-08`, `MapLibre GL JS + PMTiles` `<25 MiB` + Lista) y [ADR-11](./docs/decisions/ADR-11-publication-retention-and-traceability.md) (`DEC-12`/`DEC-13`, Opción 1 `SUSTITUIDO`).
> - **Documentación detallada de diseño F2 (`Aprobado`):** [Informe Integral de Diseño F2](./docs/architecture/f2-design-report.md) | [Modelo de Datos](./docs/architecture/data-model.md) | [Modelo de Seguridad y Privacidad](./docs/architecture/security-privacy-model.md) | [UX/UI y Contratos API](./docs/architecture/ux-ui-and-api-contracts.md) | [Evaluación de Despliegue US\$0](./docs/architecture/deployment-and-hosting-evaluation.md) | [Política de Publicación y Conservación](./docs/architecture/publication-and-retention-policy.md) | [Sistema de Diseño SANVIA (`#4DC6E2`)](./docs/design-system/sanvia-design-system.md) | [Paquete de Decisión](./docs/decisions/owner-decision-brief.md).

---

## 1. Estado real verificado y alcance confirmado del MVP

Comprobado directamente en el repositorio local y remoto (`main` = `origin/main` @ `f503276`, verificado en `F2-DECISION-GATE` el `2026-12-06`):
- **Código ejecutable e integraciones:** `0` archivos de código funcional, `0` manifiestos de dependencias, `0` migraciones y `0` servicios externos conectados.
- **Alcance estricto del MVP (confirmado por el propietario):**

| Componente | Decisión confirmada |
| :--- | :--- |
| Directorio de establecimientos sanitarios | **INCLUIR** |
| Biblioteca normativa con metadatos y enlaces oficiales | **INCLUIR** |
| Orientación sobre mordeduras y profilaxis antirrábica | **POSPONER** |
| OCR masivo | **POSPONER** |
| IA conversacional / RAG y fuentes sin licencia verificada (`GEOMINSA`, `GEOIDEP`, `REUNIS`, `DIGEMID`, `IMAGEN_1..3`) | **NO IMPLEMENTAR por ahora** |

---

## 2. Diagrama 1 — Contexto del sistema

```mermaid
flowchart LR
    Citizen["Ciudadanía (acceso anónimo, sin cuentas ni PII)"]
    Admin["Equipo curador / validador (acceso autenticado RBAC)"]
    SANVIA["SANVIA MVP (Directorio IPRESS + Biblioteca Normativa)"]
    RENIPRESS["PNDA / SUSALUD RENIPRESS (SRC-01, ODC-By)"]
    GOBPE["Gob.pe MINSA Normas (SRC-04, metadatos + enlaces)"]
    IGN["PNDA / IGN Límites (ODC-By, pendiente inspección local)"]
    EXT["Servicios Oficiales Externos (Línea 113, SIS, EsSalud, DIGEMID)"]

    Citizen -->|"Consulta pública (solo lectura)"| SANVIA
    Admin -->|"Revisión humana, aprobación y auditoría"| SANVIA
    RENIPRESS -->|"Snapshot CSV mensual + DCAT XML"| SANVIA
    GOBPE -->|"Metadatos HTML corteses (robots.txt)"| SANVIA
    IGN -.->|"Límites territoriales (compuerta F3/F4)"| SANVIA
    SANVIA -->|"Derivación y enlaces oficiales externos"| EXT
```

---

## 3. Diagrama 2 — Arquitectura de componentes (frontend desacoplado + backend monolito modular)

Siguiendo la directriz expresa del propietario (`DEC-02` / [ADR-07](./docs/decisions/ADR-07-frontend-architecture.md)), el **frontend ciudadano es una aplicación independiente** que consume únicamente la API REST `/api/v1/*`, mientras el **backend opera como monolito modular** con administración interna aislada (`Django Admin` si se aprueba `ADR-02`) y proceso batch de ingesta separado:

```mermaid
flowchart TD
    subgraph Frontend["Frontend Ciudadano Independiente (Aprobado Paquete 1: Vue 3 + TS + Vite + Tailwind CSS v4)"]
        UI["1. Presentación Ciudadana y Sistema de Diseño (solo lectura)"]
        MAP["Isla Cliente de Mapa Interactivo (MapLibre GL JS + PMTiles compacto)"]
    end

    subgraph Backend["Backend Monolito Modular (Aprobado: Django + DRF)"]
        API["2. API REST v1 (/api/v1/*) y Servicios de Aplicación"]
        ADM["3. Backoffice de Administración Aislado (RBAC)"]
        EST["4. Catálogo de Establecimientos"]
        DOC["5. Biblioteca Documental"]
        SRC["6. Registro de Fuentes"]
        QA["8. Calidad y Validación"]
        GEO["9. Geografía y Confianza"]
        AUD["10. Auditoría y Trazabilidad"]
        SEC["11. Seguridad y Permisos"]
    end

    subgraph Batch["Proceso Batch Aislado (CLI / Scheduler)"]
        ING["7. Ingesta y Conectores Independientes"]
    end

    DB[("PostgreSQL + PostGIS + FTS")]
    TILES[("Archivo Estático PMTiles Perú")]

    UI -->|"JSON REST /api/v1/*"| API
    UI --> MAP
    MAP -->|"HTTP Range"| TILES
    API --> EST
    API --> DOC
    API --> SRC
    API --> GEO
    ADM --> QA
    ADM --> EST
    ADM --> DOC
    ADM --> AUD
    ING --> SRC
    ING --> QA
    ING --> DB
    EST --> DB
    DOC --> DB
    GEO --> DB
    AUD --> DB
    SEC -.-> API
    SEC -.-> ADM
```

---

## 4. Diagrama 3 — Flujo de adquisición, calidad y validación humana

Los conectores **nunca** escriben ni publican directamente en el catálogo ciudadano:

```mermaid
flowchart LR
    S["Fuente Oficial Verificada (SRC-01 / SRC-04)"]
    C["Conector Independiente (HTTPX + BS4 / pandas)"]
    R["IngestionRun + Evidence (Hash SHA-256 + Capa Cruda)"]
    V["Validación Determinista (Pydantic + Reglas Espaciales y Clústeres)"]
    I["Cola ValidationIssue (Anomalías, Clústeres, Vigencias)"]
    H["Revisión Humana (Review + AuditEvent)"]
    P["Catálogo Ciudadano Publicado (Solo ACTIVO / PUBLICADO)"]

    S --> C
    C --> R
    R --> V
    V -->|"Incidencias críticas / normas nuevas"| I
    I --> H
    H -->|"Aprobado"| P
    V -->|"Lote sin bloqueos críticos (sujeto a aprobación)"| H
```

---

## 5. Diagrama 4 — Resumen del modelo de entidades

*(Especificación completa de las 17 entidades y reglas en [docs/architecture/data-model.md](./docs/architecture/data-model.md) y [ADR-06](./docs/decisions/ADR-06-data-model-and-traceability.md)).*

```mermaid
erDiagram
    Source ||--o{ SourceResource : "expone"
    SourceResource ||--o{ IngestionRun : "ejecuta"
    IngestionRun ||--o{ Evidence : "produce"
    Organization ||--o{ Establishment : "administra"
    EstablishmentType ||--o{ Establishment : "clasifica"
    AdministrativeArea ||--o{ Address : "ubica"
    Establishment ||--o{ Address : "tiene"
    Establishment ||--o{ GeographicLocation : "tiene"
    Organization ||--o{ Document : "emite"
    Document ||--o{ DocumentVersion : "versiona"
    DocumentVersion ||--o{ DocumentSource : "enlaza"
    Document ||--o{ NormativeRelationship : "relaciona"
    IngestionRun ||--o{ ValidationIssue : "detecta"
    ValidationIssue ||--o{ Review : "resuelve"
    Review ||--o{ AuditEvent : "audita"
```

---

## 6. Diagrama 5 — Despliegue conceptual (mismo dominio vía proxy inverso, presupuesto US\$0)

```mermaid
flowchart TB
    Browser["Navegador Ciudadano / Móvil (HTTPS)"]
    AdminUser["Curador / Administrador (HTTPS + 2FA)"]

    subgraph Hosting["Entorno Aprobado Paquete 1 / Topología A bajo Mismo Dominio (ADR-08, sin desplegar todavía)"]
        Proxy["Cloudflare Workers Proxy TLS + Cabeceras CSP/HSTS + Rate Limit"]
        Front["Frontend Ciudadano Estático (Cloudflare Pages: Vue 3 + TS + Vite + Tailwind v4)"]
        App["Backend API REST /api/v1/* + Admin Aislado /admin/* (Render Free Web)"]
        Cron["Planificador Periódico (GitHub Actions / Cron)"]
        Static["Almacenamiento Estático (Fuentes Inter + PMTiles compacto <25 MiB con HTTP Range)"]
        PG[("Neon Free: PostgreSQL + PostGIS + FTS")]
        Backup[("Respaldos Cifrados Periódicos pg_dump")]
    end

    Browser --> Proxy
    AdminUser --> Proxy
    Proxy -->|"/*"| Front
    Proxy -->|"/api/v1/* y /admin/*"| App
    Proxy -->|"/tiles/* y assets"| Static
    Front -->|"SSR interno /api/v1/*"| App
    App --> PG
    Cron --> PG
    PG --> Backup
```

> **Advertencia de realismo presupuestal ([ADR-08](./docs/decisions/ADR-08-deployment-and-zero-budget-hosting.md) / [deployment-and-hosting-evaluation.md](./docs/architecture/deployment-and-hosting-evaluation.md), `Aprobado` bajo Paquete 1 — sin desplegar todavía):** Software libre (US\$0 en licencias) **no** equivale a alojamiento gratuito ilimitado. El **Paquete 1 (`Topología A`, estrictamente US\$0 sin tarjeta)** aprobado el `2026-12-06` opera bajo restricciones reales documentadas: arranques en frío de `~50–60 s` en `Render Free`, límite de `25 MiB` por archivo en `Cloudflare Pages` (que requiere `PMTiles` compacto y vista Lista accesible), `10 ms` CPU en `Cloudflare Workers` y `1 GB` / `100 CU-h/mes` en `Neon Free`. La migración futura a `Topología B` queda documentada como contingencia si se superan estos umbrales.

---

## 7. Stack arquitectónico aprobado (`2026-12-06`, sin dependencias instaladas todavía)

| Capa / Función | Decisión aprobada (`Aprobado`) | Alternativa evaluada / contingencia | Decisión (`decision-register.md`) |
| :--- | :--- | :--- | :---: |
| **Backend y backoffice** | Monolito modular **`Django` + `DRF`** (API REST + Admin aislado) | `FastAPI` + `SQLAlchemy` + `Alembic` | `DEC-01` ([ADR-02](./docs/decisions/ADR-02-backend-framework.md)) |
| **Frontend ciudadano, estilos y color** | **Paquete 1:** **`Vue 3 + TypeScript + Vite + Tailwind CSS v4`** + color principal **`#4DC6E2`** | `Nuxt 4` SSR (ruta evolutiva futura en `Topología B`) | `DEC-02` ([ADR-07](./docs/decisions/ADR-07-frontend-architecture.md)) |
| **Base de datos** | **`PostgreSQL` + `PostGIS`** (+ `SQLite` dev/tests locales Windows) | `PostgreSQL` sin `PostGIS` | `DEC-03` ([ADR-03](./docs/decisions/ADR-03-database-engine.md)) |
| **Despliegue US\$0** | **Paquete 1 (`Topología A`, sin tarjeta):** `Cloudflare Pages/Workers` + `Render Free Web` + `Neon Free PostGIS` + `GitHub Actions` *(sin desplegar)* | `Topología B` (VPS Linux `Cat. 4` o micro-VPS ~US\$4–6/mes) | `DEC-04` ([ADR-08](./docs/decisions/ADR-08-deployment-and-zero-budget-hosting.md)) |
| **Adquisición y actualización** | **`HTTPX` + `BeautifulSoup4` + `Pydantic` + `pandas` + `pytest`** + `Cron`/`Task Scheduler`/`GitHub Actions` | `Requests`; `Scrapy`/`Playwright`/`Celery`/`APScheduler` descartados en MVP | `DEC-05`, `DEC-14` ([ADR-09](./docs/decisions/ADR-09-data-acquisition-and-update-strategy.md)) |
| **Procesamiento / OCR** | **`POSPUESTO`** (`pypdf`+`pdfplumber` solo si aplica; `PyMuPDF` prohibido) | `Tesseract` sujeto a benchmark y revisión legal futura | `DEC-06` *(pospuesta)* |
| **Georreferenciación** | **`7` estados de confianza** + reglas anti-clúster + `QGIS` offline *(descarga IGN **diferida**)* | Sin geocodificación masiva automática | `DEC-07` ([ADR-04](./docs/decisions/ADR-04-geospatial-and-territorial-limits.md)) |
| **Mapas y cartografía** | **`MapLibre GL JS` + `PMTiles` compacto (`<25 MiB`)** + **vista Lista obligatoria** (`ODbL` con atribución; sin `tile.openstreetmap.org`) | `Leaflet` + `protomaps-leaflet` + `PMTiles` (contingencia sin WebGL) | `DEC-08` ([ADR-10](./docs/decisions/ADR-10-cartography-and-map-rendering.md)) |
| **Búsqueda** | **`PostgreSQL FTS` (`spanish` + `unaccent`) + `pg_trgm`** | `Meilisearch` solo si FTS resultara insuficiente | `DEC-09` ([ADR-05](./docs/decisions/ADR-05-search-strategy.md)) |
| **Modelo, publicación y retención** | **`17` entidades** en 3 capas + 4 dimensiones de estado + ciclo 9 etapas + **`AuditEvent` *append-only*** + **Opción 1 `SUSTITUIDO`** (`include_superseded=true` / `NormativeRelationship`, `DOCUMENTO SUSTITUIDO — NO VIGENTE`, sucesora, `noindex`) | Metadatos + enlaces sin redistribuir PDFs | `DEC-10`, `DEC-12`, `DEC-13` ([ADR-06](./docs/decisions/ADR-06-data-model-and-traceability.md), [ADR-11](./docs/decisions/ADR-11-publication-retention-and-traceability.md)) |
| **Licencia del software** | **`Apache-2.0` (`APROBADA`)** | `MIT`, `AGPL-3.0` (no seleccionadas) | `DEC-11` ([ADR-01](./docs/decisions/ADR-01-software-license.md)) |

---

## 8. Restricciones permanentes legales, sanitarias y de privacidad

Ver detalle completo en [docs/architecture/security-privacy-model.md](./docs/architecture/security-privacy-model.md) y [docs/research/legal-research.md](./docs/research/legal-research.md):
1. **Privacidad (`Ley N.° 29733` / `D.S. N.° 016-2024-JUS`):** Cero cuentas ciudadanas, cero historiales clínicos, cero almacenamiento de consultas/GPS del usuario.
2. **Fuentes y derechos (`D.L. N.° 822` / `Ley N.° 30096`):** Solo fuentes con base verificada (`SRC-01` `ODC-By`, `SRC-04` metadatos + enlaces respetando `robots.txt`); excluidas `GEOMINSA`/`GEOIDEP`/`REUNIS`/`DIGEMID`/`IMAGEN_1..3` y redistribución de PDFs no autorizados.
3. **Integridad geográfica:** Prohibido publicar pines de coordenadas dudosas o clústeres multi-UBIGEO y prohibido usar centroides distritales como coordenadas de IPRESS.
4. **Límites no clínicos:** Cero diagnóstico, prescripción o triaje; piloto antirrábico pospuesto y sujeto a validación sanitaria y legal antes de cualquier publicación futura.

---

# Paquete Ejecutivo de Decisiones F2 para el Propietario — SANVIA

- **Identificador de trabajo:** `F2-DECISION-GATE` *(**resolución formalizada el `2026-12-06`**)*
- **Fecha:** `2026-12-06`
- **Estado de fases:** **F0** completada y respaldada (`280b276`) | **F1** cerrada formalmente y respaldada (`f503276`) | **F2** **`Cerrada formalmente (2026-12-06)`** | **F3** **`Iniciada / Autorizada (2026-12-06 — sin código, dependencias ni despliegue todavía)`**
- **Base respaldada en GitHub previa a este cierre (`origin/main`):** `f503276af9af6de88bc7370d61dbeac57cd16bca` (`license: Apache-2.0` detectada; `protected: False`)
- **Auditoría técnica detallada:** [docs/audits/F2-DECISION-REVIEW.md](../audits/F2-DECISION-REVIEW.md)

> **Resolución del propietario formalizada el `2026-12-06`:** El propietario aprobó **`ADR-02` a `ADR-11`** bajo **Paquete 1** (`Vue 3 + TypeScript + Vite + Tailwind CSS v4` + `Cloudflare Pages/Workers` + `Render Free Web` + `Neon Free PostGIS` + `GitHub Actions`), **color principal `#4DC6E2`** (reemplazando `#0F5C6E`), **Opción 1 para `SUSTITUIDO`** (`ADR-11`), **MapLibre GL JS + PMTiles compacto `<25 MiB` + vista Lista** (`ADR-10`), **cierre de F2 e inicio autorizado de F3**. Siguen **pendientes/diferidos**: configuración manual de seguridad en GitHub, descarga de `DISTRITOS_LIMITES.zip` (IGN), `DEC-06` (OCR masivo) y orientación rabia/mordeduras. **No existe aún aplicación funcional, BD desplegada ni servicios operativos.**

---

## 1. Resumen ejecutivo: qué decide cada compuerta (sin obligar a aprobar todo a la vez)

| Compuerta de avance | ADRs requeridos | ¿Por qué se agrupan aquí? |
| :--- | :--- | :--- |
| **Nivel 1 — Bloqueantes para iniciar F3** *(Adquisición y procesamiento)* | **`ADR-02`** (Backend), **`ADR-03`** (BD), **`ADR-06`** (Modelo de datos), **`ADR-09`** (Conectores/actualización), **`ADR-11`** (Publicación/conservación + regla `SUSTITUIDO`) | Definen el repositorio backend, esquema de BD, interfaz `SourceConnector`, staging y garantías de auditoría antes de escribir una sola línea en F3. |
| **Nivel 2 — Necesarias antes de implementar F4 / F5** *(Directorio y Biblioteca)* | **`ADR-04`** (Geografía y compuerta IGN), **`ADR-05`** (Búsqueda textual), **`ADR-10`** (Cartografía cliente + `PMTiles`) | Definen las reglas espaciales, índices `FTS`/`pg_trgm` y cliente de mapa. *(Pueden aprobarse hoy junto al Nivel 1 o inmediatamente antes de abrir F4/F5 sin bloquear F3.)* |
| **Nivel 3 — Paquete acoplado de experiencia y despliegue** *(Aprobado en Paquete 1 el `2026-12-06`)* | **`ADR-07`** (Frontend `Vue 3 + TS + Vite + Tailwind v4` + color principal `#4DC6E2`), **`ADR-08`** (Hosting `Topología A` US\$0 sin tarjeta) | Aprobadas en conjunto con `ADR-10` (`MapLibre GL JS + PMTiles` `<25 MiB` + vista Lista) respetando límites de `Cloudflare Pages`/`Workers` y `Render Free`. |
| **Pospuesta fuera del MVP** | `DEC-06` (OCR masivo) y orientación rabia/mordeduras | Ya pospuestas por decisión expresa del propietario. |

---

## 2. Paquetes tecnológicos coherentes recomendados (Frontend + Cartografía + Hosting)

Para evitar incompatibilidades reales (límite `25 MiB` por archivo en `Cloudflare Pages` y `10 ms` CPU en `Cloudflare Workers`), el propietario debe elegir **un paquete completo** para el Grupo C (`ADR-07` + `ADR-08`) + `ADR-10`:

### Paquete 1 — Arranque y piloto estrictamente US\$0 sin tarjeta *(APROBADO por el propietario el `2026-12-06`)*

- **Núcleo compartido:** `Django + DRF` (`ADR-02`) + `PostgreSQL/PostGIS` (`ADR-03`) + `PostgreSQL FTS/unaccent/pg_trgm` (`ADR-05`) + `17` entidades (`ADR-06`) + `HTTPX/BS4/Pydantic/pandas/pytest` + `GitHub Actions`/`Cron` (`ADR-09`) + `7` estados geográficos (`ADR-04`, IGN diferido) + ciclo 9 etapas + Opción 1 `SUSTITUIDO` (`ADR-11`).
- **Frontend (`ADR-07`):** **`Vue 3 + TypeScript + Vite + Tailwind CSS v4`** + Sistema de Diseño SANVIA (**color principal aprobado `#4DC6E2`** con tinta oscura `#121212` `9.36:1` y derivado accesible `#0E6B82` `6.10:1` para enlaces/foco, `WCAG 2.2 AA`).
- **Cartografía (`ADR-10`):** **`MapLibre GL JS + PMTiles`** en isla cliente con degradación automática a vista Lista (extracto compacto `<25 MiB` durante piloto sin tarjeta).
- **Alojamiento (`ADR-08`):** **`Topología A` (`Cat. 3`, US\$0 sin tarjeta)** — `Cloudflare Pages/Workers` (mismo dominio) + `Render Free Web` + `Neon Free PostGIS` + `GitHub Actions`.
- **Consecuencias reales (sin costes ocultos):**
  - Coste real **US\$0 sin tarjeta** y sin cobros automáticos por exceso.
  - Arranque en frío de `~50–60 s` en `Render Free` tras 15 min de inactividad (aceptable en piloto, no en tráfico alto).
  - Mapa inicial con detalle acotado (`<25 MiB`) y menor SEO nativo en fichas dinámicas si se usa SPA pura.
  - **Ruta limpia de evolución:** al compartir componentes `Vue 3 + TS + Tailwind v4` y `pg_dump` estándar, se puede migrar a Paquete 2 sin reescribir la aplicación.

### Paquete 2 — Producción ciudadana estable *(Recomendado al pasar de piloto a uso público continuo)*

- **Núcleo compartido:** idéntico al Paquete 1 (`ADR-02`, `03`, `04`, `05`, `06`, `09`, `11`).
- **Frontend (`ADR-07`):** **`Nuxt 4 + Vue 3 + TypeScript + Tailwind CSS v4`** en modo **híbrido SSR/cliente** (SEO completo para las `27,101` fichas IPRESS y biblioteca normativa).
- **Cartografía (`ADR-10`):** **`MapLibre GL JS + peru.pmtiles` completo (`80–250 MiB`)** servido con `HTTP 206 Range`.
- **Alojamiento (`ADR-08`):** **`Topología B`** — VPS Linux único (`Nginx`/`Caddy` bajo mismo dominio): `Oracle Cloud Always Free` (`Cat. 4`, **exige tarjeta + verificación telefónica** y conlleva riesgo de reclamación por inactividad) o micro-VPS Linux (~US\$4–6/mes). *(Alternativa intermedia: `Topología A` + `Cloudflare R2` `Cat. 4` con tarjeta solo para `peru.pmtiles`.)*
- **Consecuencias reales:** elimina *cold starts* de 60 s, habilita SSR completo y `peru.pmtiles` detallado, pero **exige tarjeta (`Cat. 4`) o presupuesto mensual futuro** (por lo que **no** se impone como requisito para iniciar F3).

### Variante compatible con ambos paquetes (compatibilidad extrema sin WebGL)

- Sustituir únicamente `MapLibre GL JS` por **`Leaflet + protomaps-leaflet`** en `ADR-10`: utiliza exactamente el mismo archivo `peru.pmtiles`, reduce el bundle JS (~60–80 KB vs. ~220 KB) y funciona en teléfonos muy antiguos sin WebGL.

---

## 3. Matriz consolidada de decisiones (`ADR-02` a `ADR-11`)

*(Licencias y versiones reconfirmadas en fuentes primarias el `2026-12-06`. **`ADR-02`–`ADR-11` formalmente APROBADOS por el propietario el `2026-12-06`**; `0` dependencias instaladas y `0` código implementado todavía.)*

| ID / DEC | Problema que resuelve | Alternativa aprobada (`2026-12-06`) | Alternativas no seleccionadas | Evidencia principal | Licencias | Coste | Riesgos | Dependencias | Impacto si se pospone | Compuerta | Recomendación del agente | Estado formal (`2026-12-06`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| **[ADR-02](./ADR-02-backend-framework.md)** (`DEC-01`) | Framework backend, API REST y backoffice de curaduría | Monolito modular **`Django 6.1.4 + DRF 3.18.3`** (`/api/v1/*` + `/admin/*` aislado) | `FastAPI + SQLAlchemy + Alembic`, `Directus` (no-OSI), `CKAN` (`AGPL-3.0`) | `F1-03`, `F1-05`, PyPI `2026-12-06`, comparativa 14 criterios | `BSD-3-Clause` (compat. `Apache-2.0`) | US\$0 lic. (~100–200 MB RAM) | `GDAL`/`GeoDjango` en Windows | `ADR-03`, `06`, `07`, `08`, `09` | Bloqueaba F3 | **Núcleo F3** | Aprobar `Django + DRF` | **`APROBADO`** (`2026-12-06`) |
| **[ADR-03](./ADR-03-database-engine.md)** (`DEC-03`) | Persistencia relacional, `JSONB` y operaciones espaciales | **`PostgreSQL + PostGIS`** (`psycopg 3.3.9`) + `SQLite` solo tests no espaciales en Windows | `PostgreSQL` sin `PostGIS`; `SQLite + SpatiaLite` en producción | `F1-03`, `F1-04`, PyPI `2026-12-06`, soporte en `Neon Free` | `PostgreSQL` + `GPL-2.0` servidor + `LGPL-3.0` driver | US\$0 lic.; <500 MB (`Neon Free` `1 GB`) | Paridad `SQLite` vs. `PostGIS`; límite `100 CU-h` | `ADR-04`, `05`, `06`, `08` | Bloqueaba F3 | **Núcleo F3** | Aprobar `PostgreSQL + PostGIS` | **`APROBADO`** (`2026-12-06`) |
| **[ADR-04](./ADR-04-geospatial-and-territorial-limits.md)** (`DEC-07`) | Anomalías espaciales RENIPRESS y límites territoriales | **`7` estados de confianza**, `is_mappable`, anti-clúster, `QGIS` offline; **IGN diferido** | Geocodificación masiva `Nominatim`/`Photon`; omitir capa espacial | `INV-03` (`25.71%` sin coord., `483` clústeres, `20` `>500 km`) | `ODC-By` (RENIPRESS/IGN); `QGIS` `GPL-2.0` offline | US\$0 (esfuerzo en `193` IPRESS públicas) | `25.71%` sin pin inicial; cobertura `2026` IGN sin validar | `ADR-03`, `06`, `10`, compuerta IGN | Bloqueaba F4 | **Pre-F4** | Aprobar reglas `DEC-07` | **`APROBADO`** (`2026-12-06`; IGN **diferido**) |
| **[ADR-05](./ADR-05-search-strategy.md)** (`DEC-09`) | Búsqueda textual en español tolerante a tildes/typos | **`PostgreSQL FTS` (`spanish` + `unaccent`) + `pg_trgm`** (`GIN`/`B-tree`) | `Meilisearch` (contingencia), `OpenSearch`, `Elasticsearch` (`AGPL`/`SSPL`) | `F1-03` (`SQLite FTS5` `0.27 ms`), <50k registros MVP | `PostgreSQL License` | US\$0 y **0 MB RAM extra** | Menos sinónimos automáticos que `Meilisearch` | `ADR-03`, `06` | Bloqueaba F4/F5 | **Pre-F4/F5** | Aprobar `PostgreSQL FTS + pg_trgm` | **`APROBADO`** (`2026-12-06`) |
| **[ADR-06](./ADR-06-data-model-and-traceability.md)** (`DEC-10`) | Separación crudo/validado y linaje auditable | **`17` entidades en 3 capas** + 4 dimensiones de estado + `AuditEvent` *append-only* | Modelo plano con *upsert* destructivo; Event Sourcing puro | `F1-01` (`317` cambios/mes), `F1-04`, [data-model.md](../architecture/data-model.md) | Código `Apache-2.0`; aux. `BSD-3`/`MIT` | US\$0 | Mayor disciplina de migraciones y JOINs | `ADR-02`, `03`, `04`, `11` | Bloqueaba F3 | **Núcleo F3** | Aprobar modelo de 17 entidades | **`APROBADO`** (`2026-12-06`) |
| **[ADR-07](./ADR-07-frontend-architecture.md)** (`DEC-02`) | Frontend ciudadano desacoplado, estilos y paleta | **Paquete 1: `Vue 3 + TS + Vite + Tailwind v4`** + color principal **`#4DC6E2`** | `Nuxt 4` SSR (ruta futura Paquete 2); `Django Templates + HTMX`; `React 19`; `#0F5C6E` | npm `2026-12-06`, `docs/design-system/` (WCAG 2.2 AA verificado) | `MIT` / `Apache-2.0` | US\$0 (`0 MB` srv estático) | Menor SEO inicial en SPA pura | `ADR-02`, **`ADR-08`**, `ADR-10` | Bloqueaba F6 | **Paquete 1** | Aprobar Paquete 1 | **`APROBADO`** (`2026-12-06` — Paquete 1 + `#4DC6E2`) |
| **[ADR-08](./ADR-08-deployment-and-zero-budget-hosting.md)** (`DEC-04`) | Despliegue real con presupuesto inicial US\$0 | **Paquete 1 / `Topología A`**: `CF Pages/Workers` + `Render Free Web` + `Neon Free PostGIS` + `GH Actions` | `Topología B` (ruta futura); `Render Free Postgres` (30d); `PythonAnywhere`; `Koyeb` | Planes verificados `2026-12-05`, [deployment-and-hosting-evaluation.md](../architecture/deployment-and-hosting-evaluation.md) | Servicios externos (app portable `Apache-2.0`) | US\$0 sin tarjeta | *Cold starts* ~`50–60 s`, tope `25 MiB` Pages, `10 ms` CPU Workers, `1 GB`/`100 CU-h` Neon | `ADR-02`, `03`, **`ADR-07`**, `09`, **`ADR-10`** | Bloqueaba F9 | **Paquete 1** | Aprobar `Topología A` piloto | **`APROBADO`** (`2026-12-06` — sin desplegar todavía) |
| **[ADR-09](./ADR-09-data-acquisition-and-update-strategy.md)** (`DEC-05` / `DEC-14`) | Conectores de fuentes y estrategia de actualización | **`HTTPX + BS4 + Pydantic + pandas + pytest`** (`SourceConnector`) + **`Cron`/`Task Scheduler`/`GH Actions`** + `SHA-256` | `Scrapy`, `Playwright`, `Celery`, `RQ`, `APScheduler` | PyPI `2026-12-06`, PNDA `ODC-By`, `gob.pe/robots.txt` | `BSD-3` / `MIT` | US\$0 (sin Redis ni workers 24/7) | Cambios de esquema/HTML en RENIPRESS o `Gob.pe` | `ADR-06`, `08`, `11` | Bloqueaba F3 | **Núcleo F3** | Aprobar stack ligero `SourceConnector` | **`APROBADO`** (`2026-12-06`) |
| **[ADR-10](./ADR-10-cartography-and-map-rendering.md)** (`DEC-08`) | Renderizado de mapa sin `tile.openstreetmap.org` ni APIs pagas | **`MapLibre GL JS 6.21.0 + PMTiles 4.5.0`** compacto (`<25 MiB`) + **vista Lista obligatoria** | `Leaflet + protomaps-leaflet` (contingencia); `tile.openstreetmap.org` (prohibido) | npm `2026-12-06`, políticas OSM HTTP 200 | `BSD-3` + datos OSM `ODbL` | US\$0 lic.; `PMTiles` `<25 MiB` en Pages | Equipos sin WebGL; detalle limitado por `25 MiB` | `ADR-04`, `07`, **`ADR-08`** | Bloqueaba F4/F6 | **Pre-F4/F6** | Aprobar `MapLibre GL JS + PMTiles` | **`APROBADO`** (`2026-12-06`) |
| **[ADR-11](./ADR-11-publication-retention-and-traceability.md)** (`DEC-12` / `DEC-13`) | Ciclo editorial, conservación legal y retirada | **Ciclo 9 etapas**, 4 dimensiones, `AuditEvent` *append-only*, metadatos+enlaces, retirada `<15 min` + **Opción 1 `SUSTITUIDO`** | Auto-publicación; redistribución PDFs (`D.L. 822`); Opciones 2 y 3 `SUSTITUIDO` | `F1-01`, `F1-02`, PyPI `2026-12-06`, [publication-and-retention-policy.md](../architecture/publication-and-retention-policy.md) | Código `Apache-2.0`; aux. `BSD-3`/`MIT` | US\$0 lic. (tiempo editorial humano) | Cuello de botella editorial humano | `ADR-02`, `06`, `09` | Bloqueaba F3 | **Núcleo F3** | Aprobar `ADR-11` + Opción 1 | **`APROBADO`** (`2026-12-06` — con Opción 1) |

---

## 4. Decisión funcional formalizada: visibilidad de documentos `SUSTITUIDO` (`ADR-11`)

Estado actual: **`Opción 1 APROBADA por el propietario el 2026-12-06`** en [ADR-11](./ADR-11-publication-retention-and-traceability.md).

| Opción | Comportamiento en `/api/v1/documents` | Ventajas / Riesgos | Estado |
| :--- | :--- | :--- | :---: |
| **Opción 1 — Ocultos por defecto + acceso histórico explícito** | El listado por defecto devuelve **solo `PUBLICADO`**. Los registros `SUSTITUIDO` se consultan únicamente con filtro explícito `include_superseded=true` o por enlace desde `NormativeRelationship` de la norma vigente, con advertencia prominente **`DOCUMENTO SUSTITUIDO — NO VIGENTE`**, enlace directo a la sucesora y `noindex`, conservando versiones, relaciones y auditoría. | Máxima seguridad sanitaria en búsquedas ordinarias **y** trazabilidad histórica transparente sin enlaces rotos (`404`). | **`APROBADA`** (`2026-12-06`) |
| **Opción 2 — Ocultos permanentemente en API pública** | Solo `PUBLICADO` es accesible; cualquier `SUSTITUIDO` devuelve `404` al ciudadano. | Rompe enlaces históricos citados e impide verificar derogaciones. | No seleccionada |
| **Opción 3 — Visibles por defecto en búsquedas** | Aparecen mezclados con normas vigentes. | Alto riesgo de confusión ciudadana. | Descartada |

---

## 5. Registro de resoluciones del propietario (`2026-12-06`) y pendientes vigentes

1. **Aprobado (`2026-12-06`):** Núcleo F3 (`ADR-02`, `03`, `06`, `09`, `11`), Opción 1 para `SUSTITUIDO`, geografía/búsqueda (`ADR-04`, `05`), cartografía `MapLibre GL JS + PMTiles` compacto + Lista (`ADR-10`), Paquete 1 Frontend/Hosting (`ADR-07`, `08`), color principal `#4DC6E2`, cierre formal de F2 e inicio autorizado de F3.
2. **Pendiente / Diferido (sigue bloqueado hasta acción independiente):**
   - **GitHub manual (PENDIENTE):** protección de rama `main`, *Secret Scanning* y *Push Protection* a cargo del propietario.
   - **IGN `DISTRITOS_LIMITES.zip` (DIFERIDO):** descarga e inspección bloqueadas/diferidas; no descargar ni incorporar.
   - **Alcance post-MVP (POSPUESTO):** `DEC-06` (OCR masivo) y orientación sobre mordeduras/rabia.
   - **No autorizado por el inicio de F3:** desplegar servicios en nube, crear cuentas externas, asumir costes o descargar datos no autorizados.

---

# Auditoría Técnica y Estratégica de Decisiones F2 — SANVIA (`F2-DECISION-GATE`)

- **Identificador de trabajo:** `F2-DECISION-GATE`
- **Fase:** F2 — Arquitectura y diseño funcional (**Cerrada formalmente el `2026-12-06`** tras resolución expresa del propietario) | **F3:** **Iniciada / Autorizada (`2026-12-06`, sin código, dependencias ni despliegue todavía)**
- **Fecha de verificación:** `2026-12-06`
- **Línea base remota previa al cierre:** `main` = `origin/main` = `f503276af9af6de88bc7370d61dbeac57cd16bca` (`41` archivos respaldados; GitHub detecta `license: Apache-2.0`; `protected: False`)
- **Nota de resolución (`2026-12-06`):** Tras esta auditoría técnica, el propietario aprobó expresamente **`ADR-02`–`ADR-11`** (núcleo F3, **Opción 1** para `SUSTITUIDO`, `ADR-04`/`05`, `MapLibre GL JS + PMTiles` compacto + vista Lista, **Paquete 1** `Vue 3 + TS + Vite + Tailwind CSS v4` + `Topología A` y color principal **`#4DC6E2`**), difirió la descarga de `DISTRITOS_LIMITES.zip` (IGN), confirmó pendientes los controles manuales de GitHub y autorizó el cierre formal de F2 y el inicio de F3. **Sin código funcional, dependencias instaladas ni servicios desplegados todavía.**
- **Documento complementario de resolución:** [docs/decisions/owner-decision-brief.md](../decisions/owner-decision-brief.md)

---

## 1. Estado real verificado del repositorio

Comprobado directamente el `2026-12-06` antes de emitir cambios locales:

- **Git y remoto:** `HEAD` local, `origin/main` local y `refs/heads/main` en vivo en `Blueisazul/salud-publica-platform` coinciden en `f503276af9af6de88bc7370d61dbeac57cd16bca` (`0` commits divergentes).
- **Licencia (`DEC-11` / [ADR-01](../decisions/ADR-01-software-license.md)):** **`Aprobado`** (`Apache-2.0`), formalizada en [LICENSE](../../LICENSE) y ya detectada por GitHub (`spdx_id: Apache-2.0`).
- **ADRs técnicos (`ADR-02`–`ADR-11`):** los `10` permanecen en estado **`Propuesto`**. `DEC-06` (OCR masivo) permanece **pospuesta**.
- **Implementación:** `0` archivos de código funcional, `0` manifiestos de dependencias instalados, `0` migraciones y `0` servicios desplegados.
- **Exclusión de muestra externa:** `docs/research/source-samples/renipress-dcat-metadata.xml` sigue ignorado en [.gitignore](../../.gitignore#L65), ausente del árbol público `origin/main` y preservado localmente.
- **Brechas de continuidad detectadas tras `f503276` (corregidas en este bloque):** [PROJECT_CONTEXT.md](../../PROJECT_CONTEXT.md), [ROADMAP.md](../../ROADMAP.md), [SECURITY.md](../../SECURITY.md), [README.md](../../README.md), [ARCHITECTURE.md](../../ARCHITECTURE.md) y [docs/decisions/decision-register.md](../decisions/decision-register.md) conservaban menciones heredadas del estado anterior al respaldo (`280b276` / *"respaldo remoto pendiente"*). Se actualizan para reflejar `f503276` sin alterar historia ni resultados históricos.

---

## 2. Evaluación integral por grupos de ADR

### 2.1 Grupo A — Arquitectura y persistencia (`ADR-02`, `ADR-03`, `ADR-05`, `ADR-06`)

- **Evaluación `Django + DRF + GeoDjango` vs. `FastAPI + SQLAlchemy + Alembic` (`ADR-02`):**
  - Para un desarrollador individual con presupuesto **US\$0** y un dominio que exige **revisión humana obligatoria** (`ValidationIssue`, `Review`, vigencia normativa, curaduría de `193` IPRESS públicas sin coordenadas, RBAC de 3 roles y auditoría `AuditEvent`), **`Django + DRF` como monolito modular aporta una ventaja operativa real y verificable**: entrega de fábrica `Django Admin`, autenticación, sesiones seguras, CSRF, ORM, migraciones, permisos por modelo e integración nativa con `PostgreSQL FTS` y `GeoDjango`.
  - `FastAPI + SQLAlchemy + Alembic` ofrece excelente validación `Pydantic` y ligero ahorro de RAM (~60–120 MB vs. ~100–200 MB), pero traslada al desarrollador el coste de construir y mantener un backoffice administrativo completo, CSRF/sesiones y RBAC desde cero.
  - **Riesgo técnico a controlar en Windows:** `GeoDjango` depende de librerías nativas `GDAL`/`GEOS` en Windows. Mitigación viable: usar `SQLite` en pruebas unitarias de dominio/ingesta no espaciales en local, y ejecutar la suite espacial contra `PostgreSQL + PostGIS` en Linux/CI (o instalación controlada de OSGeo4W/PostgreSQL Windows) antes de F4.
- **Evaluación de persistencia y búsqueda (`ADR-03` + `ADR-05`):**
  - Unificar persistencia relacional, `JSONB`, validación espacial (`PostGIS`: `ST_Contains`, `bbox`, índices `GiST`) y búsqueda textual en español (`PostgreSQL FTS` `spanish` + `unaccent` + `pg_trgm`) en **un único motor `PostgreSQL`** elimina servicios redundantes (`Elasticsearch`, `OpenSearch`, `Meilisearch`, `Redis`), garantiza consistencia transaccional inmediata cuando un revisor deroga una norma o desactiva una IPRESS y mantiene la base de datos holgadamente por debajo de `500 MB` en el MVP.
- **Modelo de datos y trazabilidad (`ADR-06`):**
  - Las `17` entidades de [data-model.md](../architecture/data-model.md) en 3 capas (crudo → normalizado/revisión → publicado) están proporcionadas al problema real (`317` cambios/mes en RENIPRESS, `483` clústeres, ausencia de vigencia en `Gob.pe`) y ya reconciliadas con las 4 dimensiones de estado documental de `ADR-11`.
- **Veredicto del Grupo A:** **Coherente, maduro y sin conflictos internos.** Es el núcleo que conviene aprobar primero para desbloquear F3.

### 2.2 Grupo B — Geografía y cartografía (`ADR-04`, `ADR-10`)

- **Calidad empírica RENIPRESS (`INV-03` / `ADR-04`):** `6,967` IPRESS activas (`25.71%`) carecen de coordenadas, `2,123` se concentran en `483` clústeres duplicados (`104` multi-UBIGEO, hasta `126` en un solo punto), `20` caen a `>500 km` de su departamento declarado y el diccionario PDF oficial invierte `NORTE`/`ESTE`. Las reglas de `ADR-04` (`7` estados de confianza, `is_mappable`, prohibición de centroides y de publicar pines dudosos, revisión prioritaria de `193` IPRESS públicas con `QGIS` offline) son **irrenunciables** para no inducir errores sanitarios.
- **Separación librería cliente vs. provisión de teselas (`ADR-10`):**
  - Elegir `MapLibre GL JS` (`6.21.0`, `BSD-3-Clause`, WebGL vectorial) o `Leaflet` (`1.9.4`, `BSD-2-Clause`) + `protomaps-leaflet` (`5.1.0`, `BSD-3-Clause`, Canvas 2D sin WebGL) **no resuelve por sí solo de dónde salen ni quién aloja las teselas**.
  - Las políticas oficiales de OpenStreetMap (`OSM Tile Usage Policy` y `Nominatim Usage Policy`, verificadas HTTP 200 el `2026-12-05`) **prohíben** usar `tile.openstreetmap.org` como infraestructura de producción o `Nominatim` para geocodificación masiva.
  - Servir un archivo estático propio `peru.pmtiles` (`PMTiles 4.5.0`, `BSD-3-Clause`, datos OSM bajo `ODbL 1.0` con atribución visible `© OpenStreetMap contributors`, mantenido en tabla separada de RENIPRESS `ODC-By`) evita dependencias externas, protege la privacidad ciudadana y cuesta US\$0 en licencias, **pero su tamaño real (`80–250 MiB` para Perú completo) choca con el límite de `25 MiB` por archivo de Cloudflare Pages (`ADR-08` `Topología A`)**.
- **Compuerta IGN (`DISTRITOS_LIMITES.zip`):** **No descargado ni inspeccionado** (respetando restricción expresa). Esta compuerta es bloqueante antes de activar validación punto-en-polígono `ST_Contains` en **F4**, pero **no impide iniciar F3** gracias al respaldo determinista en dos niveles (catálogo `UBIGEO` + *bounding box* departamental, manteniendo registros en `DECLARADA_EN_PERU` sin ascenderlos a `COINCIDENTE_CON_DISTRITO`).
- **Veredicto del Grupo B:** `ADR-04` es sólido e independiente; `ADR-10` es técnicamente sólido y **fácilmente intercambiable entre `MapLibre` y `Leaflet`** (ambos consumen el mismo `peru.pmtiles`), pero su despliegue de archivo completo está acoplado a `ADR-08`.

### 2.3 Grupo C — Frontend y alojamiento como paquete acoplado (`ADR-07`, `ADR-08`)

Este es el **único acoplamiento con tensión real** en toda la arquitectura F2. Evaluar `ADR-07` y `ADR-08` por separado conduciría a una arquitectura inviable en US\$0:

| Restricción real verificada (`2026-12-05`) | `Topología A` (`Cat. 3` — US\$0 estrictamente sin tarjeta: `CF Pages/Workers` + `Render Free` + `Neon Free` + `GH Actions`) | `Topología B` (`Cat. 4` tarjeta en `Oracle Always Free` / `CF R2`, o micro-VPS ~US\$4–6/mes) | `Topología C` (dominios separados: `sanvia.org` + `api.sanvia.org`) |
| :--- | :--- | :--- | :--- |
| **Memoria y CPU** | `Render Free`: `512 MB` RAM, ~`0.1` CPU; `CF Workers`: **`10 ms` CPU/req** | VPS `1–24 GB` RAM, `1–4` vCPU/OCPU dedicadas | Igual al PaaS base, sin mejora de recursos |
| ***Cold starts* y suspensión** | `Render Free` duerme tras `15 min` (**~`50–60 s` de espera**); `Neon Free` escala a cero tras `5 min` (despierta en ms) | **Sin *cold starts* HTTP** *(nota: OCI Free tiene riesgo documentado de reclamación si queda ociosa)* | Igual a `Topología A` si usa PaaS Free |
| **Límite de tamaño de archivo (`PMTiles`)** | `Cloudflare Pages` limita a **`25 MiB`/archivo** → **bloquea `peru.pmtiles` completo (`80–250 MiB`)**; exige extracto `<25 MiB` (zoom bajo) o vista Lista prioritaria | **Sin límite `25 MiB`:** `Nginx`/`Caddy` o `CF R2` (`10 GB`) sirven `peru.pmtiles` completo con **`HTTP 206 Range`** | No resuelve el límite de Pages sin `R2`/VPS |
| **Compatibilidad con `Nuxt 4 SSR`** | **Inestable/restringida:** SSR dinámico bajo `10 ms` CPU en Workers o añadir un segundo Render Free (doble *cold start* de 60 s). **Favorece `Vue 3 + Vite` estático o `Nuxt` prerenderizado estático** | **Plena compatibilidad** con `Nuxt 4 Nitro` híbrido SSR/cliente (mejor SEO para `27,101` fichas) | Añade doble TLS, CORS en producción y fricción `CSRF`/cookies |
| **Persistencia, transferencia y backups** | `Neon Free`: `1 GB`/proyecto, `100 CU-h/mes`, `5 GB` egress/mes, `PostGIS` sí, sin cobros por exceso (`pg_dump` vía `GH Actions`); **`Render Free Postgres` descartado (`Cat. 5`: borra a los 30 días)** | Disco local persistente + `pg_dump` cifrado en `Cron` (en `R2` `Cat. 4` existe riesgo de cobro si se excede cuota) | Igual al proveedor elegido |
| **Tarjeta / coste real** | **US\$0 sin tarjeta** | **Exige tarjeta** (`Cat. 4`) o micro-presupuesto (~US\$4–6/mes) | Según proveedores elegidos |

- **Conclusión crítica del Grupo C:**
  1. **No se debe convertir una alternativa con tarjeta o de pago en requisito implícito para arrancar SANVIA.**
  2. Bajo presupuesto **US\$0 estrictamente sin tarjeta**, la única combinación honesta y libre de fallos ocultos para el piloto inicial es **`Topología A` + Frontend estático (`Vue 3 + TypeScript + Vite + Tailwind CSS v4`, o `Nuxt 4` compilado en modo estático/prerenderizado sin proceso Node en producción) + extracto `PMTiles` `<25 MiB` con vista Lista como canal primario**.
  3. Si más adelante el propietario desea SSR completo para las `27,101` fichas (`Nuxt 4 Nitro`), eliminación de *cold starts* de 60 s y `peru.pmtiles` detallado (`80–250 MiB`), la migración limpia hacia **`Topología B`** queda preparada sin reescribir lógica de negocio (porque `Vue 3 + TS + Tailwind v4` comparte el 100 % de componentes con `Nuxt 4` y el backend usa variables estándar + `pg_dump`).

### 2.4 Grupo D — Adquisición y publicación (`ADR-09`, `ADR-11`)

- **Adquisición (`ADR-09`):** `HTTPX + BeautifulSoup4 + Pydantic + pandas + pytest` bajo interfaz `SourceConnector` hacia staging, orquestado con `Cron` / `Task Scheduler` / `GitHub Actions`, es estrictamente proporcional a las 2 fuentes autorizadas del MVP (`SRC-01` RENIPRESS `ODC-By` y `SRC-04` Gob.pe metadatos+enlaces respetando `robots.txt` con `>=5 s`). Descartar `Scrapy`, `Playwright`, `Celery`, `RQ` y `APScheduler` (incompatible con sleep de `Render Free`) evita costes de RAM/Redis innecesarios.
- **Publicación y conservación (`ADR-11`):** El ciclo de 9 etapas con **4 dimensiones separadas** (`processing_status`, `review_status`, `validity_status`, `publication_status`), `AuditEvent` *append-only*, `SHA-256`, metadatos+enlaces sin redistribuir PDFs (`D.L. N.° 822`) y retirada en `<15 min` protege contra los dos riesgos editoriales más graves verificados en F1 (normas derogadas que siguen respondiendo HTTP `200` y sobrescritura silenciosa de coordenadas curadas).
- **Veredicto del Grupo D:** Sólido, compatible con `Apache-2.0` y **bloqueante para F3** (define cómo ingieren datos los conectores y qué garantías de trazabilidad deben cumplir).

---

## 3. Verificación OSS-first actualizada (`2026-12-06`, fuentes primarias)

Verificación en vivo ejecutada el `2026-12-06` contra PyPI (`pypi.org/pypi/*/json`) y npm (`registry.npmjs.org/*`), sin instalar ningún paquete ni atribuir integración funcional (`0` aprobadas, `0` instaladas):

| Tecnología recomendada | Repositorio oficial | Versión / Release (`2026-12-06`) | Licencia y compat. `Apache-2.0` | Dependencias relevantes | Madurez / Docs | Win / Linux | Coste operativo | Alternativa OSS comparada | Por qué se recomienda |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :--- | :--- | :--- |
| **Django + DRF** | `github.com/django/django`, `github.com/encode/django-rest-framework` | `6.1.4` (`2026-12-02`) / `3.18.3` (`2026-10-06`) | `BSD-3-Clause` (**Sí**) | `asgiref`, `sqlparse`, `psycopg` (`LGPL-3.0`) | Muy alta | Sí *(nota GDAL)* | US\$0 (~100–200 MB RAM) | `FastAPI` `0.165.2` (`2026-12-05`, `MIT`) + `SQLAlchemy` | Backoffice Admin, RBAC, CSRF y `GeoDjango` listos para 1 desarrollador. |
| **PostgreSQL + PostGIS** | `postgresql.org`, `postgis.net` | Servidor estable + `psycopg 3.3.9` (`2026-11-12`) | `PostgreSQL` + `GPL-2.0` servidor separado (**Sí**) | `GEOS`/`GDAL`/`PROJ` en servidor | Muy alta | Sí (prod Linux) | US\$0 (`Neon Free` `1 GB`) | `SQLite` (solo tests locales) | Unifica ACID, `JSONB`, `FTS`/`pg_trgm` y `ST_Contains` en 1 servicio. |
| **Vue 3 + Vite + TS** *(o **Nuxt 4**)* | `github.com/vuejs/core`, `vitejs/vite`, `nuxt/nuxt`, `microsoft/TypeScript` | `Vue 3.5.47` (`12-03`), `Vite 8.4.1` (`12-02`), `Nuxt 4.7.1` (`11-30`), `TS 7.0.2` (`07-08`) | `MIT` / `Apache-2.0` (**Sí**) | Node.js LTS en build (y runtime si SSR) | Muy alta | Sí | US\$0 estático (`0 MB` srv); SSR pide Node/VPS | `React 19 + TS` (`MIT`) | Mismo ecosistema de componentes: arranca estático en US\$0 (`Topología A`) y escala a `Nuxt 4 SSR` en `Topología B`. |
| **Tailwind CSS v4** | `github.com/tailwindlabs/tailwindcss` | `4.3.5` + `@tailwindcss/vite 4.3.5` (`2026-11-06`) | `MIT` (**Sí**) | Motor Oxide nativo en build | Muy alta | Sí | US\$0 (<15 KB CSS gzip) | CSS puro / UnoCSS | *CSS-first* (`@theme`) alineado con directriz del propietario y `docs/design-system/`. |
| **HTTPX + BS4 + Pydantic + pandas + pytest** | `encode/httpx`, `crummy.com/bs4`, `pydantic/pydantic`, `pandas-dev/pandas`, `pytest-dev/pytest` | `0.29.0` (`11-26`), `4.15.0` (`06-07`), `2.14.4` (`11-19`), `3.1.2` (`11-30`), `9.2.0` (`10-27`) | `BSD-3` / `MIT` (**Sí**) | `anyio`, `httpcore`, `numpy`, `pydantic-core` | Muy alta | Sí | US\$0 (batch por segundos) | `Requests`, `Scrapy`, `Playwright` | Suficiente para 2 fuentes, sin navegadores pesados ni broker `Redis`. |
| **django-simple-history + django-fsm-2** | `django-commons/django-simple-history`, `django-commons/django-fsm-2` | `3.13.0` (`2026-07-22`), `4.3.0` (`2026-10-28`) | `BSD-3` / `MIT` (**Sí**) | `Django` | Alta | Sí | US\$0 | `django-reversion` (`6.5.2`), lógica propia | Refuerzan `AuditEvent` y validación de transiciones de estado en `ADR-11`. |
| **MapLibre GL JS + PMTiles** *(alt. Leaflet)* | `maplibre/maplibre-gl-js`, `protomaps/PMTiles`, `protomaps/basemaps`, `Leaflet/Leaflet`, `protomaps/protomaps-leaflet` | `6.21.0` (`12-04`), `4.5.0` (`08-10`), `5.7.2` (`03-10`), `1.9.4` (`2023-05-18`), `5.1.0` (`2025-06-18`) | `BSD-3` / `BSD-2` (**Sí**) + datos OSM `ODbL` | WebGL en MapLibre; Canvas 2D en Leaflet | Muy alta | Sí (cliente web) | US\$0 lic.; `PMTiles` completo >`25 MiB` exige `R2`/VPS | `Leaflet + protomaps-leaflet` | Vectorial fluido sin `tile.openstreetmap.org`; mismo `peru.pmtiles` sirve a ambas librerías. |

---

## 4. Análisis de la decisión funcional pendiente: visibilidad de documentos `SUSTITUIDO` (`ADR-11`)

Con las cuatro dimensiones ya unificadas en [data-model.md](../architecture/data-model.md), [publication-and-retention-policy.md](../architecture/publication-and-retention-policy.md), [ux-ui-and-api-contracts.md](../architecture/ux-ui-and-api-contracts.md) y [ADR-11](../decisions/ADR-11-publication-retention-and-traceability.md) (`processing_status`, `review_status`, `validity_status`, `publication_status`), el dilema funcional es cómo exponer registros con `publication_status = 'SUSTITUIDO'` en `GET /api/v1/documents`:

- **Riesgo de mostrar `SUSTITUIDO` en la búsqueda por defecto:** Un ciudadano o buscador web podría abrir una norma técnica sanitaria reemplazada y aplicarla por error como vigente.
- **Riesgo de ocultar `SUSTITUIDO` totalmente incluso en consulta histórica:** Se pierde transparencia y capacidad de verificar por qué una norma antigua (p. ej. una resolución previa citada en un trámite) fue modificada o derogada, y se rompen enlaces citados previamente (`404` abrupto).
- **Resolución aprobada (`2026-12-06` — Opción 1 en `ADR-11`):**
  1. **Ocultos por defecto en `GET /api/v1/documents`:** sin parámetros adicionales, el catálogo devuelve **exclusivamente** `publication_status = 'PUBLICADO'` y `review_status = 'APROBADO_PUBLICACION'`.
  2. **Accesibles únicamente como consulta histórica explícita:** (a) mediante parámetro opt-in explícito (`include_superseded=true`, desactivado por defecto en la UI), y (b) al abrir su ficha directa `GET /api/v1/documents/{id}` o seguir un enlace desde el bloque `NormativeRelationship` de la norma vigente que la sustituyó.
  3. **Salvaguardas visuales y semánticas obligatorias cuando se consulte un registro `SUSTITUIDO`:**
     - Banner superior permanente de alta prominencia (`status-error` + icono + texto exacto: **`DOCUMENTO SUSTITUIDO — NO VIGENTE`**).
     - Enlace primario directo hacia la norma vigente sucesora (`replaced_by_document_id` / `NormativeRelationship`).
     - Etiqueta `noindex` para que buscadores no lo posicionen por encima de la norma vigente, conservando intactas `DocumentVersion`, `DocumentSource`, `NormativeRelationship` y `AuditEvent`.

---

## 5. Revisión de seguridad, privacidad y gobernanza

| Control / Dimensión | Estado real verificado (`2026-12-06`) | Brecha / Acción requerida |
| :--- | :--- | :--- |
| **Protección de rama `main` en GitHub** | `protected: False` (API pública GitHub) | **Acción manual del propietario** en `Settings → Rules → Rulesets` (*Block force pushes*, *Restrict deletions*). |
| ***Secret Scanning* y *Push Protection*** | No verificables sin sesión administrativa (`security_and_analysis: None` en API pública) | **Acción manual del propietario** en `Settings → Code security and analysis`. |
| **Licencia detectada en GitHub** | **`Apache-2.0`** detectada automáticamente tras `f503276` | Cumplido (`DEC-11` / `ADR-01` aprobados). |
| **Privacidad (`Ley N.° 29733` / `D.S. N.° 016-2024-JUS`)** | Diseño sin cuentas ciudadanas, sin PHI, sin almacenamiento de GPS/búsquedas y sin teléfonos placeholder | Mantener como requisito bloqueante en F3–F9 ([security-privacy-model.md](../architecture/security-privacy-model.md)). |
| **Límites de publicación y no clínicos** | Separación estricta staging vs. catálogo + revisión humana + orientación rabia pospuesta | Ratificar al aprobar `ADR-11`. |
| **Licencias de datos y atribución** | Separación estricta: código `Apache-2.0`; RENIPRESS `ODC-By`; OSM `ODbL`; `Gob.pe` metadatos+enlaces (`D.L. 822`); excluidos `REUNIS`/`GEOMINSA`/`GEOIDEP`/`DIGEMID`/`IMAGEN_1..3` y `renipress-dcat-metadata.xml` | Cumplido documentalmente; auditar antes de F9. |
| **Compuertas de autorización activas** | (1) Aprobación `ADR-02`–`ADR-11`; (2) Descarga/inspección `DISTRITOS_LIMITES.zip` (IGN) previa a F4; (3) Cierre formal F2 e inicio F3 | Ninguna vulnerada; todas vigentes. |

---

## 6. Resumen de riesgos clave y evidencias

1. **Tensión `ADR-07`/`ADR-10` vs. `ADR-08` (`Alta`):** Aprobar `Nuxt 4 SSR` + `peru.pmtiles` completo junto con `Topología A` (US\$0 sin tarjeta) generaría fallos inmediatos por límite `25 MiB` en Pages y `10 ms` CPU en Workers. Debe aprobarse un **paquete coherente** ([owner-decision-brief.md](../decisions/owner-decision-brief.md)).
2. **Arranque en frío en `Topología A` (`Media-Alta`):** `Render Free` (~`50–60 s`) es aceptable para piloto/validación, no para tráfico ciudadano sostenido.
3. **Controles administrativos en GitHub (`Media-Alta`):** `main` permanece sin protección contra *force push* o borrado hasta configuración manual del propietario.
4. **Cuello de botella editorial humano (`Media`):** La verificación manual de vigencia normativa y de `193` IPRESS públicas requiere disciplina operativa continua.
5. **Compuerta IGN pendiente (`Media` para F4):** Sin inspeccionar `DISTRITOS_LIMITES.zip`, las coordenadas válidas no pueden ascender a `COINCIDENTE_CON_DISTRITO` (permanecen en `DECLARADA_EN_PERU` sin bloquear F3).

**Evidencias primarias consultadas:** `git` local y remoto (`f503276af9af6de88bc7370d61dbeac57cd16bca`), API pública de GitHub (`2026-12-06`), consultas en vivo a PyPI y npm (`2026-12-06`), entregables F1 (`docs/research/*`) y diseños F2 (`docs/architecture/*`, `docs/design-system/*`, `docs/decisions/ADR-01..11`).

---

# ADR-03 — Motor de base de datos relacional y espacial (`DEC-03`)

- **Identificador:** `ADR-03`
- **Decisión asociada:** `DEC-03` ([docs/decisions/decision-register.md](./decision-register.md))
- **Fase:** F2 — Arquitectura y diseño funcional
- **Fecha de redacción:** `2026-12-04`
- **Fecha de aprobación:** `2026-12-06`
- **Estado:** **`Aprobado`** *(por decisión expresa del propietario el `2026-12-06`; sin motor instalado, base de datos desplegada ni migraciones creadas todavía).*

---

## 1. Contexto
SANVIA requiere persistir el padrón nacional RENIPRESS (`36,388` registros totales / `27,101` activos + historial de cortes mensuales), jerarquías `UBIGEO` (`1,891` distritos), polígonos territoriales oficiales del IGN (`ODC-By`), metadatos y relaciones de la biblioteca normativa, incidencias de calidad (`ValidationIssue`), revisiones humanas (`Review`) y bitácora inmutable (`AuditEvent`), bajo presupuesto inicial de US\$0.

## 2. Problema
Se necesita definir un motor de base de datos único y proporcional que soporte integridad transaccional relacional, búsqueda textual en español, validación espacial punto-en-polígono (`ST_Contains`) y consultas por caja delimitadora (`bbox`) para el mapa, manteniendo al mismo tiempo un flujo ágil de desarrollo local en Windows sin requerir `Docker Desktop`.

## 3. Requisitos
- Integridad referencial ACID y soporte JSON estructurado (`JSONB`) para trazabilidad (`Evidence`, `AuditEvent`).
- Operaciones geoespaciales estándar (`EPSG:4326`, `ST_Contains`, `ST_DWithin`, índices `GiST`).
- Búsqueda textual en español con remoción de tildes y trigramas sin motores externos adicionales.
- Licencia OSS sin costes y compatibilidad legal con `Apache-2.0` (`DEC-11`).
- Portabilidad entre desarrollo local en Windows y despliegue Linux en producción.

## 4. Alternativas evaluadas
1. **Alternativa A — `PostgreSQL` + `PostGIS` en producción/staging + `SQLite` únicamente para pruebas rápidas locales de lógica no espacial.**
2. **Alternativa B — `PostgreSQL` puro sin `PostGIS`** *(haciendo validación punto-en-polígono solo en Python con `Shapely` en el proceso batch)*.
3. **Alternativa C — `SQLite` + `SpatiaLite` como único motor incluso en producción.**

## 5. Evidencia
- `F1-03` ([oss-evaluation.md](../research/oss-evaluation.md)): verificación de licencias de `PostgreSQL`, `PostGIS`, `psycopg 3.3.9` y pruebas locales exitosas con `SQLite 3.49.1` (`FTS5` en `0.27 ms`).
- `F1-04` ([geospatial-research.md](../research/geospatial-research.md)): evidencia de `20` IPRESS desviadas `>500 km`, `483` clústeres duplicados y necesidad de validación punto-en-polígono contra `DISTRITOS_LIMITES.zip` del IGN.
- Análisis de necesidad de `PostGIS` y datos estructurados vs. referencias externas en [docs/architecture/f2-design-report.md](../architecture/f2-design-report.md) (Sección C.4).

## 6. Licencias
- **`PostgreSQL`:** *PostgreSQL License* (permisiva, compatible con `Apache-2.0`).
- **`PostGIS`:** `GPL-2.0` — opera como extensión dentro del proceso servidor `PostgreSQL` separado (no enlazado en el proceso Python de SANVIA), por lo que **no impone *copyleft* sobre el código `Apache-2.0` de SANVIA**.
- **Driver `psycopg 3`:** `LGPL-3.0-only` (compatible como librería externa con `Apache-2.0`).
- **`SQLite`:** Dominio público.

## 7. Seguridad
- Control de acceso por roles de BD con mínimo privilegio (rol de aplicación sin `SUPERUSER`, rol de ingesta restringido), conexiones cifradas vía TLS en producción, consultas parametrizadas vía ORM y respaldos lógicos cifrados diarios (`pg_dump`).
- Sin almacenamiento de cuentas ciudadanas ni datos clínicos (minimización de riesgo bajo `Ley N.° 29733` / `D.S. N.° 016-2024-JUS`).

## 8. Coste operativo
- **Licencias:** US\$0.
- **Alojamiento:** El volumen inicial del MVP es muy moderado (<500 MB incluyendo índices y polígonos IGN), compatible con instancias pequeñas o tiers gratuitos con soporte `PostGIS` evaluados en [ADR-08](./ADR-08-deployment-and-zero-budget-hosting.md) (`DEC-04`, `Propuesto`, p. ej. `Neon Free` con `1 GB` y `100 CU-hours/mes`, pendiente de aprobación del propietario).

## 9. Ventajas (opción recomendada: `PostgreSQL + PostGIS` + `SQLite` dev/tests)
- Unifica persistencia relacional, `JSONB`, búsqueda textual (`DEC-09`) y validación espacial (`DEC-07`) en **un único servicio**, eliminando Redis, Elasticsearch y servidores SIG dedicados.
- `PostGIS` ejecuta `ST_Contains` e índices `GiST` de forma nativa y reproducible para detectar anomalías territoriales y servir `/api/v1/establishments/locations`.
- Permite pruebas unitarias instantáneas en Windows con `SQLite` para reglas no espaciales, reservando pruebas espaciales completas a `PostgreSQL + PostGIS`.

## 10. Desventajas
- `SQLite` no soporta `PostGIS` ni `pg_trgm`/`unaccent` nativos, por lo que no puede ser el único entorno de pruebas: las pruebas de integración espacial y de búsqueda deberán ejecutarse contra `PostgreSQL + PostGIS` antes de F4/F9.
- Requiere instalar `PostgreSQL + PostGIS` en el entorno de integración o aprobar una modalidad compatible en [ADR-08](./ADR-08-deployment-and-zero-budget-hosting.md) (`DEC-04`, `Propuesto`).

## 11. Consecuencias
- Habilita el modelo de datos de 17 entidades ([data-model.md](../architecture/data-model.md)) y la búsqueda textual sin motor externo ([ADR-05](./ADR-05-search-strategy.md)).
- Define una frontera clara: datos estructurados y metadatos en `PostgreSQL`; PDFs oficiales y portales externos como referencias externas (sin blobs binarios pesados en BD).
- Condiciona [ADR-08](./ADR-08-deployment-and-zero-budget-hosting.md) (`DEC-04`, `Propuesto`: el hosting elegido deberá soportar `PostGIS`, `unaccent` y `pg_trgm`).

## 12. Recomendación
Se recomienda adoptar **`PostgreSQL` + `PostGIS`** como motor único de producción/staging (con `SQLite` únicamente para pruebas unitarias locales rápidas en Windows de lógica no espacial), manteniendo como alternativa de respaldo `PostgreSQL` sin `PostGIS` + validación espacial en Python solo si la decisión final sobre [ADR-08](./ADR-08-deployment-and-zero-budget-hosting.md) (`DEC-04`, `Propuesto`) impidiera habilitar la extensión `PostGIS`.

## 13. Estado
**`Aprobado`** (`2026-12-06`, por decisión expresa del propietario; sin instalaciones, base de datos desplegada ni migraciones creadas todavía).

## 14. Decisión adoptada por el propietario (`2026-12-06`)
El propietario aprobó expresamente **`PostgreSQL` + `PostGIS`** como motor de persistencia relacional y espacial del núcleo F3 (operando sobre `Neon Free PostGIS` en el Paquete 1 aprobado en [ADR-08](./ADR-08-deployment-and-zero-budget-hosting.md), con `SQLite` reservado únicamente para pruebas unitarias locales no espaciales en Windows). Esta decisión cierra `DEC-03`.

---

# Modelo de Seguridad y Privacidad del MVP — SANVIA (Fase F2)

- **Estado:** **`Aprobado`** *(diseño de seguridad y privacidad aprobado como línea base de F2 el `2026-12-06`; sin código ni infraestructura desplegada todavía; controles manuales de GitHub pendientes del propietario).*
- **Marco legal de referencia (`F1-02`):** `Ley N.° 29733` (Protección de Datos Personales del Perú) y su Reglamento vigente `D.S. N.° 016-2024-JUS`, `Ley N.° 30096` (Delitos Informáticos), `D.L. N.° 822` (Derechos de Autor) y `Ley N.° 26842` (Ley General de Salud).
- **Principio central:** **Privacidad por diseño y mínimo privilegio.** El MVP ciudadano opera de forma **100% anónima**: sin cuentas ciudadanas, sin historiales clínicos, sin persistencia de búsquedas personales ni geolocalización del ciudadano en el servidor.

---

## 1. Separación de dominios de usuarios

| Dominio | Tipo de acceso | Datos tratados | Restricciones obligatorias |
| :--- | :--- | :--- | :--- |
| **Ciudadanía (vista pública)** | Anónimo, solo lectura (`GET`) | Consultas efímeras de directorio IPRESS y biblioteca normativa | **Cero cuentas ciudadanas**, cero formularios de síntomas/diagnóstico, cero almacenamiento de GPS o consultas vinculadas a IP en BD, cero rastreadores publicitarios o analítica invasiva. |
| **Administración y curaduría (backoffice)** | Autenticado con RBAC y mínimo privilegio | Cuentas internas de equipo, revisiones (`Review`), aprobaciones de ingesta (`IngestionRun`) y bitácora (`AuditEvent`) | Acceso restringido por rol, sesiones con expiración corta, protección CSRF/fuerza bruta y trazabilidad inmutable de cada cambio. |
| **Procesos de ingesta (batch)** | Proceso interno sin exposición HTTP pública | Lectura de fuentes autorizadas (`SRC-01`, `SRC-04`) y escritura exclusiva en capa cruda/staging | **Sin permisos para publicar directamente** en el catálogo ciudadano ni modificar registros validados manualmente sin generar `ValidationIssue`. |

---

## 2. Autenticación, autorización (RBAC) y mínimo privilegio

1. **Roles administrativos propuestos (3 roles estrictos):**
   - **`Editor / Curador`:** Revisa `ValidationIssue`, propone correcciones geográficas o metadatos normativos en borrador; no puede eliminar registros ni gestionar usuarios.
   - **`Validador / Publicador`:** Aprueba o rechaza `IngestionRun`, promueve fichas y estados de vigencia (`VIGENTE`/`DEROGADA`) a publicación; no gestiona configuración del sistema ni credenciales.
   - **`Administrador técnico`:** Gestiona cuentas, respaldos, parámetros del sistema y permisos; toda acción queda registrada en `AuditEvent`.
2. **Controles de autenticación administrativa:**
   - Contraseñas largas con hashing resistente (`Argon2` o `PBKDF2-SHA256`), sin contraseñas por defecto ni usuarios genéricos (`admin`/`root`).
   - Segundo factor (TOTP/2FA) recomendado antes de exposición a internet en F9.
   - *Rate limiting* y bloqueo progresivo ante intentos fallidos de inicio de sesión; ruta administrativa no trivial (no exponer públicamente `/admin` sin endurecimiento o restricción de red/IP cuando el hosting lo permita).
   - Cookies de sesión con `HttpOnly`, `Secure` (bajo TLS), `SameSite=Lax` (o `Strict`) y caducidad por inactividad.

---

## 3. Seguridad de aplicación, entradas y formularios

- **Validación estricta de entradas:** Todo parámetro de búsqueda, filtro `UBIGEO`, paginación y formulario administrativo se valida por esquema tipado (longitud máxima, listas blancas de enumeraciones, tipos numéricos y rangos geográficos de Perú) en el servidor.
- **Protección contra inyecciones y ataques web comunes (OWASP Top 10):**
  - Consultas parametrizadas vía ORM (prohibido concatenar SQL crudo con entrada de usuario).
  - Escapado automático de plantillas HTML contra XSS y validación estricta de URLs externas (solo esquemas `https://` y `http://` de dominios oficiales verificados; prohibido `javascript:` o `data:`).
  - Protección CSRF obligatoria en todos los formularios administrativos (`POST`/`PUT`/`PATCH`/`DELETE`).
  - Cabeceras HTTP de seguridad en producción: `Content-Security-Policy` (CSP estricta sin scripts de terceros innecesarios), `Strict-Transport-Security` (HSTS), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`.
- **Formularios ciudadanos:** En el MVP no existen formularios abiertos de texto libre para relatos médicos ni captura de DNI/teléfono/correo ciudadano (evitando el tratamiento accidental de datos sensibles de salud bajo el `D.S. N.° 016-2024-JUS`).

---

## 4. Gestión de secretos y minimización de datos

- **Variables de entorno:** Toda clave criptográfica (`SECRET_KEY`), credencial de base de datos o parámetro sensible se inyecta exclusivamente mediante variables de entorno locales (`.env` ignorado en [.gitignore](../../.gitignore)) o secretos del entorno de despliegue; nunca en código, migraciones ni documentación.
- **Privacidad en logs y mapas:**
  - Los logs HTTP no deben almacenar cadenas de consulta con coordenadas precisas del usuario ni conservar direcciones IP completas más allá del mínimo técnico de seguridad (anonimización o rotación corta).
  - La estrategia cartográfica basada en **`PMTiles` estático propio** (ver [ADR-04](../decisions/ADR-04-geospatial-and-territorial-limits.md) / `DEC-07` y [ADR-10](../decisions/ADR-10-cartography-and-map-rendering.md) / `DEC-08`, ambos `Propuesto`) evita filtrar la IP y zona de interés del ciudadano a servidores de teselas de terceros.
- **Consultorios unipersonales en RENIPRESS:** Aunque RENIPRESS es público bajo `ODC-By`, se filtran teléfonos placeholder/repetidos y se respeta el derecho de supresión/rectificación si una persona natural titular de un consultorio solicita ajuste respecto a la fuente oficial.

---

## 5. Auditoría, respaldos, recuperación y gestión de vulnerabilidades

1. **Auditoría administrativa:** Toda creación, modificación, aprobación o reversión sobre `Establishment`, `GeographicLocation`, `Document`, `DocumentVersion`, `IngestionRun` o cuentas administrativas escribe un `AuditEvent` inmutable con actor, marca temporal UTC y diferencias antes/después.
2. **Copias de seguridad y recuperación (proporcional al presupuesto US\$0):**
   - Respaldo lógico diario automatizado (`pg_dump` comprimido y cifrado en reposo fuera del servidor de aplicación) de la base de datos (catálogo + revisiones humanas + `AuditEvent`).
   - Los snapshots crudos `ODC-By` mensuales de RENIPRESS son reproducibles desde PNDA y verificables mediante `resource_hash_sha256`.
   - Prueba periódica de restauración en entorno local/staging documentada en runbook antes de F9 (RPO objetivo MVP: `24 h`; RTO objetivo MVP: `< 4 h`).
3. **Gestión de vulnerabilidades y dependencias:**
   - Dependencias fijadas con hashes/versiones en archivos *lock* cuando inicie F3 (todavía no existen en F2).
   - Revisión periódica con herramientas OSS (`pip-audit` / `npm audit` si existiera frontend JS, y *Dependabot alerts* en GitHub una vez existan manifiestos).
   - Política de divulgación coordinada definida en [SECURITY.md](../../SECURITY.md).
   - Controles administrativos de GitHub (**a cargo manual del propietario**): protección de rama `main` (sin *force push* ni borrado), *Secret Scanning* y *Push Protection*.

---

## 6. Matriz proporcional de amenazas y mitigaciones (MVP)

| Amenaza | Prob. | Impacto | Mitigación en el diseño F2 |
| :--- | :---: | :---: | :--- |
| Exposición de secretos en repositorio público GitHub | Media | Crítico | `.gitignore` estricto, variables de entorno, prohibición de credenciales en código y activación manual de *Secret Scanning*/*Push Protection* por el propietario. |
| Captura accidental de datos sensibles de salud (PHI/PII) | Media | Crítico | MVP sin cuentas ciudadanas, sin formularios clínicos abiertos, sin historial de búsquedas y sin persistencia de GPS en servidor. |
| Compromiso del backoffice y alteración maliciosa de ubicaciones o normas | Baja-Media | Crítico | RBAC de mínimo privilegio, 2FA administrativa, CSRF, *rate limiting* y bitácora inmutable `AuditEvent` con rollback por respaldo diario. |
| Envenenamiento o corrupción silenciosa por cambios en RENIPRESS o Gob.pe | Alta | Alto | Conectores aislados en staging, validación por esquema `Pydantic` + reglas espaciales y puerta de aprobación antes de publicar. |
| Suplantación o uso indebido como consejo médico | Media | Crítico | Límites no clínicos permanentes en portada/fichas, orientación antirrábica pospuesta, derivación visible a **Línea 113 Salud** y exclusión de derechos de marca en `Apache-2.0`. |
| Infracción de licencias o scraping ilegal (`Ley 30096` / `D.L. 822`) | Media | Alto | Solo fuentes con base verificada (`SRC-01` `ODC-By`, `SRC-04` metadatos+enlaces respetando `robots.txt`); excluidos `REUNIS`, `DIGEMID`, `GEOMINSA`/`GEOIDEP`, `IMAGEN_1..3` y `PyMuPDF`. |

---

# ADR-08 — Arquitectura de despliegue y alojamiento con presupuesto US\$0 (`DEC-04`)

- **Identificador:** `ADR-08` *(siguiente identificador libre tras `ADR-01`–`ADR-07`)*
- **Decisión asociada:** `DEC-04` ([docs/decisions/decision-register.md](./decision-register.md))
- **Fase:** F2 — Arquitectura y diseño funcional (segunda ola)
- **Fecha de redacción:** `2026-12-05`
- **Fecha de aprobación:** `2026-12-06`
- **Estado:** **`Aprobado`** *(por decisión expresa del propietario el `2026-12-06` bajo **Paquete 1 / `Topología A`** estrictamente US\$0 sin tarjeta; sin cuentas creadas ni servicios desplegados todavía).*

---

## 1. Problema y contexto
SANVIA cuenta con un presupuesto inicial de **US\$0** y desarrollo local en **Windows**, pero su arquitectura propuesta combina backend (`Django + DRF` en `ADR-02`), base de datos espacial (`PostgreSQL + PostGIS` en `ADR-03`), frontend independiente (`Nuxt 4 + Vue 3 + TS + Tailwind CSS v4` o fallback estático `Vue 3 + Vite` en `ADR-07`), archivo cartográfico estático `peru.pmtiles` con soporte **HTTP `Range`** (`ADR-10`) y tareas periódicas de adquisición (`ADR-09`).

La investigación directa de planes vigentes (`2026-12-05`) demuestra que **software libre (US\$0 en licencias) no equivale a alojamiento productivo ilimitado sin tarjeta**: varios planes gratuitos tienen expiración destructiva (`Render Free Postgres`: 30 días), pausas manuales (`Supabase`: 7 días), límites de archivo (`Cloudflare Pages`: 25 MiB máx., insuficiente para un `peru.pmtiles` completo) o exigen tarjeta de pago (`Cloudflare R2`, `Oracle Cloud Always Free`, `Koyeb`).

## 2. Alternativas
1. **Alternativa A — Servicios separados estrictamente sin tarjeta (`Cat. 3`, arranque US\$0 puro):** `Cloudflare Pages + Workers` (frontend estático `Vue 3 + Vite` o `Nuxt` ligero + proxy mismo dominio) + `Render Free Web Service` (`Django + DRF` + `/admin/*`) + `Neon Free` (`PostgreSQL + PostGIS`, `1 GB`, `100 CU-h/mes`, despertar automático) + `GitHub Actions` (`cron` mensual de ingesta).
2. **Alternativa B — VPS Linux único todo-en-uno (`Oracle Cloud Always Free` [`Cat. 4`, exige tarjeta + verificación telefónica] o micro-VPS Linux ~US\$4–6/mes):** `Nginx/Caddy` (proxy mismo dominio + TLS + HTTP `Range` para `peru.pmtiles`) + `Django + DRF` + `Nuxt 4 Nitro` + `PostgreSQL + PostGIS` + `Cron`.
3. **Alternativa C — PaaS sin proxy de mismo dominio (dominios separados, p. ej. `sanvia.org` + `api.sanvia.org`):** simplifica enrutamiento inicial pero añade CORS en producción, latencia de doble TLS y fricción de cookies/CSRF en `/admin/*`.
4. **Opciones descartadas:** `Render Free PostgreSQL` (`Cat. 5`: borra BD a los 30 días), `PythonAnywhere Free` (`Cat. 1/2`: lista blanca saliente bloquea portales peruanos, sin `PostGIS`) y `Koyeb Free` (`Cat. 4`: BD limitada a `5 h/mes` + retención temporal de tarjeta US\$29).

## 3. Criterios de evaluación
Límites reales (CPU, RAM, disco, transferencia), suspensión y arranque en frío, persistencia y soporte `PostGIS`, backups/exportación, TLS/mismo dominio, soporte HTTP `Range` para `PMTiles`, compatibilidad con Windows en local, requisito de tarjeta o cobros automáticos y coste previsible de escalamiento.

## 4. Evidencia verificable (`2026-12-05`)
Matriz completa con clasificación en 5 categorías de coste y enlaces a documentación oficial de proveedores en [docs/architecture/deployment-and-hosting-evaluation.md](../architecture/deployment-and-hosting-evaluation.md):
- `Neon Free`: `1 GB`/proyecto, `100 CU-h/mes`, `PostGIS` soportado, auto-despertar en ms, sin cargos por exceso (`Cat. 3`).
- `Render Free Web`: `512 MB` RAM, `750 h/mes`, duerme tras `15 min` con arranque en frío ~`50–60 s`, sin tarjeta (`Cat. 3`).
- `Cloudflare Pages/Workers Free`: ancho de banda ilimitado, **máx. `25 MiB`/archivo**, Workers `100k req/día` (`10 ms` CPU), sin tarjeta (`Cat. 3`).
- `Cloudflare R2`: `10 GB` + `HTTP Range` gratis, **exige tarjeta y cobra excedentes (`Cat. 4`)**.
- `Oracle Cloud Always Free`: ARM `2–4` OCPUs / `12–24 GB` RAM / `200 GB` disco, **exige tarjeta válida + teléfono (`Cat. 4`)** y riesgo de reclamación de instancias ociosas.

## 5. Comparación
Ver tabla comparativa y contraste mismo dominio vs. dominios separados en [deployment-and-hosting-evaluation.md](../architecture/deployment-and-hosting-evaluation.md) (Secciones 1 y 2). En síntesis:
- **Alternativa A** cumple estrictamente US\$0 sin tarjeta, pero sufre arranque en frío de `~60 s` en backend y choca con el límite de `25 MiB` para `peru.pmtiles` completo (obligando a usar `PMTiles` compacto `<25 MiB` o enlace externo de mapa en el piloto inicial, y favoreciendo frontend estático `Vue 3 + Vite` sobre `Nuxt SSR` si el límite de `10 ms` CPU de Workers queda corto).
- **Alternativa B** resuelve todos los límites técnicos (cero arranques en frío, `Nuxt 4 SSR`, `PostGIS`, `peru.pmtiles` completo con `HTTP Range` y proxy en mismo dominio), pero **no es US\$0 sin tarjeta**: requiere tarjeta/identidad (`Oracle Always Free`, `Cat. 4`) o micro-presupuesto (~US\$4–6/mes).

## 6. Riesgos y limitaciones
- **Cambio unilateral de planes gratuitos:** Proveedores PaaS reducen cuotas con frecuencia; toda la aplicación debe permanecer portable (`venv` / `Dockerfile` estándar + `pg_dump` exportable).
- **Arranque en frío en salud pública:** Una espera de `50–60 s` en `Render Free` resulta aceptable para pruebas/piloto cerrado, pero **inadecuada para consulta ciudadana masiva**.
- **Restricción de `25 MiB` para `PMTiles`:** Impide subir un extracto detallado completo de Perú a `Cloudflare Pages` sin almacenamiento de objetos (`R2`, `Cat. 4`) o VPS propio.
- **Desarrollo en Windows:** Se mantiene desarrollo local nativo en `venv` + `SQLite`/`PostgreSQL` local (sin exigir `Docker Desktop`), y contenedores estándar `Docker Engine`/`Podman` solo en Linux de despliegue.

## 7. Recomendación
- **Recomendación principal para fase de pruebas y lanzamiento piloto estrictamente sin tarjeta (`Cat. 3`):** **Alternativa A** (`Cloudflare Pages/Workers` con enrutamiento bajo mismo dominio + `Render Free Web Service` para `Django + DRF` + `Neon Free` con `PostGIS` + `GitHub Actions` para batch mensual), **acoplada al fallback estático `Vue 3 + Vite` (o `Nuxt` prerenderizado) y a un extracto `PMTiles` compacto `<25 MiB`** hasta confirmar presupuesto/tarjeta.
- **Alternativa de contingencia recomendada para producción ciudadana estable (si el propietario acepta registrar tarjeta sin coste en `Cat. 4` o un micro-presupuesto de US\$4–6/mes):** **Alternativa B** (VPS Linux único con `Nginx/Caddy + Django + PostGIS + Nuxt 4 Nitro + peru.pmtiles + Cron`), que habilita la arquitectura completa sin arranques en frío ni límites de `25 MiB`.

## 8. Consecuencias técnicas
- Todo el código en F3+ deberá mantenerse desacoplado de servicios propietarios del proveedor (variables de entorno estándar, `pg_dump` portable, cero funciones propietarias de `Supabase` o `Cloudflare` en la lógica de negocio).
- Si se elige Alternativa A, se recomienda coordinar con `ADR-07` (`DEC-02`) evaluar la salida estática de `Nuxt`/`Vue+Vite` para no agotar los `10 ms` de CPU de Cloudflare Workers.
- Si en algún escenario se operara con dominios separados (Alternativa C), deberán aplicarse `CORS_ALLOWED_ORIGINS` estrictas y `CSRF_TRUSTED_ORIGINS` únicamente para `/admin/*`.

## 9. Consecuencias operativas y económicas
- Coste de licencias: **US\$0** en ambas alternativas.
- Coste de infraestructura: **US\$0 sin tarjeta** en Alternativa A (con límites de *cold start* y `25 MiB`); **US\$0 con tarjeta/identidad** (`Oracle Always Free`, `Cat. 4`) o **~US\$4–6/mes** (micro-VPS Linux) / **US\$7+/mes** (`Render Starter`) al superar los límites del piloto.

## 10. Decisión adoptada por el propietario (`2026-12-06` — Paquete 1 / `Topología A`)
El propietario aprobó expresamente la **Alternativa A (`Topología A` — Paquete 1 estrictamente US\$0 sin tarjeta)**: **`Cloudflare Pages/Workers`** (frontend estático `Vue 3 + TS + Vite + Tailwind CSS v4` y enrutamiento bajo mismo dominio) + **`Render Free Web Service`** (`Django + DRF` + `/admin/*`) + **`Neon Free`** (`PostgreSQL + PostGIS`) + **`GitHub Actions`** (batch programado), aceptando explícitamente sus restricciones documentadas (*cold starts* ~`50–60 s` en `Render Free`, límite `25 MiB`/archivo en `Cloudflare Pages` para `PMTiles` compacto, `10 ms` CPU en Workers y `1 GB`/`100 CU-h` en `Neon Free`). **`Topología B`** (`Oracle Always Free` / micro-VPS) se conserva como ruta de contingencia/migración futura no aprobada todavía. Esta decisión cierra `DEC-04` **sin autorizar aún la creación de cuentas externas ni el despliegue operativo**.

## 11. Criterios que obligarían a revisar la decisión
Arranques en frío `>15 s` afectando usuarios reales; consumo `>80%` de `Neon Free` (`1 GB` o `100 CU-h/mes`); necesidad de alojar `peru.pmtiles` `>25 MiB`; cambios de términos en `Render`, `Neon` o `Cloudflare`; o habilitación de tráfico sostenido con `Nuxt SSR`.

---

# Informe Integral de Diseño — SANVIA (Bloque F2)

- **Fase:** F2 — Arquitectura y diseño funcional
- **Fecha:** `2026-12-04` *(ampliado el `2026-12-05` con la Segunda Ola y **formalizado como aprobado el `2026-12-06`** tras `F2-DECISION-GATE`)*
- **Estado global:** **`Aprobado (F2 cerrada el 2026-12-06)`** *(`ADR-01`–`ADR-11` aprobados por decisión expresa del propietario bajo Paquete 1, color principal `#4DC6E2` y Opción 1 para `SUSTITUIDO`; `DEC-06` pospuesta; IGN `DISTRITOS_LIMITES.zip` diferido; controles manuales de GitHub pendientes; **sin código funcional, dependencias instaladas ni servicios desplegados todavía** — F3 autorizada para iniciar).*
- **Licencia vigente (`DEC-11` aprobada):** `Apache-2.0` ([LICENSE](../../LICENSE), [ADR-01](../decisions/ADR-01-software-license.md)).
- **Documentos complementarios de F2:** [ARCHITECTURE.md](../../ARCHITECTURE.md), [data-model.md](./data-model.md), [security-privacy-model.md](./security-privacy-model.md), [ux-ui-and-api-contracts.md](./ux-ui-and-api-contracts.md), [deployment-and-hosting-evaluation.md](./deployment-and-hosting-evaluation.md), [publication-and-retention-policy.md](./publication-and-retention-policy.md), [Sistema de Diseño SANVIA](../design-system/sanvia-design-system.md) y ADRs propuestos [ADR-02](../decisions/ADR-02-backend-framework.md) a [ADR-11](../decisions/ADR-11-publication-retention-and-traceability.md).

---

## 1. Fase A y B — Continuidad, Seguridad GitHub e Inventario de Respaldo

### 1.1 Verificación de continuidad (`2026-12-04`)
- **Línea base remota verificada:** `main` y `origin/main` coinciden en `280b2764604ba9ea796a68f9b292beef9bcff152` (`docs: preserve SANVIA F0-F1 baseline and research`, `18` archivos respaldados).
- **Contradicción resuelta:** Se actualizó [CONTRIBUTING.md](../../CONTRIBUTING.md) eliminando la nota obsoleta de F0 que indicaba licencia pendiente y vinculando explícitamente `Apache-2.0`, [LICENSE](../../LICENSE) y [ADR-01](../decisions/ADR-01-software-license.md).
- **Exclusión preservada:** `docs/research/source-samples/renipress-dcat-metadata.xml` permanece ignorado por [.gitignore](../../.gitignore#L65) y fuera del conjunto versionado, conservando su copia local.

### 1.2 Estado observable de controles de seguridad en GitHub *(gestión manual del propietario)*
Comprobado el `2026-12-04` únicamente en modo lectura (`gh auth status` → no autenticado; API pública de GitHub sin cambios remotos):

| Control en GitHub (`Blueisazul/salud-publica-platform`) | Estado observable | Clasificación | Acción manual para el propietario |
| :--- | :--- | :---: | :--- |
| Protección de rama `main` | `protected: false` (API pública) | **Pendiente del propietario** | `Settings → Rules → Rulesets` (o `Branches`) sobre `main`. |
| Restricción de *force push* y borrado de `main` | No activa (`protected: false`) | **Pendiente del propietario** | Activar *Block force pushes* y *Restrict deletions* en el ruleset de `main`. |
| Revisión obligatoria mediante Pull Request | No activa (`protected: false`) | **Pendiente del propietario** | Activar *Require a pull request before merging* cuando encaje con el flujo de trabajo. |
| *Secret Scanning* | `security_and_analysis: None` (API pública) | **No verificada / Pendiente del propietario** | Verificar y habilitar en `Settings → Code security and analysis`. |
| *Push Protection* | `security_and_analysis: None` (API pública) | **No verificada / Pendiente del propietario** | Verificar y habilitar junto a *Secret Scanning* en `Settings → Code security and analysis`. |
| Detección de licencia en GitHub | `license: None` en remoto *(hasta subir `LICENSE`)* | **Pendiente de respaldo Git** | Se actualizará automáticamente cuando el propietario publique `LICENSE` en `origin/main`. |

### 1.3 Inventario para respaldo Git seguro *(sin ejecutar `commit` ni `push`)*

| Grupo | Archivos | Motivo de inclusión / exclusión |
| :--- | :--- | :--- |
| **Modificados de transición F1-CIERRE + F2-DEC11 + F2 Diseño y Reconciliación (`8`)** | `ARCHITECTURE.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `PROJECT_CONTEXT.md`, `README.md`, `ROADMAP.md`, `SECURITY.md`, `docs/decisions/decision-register.md` | **Incluir:** formalizan el cierre de F1, aprobación de `DEC-11` (`Apache-2.0`), corrección de `CONTRIBUTING.md`/`SECURITY.md` y propuesta arquitectónica F2 reconciliada. |
| **Nuevos de `F2-DEC11` (`2`)** | `LICENSE`, `docs/decisions/ADR-01-software-license.md` | **Incluir:** formalización aprobada de `Apache-2.0` (`DEC-11`). |
| **Nuevos de Diseño F2, Sistema de Diseño y ADRs propuestos (`21`)** | `docs/architecture/{f2-design-report,data-model,security-privacy-model,ux-ui-and-api-contracts,deployment-and-hosting-evaluation,publication-and-retention-policy}.md`, `docs/design-system/{sanvia-design-system,design-tokens,component-guidelines,accessibility,page-specifications}.md`, `docs/decisions/ADR-02..11*.md` | **Incluir:** entregables completos de diseño F2 (ola 1 + ola 2), sistema de diseño SANVIA (Tailwind CSS v4) y `10` ADRs técnicos en estado `Propuesto` (sin código ni dependencias). |
| **Excluidos (`1`)** | `docs/research/source-samples/renipress-dcat-metadata.xml` | **Excluir:** muestra externa sin licencia de redistribución acreditada; ignorada vía `.gitignore:65`. |

**Agrupación orientativa para revisión y respaldo futuro cuando el propietario lo autorice expresamente (sin operaciones Git en este bloque):**
1. **Gobernanza y licencia aprobada (`F1-CIERRE` + `F2-DEC11`):** [LICENSE](../../LICENSE), [ADR-01](../decisions/ADR-01-software-license.md), [CONTRIBUTING.md](../../CONTRIBUTING.md) y notas de cierre formal de F1 / licencia `Apache-2.0`.
2. **Diseño arquitectónico, sistema de diseño y ADRs técnicos propuestos (F2 completo):** `docs/architecture/*` (`6` documentos), `docs/design-system/*` (`5` documentos), `docs/decisions/ADR-02` a `ADR-11` (`10` ADRs en estado `Propuesto`) y la documentación reconciliada de seguimiento (`ARCHITECTURE.md`, `ROADMAP.md`, `PROJECT_CONTEXT.md`, `CHANGELOG.md`, `README.md`, `SECURITY.md`, `decision-register.md`), manteniendo siempre excluido `docs/research/source-samples/renipress-dcat-metadata.xml`.

---

## 2. Fase C — Diseño Arquitectónico y Evaluación Comparativa OSS (MVP)

Alcance estricto del MVP: **Directorio de establecimientos** (`INCLUIR`) + **Biblioteca normativa con metadatos y enlaces oficiales** (`INCLUIR`). Pospuestos: orientación mordeduras/rabia, OCR masivo, IA/RAG e integraciones sin licencia verificada.

### C.1 Arquitectura lógica: frontend desacoplado + backend monolito modular (`11` módulos)
En coherencia con [ARCHITECTURE.md](../../ARCHITECTURE.md) y [ADR-07](../decisions/ADR-07-frontend-architecture.md) (`Propuesto`), se propone separar el **frontend ciudadano independiente** (Módulo 1, consumiendo `/api/v1/*`) de un **backend monolito modular** (Módulos 2–6 y 8–11 en un único artefacto backend) más un **proceso batch/CLI aislado** (Módulo 7), evitando la sobrecarga operativa de microservicios para un desarrollador individual con presupuesto US\$0:

| Módulo lógico | Responsabilidad | Separación lógica | Despliegue propuesto en MVP |
| :--- | :--- | :--- | :--- |
| 1. Presentación ciudadana | Vistas públicas de búsqueda, fichas, biblioteca normativa y mapa (`ADR-07`, `Propuesto`) | **Frontend ciudadano independiente** (solo lectura sobre `/api/v1/*`) | **Aplicación frontend desacoplada** (servida bajo mismo dominio vía proxy inverso) |
| 2. API y servicios de aplicación | Contratos `/api/v1/*`, validación y casos de uso | Capa de aplicación/API | Backend monolito modular |
| 3. Administración | Curaduría, colas de `ValidationIssue` y aprobaciones `Review` | Aislado por autenticación/RBAC | Backend monolito modular (`/admin/*` aislado) |
| 4. Catálogo de establecimientos | Dominio `Establishment`, `Organization`, `Address` | App/módulo propio | Backend monolito modular |
| 5. Biblioteca documental | Dominio `Document`, `DocumentVersion`, `NormativeRelationship` | App/módulo propio | Backend monolito modular |
| 6. Registro de fuentes | Dominio `Source`, `SourceResource`, atribución y licencias | App/módulo transversal | Backend monolito modular |
| 7. Ingesta y procesamiento | Conectores aislados, `IngestionRun`, `Evidence` (`ADR-09`, `Propuesto`) | **Separado operativamente** (CLI/batch, sin escritura pública directa) | Proceso batch/CLI (mismo repo) |
| 8. Calidad y validación | Reglas deterministas RENIPRESS/Gob.pe y `ValidationIssue` | Módulo de dominio puro (testeable sin red) | Backend + CLI |
| 9. Geografía | `AdministrativeArea`, `GeographicLocation`, `7` estados y `PMTiles` (`ADR-04`/`ADR-10`, `Propuesto`) | Módulo espacial dedicado | Backend + archivo estático `PMTiles` |
| 10. Auditoría y trazabilidad | `AuditEvent` append-only e historial reconstruible (`ADR-06`/`ADR-11`, `Propuesto`) | Módulo transversal | Backend monolito modular |
| 11. Seguridad y permisos | RBAC, cabeceras, validación, variables de entorno | Transversal | Backend + proxy inverso |

### C.2 Backend (`DEC-01` → [ADR-02](../decisions/ADR-02-backend-framework.md))
Comparación detallada en los 14 criterios exigidos entre **`Django + Django REST Framework`** y **`FastAPI + SQLAlchemy + Alembic`**:

| Criterio | `Django` (`6.1.x`) + `DRF` (`3.18.x`) | `FastAPI` (`0.165.x`) + `SQLAlchemy` + `Alembic` |
| :--- | :--- | :--- |
| Madurez y mantenimiento | Altísima (>20 años, ciclos LTS, parches de seguridad formales) | Alta y moderna, ecosistema más fragmentado entre paquetes |
| Licencias | `BSD-3-Clause` (plenamente compatible con `Apache-2.0`) | `MIT` (plenamente compatible con `Apache-2.0`) |
| Seguridad integrada | CSRF, sesiones seguras, auth, RBAC, clickjacking y ORM incluidos | Excelente validación `Pydantic`; auth/sesiones/CSRF requieren ensamblaje propio |
| Administración (backoffice) | **Ventaja decisiva:** `Django Admin` listo para curar `ValidationIssue`, `Review` y vigencia normativa sin construir UI administrativa desde cero | Requiere construir o integrar un panel externo (`SQLAdmin`/SPA aparte) |
| ORM, migraciones y geografía | ORM + migraciones integradas + `GeoDjango` nativo para `PostGIS` | `SQLAlchemy` + `Alembic` + `GeoAlchemy2` (más piezas que mantener) |
| Validación y API | `DRF` + `Pydantic` reutilizable en el pipeline de ingesta | `Pydantic` nativo + OpenAPI automático sobresaliente |
| Pruebas | `pytest-django` o `TestCase` integrado | `pytest` + `TestClient` muy rápido |
| Complejidad, recursos y Windows | Monolito cohesionado, ~100–200 MB RAM, excelente en `venv` Windows (nota: `GeoDjango`/GDAL en Windows requiere cuidado o usar `SQLite` en dev local y `PostGIS` en Linux) | Menor consumo base (~60–120 MB RAM), pero mayor código boilerplate para backoffice y permisos |
| Coste total para 1 desarrollador | **Menor coste total** en MVP al ahorrar semanas de backoffice/RBAC/auditoría | Mayor esfuerzo inicial para construir administración y flujos editoriales |

- **Propuesta (estado `Propuesto`):** Monolito modular **`Django + DRF`** ([ADR-02](../decisions/ADR-02-backend-framework.md)).

### C.3 Frontend desacoplado y sistema de diseño (`DEC-02` → [ADR-07](../decisions/ADR-07-frontend-architecture.md))
- **Revisión arquitectónica (`2026-12-04`):** La propuesta inicial integrada (`Django Templates + HTMX`) fue revisada conforme a la directriz expresa del propietario de separar arquitectónicamente el frontend ciudadano del backend y utilizar **Tailwind CSS** (`v4.3.5`, `MIT`) con un sistema de diseño tokenizado ([sanvia-design-system.md](../design-system/sanvia-design-system.md)).
- **Alternativas evaluadas en [ADR-07](../decisions/ADR-07-frontend-architecture.md):** (1) **`Nuxt 4 + Vue 3 + TypeScript + Tailwind CSS v4`** (renderizado híbrido: SSR cacheado para SEO de `27,101` fichas y normativa + isla cliente `<ClientOnly>` para el mapa `PMTiles`), (2) **`Vue 3 + TypeScript + Vite + Tailwind CSS v4`** (SPA estática ultra-ligera como respaldo si `DEC-04` impone alojamiento sin Node.js) y (3) **`React 19 + TypeScript`** como contraste.
- **Topología recomendada:** Monorepo (`backend/` + `frontend/`) servido **bajo el mismo dominio vía proxy inverso** para eliminar complejidad CORS en producción, manteniendo `Django Admin` aislado del frontend ciudadano (`DEC-02` permanece en estado **`Propuesto`**).

### C.4 Base de datos (`DEC-03` → [ADR-03](../decisions/ADR-03-database-engine.md))
- **Producción propuesta:** **`PostgreSQL` + `PostGIS`** (`PostgreSQL License` + `GPL-2.0` como servidor independiente; driver `psycopg` `LGPL-3.0`).
- **Desarrollo/pruebas locales Windows:** **`SQLite`** para pruebas rápidas de dominio/ingesta sin requerir instalación inmediata de servidor, complementado con pruebas contra `PostgreSQL+PostGIS` antes de F4/F9.
- **¿Es realmente necesario `PostGIS` en el MVP?** **Sí**, específicamente para: (a) validación punto-en-polígono `ST_Contains` contra `DISTRITOS_LIMITES.zip` del IGN (detectando los errores `>500 km` y clústeres multi-UBIGEO de RENIPRESS), (b) consultas `bbox` eficientes en `/api/v1/establishments/locations`, y (c) consultas espaciales futuras (`ST_DWithin`) sin cambiar de motor.
- **Estructurado en BD vs. referencia externa:** Se almacenan estructurados el padrón RENIPRESS (`ODC-By`), las `AdministrativeArea`, los metadatos normativos propios, relaciones normativas, incidencias y auditoría. Permanecen como **referencia externa** (URL oficial verificada, sin copia local redistribuida) los PDFs de guías/normas de `Gob.pe`, las fotos `IMAGEN_1..3` (excluidas) y los portales externos (`Línea 113`, `SIS`, `EsSalud`, `DIGEMID`).

### C.5 Búsqueda (`DEC-09` → [ADR-05](../decisions/ADR-05-search-strategy.md))
- **Propuesta:** **`PostgreSQL Full Text Search`** (configuración `spanish` + extensión `unaccent`) combinado con **`pg_trgm`** (trigramas para tolerancia a errores tipográficos) e índices B-tree/GIN convencionales sobre `UBIGEO`, categoría, sector, institución y vigencia (con `SQLite FTS5` en pruebas locales, ya probado en `F1-03` en `0.27 ms`).
- **Descartados para el MVP:** `OpenSearch` y `Elasticsearch` (desproporcionados en RAM/licencia); `Meilisearch` queda únicamente como contingencia futura si benchmarks reales con usuarios demostraran insuficiencia de `PostgreSQL FTS + pg_trgm`.

### C.6 Mapas, cartografía y alojamiento (`DEC-08` → [ADR-10](../decisions/ADR-10-cartography-and-map-rendering.md) y `DEC-04` → [ADR-08](../decisions/ADR-08-deployment-and-zero-budget-hosting.md), ambos `Propuesto`)
- **Librería cliente (`DEC-08` / [ADR-10](../decisions/ADR-10-cartography-and-map-rendering.md), `Propuesto`):** Se propone **`MapLibre GL JS` (`6.21.0`, `BSD-3-Clause`) + `PMTiles` (`4.5.0`, `BSD-3-Clause`) + `@protomaps/basemaps` (`5.7.2`, `BSD-3-Clause`)** en isla cliente `<ClientOnly>` con degradación automática a vista Lista si falta WebGL, conservando **`Leaflet` (`1.9.4`, `BSD-2-Clause`) + `protomaps-leaflet` (`5.1.0`, `BSD-3-Clause`)** como alternativa sin WebGL sobre el mismo archivo `PMTiles` (pendiente de aprobación del propietario).
- **Fuente cartográfica y teselas:** Archivo estático **`PMTiles` recortado a Perú** (datos OSM bajo `ODbL 1.0` con atribución obligatoria `© OpenStreetMap contributors`, alojado con soporte HTTP `Range`, separado de RENIPRESS `ODC-By`).
- **Restricciones estrictas:** **Prohibido** depender de `tile.openstreetmap.org` como infraestructura de producción y **prohibido** usar `nominatim.openstreetmap.org` para geocodificación masiva.
- **Alojamiento US\$0 (`DEC-04` / [ADR-08](../decisions/ADR-08-deployment-and-zero-budget-hosting.md) y [deployment-and-hosting-evaluation.md](./deployment-and-hosting-evaluation.md), `Propuesto`):** La evaluación de segunda ola confirmó que `Cloudflare Pages` (`Cat. 3`, sin tarjeta) limita archivos individuales a **`25 MiB`** (frente a ~`80–250 MiB` de un `peru.pmtiles` detallado) y `Render Free` sufre arranques en frío de ~`50–60 s`. El propietario debe decidir entre `Topología A` (piloto `Cat. 3` sin tarjeta con extracto `<25 MiB`) o `Topología B` (`Cat. 4` con tarjeta en `R2`/`OCI` o micro-VPS ~US\$4–6/mes).

---

## 3. Fase D — Arquitectura de Adquisición y Procesamiento (`DEC-05` y `DEC-14` → [ADR-09](../decisions/ADR-09-data-acquisition-and-update-strategy.md), `Propuesto`; `DEC-06` pospuesta)

### 3.1 Evaluación consolidada de componentes OSS de adquisición y procesamiento
| Componente | Licencia verificada (`F1-03`) | Estado propuesto en MVP | Motivo |
| :--- | :--- | :---: | :--- |
| **`HTTPX`** (alt. `Requests`) | `BSD-3` (`Apache-2.0`) | **Recomendado (propuesto)** | Cliente HTTP moderno con timeouts, reintentos y soporte `async`/TLS. |
| **`BeautifulSoup`** (`bs4`) | `MIT` | **Recomendado (propuesto)** | Suficiente para extraer metadatos HTML corteses de `Gob.pe` respetando `robots.txt`. |
| **`Pydantic`** | `MIT` | **Recomendado (propuesto)** | Validación estricta de contratos/esquemas por fila (probado en `F1-03`: `19.9 ms`/1k filas). |
| **`pandas`** | `BSD-3` | **Recomendado (propuesto)** | Perfilado y comparación de cortes completos RENIPRESS (`36,388` filas en `191.5 ms`). |
| **`pytest`** | `MIT` | **Recomendado (propuesto)** | Pruebas unitarias y de regresión de parsers y reglas espaciales con fixtures locales. |
| **`Pandera`** | `MIT` | Opcional / complementario | Útil si crecen validaciones tabulares en F3; `Pydantic` cubre el MVP inicial. |
| **`pypdf` + `pdfplumber`** | `BSD-3` / `MIT` | Reservado para PDFs nativos *(solo con base legal)* | Sin copias redistribuidas; útil solo si se autoriza lectura puntual de metadatos de normas. |
| **`Scrapy`** | `BSD-3` | **No necesario en MVP** | Sobredimensionado para 2 fuentes (`SRC-01` CSV directo + `SRC-04` paginado cortés). |
| **`Playwright`** | `Apache-2.0` | **Descartado en MVP** | HTTP directo es suficiente; prohibido automatizar navegadores donde no se necesite. |
| **`Tesseract` / `OCRmyPDF`** | `Apache-2.0` / `MPL-2.0` (+ `Ghostscript` `AGPL-3.0`) | **POSPUESTO** (`DEC-06`) | OCR masivo pospuesto por el propietario; requiere benchmark en español y revisión legal `D.L. 822` / `Ghostscript`. |
| **`Apache Tika`** | `Apache-2.0` | **Descartado** | Requiere servidor JVM pesado incompatible con presupuesto cero y simplicidad MVP. |
| **`PyMuPDF`** | **`AGPL-3.0` / Comercial** | **PROHIBIDO / DESCARTADO** | Incompatibilidad de licencia con `Apache-2.0` (`DEC-11`) y presupuesto US\$0. |

### 3.2 Patrón de conector independiente y ciclo de ejecución
Cada fuente autorizada implementa una interfaz desacoplada (`SourceConnector`: `fetch_metadata() → download_or_collect() → parse_to_staging() → validate() → emit_run_report()`):
1. **Aislamiento total:** Un fallo o cambio HTML en `Gob.pe` (`SRC-04`) nunca afecta la ingesta mensual de `RENIPRESS` (`SRC-01`).
2. **Registro obligatorio por `IngestionRun`:** Identificador de fuente, URL consultada, fecha/hora UTC, método de extracción, hash SHA-256 del recurso, versión/fecha de publicación en origen, cantidad de registros leídos/cambiados, errores, resultado de validación, estado de aprobación (`PENDING`/`APPROVED`/`REJECTED`) e historial de cambios (`AuditEvent`).
3. **Prohibición de publicación directa:** Los conectores escriben únicamente en staging/capa cruda y generan `ValidationIssue`; la promoción al catálogo público exige superar reglas deterministas y aprobación humana (`Review`) para lotes con anomalías críticas o normas nuevas.

---

## 4. Fase F — Estrategia Geoespacial y Estado de `DISTRITOS_LIMITES.zip` (IGN)

### 4.1 Traducción de hallazgos empíricos de `INV-03` en reglas deterministas
| Hallazgo empírico `INV-03` (`RENIPRESS_30-11-2026.csv`) | Regla de calidad / revisión obligatoria (sin corrección automática sin evidencia) |
| :--- | :--- |
| `NORTE` = Latitud, `ESTE` = Longitud (diccionario PDF invertido) | El parser fija `lat = NORTE`, `lon = ESTE` en `WGS84` y falla el lote si >5% de coordenadas válidas caen fuera del bounding box de Perú (`lat [-18.5, 0.1]`, `lon [-81.5, -68.5]`). |
| `6,967` activos sin coordenadas (`25.71%`; `193` públicos, `6,673` privados) | Estado `SIN_COORDENADAS`, `is_mappable = false`. Visibles en lista/búsqueda UBIGEO con aviso explícito; cola prioritaria de revisión manual para las `193` IPRESS públicas. |
| `7` coordenadas en `(0,0)` o corruptas | Estado `COORDENADA_INVALIDA`, `is_mappable = false`, `ValidationIssue` severidad `ALTA`. |
| `2,123` activos en `483` clústeres duplicados (`104` multi-UBIGEO, `4` multi-departamento, máximo `126` en un punto y `37` en punto por defecto de Lima) | Regla de detección de clústeres por redondeo a 5 decimales: cualquier clúster con `crosses_ubigeo = true` o `cluster_size >= 3` se clasifica `INCONSISTENCIA_TERRITORIAL` / `DUPLICADO_PENDIENTE`, `is_mappable = false` y se envía a revisión humana. |
| `20` activos a `>500 km` de su departamento declarado (hasta `983 km`) | Cruce punto-en-polígono contra `AdministrativeArea`: discrepancia de departamento/distrito marca `INCONSISTENCIA_TERRITORIAL`, `is_mappable = false`, `ValidationIssue` `CRITICA`. |
| Tentación de sustituir faltantes con centroides | **Prohibido** asignar centroides distritales como coordenadas de un establecimiento. |

### 4.2 Inspección de `DISTRITOS_LIMITES.zip` del IGN
- **Resultado de búsqueda local (`2026-12-04`):** El archivo **`DISTRITOS_LIMITES.zip` no se encuentra disponible localmente** ni en el repositorio ni en los directorios de trabajo accesibles (`scratch`, `Downloads`). En cumplimiento estricto de las restricciones del bloque (no descargar conjuntos de datos sin autorización expresa ni inventar resultados), **no se ejecutó su descarga ni su inspección geométrica interna**.
- **Evidencia previa verificada en `INV-03` ([geospatial-research.md](../research/geospatial-research.md)):** Publicado por el **IGN** en PNDA (`https://www.datosabiertos.gob.pe/dataset/limites-departamentales`, recurso `limites-departamentales`), licencia **`ODC-By 1.0`** (requiere atribución a IGN/PNDA), última modificación declarada **`2023-08-01`**.
- **Pendiente obligatorio previo a F4 (compuerta técnica):** Una vez que el propietario autorice su descarga en entorno local de trabajo, ejecutar una auditoría técnica reproducible sobre los 9 puntos exigidos: (1) procedencia/hash SHA-256, (2) estructura interna ZIP/Shapefile, (3) `.prj`/CRS real (`EPSG:4326` vs. UTM), (4) esquema y formato de códigos `UBIGEO` de 6 dígitos, (5) geometrías inválidas (`ST_IsValid`), (6) cobertura real frente a los `1,891` UBIGEOs `2026` de RENIPRESS (identificando distritos creados `2023–2026`), (7) confirmación de términos `ODC-By`, (8) carga de prueba en `PostGIS`/`QGIS` y (9) dictamen de idoneidad.
- **Estrategia territorial de respaldo determinista:** Mientras `DISTRITOS_LIMITES.zip` no supere esa compuerta, el pipeline aplicará validación en dos niveles con procedencia explícita: (a) integridad del catálogo jerárquico `UBIGEO` (6 dígitos validado al `100%` en `INV-01`), y (b) *bounding box* nacional y departamental como filtro de rechazo de anomalías gruesas (`>500 km`), manteniendo las coordenadas no corroboradas por polígono distrital en estado `DECLARADA_EN_PERU` (nunca promovidas a `COINCIDENTE_CON_DISTRITO` sin polígono oficial verificado).

---

## 5. Cierre de F2 y habilitación de F3 (`2026-12-06`)

Con la aprobación expresa del propietario sobre **`ADR-02` a `ADR-11`** (`2026-12-06`, sumados a `ADR-01` / `Apache-2.0`), **F2 queda formalmente cerrada** y **F3 autorizada para iniciar** bajo las siguientes condiciones vigentes:

1. **Núcleo y paquete aprobados (`ADR-02`–`ADR-11`):**
   - [ADR-02](../decisions/ADR-02-backend-framework.md) (`DEC-01`): **`Django + DRF`** (Aprobado).
   - [ADR-03](../decisions/ADR-03-database-engine.md) (`DEC-03`): **`PostgreSQL + PostGIS`** + `SQLite` dev local (Aprobado).
   - [ADR-04](../decisions/ADR-04-geospatial-and-territorial-limits.md) (`DEC-07`): `7` estados y reglas anti-clúster (Aprobado; descarga IGN **diferida**).
   - [ADR-05](../decisions/ADR-05-search-strategy.md) (`DEC-09`): **`PostgreSQL FTS + unaccent + pg_trgm`** (Aprobado).
   - [ADR-06](../decisions/ADR-06-data-model-and-traceability.md) (`DEC-10`): `17` entidades + 3 capas + `AuditEvent` (Aprobado).
   - [ADR-07](../decisions/ADR-07-frontend-architecture.md) (`DEC-02`): **Paquete 1 — `Vue 3 + TypeScript + Vite + Tailwind CSS v4`** + color principal **`#4DC6E2`** (Aprobado).
   - [ADR-08](../decisions/ADR-08-deployment-and-zero-budget-hosting.md) (`DEC-04`): **Paquete 1 — `Topología A`** (`Cloudflare Pages/Workers` + `Render Free Web` + `Neon Free PostGIS` + `GitHub Actions`, con sus límites y *cold starts* documentados; sin despliegue autorizado todavía) (Aprobado).
   - [ADR-09](../decisions/ADR-09-data-acquisition-and-update-strategy.md) (`DEC-05`/`DEC-14`): **`HTTPX + BS4 + Pydantic + pandas + pytest`** + `Cron`/`Task Scheduler`/`GitHub Actions` (Aprobado).
   - [ADR-10](../decisions/ADR-10-cartography-and-map-rendering.md) (`DEC-08`): **`MapLibre GL JS + PMTiles`** compacto (`<25 MiB`) + vista Lista obligatoria (Aprobado).
   - [ADR-11](../decisions/ADR-11-publication-retention-and-traceability.md) (`DEC-12`/`DEC-13`): Ciclo 9 etapas + **Opción 1 para `SUSTITUIDO`** (Aprobado).
2. **Decisiones pospuestas/diferidas que siguen vigentes:** `DEC-06` (OCR masivo) y orientación rabia/mordeduras siguen **pospuestas**; la descarga e inspección de `DISTRITOS_LIMITES.zip` (IGN) sigue **diferida/bloqueada** para tareas dependientes de F4; los controles manuales de GitHub (`main` protegida, *Secret Scanning*, *Push Protection*) siguen **pendientes** del propietario.
3. **Restricción de inicio de F3:** El inicio autorizado de F3 **no** autoriza todavía desplegar servicios en producción, asumir costes ni descargar datos no autorizados.

----

# ADR-07 — Arquitectura frontend independiente, framework y Tailwind CSS (`DEC-02`)

- **Identificador:** `ADR-07` *(siguiente identificador libre tras `ADR-01`–`ADR-06`)*
- **Decisión asociada:** `DEC-02` ([docs/decisions/decision-register.md](./decision-register.md))
- **Fase:** F2 — Arquitectura y diseño funcional
- **Fecha de redacción:** `2026-12-04`
- **Fecha de aprobación:** `2026-12-06`
- **Estado:** **`Aprobado`** *(por decisión expresa del propietario el `2026-12-06` bajo **Paquete 1**: `Vue 3 + TypeScript + Vite + Tailwind CSS v4` + color principal `#4DC6E2`; todavía sin paquetes instalados ni aplicación frontend implementada).*

---

## 1. Contexto
En el diseño F2 inicial se había planteado un frontend integrado al backend (`Django Templates + HTMX`). Posteriormente, el propietario estableció una directriz explícita: **el frontend ciudadano debe estar arquitectónicamente separado del backend** y utilizar **Tailwind CSS** como tecnología de estilos junto con un sistema de diseño tokenizado ([sanvia-design-system.md](../design-system/sanvia-design-system.md)).

El MVP ciudadano comprende exclusivamente dos módulos públicos de solo lectura (**Directorio de establecimientos sanitarios** con `27,101` fichas activas + mapa interactivo, y **Biblioteca normativa** con metadatos y enlaces oficiales), sin autenticación ciudadana, bajo licencia `Apache-2.0` (`DEC-11` aprobada), presupuesto inicial US\$0 y desarrollo local en Windows por un desarrollador individual.

## 2. Problema
Se debe definir:
1. Cómo organizar la separación entre el frontend ciudadano independiente y el backend REST + backoffice interno (`Django Admin` si se aprueba `ADR-02`).
2. Qué framework frontend OSS y qué estrategia de renderizado (**SSR / SSG / híbrido** vs. **SPA pura**) maximizan SEO para miles de fichas públicas, velocidad en teléfonos económicos con conectividad limitada, accesibilidad WCAG 2.2 AA, integración con mapas interactivos (`PMTiles`) y sostenibilidad para un desarrollador individual.
3. Cómo integrar **Tailwind CSS `v4.3.5`** sin duplicar tokens ni introducir complejidad innecesaria.

## 3. Requisitos
- Separación arquitectónica clara: frontend ciudadano independiente consumiendo `/api/v1/*`; administración interna separada en el backend.
- Capacidad de operar ambos componentes bajo un **mismo dominio vía proxy inverso** (evitando problemas de CORS en producción) dentro de un **monorepo** (`backend/` y `frontend/`).
- Excelente SEO para fichas individuales de establecimientos (`/directorio/:cod_ipress`) y normas (`/normativa/:id`).
- Carga inicial reducida y fluida en teléfonos Android económicos y redes móviles lentas en el Perú.
- Accesibilidad WCAG 2.2 AA y soporte limpio para islas interactivas de mapas (`PMTiles` + `MapLibre GL JS`/`Leaflet`).
- Integración nativa con **Tailwind CSS `v4.3.5`** (`@tailwindcss/vite` + `@theme` *CSS-first*).
- Licencias OSS 100% compatibles con `Apache-2.0` (`DEC-11`), compatibilidad con Windows y presupuesto US\$0 en licencias.

## 4. Evaluación: frontend integrado vs. independiente y topología de repositorio

| Dimensión | Frontend integrado (`Django Templates + HTMX`) *(revisado/descartado por directriz)* | Frontend independiente en monorepo (`backend/` + `frontend/`) *(adoptado como marco)* |
| :--- | :--- | :--- |
| Separación de responsabilidades | Acoplado al ciclo de plantillas del backend | **Separación estricta:** contrato REST versionado (`/api/v1/*`) desacoplado de la interfaz ciudadana |
| Sistema de diseño y componentes | Plantillas parciales con menor tipado de propiedades | Componentes fuertemente tipados en TypeScript + tokens Tailwind CSS v4 verificables |
| Administración interna | Compartida en el mismo framework | `Django Admin` permanece como interfaz interna aislada (`/admin/`), sin mezclar código ciudadano |
| Despliegue y dominio | Un solo servicio | **Mismo dominio vía proxy inverso** (`/` → frontend; `/api/v1/*` y `/admin/*` → backend), evitando CORS en producción y permitiendo despliegues independientes si el proyecto crece |

## 5. Comparación de frameworks y estrategias de renderizado (`17` criterios)

Versiones y licencias verificadas en vivo en `registry.npmjs.org` el `2026-12-04`:
- **`Nuxt` (`4.7.1`, `MIT`) + `Vue 3` (`3.5.47`, `MIT`) + `TypeScript` (`7.0.2`, `Apache-2.0`) + `Vite` (`8.4.1`, `MIT`)**
- **`Vue 3` (`3.5.47`, `MIT`) + `TypeScript` (`7.0.2`, `Apache-2.0`) + `Vite` (`8.4.1`, `MIT`)** *(SPA pura)*
- **`React` (`19.3.1`, `MIT`) + `TypeScript` (`7.0.2`, `Apache-2.0`)** *(con `Vite` SPA o meta-framework como `Next.js`)*

| Criterio | 1. **`Nuxt 4 + Vue 3 + TS`** *(Renderizado híbrido)* | 2. **`Vue 3 + TS + Vite`** *(SPA pura)* | 3. **`React 19 + TS`** *(contraste)* |
| :--- | :--- | :--- | :--- |
| **Madurez y mantenimiento** | Muy alta (`4.7.1`, `2026-11-30`), respaldo comunitario y de ecosistema Vue | Muy alta (`3.5.47`, `2026-12-03`), núcleo estable y ligero | Muy alta (`19.3.1`, `2026-10-14`), ecosistema masivo |
| **Licencia** | `MIT` (compatible con `Apache-2.0`) | `MIT` (compatible con `Apache-2.0`) | `MIT` (compatible con `Apache-2.0`) |
| **Ecosistema OSS** | Router, `useFetch`, `<Head>`/`SEO`, `routeRules` e islas cliente integrados | Requiere ensamblar `vue-router`, `@unhead/vue` y caché | Enorme, pero fragmentado; SSR real suele acoplar a `Next.js`/Vercel |
| **Seguridad** | Escape HTML por defecto, separación de variables `runtimeConfig` (públicas vs. privadas SSR) | Escape por defecto; toda config queda expuesta en cliente | Escape por defecto; mayor superficie si se adoptan Server Actions complejos |
| **Rendimiento móvil / red lenta** | **Alto:** HTML ya renderizado en primer byte (FCP rápido) + hidratación selectiva; mapa cargado diferido en `<ClientOnly>` | Bueno tras caché, pero **peor carga inicial** (descarga y ejecuta JS antes de mostrar el contenido de la ficha) | Similar a SPA o más pesado en JS base si incluye meta-framework |
| **Accesibilidad** | Semántica HTML directa en SFC + gestión de títulos/enfoque entre rutas | Buena, requiere gestionar anuncios de ruta y `<title>` manualmente | Buena (bibliotecas como Radix/React Aria), pero mayor boilerplate |
| **SEO (fichas IPRESS y normas)** | **Excelente:** HTML completo, `<title>`, `<meta>` y datos estructurados por cada una de las `27,101` fichas desde servidor | **Limitado:** SPA vacía inicial; indexación dependiente de ejecución JS y sin vistas previas sociales fiables | Limitado en SPA pura; excelente con meta-framework pero con mayor complejidad |
| **SSR / SSG / Híbrido** | **Híbrido nativo (`routeRules`):** SSR cacheado/SWR para fichas dinámicas + prerender estático para Inicio/Acerca + `<ClientOnly>` para el mapa | Solo CSR (SPA); sin SSR nativo | Requiere `Next.js` / `React Router` SSR (mayor curva y riesgo de acople a proveedor) |
| **Experiencia de desarrollo** | Muy ergonómica (SFC, auto-imports controlados, tipado de rutas) | Muy simple y directa | Buena, pero mayor verborrea JSX/hooks/estado |
| **Compatibilidad Tailwind CSS v4** | **Nativa** vía `@tailwindcss/vite` (`4.3.5`) | **Nativa** vía `@tailwindcss/vite` (`4.3.5`) | **Nativa** vía `@tailwindcss/vite` (`4.3.5`) |
| **Complejidad para 1 desarrollador** | Media-baja (convenciones claras evitan ensamblar 6 librerías) | **Mínima** en build y despliegue | Media-alta (más decisiones de estado, router, fetching y SSR) |
| **Compatibilidad con Windows** | Verificada sobre Node.js nativo en Windows | Excelente sobre Node.js nativo en Windows | Excelente sobre Node.js nativo en Windows |
| **Coste operativo (US\$0)** | US\$0 en licencias; **requiere pequeño proceso Node (`Nitro`, ~80–150 MB RAM)** en SSR *(en [ADR-08](./ADR-08-deployment-and-zero-budget-hosting.md) `Topología A` `Cat. 3` sin tarjeta el límite de `10 ms` CPU en Workers favorece modo prerenderizado/estático o `Vue 3 + Vite`; SSR continuo requiere `Topología B`)* | US\$0 en licencias y **0 MB de proceso servidor** (archivos estáticos puros en proxy/CDN, compatible con `Topología A` de [ADR-08](./ADR-08-deployment-and-zero-budget-hosting.md)) | Igual que Nuxt (si usa SSR) o que Vue+Vite (si SPA pura) |
| **Integración con API REST** | Excelente (`useFetch` / cliente tipado con llamada interna servidor-servidor en SSR y misma URL en cliente) | Excelente (`fetch` / cliente tipado sobre `/api/v1/*`) | Excelente (`fetch` / `TanStack Query`) |
| **Facilidad de pruebas** | Muy buena (`Vitest`, `@nuxt/test-utils`, `axe-core`) | Muy buena (`Vitest`, `@vue/test-utils`, `axe-core`) | Muy buena (`Vitest`, Testing Library, `axe-core`) |
| **Mantenimiento futuro** | Alto orden estructural y alineado con `F1-03` (familia Vue 3) | Muy limpio y mínimo si nunca se requiere SSR | Mayor rotación de patrones en ecosistema React |

## 6. Evaluación de Tailwind CSS (`v4.3.5`)
- **Versión y licencia:** `tailwindcss@4.3.5` y `@tailwindcss/vite@4.3.5` (`MIT`, `2026-11-06`), 100% compatible con `Apache-2.0` (`DEC-11`).
- **Configuración *CSS-first*:** Utiliza `@import "tailwindcss";` y `@theme { ... }` en CSS nativo (sin depender del `tailwind.config.js` heredado de v3), exponiendo los tokens semánticos de [design-tokens.md](../design-system/design-tokens.md) como variables CSS nativas y clases utilitarias desde una única fuente de verdad.
- **Rendimiento:** Generación bajo demanda con *tree-shaking* automático (<15 KB CSS gzipped típico), óptimo para conectividad limitada.

## 7. Evidencia
- Verificación en vivo en `registry.npmjs.org` el `2026-12-04` (`tailwindcss@4.3.5`, `@tailwindcss/vite@4.3.5`, `vue@3.5.47`, `nuxt@4.7.1`, `vite@8.4.1`, `react@19.3.1`, `typescript@7.0.2`, `maplibre-gl@6.21.0`, `leaflet@1.9.4`).
- Validación matemática de `24/24` pares de contraste WCAG 2.2 AA de la paleta semántica propuesta en [design-tokens.md](../design-system/design-tokens.md).
- Especificaciones de soporte en `docs/design-system/` y contratos desacoplados en [ux-ui-and-api-contracts.md](../architecture/ux-ui-and-api-contracts.md).

## 8. Licencias
Todas las herramientas propuestas usan licencias permisivas (`MIT` en `Nuxt`, `Vue 3`, `Vite`, `Tailwind CSS`; `Apache-2.0` en `TypeScript`; `BSD-2/3` en `Leaflet`/`MapLibre`/`PMTiles`), **plenamente compatibles con `Apache-2.0` (`DEC-11`)** y presupuesto US\$0.

## 9. Seguridad y comunicación con API
- Despliegue recomendado **bajo el mismo dominio vía proxy inverso** (`/` → frontend; `/api/v1/*` → backend REST; `/admin/*` → `Django Admin` aislado), eliminando CORS en producción y evitando exponer tokens administrativos al frontend ciudadano.
- Cero autenticación ciudadana en el MVP; cabeceras `CSP`/`HSTS`/`X-Content-Type-Options`, separación estricta entre variables públicas y privadas y manejo accesible de errores de red (ver [ux-ui-and-api-contracts.md](../architecture/ux-ui-and-api-contracts.md), Sección 5).

## 10. Ventajas, desventajas y riesgos
- **Ventajas de `Nuxt 4 + Vue 3 + TypeScript + Tailwind CSS v4` (híbrido):** Resuelve el SEO real de `27,101` fichas IPRESS y la biblioteca normativa (donde una SPA pura flaquea), acelera el primer renderizado en teléfonos económicos, aísla el mapa `PMTiles` en `<ClientOnly>` para no bloquear el HTML inicial y mantiene la familia Vue 3 ya evaluada en `F1-03` sin acoplarse a un proveedor comercial.
- **Desventajas y riesgos:** Añade un pequeño proceso Node.js (`Nitro`) en producción si se activa SSR (acoplado a la decisión de [ADR-08](./ADR-08-deployment-and-zero-budget-hosting.md) / `DEC-04`: `Topología A` sin tarjeta impone `10 ms` de CPU en Workers, mientras `Topología B` habilita SSR completo), y requiere disciplina para evitar errores de hidratación entre servidor y cliente. **Mitigación:** Nuxt permite activar prerenderizado/modo estático o adoptar **`Vue 3 + TypeScript + Vite`** como plan B si el propietario aprueba `Topología A` estrictamente sin tarjeta en `ADR-08`.

## 11. Consecuencias (incluyendo impacto justificado en `ADR-02`)
1. **Revisión justificada de `ADR-02` (`DEC-01`):** La recomendación de `Django + DRF` en [ADR-02](./ADR-02-backend-framework.md) sigue siendo plenamente válida, pero su rol cambia de servir plantillas ciudadanas a actuar exclusivamente como **API REST v1 (`/api/v1/*`) + servicios de dominio + ingesta + backoffice interno aislado (`Django Admin`)**. Esto mantiene la mayor ventaja de Django (backoffice de curaduría listo) mientras concede independencia total al frontend ciudadano.
2. **Despliegue ([ADR-08](./ADR-08-deployment-and-zero-budget-hosting.md) / `DEC-04`, `Propuesto`):** La selección entre `Nuxt 4` híbrido SSR y el respaldo estático `Vue 3 + TypeScript + Vite` debe decidirse conjuntamente con `ADR-08` (`Topología A` `Cat. 3` sin tarjeta vs. `Topología B` VPS Linux bajo mismo dominio).
3. **Sistema de diseño:** Toda implementación futura en F6 seguirá [sanvia-design-system.md](../design-system/sanvia-design-system.md), [design-tokens.md](../design-system/design-tokens.md), [component-guidelines.md](../design-system/component-guidelines.md), [accessibility.md](../design-system/accessibility.md) y [page-specifications.md](../design-system/page-specifications.md).

## 12. Decisión adoptada por el propietario (`2026-12-06` — Paquete 1)
En coherencia con la aprobación del **Paquete 1** de despliegue US\$0 sin tarjeta ([ADR-08](./ADR-08-deployment-and-zero-budget-hosting.md) — `Topología A`), el propietario aprobó expresamente:
1. **Stack frontend aprobado:** **`Vue 3 + TypeScript + Vite + Tailwind CSS v4`** (`@tailwindcss/vite`) como aplicación ciudadana independiente en monorepo (`backend/` + `frontend/`), servida como artefacto estático en `Cloudflare Pages` bajo el mismo dominio vía `Cloudflare Workers` (`/api/v1/*` hacia backend REST; `/admin/*` aislado en `Django Admin`). **`Nuxt 4` (híbrido SSR/cliente)** se conserva como ruta evolutiva documentada y compatible a nivel de componentes Vue 3 únicamente si en el futuro se aprueba migrar a `Topología B` (VPS Linux con proceso Node), mientras `React + TypeScript` y `Django Templates + HTMX` quedan descartados.
2. **Color principal de identidad visual aprobado:** **`#4DC6E2`** (reemplazando la propuesta preliminar `#0F5C6E`). Para garantizar cumplimiento verificable de contraste **WCAG 2.2 AA** sobre fondos claros (`#4DC6E2` logra `9.36:1` con tinta oscura `#121212`, pero solo `2.00:1` con `#FFFFFF`), `#4DC6E2` se emplea como color principal de marca y superficie de acción primaria con texto oscuro `#121212`, complementado con un tono cian oscuro derivado (`#0E6B82`, `6.10:1` sobre `#FFFFFF`) para texto de enlaces y anillo `focus-visible` (ver [design-tokens.md](../design-system/design-tokens.md)).

## 13. Estado
**`Aprobado`** (`2026-12-06`, bajo **Paquete 1**; sin dependencias instaladas ni aplicación frontend implementada todavía).

## 14. Trazabilidad de cierre (`DEC-02`)
Esta aprobación cierra `DEC-02` dentro del marco del Paquete 1. La migración a `Nuxt 4` SSR requerirá una revisión posterior acoplada a `ADR-08` si el propietario autoriza infraestructura con proceso Node en producción.

---

# Especificación de Accesibilidad WCAG 2.2 AA — SANVIA (Fase F2 — Aprobado)

- **Estado:** **`Aprobado`** *(criterios normativos verificables aprobados el `2026-12-06` bajo [ADR-07](../decisions/ADR-07-frontend-architecture.md); todavía no ejecutados ni auditados sobre interfaz funcional hasta F6/F9).*
- **Estándar objetivo:** **W3C WCAG 2.2 Nivel AA** (con énfasis en navegación por teclado, contraste real, formularios seguros, alternativa no espacial para mapas y usabilidad en móviles económicos).

---

## 1. Requisitos verificables por dimensión

### 1.1 Teclado y foco (`2.1.1`, `2.1.2`, `2.4.3`, `2.4.7`, `2.4.11`)
- **Operación 100% sin ratón:** Toda búsqueda, filtro territorial, tab `Lista`/`Mapa`, paginación, acordeón, menú móvil, modal y enlace externo debe poder operarse usando `Tab`, `Shift+Tab`, `Enter`, `Espacio`, `Escape` y teclas de flecha donde corresponda.
- **Orden lógico:** El orden de tabulación sigue el orden visual de lectura (enlace *"Saltar al contenido principal"* como primer elemento enfocable).
- **Foco visible y no oculto (`WCAG 2.2 2.4.11`):** Anillo `2px solid #0E6B82` (derivado oscuro accesible del color principal aprobado `#4DC6E2`) con `offset: 2px` (`6.10:1` sobre `#FFFFFF`); ningún encabezado fijo ni banner puede tapar el elemento enfocado. Los botones con fondo `#4DC6E2` usan texto oscuro `#121212` (`9.36:1`, PASS AAA).
- **Cero trampas de teclado:** Modales y menús móviles implementan *focus trap* únicamente mientras están abiertos y se cierran siempre con `Escape`, devolviendo el foco al elemento disparador.
- **Activación semántica:** Usar `<button>` para acciones, `<a href>` para navegación y `<select>`/`<input>` nativos siempre que sea posible (prohibido `<div onClick>`).

### 1.2 Contraste y percepción no dependiente del color (`1.4.1`, `1.4.3`, `1.4.11`)
- **Texto normal (`<18pt` / `<24px`):** Ratio mínimo **`4.5:1`** (paleta SANVIA verificada entre `5.91:1` y `18.73:1` en [design-tokens.md](./design-tokens.md)).
- **Texto grande (`>=18pt` o `>=14pt` negrita):** Mínimo **`3.0:1`**.
- **Bordes de controles UI, iconos de estado y foco:** Mínimo **`3.0:1`** (paleta SANVIA verificada entre `4.10:1` y `7.56:1`).
- **Nunca solo color:** Todo estado de confianza geográfica (`VERIFICADA`, `DECLARADA`, `SIN_COORDENADAS`), vigencia normativa (`VIGENTE`, `MODIFICADA`, `DEROGADA`, `NO_VERIFICADA`) y error de formulario combina **texto explícito + icono + color**.

### 1.3 Formularios y mensajes de error (`3.3.1`, `3.3.2`, `3.3.3`)
- Etiquetas `<label>` visibles permanentemente (prohibido usar `placeholder` como única etiqueta).
- Errores vinculados programáticamente mediante `aria-invalid="true"` y `aria-describedby` hacia el mensaje concreto en lenguaje llano.
- Conservación íntegra de los filtros y texto escritos por el usuario ante cualquier error de validación o caída de API.
- Regiones `aria-live="polite"` para anunciar el recuento de resultados tras filtrar (*"Se encontraron 42 establecimientos"*) y `role="alert"` para errores bloqueantes.

### 1.4 Mapas y alternativa no espacial (`1.1.1`, `2.1.1`)
- **Principio de paridad:** Ninguna información sanitaria o territorial crítica puede existir **únicamente** dentro del lienzo del mapa.
- Todo establecimiento y su dirección, `UBIGEO`, categoría y estado de confianza deben ser consultables en la **vista de lista accesible** sin interactuar con el mapa.
- El contenedor del mapa incluye `role="region"` con `aria-label` descriptivo, aviso visible del número de resultados no mapeables (`unmapped_matching_count`), controles de zoom accesibles por teclado y un enlace previo para saltar el mapa hacia la lista de resultados.

### 1.5 Movimiento, objetivos táctiles, zoom y *reflow* (`1.4.4`, `1.4.10`, `2.3.3`, `2.5.8`)
- **Movimiento reducido:** Bajo `@media (prefers-reduced-motion: reduce)` se eliminan animaciones de transición, *scroll* animado y pulsaciones de *skeleton*.
- **Objetivos táctiles (`WCAG 2.2 2.5.8`):** Objetivo mínimo práctico **`44x44px`** (superando holgadamente el mínimo AA de `24x24px`), con separación mínima de `8px` (`space-2`) entre botones adyacentes.
- **Zoom y *reflow*:** Usable al `200%` de tamaño de texto y hasta `400%` en `1280px` (equivalente a `320px` de ancho CSS) **sin scroll horizontal bidimensional** ni solapamiento de texto (salvo el visor del mapa y tablas complejas contenidas con scroll propio accesible).

---

## 2. Matriz de pruebas de aceptación (Aprobado / Fallido)

*(Criterios verificables a ejecutar durante F6 y F9; actualmente no ejecutados sobre UI por no existir frontend implementado.)*

| ID | Prueba de aceptación | Método de verificación | Criterio de **APROBADO** | Criterio de **FALLIDO** |
| :---: | :--- | :--- | :--- | :--- |
| `ACC-01` | Recorrido completo solo con teclado (Inicio → Directorio → Ficha y Biblioteca → Ficha) | Prueba manual sin ratón (`Tab`/`Enter`/`Escape`) | 100% de acciones alcanzables, orden lógico, foco siempre visible, `0` trampas | Algún filtro, modal o ficha inaccesible o foco invisible |
| `ACC-02` | Contraste de todos los tokens en estados default/hover/focus/error | Fórmula WCAG + `axe-core` / DevTools | 100% texto normal `>=4.5:1`, texto grande y controles UI `>=3.0:1` | Cualquier par por debajo del umbral AA |
| `ACC-03` | Comprensión sin color (simulación acromatopsia / escala de grises) | Filtro escala de grises + revisión visual | Confianza geográfica, vigencia y errores comprensibles solo por texto + icono | Algún estado se distingue solo por tono de color |
| `ACC-04` | Consulta de Directorio sin usar el mapa | Desactivar mapa / navegar solo en vista Lista | Todos los establecimientos (mapeables y no mapeables) y direcciones accesibles | Información disponible solo haciendo clic en un pin |
| `ACC-05` | Formularios, errores y anuncios `aria-live` | Lector de pantalla (NVDA en Windows) + envío inválido / API 500 | Errores leídos junto al campo, valores preservados, resultados anunciados | Error silencioso, etiqueta faltante o pérdida de texto |
| `ACC-06` | *Reflow* `320px` y zoom `200%` | Viewport `320x568` + zoom navegador `200%` | Sin scroll horizontal en página, texto legible, sin texto cortado | Texto solapado, botones cortados o scroll horizontal global |
| `ACC-07` | Objetivos táctiles en móvil | Inspección DOM en viewport móvil (`360px`) | Controles principales `>=44x44px` y todos los interactivos `>=24x24px` | Botones/paginación/chips táctiles `<24px` o solapados |
| `ACC-08` | Preferencia de movimiento reducido | Emulación `prefers-reduced-motion: reduce` | Transiciones <= `0.01ms`, sin animaciones continuas ni parpadeos | Animaciones activas ignorando la preferencia |
| `ACC-09` | Auditoría automatizada base | `axe-core` + Lighthouse Accessibility | `0` violaciones críticas/serias WCAG 2.2 AA en todas las rutas MVP | Cualquier violación crítica o seria sin corregir |

---

# Guía de Componentes del Sistema de Diseño — SANVIA (Fase F2 — Aprobado)

- **Estado:** **`Aprobado`** *(aprobado el `2026-12-06` bajo [ADR-07](../decisions/ADR-07-frontend-architecture.md); especificación de anatomía, variantes, comportamiento responsive y estados; sin componentes implementados todavía).*
- **Dependencia directa:** Todos los componentes consumen exclusivamente los tokens semánticos de [design-tokens.md](./design-tokens.md) y cumplen los criterios de [accessibility.md](./accessibility.md).

---

## 1. Matriz estándar de estados interactivos y no interactivos

### 1.1 Reglas transversales para componentes interactivos (`7` estados obligatorios)
| Estado | Comportamiento visual y semántico estándar |
| :--- | :--- |
| **`Default`** | Tokens semánticos base (`action-primary`, `surface-base`, `border-strong`), altura táctil mínima `44px`. |
| **`Hover`** | Cambio de superficie (`action-primary-hover` o `surface-muted`) y subrayado en enlaces en `duration-fast` (`150ms`). |
| **`Focus-visible`** | Anillo exterior `2px solid var(--color-focus-ring)` con `outline-offset: 2px`; **nunca** `outline: none` sin reemplazo visible. |
| **`Active`** | Oscurecimiento sutil o borde enfatizado sin desplazamiento brusco de layout. |
| **`Disabled`** | `opacity` controlada preservando lectura o token neutro, `cursor: not-allowed`, `aria-disabled="true"` (sin responder a teclado/clic). |
| **`Loading`** | Indicador de carga accesible (`aria-busy="true"`, `aria-live="polite"`), bloqueo de doble envío y etiqueta textual (p. ej. *"Buscando..."*). |
| **`Error`** | Borde `status-error-border`, fondo `status-error-bg`, texto `status-error-text`, icono de alerta y mensaje enlazado vía `aria-describedby` + `aria-invalid="true"`. |

### 1.2 Componentes no interactivos (tarjetas informativas, badges, alertas, bloques de procedencia)
Aplican únicamente los estados pertinentes: **normal/informativo**, **verificado (`success`)**, **advertencia (`warning`)**, **error/derogado (`error`)**, **no verificado (`unverified`)**, **dato ausente/incompleto** y **cargando (*skeleton*)**.

---

## 2. Estructura global

| Componente | Anatomía | Variantes / Densidad | Comportamiento responsive y casos límite |
| :--- | :--- | :--- | :--- |
| **Header** | Enlace *"Saltar al contenido principal"*, área de identidad SANVIA, navegación principal, acceso rápido Línea 113 | Fijo discreto (`64px`, `surface-base`, borde `border-subtle`) | En `<1024px` colapsa enlaces secundarios al menú móvil sin ocultar el acceso al buscador o identidad. |
| **Logo y área de identidad** | Marca textual `SANVIA` + subtítulo breve (*Información de salud pública — Perú*), enlazado a `/` | Compacta (móvil) y extendida (escritorio) | No suplantar escudos ni logotipos del MINSA/SUSALUD. |
| **Navegación principal** | Lista semántica `<nav>` con `Inicio`, `Directorio`, `Biblioteca normativa`, `Acerca y fuentes` | Activo marcado con borde inferior `action-primary` + `aria-current="page"` | Estados: `default`, `hover`, `focus-visible`, `active`. |
| **Navegación móvil** | Botón menú `44x44px` (`aria-expanded`, `aria-controls`) + *drawer* lateral con *focus trap* y cierre por `Escape` | Única variante accesible | Bloquea scroll del fondo al abrirse y devuelve foco al disparador al cerrarse. |
| **Breadcrumbs** | `<nav aria-label="Ruta de navegación">` con `<ol>`: `Inicio / Directorio / Ficha` | Compacta (`text-sm`) | En móvil trunca niveles intermedios preservando enlace al listado padre. |
| **Contenedor de contenido** | `<main id="main-content">` (`max-w-[1200px]`, padding `space-5`/`space-7`) | Estándar (`12 cols`) y lectura editorial (`max-w-[68ch]`) | Evita desbordamiento horizontal a `320px` y con zoom `200%`–`400%`. |
| **Footer** | Identidad independiente, enlaces a Directorio/Normativa/Fuentes/Licencia `Apache-2.0`, atribución `RENIPRESS (ODC-By)` y `OSM (ODbL)` | `surface-subtle` con borde superior `border-subtle` | Apila columnas verticalmente en móvil. |
| **Avisos institucionales** | Banner sobrio con icono + texto claro de límites no clínicos y derivación a **Línea 113 Salud** | Compacto (cabecera de fichas) y extendido (portada) | Nunca ocultable permanentemente en fichas donde exista riesgo de confusión clínica. |

---

## 3. Componentes de búsqueda y filtrado

- **Campo de búsqueda:** `<label>` visible siempre asociado por `for/id`, input `16px` (`min-h-[44px]`), botón limpiar (`44x44px`), soporte de `Enter`; soporta los 7 estados interactivos (conservando el texto ante error de API).
- **Botón de búsqueda:** Variante `primary` (`action-primary` `#4DC6E2`, texto oscuro `action-primary-text` `#121212` para `9.36:1` WCAG 2.2 AA); ancho completo en móvil si está apilado; entra en estado `loading` durante la consulta.
- **Filtros y selectores (`Departamento → Provincia → Distrito`, `Sector`, `Categoría`, `Institución`, `Vigencia`):** En escritorio panel lateral visible (`4 cols`); en móvil botón *"Filtros (N)"* que abre modal/*drawer* accesible. Selectores dependientes se deshabilitan (`disabled`) hasta elegir el nivel superior y muestran estado `loading` si cargan opciones.
- **Etiquetas de filtros activos (chips):** Píldoras (`radius-full`) con texto + botón `×` con `aria-label="Quitar filtro <nombre>"` y enlace *"Limpiar todos"*.
- **Ordenamiento:** `<select>` nativo accesible (`Relevancia`, `Nombre A–Z`, `Más recientes`) vinculado a la URL (`query string`) para compartir y navegar con botón Atrás.
- **Paginación:** `<nav aria-label="Paginación">` con `Anterior`, páginas numeradas (`aria-current="page"`), `Siguiente` y conteo explícito (*"Mostrando 1–20 de N resultados"*).
- **Estado sin resultados:** Icono neutro, título claro, explicación de filtros activos y botón directo *"Limpiar filtros"*.

---

## 4. Componentes del Directorio de establecimientos

- **Tarjeta de establecimiento (`EstablishmentCard`):**
  - *Anatomía:* Encabezado (`NOMBRE` enlazado a la ficha + badge `CATEGORIA` y `SECTOR`), cuerpo (`DIRECCION`, `DISTRITO / PROVINCIA / DEPARTAMENTO`, código `COD_IPRESS` en `tabular-nums`), pie (indicador de confianza geográfica + fuente y fecha de corte).
  - *Densidad:* Cómoda por defecto (`space-5`/`space-6`); si faltan categoría (`SIN_CATEGORIA`) o dirección, muestra texto explícito *"No registrado en fuente oficial"*.
- **Ficha individual:** Secciones ordenadas: (1) Encabezado y estado `ACTIVO`, (2) Dirección y `UBIGEO`, (3) Ubicación geográfica y mapa (o recuadro de ubicación no verificada), (4) Contacto/horario (omitiendo placeholders con nota aclaratoria), (5) Procedencia, licencia `ODC-By` y fecha de corte, (6) Derivación a **Línea 113 Salud**.
- **Indicador de confianza geográfica (`ConfidenceBadge`):** Combina **icono + etiqueta textual + color semántico**:
  - `VERIFICADA_MANUALMENTE` / `COINCIDENTE_CON_DISTRITO` → `success` (icono verificación).
  - `DECLARADA_EN_PERU` → `warning` (icono aviso: *"Coordenada oficial sin corroboración distrital"*).
  - `SIN_COORDENADAS` / `INCONSISTENCIA_TERRITORIAL` / `DUPLICADO_PENDIENTE` → `unverified` (icono mapa tachado: *"Sin ubicación verificada en mapa — ver dirección"*).
- **Mapa y alternativa textual al mapa:** Contenedor `radius-lg` cargado como isla cliente (`<ClientOnly>`), con controles accesibles de zoom/centrado, atribución `OSM/ODbL`, contador de resultados ocultos del mapa (`unmapped_matching_count`) y botón/tab explícito **"Ver como lista"** para usuarios de teclado, lectores de pantalla o conexiones lentas.
- **Bloque de fuente y fecha de actualización:** Muestra siempre `Fuente: RENIPRESS (SUSALUD vía PNDA)`, `Licencia: ODC-By 1.0`, `Corte oficial: YYYY-MM-DD` y `Última verificación`.

---

## 5. Componentes de la Biblioteca normativa

- **Tarjeta documental (`DocumentCard`):** Título oficial enlazado a la ficha, número y tipo de norma (`RM`, `DS`, `NTS`, `Directiva`), institución emisora, fecha de publicación, badge de vigencia (`VIGENTE`=`success`, `MODIFICADA`=`warning`, `DEROGADA`=`error`, `NO_VERIFICADA`=`unverified`) y enlace rápido a fuente oficial.
- **Ficha documental:** Metadatos estructurados (institución, tipo, número, fecha de publicación, fecha de vigencia si verificada, última revisión humana), resumen editorial (si existe), bloque de relaciones normativas (`Modifica a`, `Derogada por`), botón destacado **"Abrir documento en fuente oficial"** (identificado como enlace externo con `rel="noopener noreferrer"` e icono de salida externa), bloque de procedencia y **advertencia permanente** sobre que localizar una norma no equivale a interpretación jurídica ni consejo sanitario validado.

---

## 6. Componentes transversales

| Componente | Variantes | Estados obligatorios / Casos límite |
| :--- | :--- | :--- |
| **Botones** | `primary`, `secondary`, `ghost`, `danger` (solo acciones destructivas de filtro/cierre) | 7 estados interactivos; nunca botón solo-icono sin `aria-label`. |
| **Enlaces** | Inline (siempre subrayado), navegación, externo (icono + texto accesible *"abre en fuente oficial"*) | `default`, `hover`, `focus-visible`, `active`, `visited` (en listados largos). |
| **Badges** | `neutral`, `info`, `success`, `warning`, `error`, `unverified` | No interactivos; siempre texto explícito + icono opcional (nunca solo color). |
| **Alertas** | `info`, `warning`, `error`, `success` | `role="status"` (info/éxito) o `role="alert"` (errores críticos); borde izquierdo enfatizado + icono. |
| **Tooltips** | Breve aclaración sobre términos técnicos (`UBIGEO`, `IPRESS`, `ODC-By`) | Activables por `hover` **y** `focus` de teclado; cierre con `Escape`; nunca albergan enlaces ni información crítica oculta. |
| **Popovers** | Contenido contextual interactivo (ej. detalle de atribución) | Cierre con `Escape` y clic exterior; foco gestionado. |
| **Modales** | Filtros móviles, confirmación o aviso ampliado | `role="dialog"`, `aria-modal="true"`, *focus trap*, cierre por `Escape` y restauración de foco. |
| **Tabs** | Cambio `Lista` / `Mapa` en Directorio | Patrón WAI-ARIA `tablist`/`tab`/`tabpanel`, flechas izquierda/derecha. |
| **Listas y tablas** | Listas semánticas `<ul>/<dl>` y tablas con `<th scope="col">` | En móvil las tablas complejas colapsan a tarjetas o scroll horizontal con indicador accesible (`tabindex="0"`). |
| **Skeletons / Loading** | Tarjeta *skeleton*, ficha *skeleton*, spinner textual | Respetan `prefers-reduced-motion` (estáticos sin parpadeo); `aria-busy="true"`. |
| **Empty states y mensajes de error/éxito** | Sin resultados, error de API con botón *"Reintentar"*, sin conexión | Lenguaje llano sin jerga técnica ni códigos internos; botón de recuperación claro. |

---

# Tokens de Diseño SANVIA y Mapeo a Tailwind CSS v4 (Fase F2 — Aprobado)

- **Estado:** **`Aprobado`** *(aprobado por el propietario el `2026-12-06` con color principal **`#4DC6E2`** bajo [ADR-07](../decisions/ADR-07-frontend-architecture.md); sin instalación de Tailwind CSS ni compilación todavía).*
- **Regla fundamental:** Los componentes **nunca** utilizan valores hexadecimales ni píxeles arbitrarios dispersos; consumen exclusivamente **tokens semánticos** o **tokens de componente** mapeados una única vez al bloque `@theme` de Tailwind CSS `v4.3.5`.

---

## 1. Arquitectura en 5 capas

```mermaid
flowchart LR
    L1["Capa 1: Tokens Primitivos (--raw-*)"]
    L2["Capa 2: Tokens Semánticos (--color-*, --space-*, --radius-*)"]
    L3["Capa 3: Tokens de Componente (--btn-*, --card-*, --badge-*)"]
    L4["Capa 4: Variantes de Componente (primary, secondary, warning, unverified)"]
    L5["Capa 5: Estados Interactivos (default, hover, focus-visible, active, disabled, loading, error)"]

    L1 --> L2
    L2 --> L3
    L3 --> L4
    L4 --> L5
```

1. **Primitivos:** Valores crudos inmutables (colores base, escala tipográfica, escala de espaciado, radios y duraciones). No se usan directamente en componentes.
2. **Semánticos:** Asignación por intención (`text-primary`, `surface-base`, `action-primary`, `status-warning-text`, `status-unverified-bg`).
3. **De componente:** Enlaces acotados para piezas recurrentes (`--card-bg`, `--input-border`, `--focus-ring-width`) cuando una pieza necesita consistencia transversal.
4. **Variantes:** Combinaciones declarativas (`primary`, `secondary`, `ghost`, `info`, `success`, `warning`, `error`, `unverified`).
5. **Estados interactivos:** Reglas explícitas de contraste, borde y foco para `default`, `hover`, `focus-visible`, `active`, `disabled`, `loading` y `error`.

---

## 2. Catálogo de tokens semánticos de color y validación WCAG 2.2 AA

*(Contraste calculado matemáticamente por luminancia relativa WCAG 2.2 el `2026-12-06`; requisitos: `>= 4.5:1` texto normal, `>= 3.0:1` texto grande y elementos gráficos/controles UI. **Color principal de identidad visual aprobado (`2026-12-06`):** **`#4DC6E2`**. Dado que `#4DC6E2` sobre `#FFFFFF` produce `2.00:1` [insuficiente para texto o anillo sobre blanco], `#4DC6E2` se utiliza sobre fondos/botones primarios con texto oscuro `#121212` [`9.36:1`, PASS AAA] y se complementa con su derivado cian oscuro accesible `#0E6B82` [`6.10:1` sobre `#FFFFFF`] para enlaces textuales y `focus-ring` sobre fondos claros.)*

### 2.1 Superficies, textos, bordes y foco
| Token semántico | Valor hex | Uso previsto | Par evaluado | Ratio calculado | WCAG 2.2 AA |
| :--- | :---: | :--- | :--- | :---: | :---: |
| `surface-base` | `#FFFFFF` | Fondo principal de páginas y fichas | Base | — | — |
| `surface-subtle` | `#FAFAFA` | Fondo secundario de bandas y paneles de filtro | Base | — | — |
| `surface-muted` | `#F5F6F7` | Fondo de cabeceras de tabla, chips neutros, *skeletons* | Base | — | — |
| `surface-strong` | `#121212` | Superficie oscura de alto contraste (ej. tooltip / aviso fuerte) | Con `#FFFFFF` | `18.73:1` | **PASS** |
| `text-primary` | `#121212` | Títulos y texto principal | Sobre `#FFFFFF` / `#FAFAFA` / `#F5F6F7` | `18.73` / `17.95` / `17.31:1` | **PASS** |
| `text-secondary` | `#4B5563` | Subtítulos, descripciones y metadatos | Sobre `#FFFFFF` / `#FAFAFA` | `7.56` / `7.24:1` | **PASS** |
| `text-tertiary` | `#596270` | Etiquetas auxiliares, pies de tabla y fechas de corte | Sobre `#FFFFFF` / `#FAFAFA` | `6.17` / `5.91:1` | **PASS** |
| `text-inverse` | `#FFFFFF` | Texto sobre superficie fuerte oscura (`#121212`) | Sobre `#121212` | `18.73:1` | **PASS** |
| `border-subtle` | `#E5E7EB` | Divisores decorativos y bordes de tarjetas | Decorativo | — | N/A |
| `border-strong` | `#767E8A` | Bordes de inputs, checkboxes y controles interactivos | Sobre `#FFFFFF` (UI `3:1`) | `4.10:1` | **PASS** |
| `focus-ring` | `#0E6B82` | Anillo `focus-visible` (`2px solid` + `offset 2px`, derivado accesible de `#4DC6E2`) | Sobre `#FFFFFF` (UI `3:1`) | `6.10:1` | **PASS** |

### 2.2 Marca, acciones y enlaces *(color principal aprobado: `#4DC6E2`)*
| Token semántico | Valor hex | Uso previsto | Par evaluado | Ratio calculado | WCAG 2.2 AA |
| :--- | :---: | :--- | :--- | :---: | :---: |
| `brand-primary` / `action-primary` | **`#4DC6E2`** | **Color principal de identidad visual**, botón primario, destacados de marca | Con texto oscuro `#121212` (`action-primary-text`) | **`9.36:1`** | **PASS** |
| `action-primary-hover` | `#35B3D1` | Estado *hover*/*active* de acción primaria | Con texto oscuro `#121212` | **`7.60:1`** | **PASS** |
| `action-secondary-bg` | `#FFFFFF` | Fondo de botón secundario (borde `#767E8A`, texto `#121212`) | `#121212` sobre `#FFFFFF` | `18.73:1` | **PASS** |
| `action-secondary-hover` | `#F5F6F7` | Hover de botón secundario | `#121212` sobre `#F5F6F7` | `17.31:1` | **PASS** |
| `link-default` | `#0E6B82` | Enlaces en cuerpo/listados e indicadores de texto sobre claro (derivado accesible de `#4DC6E2`, con subrayado) | Sobre `#FFFFFF` / `#FAFAFA` | `6.10` / `5.84:1` | **PASS** |
| `link-hover` | `#0A5264` | Estado *hover* de enlaces textuales | Sobre `#FFFFFF` | `8.74:1` | **PASS** |

### 2.3 Estados semánticos y de confianza / vigencia *(siempre acompañados de texto + icono)*
| Estado | Fondo (`*-bg`) | Texto (`*-text`) | Borde/Icono (`*-border`) | Ratio texto/fondo | Ratio borde/fondo | WCAG 2.2 AA | Uso en SANVIA |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Información** (`info`) | `#EFF6FF` | `#1D4E89` | `#2563EB` | `7.71:1` | `4.75:1` | **PASS** | Avisos de cobertura, fuente oficial, ayuda |
| **Éxito / Verificado** (`success`) | `#F0FDF4` | `#14532D` | `#15803D` | `8.70:1` | `4.79:1` | **PASS** | `VERIFICADA_MANUALMENTE`, `COINCIDENTE_CON_DISTRITO`, norma `VIGENTE` |
| **Advertencia** (`warning`) | `#FFFBEB` | `#7C3E06` | `#B45309` | `7.95:1` | `4.84:1` | **PASS** | `DECLARADA_EN_PERU` (sin corroboración distrital), norma `MODIFICADA`, aviso no clínico |
| **Error / Derogada** (`error`) | `#FEF2F2` | `#991B1B` | `#DC2626` | `7.60:1` | `4.41:1` | **PASS** | Error de API/formulario, norma `DEROGADA`, coordenada inválida |
| **No verificado** (`unverified`) | `#F1F5F9` | `#475569` | `#64748B` | `6.92:1` | `4.34:1` | **PASS** | `SIN_COORDENADAS`, `INCONSISTENCIA_TERRITORIAL` (sin pin), vigencia `NO_VERIFICADA` |

---

## 3. Especificación de mapeo único a Tailwind CSS v4 (`@theme`)

Ejemplo normativo de cómo se definirán los tokens en `tokens.css` y `main.css` cuando se autorice F6 (sin duplicar valores en configuraciones JS ni en componentes):

```css
/* tokens.css — Capa 1: Primitivos */
:root {
  --raw-white: #ffffff;
  --raw-gray-50: #fafafa;
  --raw-gray-100: #f5f6f7;
  --raw-gray-200: #e5e7eb;
  --raw-gray-500: #767e8a;
  --raw-gray-600: #596270;
  --raw-gray-700: #4b5563;
  --raw-ink-950: #121212;

  /* Color principal de identidad visual aprobado (2026-12-06) y derivados accesibles */
  --raw-brand-primary: #4dc6e2;
  --raw-brand-primary-hover: #35b3d1;
  --raw-cyan-ink: #0e6b82;
  --raw-cyan-ink-hover: #0a5264;

  /* Estados */
  --raw-blue-50: #eff6ff;   --raw-blue-600: #2563eb;   --raw-blue-900: #1d4e89;
  --raw-green-50: #f0fdf4;  --raw-green-700: #15803d;  --raw-green-900: #14532d;
  --raw-amber-50: #fffbeb;  --raw-amber-700: #b45309;  --raw-amber-900: #7c3e06;
  --raw-red-50: #fef2f2;    --raw-red-600: #dc2626;    --raw-red-900: #991b1b;
  --raw-slate-100: #f1f5f9; --raw-slate-500: #64748b;  --raw-slate-700: #475569;
}

/* main.css — Capa 2: Mapeo semántico único para Tailwind CSS v4 */
@import "tailwindcss";

@theme {
  /* Tipografía */
  --font-sans: "Inter", "Inter Fallback", system-ui, -apple-system, "Segoe UI", sans-serif;
  --text-xs: 0.8125rem;   /* 13px */
  --text-sm: 0.875rem;    /* 14px */
  --text-md: 0.90625rem;  /* 14.5px */
  --text-lg: 0.9375rem;   /* 15px */
  --text-xl: 1rem;        /* 16px — base */
  --text-2xl: 1.0625rem;  /* 17px */
  --text-3xl: 1.125rem;   /* 18px */
  --text-4xl: 1.3125rem;  /* 21px */
  --text-5xl: 1.5rem;     /* 24px */
  --text-6xl: 1.75rem;    /* 28px */
  --text-7xl: 2rem;       /* 32px */

  /* Colores semánticos */
  --color-surface-base: var(--raw-white);
  --color-surface-subtle: var(--raw-gray-50);
  --color-surface-muted: var(--raw-gray-100);
  --color-surface-strong: var(--raw-ink-950);
  --color-text-primary: var(--raw-ink-950);
  --color-text-secondary: var(--raw-gray-700);
  --color-text-tertiary: var(--raw-gray-600);
  --color-text-inverse: var(--raw-white);
  --color-border-subtle: var(--raw-gray-200);
  --color-border-strong: var(--raw-gray-500);
  --color-brand-primary: var(--raw-brand-primary);
  --color-action-primary: var(--raw-brand-primary);
  --color-action-primary-hover: var(--raw-brand-primary-hover);
  --color-action-primary-text: var(--raw-ink-950);
  --color-link-default: var(--raw-cyan-ink);
  --color-link-hover: var(--raw-cyan-ink-hover);
  --color-focus-ring: var(--raw-cyan-ink);

  --color-status-info-bg: var(--raw-blue-50);
  --color-status-info-text: var(--raw-blue-900);
  --color-status-info-border: var(--raw-blue-600);
  --color-status-success-bg: var(--raw-green-50);
  --color-status-success-text: var(--raw-green-900);
  --color-status-success-border: var(--raw-green-700);
  --color-status-warning-bg: var(--raw-amber-50);
  --color-status-warning-text: var(--raw-amber-900);
  --color-status-warning-border: var(--raw-amber-700);
  --color-status-error-bg: var(--raw-red-50);
  --color-status-error-text: var(--raw-red-900);
  --color-status-error-border: var(--raw-red-600);
  --color-status-unverified-bg: var(--raw-slate-100);
  --color-status-unverified-text: var(--raw-slate-700);
  --color-status-unverified-border: var(--raw-slate-500);

  /* Espaciado (referencia Bricx preservada) */
  --spacing-1: 6px;
  --spacing-2: 8px;
  --spacing-3: 10px;
  --spacing-4: 12px;
  --spacing-5: 16px;
  --spacing-6: 20px;
  --spacing-7: 24px;
  --spacing-8: 40px;

  /* Radios (corregido radius.md anómalo) */
  --radius-xs: 6px;
  --radius-sm: 10px;
  --radius-md: 14px;
  --radius-lg: 18px;
  --radius-full: 9999px;

  /* Movimiento */
  --duration-fast: 150ms;
  --duration-base: 200ms;
  --duration-slow: 300ms;
}
```

---

## 4. Tokens de componente (Capa 3) y reglas de consumo

- `--card-bg: var(--color-surface-base);` / `--card-border: 1px solid var(--color-border-subtle);` / `--card-radius: var(--radius-md);`
- `--input-bg: var(--color-surface-base);` / `--input-border: 1px solid var(--color-border-strong);` / `--input-radius: var(--radius-sm);` / `--input-min-height: 44px;`
- `--focus-ring-width: 2px;` / `--focus-ring-offset: 2px;` / `--focus-ring-color: var(--color-focus-ring);`
- **Prohibición de estilo ad-hoc:** En revisiones de código de F6 se rechazarán clases arbitrarias de color (`bg-[#...]`, `text-[#...]`) o valores de espaciado/radio fuera de la escala de tokens, salvo excepciones justificadas del visor cartográfico.

---

# Sistema de Diseño SANVIA (Fase F2 — Aprobado)

- **Estado:** **`Aprobado`** *(aprobado por el propietario el `2026-12-06` bajo [ADR-07](../decisions/ADR-07-frontend-architecture.md) / Paquete 1 con color principal **`#4DC6E2`**; sin paquetes instalados ni componentes implementados todavía).*
- **Tecnología de estilos aprobada:** **Tailwind CSS `v4.3.5`** (`MIT`, verificado en `registry.npmjs.org` el `2026-12-06`) con arquitectura *CSS-first* (`@theme` + variables CSS nativas) sobre **`Vue 3 + TypeScript + Vite`**.
- **Documentos asociados:** [design-tokens.md](./design-tokens.md) | [component-guidelines.md](./component-guidelines.md) | [accessibility.md](./accessibility.md) | [page-specifications.md](./page-specifications.md) | [ADR-07](../decisions/ADR-07-frontend-architecture.md).

---

## 1. Intención visual y adaptación de referencia

SANVIA adopta una estética **minimalista, estructurada, editorial, institucional contemporánea, *content-first*, modular, basada en tokens, responsive, accesible y de baja complejidad visual**.

La referencia visual suministrada (Bricx) se utiliza únicamente como inspiración estructural —aprovechando su orden tipográfico, superficies limpias, uso disciplinado del espacio en blanco y modularidad de componentes—, **adaptándola íntegramente a una plataforma cívica de acceso a servicios públicos de salud del Perú**:

| Rasgo de referencia (Bricx) | Adaptación para SANVIA | Qué se descarta expresamente |
| :--- | :--- | :--- |
| Minimalismo, fondos neutros (`#FFFFFF`, `#FAFAFA`) y tinta de alto contraste (`#121212`) | Superficies luminosas y serenas que ponen el foco en datos de establecimientos, alertas de confianza y normativa oficial | Estética de tienda electrónica, *hero banners* promocionales o patrones de conversión comercial |
| Escala tipográfica limpia (`Inter`) y espaciado modular (`6px`–`40px`) | Legibilidad prioritaria para lectura rápida en celulares económicos y situaciones de urgencia informativa | Copiar marca, logotipo, textos, fotografías, ilustraciones o activos de Bricx |
| Tokens semánticos y componentes modulares | Paleta semántica *light-first* con color principal de identidad visual **aprobado (`#4DC6E2`)** emparejado con tinta oscura `#121212` (`9.36:1`) y derivado cian oscuro accesible (`#0E6B82`, `6.10:1`) para enlaces/foco sobre blanco, más estados claros de confianza/vigencia | Nombres semánticos pensados para interfaz oscura copiados literalmente a una interfaz clara |

---

## 2. Evaluación de Tailwind CSS (`v4.3.5`, verificado el `2026-12-04`)

Comprobado directamente en `registry.npmjs.org` el `2026-12-04` (sin instalar paquetes en el repositorio):

| Criterio | Resultado verificado | Implicación para SANVIA |
| :--- | :--- | :--- |
| **Versión estable y licencia** | `tailwindcss@4.3.5` y `@tailwindcss/vite@4.3.5` (`2026-11-06`), licencia **`MIT`** | 100% compatible con `Apache-2.0` (`DEC-11`) y presupuesto US\$0. |
| **Mantenimiento** | Mantenimiento activo de primer nivel (Tailwind Labs); motor nativo Oxide en Rust | Estabilidad y longevidad adecuadas para un proyecto cívico. |
| **Sistema de configuración (v4)** | ***CSS-first* (`@import "tailwindcss";` + bloque `@theme { ... }`)**; ya **no** requiere `tailwind.config.js` heredado de v3 | Permite declarar los tokens de SANVIA directamente como variables CSS nativas y exponer utilidades sin duplicar definiciones. |
| **Variables CSS y tokens** | Cada entrada en `@theme` genera tanto la utilidad Tailwind como la *CSS custom property* (`--color-*`, `--spacing-*`, `--radius-*`, `--text-*`) | Fuente única de verdad: los componentes consumen exclusivamente tokens semánticos (prohibido dispersar valores hexadecimales). |
| **Compilación y rendimiento** | Plugin oficial `@tailwindcss/vite` (compatible con `Vite 8.x`, `Vue 3.5.x` y `Nuxt 4.x`); *tree-shaking* automático que genera un CSS final mínimo (típicamente `<15 KB` gzipped) | Carga ultrarrápida en teléfonos económicos y conectividad limitada en Perú. |
| **Compatibilidad con Windows** | Binarios nativos precompilados para Windows (`x64`/`arm64`) en Node.js | Desarrollo local fluido en Windows sin WSL ni Docker obligatorio. |

---

## 3. Tipografía y evaluación de la escala

### 3.1 Familia y base
- **Familia principal:** `Inter` (autoalojada como fuente variable WOFF2 en el bundle estático para evitar llamadas a Google Fonts por privacidad y rendimiento offline/móvil).
- **Fallback métricamente compatible:** `'Inter', 'Inter Fallback', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`.
- **Base:** tamaño `16px` (`1rem`), peso `400`, altura de línea `24px` (`1.5`), garantizando lectura cómoda sin sacrificar legibilidad por densidad.

### 3.2 Evaluación de la escala proporcionada y extensión editorial
La escala de referencia suministrada (`xs = 13px` hasta `4xl = 21px`) cubre muy bien metadatos, etiquetas, cuerpo de texto y títulos de tarjetas, **pero resulta insuficiente para encabezados principales (`H1`/`H2`) de páginas públicas y fichas institucionales** donde el usuario necesita orientarse al instante en pantallas de escritorio y móvil.

Por ello se **conservan íntegros los 9 niveles de referencia** y se **proponen 3 niveles editoriales adicionales (`5xl`, `6xl`, `7xl`)** con progresión coherente:

| Token | Tamaño | Line-height | Peso habitual | Uso en SANVIA |
| :--- | :---: | :---: | :---: | :--- |
| `text-xs` | `13px` | `18px` | `400` / `500` | Metadatos secundarios, fechas de corte, atribución `ODC-By`/`ODbL`, badges compactos |
| `text-sm` | `14px` | `20px` | `400` / `500` | Texto auxiliar, ayudas de formulario, subtítulos de tarjeta, celdas de tabla densa |
| `text-md` | `14.5px` | `21px` | `500` | Etiquetas de navegación, botones secundarios, chips de filtros activos |
| `text-lg` | `15px` | `22px` | `400` / `500` | Enlaces de listado, metadatos clave de ficha, texto de alertas |
| `text-xl` *(base)* | `16px` | `24px` | `400` | **Texto principal** de cuerpo, entradas de formulario (evita auto-zoom en iOS), botones primarios |
| `text-2xl` | `17px` | `24px` | `600` | Títulos de tarjetas de establecimiento y documentos normativos en móvil |
| `text-3xl` | `18px` | `26px` | `600` | Subtítulos de sección (`H3`), encabezados de paneles laterales y modales |
| `text-4xl` | `21px` | `28px` | `600` | Encabezados de bloque (`H2` móvil / títulos de tarjeta destacada) |
| `text-5xl` *(extensión)* | `24px` | `32px` | `600` | Títulos de sección en escritorio (`H2`) y título de ficha en móvil (`H1` móvil) |
| `text-6xl` *(extensión)* | `28px` | `36px` | `700` | Título principal de página (`H1` móvil amplio / tablet y ficha en escritorio) |
| `text-7xl` *(extensión)* | `32px` | `40px` | `700` | Título principal de portada (`H1` escritorio, máximo `65ch` de ancho de lectura) |

- **Regla de tablas:** encabezados `13px`/`14px` peso `600` con `tabular-nums` en códigos `COD_IPRESS`, `UBIGEO` y fechas (`YYYY-MM-DD`).
- **Regla de enlaces:** siempre distinguibles no solo por color (subrayado permanente en texto corrido y subrayado en *hover*/*focus* en navegación y listados).

---

## 4. Filosofía de color *(identidad visual aprobada: `#4DC6E2`)*

Se parte de los neutros limpios de la referencia (`#FFFFFF`, `#FAFAFA`, `#F5F6F7`, `#121212`) evitando copiar valores pensados para modo oscuro hacia una interfaz clara. El propietario aprobó el **`2026-12-06`** como **color principal de identidad visual de SANVIA el tono cian `#4DC6E2`** (reemplazando la propuesta preliminar anterior). Debido a la alta luminosidad de `#4DC6E2` (logra **`9.36:1`** con texto oscuro `#121212`, pero solo `2.00:1` sobre `#FFFFFF`), los botones y superficies primarias `#4DC6E2` utilizan **texto oscuro `#121212`**, mientras que los enlaces textuales y anillos de foco sobre superficies claras utilizan su derivado cian oscuro accesible **`#0E6B82`** (`6.10:1` sobre `#FFFFFF`, `5.84:1` sobre `#FAFAFA`). La especificación completa y la validación matemática WCAG 2.2 AA se detallan en [design-tokens.md](./design-tokens.md).

---

## 5. Espaciado y composición modular

Se conserva exactamente la escala de referencia (`space-1` a `space-8`), añadiendo únicamente `space-9` (`56px`) para separación mayor entre bloques en escritorio si fuera necesario, sin excepciones arbitrarias:

| Contexto de composición | Regla obligatoria basada en tokens |
| :--- | :--- |
| **Contenedor principal** | Ancho máximo `1200px` (`75rem`), centrado; padding horizontal `space-5` (`16px`) en móvil, `space-7` (`24px`) en tablet/escritorio. |
| **Columnas y grilla** | Móvil (`<768px`): `1` columna; Tablet (`768px–1023px`): hasta `2` columnas (`gap: space-5`); Escritorio (`>=1024px`): grilla de `12` columnas (`gap: space-7`), layout directorio `4 cols` filtros/lista + `8 cols` resultados/mapa. |
| **Secciones de página** | Separación vertical `space-8` (`40px`) entre secciones principales y `space-6` (`20px`) entre encabezado de sección y contenido. |
| **Tarjetas (directorio / normas)** | Padding interno `space-5` (`16px`) en móvil y `space-6` (`20px`) en escritorio; separación entre elementos internos `space-2` (`8px`) y `space-3` (`10px`). |
| **Formularios y filtros** | Separación etiqueta–campo `space-1` (`6px`); entre campos `space-4` (`12px`) o `space-5` (`16px`); altura mínima táctil de control `44px`. |
| **Navegación y cabeceras** | Altura de barra superior `64px`; separación horizontal entre enlaces `space-5` (`16px`) a `space-6` (`20px`). |
| **Listados y tablas** | Separación entre tarjetas de resultado `space-4` (`12px`); padding de celda de tabla `space-3` (`10px`) vertical y `space-4` (`12px`) horizontal. |

---

## 6. Radios, elevación y movimiento

### 6.1 Corrección documentada del valor anómalo `radius.md`
En la referencia suministrada aparecía `radius.md = 22369600px`, valor anómalo típico de un artefacto de exportación para formas tipo píldora (*full rounded*). **No se adopta literalmente.** Se normaliza en una escala progresiva y predecible:

| Token SANVIA | Valor | Relación con referencia Bricx | Uso |
| :--- | :---: | :--- | :--- |
| `radius-xs` | `6px` | Nivel compacto para badges/etiquetas pequeñas | Badges, etiquetas de estado, bloques de código `UBIGEO` |
| `radius-sm` | `10px` | Conserva `radius.xs = 10px` | Botones, inputs, selectores, alertas compactas |
| `radius-md` | `14px` | **Corrección del valor anómalo `22369600px`** | Tarjetas de establecimientos/normas, popovers y paneles |
| `radius-lg` | `18px` | Conserva `radius.sm = 18px` | Modales, contenedores destacados, visor de mapa |
| `radius-full` | `9999px` | Reemplazo estándar para píldoras | Chips de filtros activos, indicadores circulares |

### 6.2 Sombras y elevaciones
Uso extremadamente discreto (priorizar bordes neutros `1px solid` sobre sombras):
- `elevation-0`: sin sombra (superficies base y tarjetas en reposo con borde `border-default`).
- `elevation-1`: `0 1px 2px rgba(18, 18, 18, 0.06)` (hover sutil de tarjeta interactiva y barra fija).
- `elevation-2`: `0 6px 20px rgba(18, 18, 18, 0.10)` (popovers, tooltips y menús desplegables).
- `elevation-3`: `0 12px 32px rgba(18, 18, 18, 0.14)` (modales y *drawers* móviles).

### 6.3 Movimiento y `prefers-reduced-motion`
- Duraciones conservadas: `duration-fast = 150ms` (hover/foco), `duration-base = 200ms` (desplegables/tabs), `duration-slow = 300ms` (modales/drawers).
- Curva estándar: `cubic-bezier(0.2, 0, 0, 1)`.
- **Regla obligatoria:** bajo `@media (prefers-reduced-motion: reduce)` todas las transiciones y animaciones se reducen a `0.01ms` y se desactivan desplazamientos suaves o *skeleton pulse* agresivos.

---

## 7. Estructura de carpetas propuesta para el futuro frontend *(referencia F3/F6 — no creada)*

```text
frontend/                          # Proyecto desacoplado dentro del mismo repositorio (monorepo)
├── app/ (o src/)
│   ├── assets/css/
│   │   ├── main.css               # @import "tailwindcss"; + @theme (tokens SANVIA)
│   │   └── tokens.css             # Tokens primitivos y semánticos CSS
│   ├── components/
│   │   ├── ui/                    # Botones, badges, alertas, inputs, modales, paginación
│   │   ├── layout/                # Header, Footer, Breadcrumbs, InstitutionalBanner
│   │   ├── directory/             # EstablishmentCard, ConfidenceBadge, MapIsland (ClientOnly)
│   │   └── documents/             # DocumentCard, ValidityBadge, NormativeDisclaimer
│   ├── composables/               # useEstablishmentsApi, useDocumentsApi, useFocusTrap
│   ├── pages/                     # index, directorio/[cod_ipress], normativa/[id]
│   ├── services/                  # Cliente HTTP tipado sobre /api/v1/*
│   └── types/                     # Contratos TypeScript alineados con /api/v1/*
├── public/                        # Fuentes Inter autoalojadas, iconos SVG propios
└── tests/                         # Pruebas unitarias, accesibilidad (axe) y contratos
```

---

# Evaluación Comparativa de Alojamiento y Despliegue US\$0 — SANVIA (`DEC-04`)

- **Estado:** **`Aprobado (Topología A / Paquete 1)`** *(aprobado por el propietario el `2026-12-06` en [ADR-08](../decisions/ADR-08-deployment-and-zero-budget-hosting.md) aceptando sus cuotas, límites y posibles cold starts; sin cuentas creadas ni despliegues ejecutados todavía).*
- **Fecha de verificación de planes y límites:** `2026-12-05`.
- **Principio de honestidad financiera:** Ningún servicio que exija tarjeta de pago o pueda generar cargos por excedentes se clasifica como "US\$0 sin condiciones". Toda opción se clasifica estrictamente en una de las 5 categorías obligatorias:
  1. **`Cat. 1 — Gratis para desarrollo`** (entorno local Windows).
  2. **`Cat. 2 — Gratis para pruebas`** (staging/QA no apto para producción continua).
  3. **`Cat. 3 — Gratis para producción limitada`** (sin tarjeta obligatoria ni cobros automáticos, con límites estrictos).
  4. **`Cat. 4 — Requiere tarjeta o puede generar cargos`** (aunque disponga de cuota gratuita).
  5. **`Cat. 5 — Periodo gratuito temporal`** (expira o borra datos).

---

## 1. Matriz verificada de proveedores y modalidades (`2026-12-05`)

| Proveedor / Servicio | Cat. | CPU / RAM / Almacenamiento / Transferencia | Suspensión y reactivación | Persistencia, BD y `PostGIS` | Backups, TLS/Proxy y restricciones clave | Tarjeta / Coste al superar límite |
| :--- | :---: | :--- | :--- | :--- | :--- | :--- |
| **Entorno local Windows (`venv` + `SQLite` / `PostgreSQL` local)** | **Cat. 1** | Recursos del equipo del desarrollador | N/A | Total en local (`PostGIS` vía instalador Windows o Linux) | Ideal para desarrollo y pruebas unitarias sin Docker Desktop obligatorio | Sin tarjeta; US\$0 |
| **Neon Free (`PostgreSQL` serverless)** | **Cat. 3** | `1 GB` almacenamiento/proyecto (`20 GB` cuenta); `100 CU-hours/mes` (~`400 h` a `0.25 CU` / ~`1 GB` RAM); `5 GB` egress/mes | Escala a cero tras **5 min**; **despierta automáticamente** en cientos de ms | **`PostgreSQL` + `PostGIS` soportado** (`CREATE EXTENSION postgis;`) | `6 h` de restauración instantánea; sin cobros por exceso (fallan escrituras sobre `1 GB`); backup lógico `pg_dump` externo | **No obligatoria**; pago por uso (~US\$0.106/CU-h + US\$0.35/GB-mes) |
| **Supabase Free** | **Cat. 2 / 3** | `500 MB` BD, `500 MB` RAM (CPU compartida), `1 GB` storage, `5 GB` egress/mes | Pausa tras **7 días** de inactividad; exige **reactivación manual** | **`PostgreSQL` + `PostGIS` soportado** | Sin backups automáticos en Free; solo `2` proyectos activos; modo solo lectura al superar `500 MB` | No obligatoria; Pro desde **US\$25/mes** |
| **Render Free Web Service** | **Cat. 3** | `512 MB` RAM, ~`0.1` CPU, `750 h/mes` | Duerme tras **15 min**; **arranque en frío ~50–60 s** | Disco efímero (sin persistencia local); sin cron jobs gratuitos | HTTPS/TLS automático + dominio propio; SMTP saliente bloqueado; útil para `Django + DRF` | **No obligatoria**; Starter always-on **US\$7/mes** |
| **Render Free PostgreSQL** | **Cat. 5** | `256 MB` RAM, `1 GB` disco, `100` conexiones | **EXPIRA a los 30 días** (+14 días gracia y **borrado permanente**) | Sin backups ni PITR | **Descartado para producción o datos persistentes** | US\$6+/mes tras 30 días |
| **Cloudflare Pages + Workers Free** | **Cat. 3** | Ancho de banda ilimitado, `500` builds/mes, máx. `20,000` archivos, **máx. `25 MiB` por archivo**; Workers `100k req/día` (`10 ms` CPU/req) | Sin suspensión (*always-on* en edge) | Solo frontend estático o SSR ligero compatible con Workers; **no aloja `peru.pmtiles` si supera `25 MiB`** | TLS automático, dominio propio y **proxy/enrutamiento bajo mismo dominio** vía Workers | **No obligatoria** en Pages/Workers Free; Paid desde **US\$5/mes** |
| **Cloudflare R2** | **Cat. 4** | Cuota gratuita mensual: `10 GB` almacenamiento, `1 M` Class A, `10 M` Class B, **egress gratuito** | Sin suspensión | **Soporte nativo HTTP `Range` (`206 Partial Content`)** — óptimo para `peru.pmtiles` | Requiere dominio/bucket público configurado; **cobra excedentes automáticamente** | **Exige tarjeta obligatoria** (preautorización) |
| **Oracle Cloud (OCI) Always Free** | **Cat. 4** | Hasta `2–4` OCPUs ARM / `12–24 GB` RAM (según disponibilidad regional), `200 GB` disco, `10 TB/mes` | Sin suspensión por HTTP, pero riesgo documentado de **reclamación de instancias ociosas** en cuentas Free | VPS Linux completo: `Nginx/Caddy + Django + PostGIS + Nuxt + PMTiles + Cron` | Control total de mismo dominio, backups y `HTTP Range`; disponibilidad ARM en regiones puede agotarse | **Exige tarjeta válida + verificación telefónica** |
| **Koyeb Free** | **Cat. 4** | `1` servicio (`512 MB` RAM, `0.1` vCPU, `2 GB` SSD) + BD limitada a `5 h` compute/mes | Escala a cero tras `1 h` (despierta `1–5 s`) | BD gratuita inviable (`5 h/mes`) | Regiones limitadas (UE/EE. UU.) | **Exige tarjeta** (retención temporal ~US\$29) |
| **PythonAnywhere Beginner Free** | **Cat. 1 / 2** | `100` CPU-seg/día, `512 MB` disco | Sin tareas persistentes | **Allowlist saliente restrictiva** (bloquea portales peruanos) | Sin SSH ni `PostGIS` en Free; **descartado para SANVIA** | Sin tarjeta; pago desde US\$5/mes |
| **GitHub Actions (repo público)** | **Cat. 3** | Minutos gratuitos en repositorios públicos | N/A (ejecución batch programada) | Apto para `cron` mensual de verificación DCAT XML / ingesta hacia BD externa | Sin servidor persistente; secretos protegidos por GitHub Secrets | Sin tarjeta en repos públicos |

---

## 2. Comparación de topologías conceptuales

### Topología A — Servicios separados estrictamente sin tarjeta (`Cat. 3`, arranque US\$0 puro)
- **Componentes:** `Cloudflare Pages` (Frontend **estático `Vue 3 + Vite`** o `Nuxt` pre-renderizado/Workers) + `Cloudflare Workers` (proxy ligero bajo mismo dominio hacia `/api/v1/*`) + `Render Free Web Service` (`Django + DRF` + `/admin/*`) + `Neon Free` (`PostgreSQL + PostGIS`) + `GitHub Actions` (`cron` mensual de verificación/ingesta).
- **Realidad del archivo `PMTiles` (`peru.pmtiles`):** Como Cloudflare Pages limita archivos individuales a **`25 MiB`** y un extracto vectorial completo de Perú suele pesar `80–250 MiB`, en modo estrictamente sin tarjeta el mapa inicial debe: (a) usar un extracto `PMTiles` compacto (`zoom 0–10` `<25 MiB`) o enlace a mapa externo advertido hasta habilitar `Cloudflare R2` (`Cat. 4`) o VPS Linux (`Cat. 4`/pago mínimo).
- **Límite operativo clave:** Arranque en frío de `~50–60 s` en `Render Free` tras 15 min de inactividad y límite de `100 CU-hours/mes` en `Neon Free`. **Apta para validación/piloto público limitado sin tarjeta, no para tráfico alto ni urgencias continuas.**

### Topología B — VPS Linux único todo-en-uno (`Oracle Always Free` [`Cat. 4`] o micro-VPS ~US\$4–6/mes)
- **Componentes:** `Nginx`/`Caddy` (proxy inverso bajo **mismo dominio**, TLS automático, caché HTTP y **HTTP `Range` nativo para `peru.pmtiles`**) + `Django + DRF` (`WSGI/ASGI`) + `Nuxt 4 Nitro` (SSR híbrido) + `PostgreSQL + PostGIS` + `Cron` local + `pg_dump` cifrado.
- **Ventajas:** Cero arranques en frío de 60 s, soporte total para `Nuxt 4 SSR` + `PostGIS` + `peru.pmtiles` de cualquier tamaño, cero CORS y arquitectura idéntica al diagrama de [ARCHITECTURE.md](../../ARCHITECTURE.md).
- **Condición:** Exige tarjeta y verificación de identidad en `Oracle Always Free` (`Cat. 4`) o aprobar un micro-presupuesto futuro (~US\$4–6/mes).

### Topología C — Mismo dominio vía proxy vs. dominios separados
| Aspecto | Mismo dominio vía proxy inverso *(recomendado)* | Dominios separados (`sanvia.org` + `api.sanvia.org`) |
| :--- | :--- | :--- |
| **CORS** | **Innecesario en producción** (mismo origen para `/api/v1/*`) | Obligatorio configurar `CORS_ALLOWED_ORIGINS` estricta + *preflights* `OPTIONS` |
| **Cookies y CSRF (`/admin/*`)** | `SameSite=Lax/Strict` nativo sin fricción entre subdominios | Requiere gestionar dominio de cookie y `CSRF_TRUSTED_ORIGINS` con cuidado |
| **Caché HTTP y latencia** | Una única negociación TLS y caché compartida en el proxy | Doble conexión TLS/DNS en móviles lentos |
| **Complejidad** | Mínima en VPS (`Nginx`/`Caddy`) o moderada vía Worker proxy en Cloudflare | Más simple inicialmente en PaaS separados, pero peor ergonomía de seguridad/latencia |

---

## 3. Criterios que obligan a migrar de plan gratuito
El propietario deberá aprobar migración desde el nivel gratuito (`Cat. 3`) hacia `Topología B` (micro-VPS Linux o plan de pago) si se produce cualquiera de estas condiciones:
1. Arranques en frío de `Render Free` (`>15 s`) degradan la consulta ciudadana real.
2. El consumo de `Neon Free` supera `80%` de `1 GB` de almacenamiento o `80 CU-hours/mes`.
3. Se requiere alojar `peru.pmtiles` completo (`>25 MiB`) con `HTTP Range` sin depender de tarjeta en `R2`.
4. Se activa `Nuxt 4 SSR` continuo con tráfico estable que supera los límites de CPU (`10 ms/req`) de Cloudflare Workers Free.

---

# ADR-10 — Cartografía, representación geográfica y tiles estáticos (`DEC-08`)

- **Identificador:** `ADR-10`
- **Decisión asociada:** `DEC-08` (Proveedor cartográfico) ([docs/decisions/decision-register.md](./decision-register.md)) *(complementa [ADR-04](./ADR-04-geospatial-and-territorial-limits.md) / `DEC-07`, también `Aprobado` el `2026-12-06`).*
- **Fase:** F2 — Arquitectura y diseño funcional (segunda ola)
- **Fecha de redacción:** `2026-12-05`
- **Fecha de aprobación:** `2026-12-06`
- **Estado:** **`Aprobado`** *(por decisión expresa del propietario el `2026-12-06`: **`MapLibre GL JS + PMTiles`** con extracto compacto `<25 MiB` bajo Paquete 1 y vista Lista obligatoria; sin librerías instaladas, sin generación de `PMTiles` y con descarga de `DISTRITOS_LIMITES.zip` del IGN **diferida**).*

---

## 1. Problema y contexto
El Directorio de establecimientos del MVP necesita mostrar un mapa interactivo confiable de las IPRESS activas mapeables (`is_mappable = true`), respetando:
- Presupuesto inicial de **US\$0** en licencias y sin proveedores comerciales pagos (Google Maps, Mapbox).
- Prohibición estricta de usar `tile.openstreetmap.org` como servidor de producción (política oficial *OSM Tile Usage Policy*, verificada HTTP `200` el `2026-12-05`) y prohibición de usar `nominatim.openstreetmap.org` para geocodificación masiva (*Nominatim Usage Policy*, verificada HTTP `200` el `2026-12-05`).
- Restricciones de privacidad ciudadana (evitar fugas de IP + ubicación consultada a servidores externos de teselas).
- Rendimiento en teléfonos Android económicos y accesibilidad WCAG 2.2 AA con alternativa textual obligatoria en lista.

## 2. Alternativas
1. **Alternativa A — `MapLibre GL JS` (`6.21.0`, `BSD-3-Clause`) + `PMTiles` (`4.5.0`, `BSD-3-Clause`) + `@protomaps/basemaps` (`5.7.2`, `BSD-3-Clause`) sobre archivo estático `peru.pmtiles` (datos OSM `ODbL 1.0`).**
2. **Alternativa B — `Leaflet` (`1.9.4`, `BSD-2-Clause`) + `protomaps-leaflet` (`5.1.0`, `BSD-3-Clause`) + `PMTiles` (`4.5.0`) sobre archivo estático `peru.pmtiles` (renderizado Canvas 2D sin WebGL).**
3. **Alternativa C — Servidor propio de teselas (`TileServer GL` / `Martin` / `GeoServer`) o proveedor comercial con cuota gratuita (`MapTiler`, `Stadia Maps`).** *(Descartadas por coste operativo/RAM de servidor de tiles permanente o riesgo de límites/tarjeta/dependencia externa en proveedores comerciales.)*

## 3. Criterios de evaluación
Licencia compatible con `Apache-2.0`, mantenimiento activo, tamaño de bundle y rendimiento en móviles de gama baja (con y sin WebGL), accesibilidad y alternativa de lista, compatibilidad con `HTTP Range` (`206 Partial Content`) y mapas estáticos, cumplimiento de `ODbL 1.0` y atribución OSM, reproducibilidad de generación y coste de alojamiento/actualización.

## 4. Evidencia verificable (`2026-12-05`)
Verificación directa en `registry.npmjs.org` y archivos `LICENSE` de GitHub el `2026-12-05`:
- `maplibre-gl`: `v6.21.0` (`2026-12-04`, `BSD-3-Clause`, `github.com/maplibre/maplibre-gl-js`).
- `leaflet`: `v1.9.4` (`2023-05-18`, `BSD-2-Clause`, `github.com/Leaflet/Leaflet`).
- `pmtiles`: `v4.5.0` (`BSD-3-Clause`, `LICENSE` verificado HTTP `200` en `github.com/protomaps/PMTiles`).
- `protomaps-leaflet`: `v5.1.0` (`BSD-3-Clause`, `LICENSE` verificado HTTP `200` en `github.com/protomaps/protomaps-leaflet`).
- `@protomaps/basemaps`: `v5.7.2` (`BSD-3-Clause`, `github.com/protomaps/basemaps`).
- Políticas `OSM Tile Usage Policy` y `Nominatim Usage Policy`: verificadas HTTP `200` el `2026-12-05`.

## 5. Comparación

| Criterio | Alternativa A: **`MapLibre GL JS` + `PMTiles`** | Alternativa B: **`Leaflet` + `protomaps-leaflet` + `PMTiles`** |
| :--- | :--- | :--- |
| **Mantenimiento** | Muy activo (`v6.21.0`, `2026-12-04`) | Estable pero lento (`v1.9.4` desde `2023-05-18`); `protomaps-leaflet` activo (`5.1.0`) |
| **Licencia** | `BSD-3-Clause` (compatible `Apache-2.0`) | `BSD-2-Clause` + `BSD-3-Clause` (compatible `Apache-2.0`) |
| **Renderizado y peso** | WebGL vectorial fluido, etiquetas nítidas, ~`220 KB` gzipped (cargado diferido en `<ClientOnly>`) | Canvas 2D sin WebGL, ~`60–80 KB` gzipped, excelente en móviles muy antiguos sin WebGL |
| **Datos vectoriales y `HTTP Range`** | Soporte nativo vía protocolo `pmtiles://` y `HTTP 206 Range` | Soporte nativo vía `protomaps-leaflet` + `pmtiles` y `HTTP 206 Range` |
| **Accesibilidad** | Requiere envoltorio accesible + vista Lista obligatoria | Controles DOM nativos ligeramente más simples + vista Lista obligatoria |
| **Generación y actualización de tiles** | Reproducible offline con CLI `pmtiles extract` desde builds públicos Protomaps/OSM (`ODbL`) con recorte `bbox` Perú (actualización trimestral/semestral) | Idéntico archivo `peru.pmtiles` reproducible |

## 6. Riesgos y limitaciones
- **Alojamiento del archivo `peru.pmtiles` (cruce con `ADR-08` / `DEC-04`):** Un archivo vectorial detallado de todo el Perú pesa típicamente `80–250 MiB`, superando el límite de `25 MiB` por archivo de `Cloudflare Pages`. Soluciones: (a) alojarlo en VPS Linux propio con `Nginx/Caddy` (`HTTP Range`), (b) alojarlo en `Cloudflare R2` (`Cat. 4`, exige tarjeta), o (c) usar un extracto compacto `<25 MiB` (niveles de zoom generales) en modo piloto sin tarjeta, manteniendo siempre la **vista Lista accesible** como canal primario sin mapa.
- **Licencia `ODbL 1.0` de datos OSM:** Exige atribución visible (`© OpenStreetMap contributors`) y **mantener estrictamente separada** la base cartográfica base (OSM `ODbL`) del padrón RENIPRESS (`ODC-By`): las coordenadas de RENIPRESS nunca se derivan ni enriquecen desde OSM en el MVP, evitando crear una base derivada sujeta a *Share-Alike*.
- **Compatibilidad WebGL en gama baja:** En dispositivos sin WebGL funcional, `MapLibre GL JS` falla al inicializar el lienzo; el componente de mapa deberá detectar soporte WebGL y degradar automáticamente a la vista Lista + aviso claro (o preferir Alternativa B si se prioriza compatibilidad Canvas 2D universal).

### Reglas de calidad geográfica preservadas (`ADR-04`) y compuerta IGN
Se mantienen intactas todas las reglas de `INV-03` y `ADR-04`: `NORTE = latitud`, `ESTE = longitud`, prohibido inventar coordenadas, prohibido usar centroides distritales como ubicación de IPRESS, prohibido mostrar pines no verificados (`SIN_COORDENADAS`, `(0,0)`, clústeres multi-UBIGEO, `>500 km`) como ubicaciones confirmadas, trazabilidad obligatoria de procedencia/confianza y alternativa de lista accesible siempre presente.

**Compuerta pendiente del IGN (`DISTRITOS_LIMITES.zip`):** Este bloque **no** descargó, abrió ni inspeccionó `DISTRITOS_LIMITES.zip`. Antes de habilitar validación punto-en-polígono en F4 se requiere: (1) autorización expresa del propietario para descargarlo desde la ficha oficial PNDA (`ODC-By 1.0`) en un directorio de trabajo fuera de Git, (2) verificación de hash `SHA-256`, estructura ZIP, `.prj`/CRS, formato de códigos `UBIGEO`, validez geométrica (`ST_IsValid`) y cobertura sobre los `1,891` UBIGEOs `2026`, y (3) aprobación de carga en `AdministrativeArea` sin redistribuir copias brutas no autorizadas en Git.

## 7. Recomendación
Se recomienda **`MapLibre GL JS` (`BSD-3-Clause`) + `PMTiles` (`BSD-3-Clause`) + `@protomaps/basemaps` (`BSD-3-Clause`)** sobre un archivo estático reproducible **`peru.pmtiles`** (datos OSM `ODbL 1.0` con atribución visible) cargado diferidamente en isla `<ClientOnly>`, con degradación automática a la vista Lista si el navegador carece de WebGL.

**Alternativa recomendada si el propietario prioriza compatibilidad máxima con dispositivos muy antiguos sin WebGL y bundle JS mínimo:** **`Leaflet` (`BSD-2-Clause`) + `protomaps-leaflet` (`BSD-3-Clause`) + `PMTiles`** (utilizando exactamente el mismo archivo `peru.pmtiles`, por lo que cambiar de cliente en el futuro es de bajo coste).

## 8. Consecuencias técnicas
- El mapa se encapsula en un único componente cliente (`MapIsland`) alimentado por `GET /api/v1/establishments/locations` (`GeoJSON` de solo registros `is_mappable = true` + `unmapped_matching_count`).
- Cero llamadas en tiempo de ejecución a `tile.openstreetmap.org` o `nominatim.openstreetmap.org`.

## 9. Consecuencias operativas y económicas
- Coste de licencias: **US\$0**.
- Generación/actualización del archivo `peru.pmtiles`: proceso batch offline reproducible (trimestral o semestral) sin servidores SIG 24/7; alojamiento sujeto a la decisión de `ADR-08` (`DEC-04`).

## 10. Decisión adoptada por el propietario (`2026-12-06`)
El propietario aprobó expresamente la **Alternativa A: `MapLibre GL JS + PMTiles`** (`@protomaps/basemaps`, `BSD-3-Clause` + datos OSM `ODbL 1.0` con atribución visible) operando dentro de las restricciones del **Paquete 1** ([ADR-08](./ADR-08-deployment-and-zero-budget-hosting.md)): archivo **`PMTiles` compacto compatible con el límite de `25 MiB` de `Cloudflare Pages`** y **vista de Lista accesible obligatoria** siempre que la cartografía no sea viable (falta de WebGL, limitación de red o registros con `is_mappable = false`). `Leaflet + protomaps-leaflet` permanece como contingencia documentada sobre el mismo formato `PMTiles`. La descarga de `DISTRITOS_LIMITES.zip` del IGN permanece **diferida**. Esta decisión cierra `DEC-08`.

## 11. Criterios que obligarían a revisar la decisión
Tasa alta de dispositivos ciudadanos sin soporte WebGL en analítica técnica futura (migrar a `Leaflet + protomaps-leaflet`); restricción de hosting que impida servir `HTTP Range` para `PMTiles`; o cambio futuro de políticas en los builds públicos de Protomaps (generar entonces `peru.pmtiles` directamente desde extracto Geofabrik Perú con `Planetiler`, `Apache-2.0`).

---

# ADR-05 — Estrategia de búsqueda textual y filtrado (`DEC-09`)

- **Identificador:** `ADR-05`
- **Decisión asociada:** `DEC-09` ([docs/decisions/decision-register.md](./decision-register.md))
- **Fase:** F2 — Arquitectura y diseño funcional
- **Fecha de redacción:** `2026-12-04`
- **Fecha de aprobación:** `2026-12-06`
- **Estado:** **`Aprobado`** *(por decisión expresa del propietario el `2026-12-06`; sin índices ni implementación desplegada todavía).*

---

## 1. Contexto
Los dos módulos del MVP requieren búsqueda rápida, tolerante a tildes y errores tipográficos menores en español peruano:
- **Directorio:** búsqueda sobre ~`27,101` establecimientos activos por nombre, código `COD_IPRESS`, dirección y filtros estructurados (`UBIGEO`, departamento, provincia, distrito, sector, categoría, confianza geográfica).
- **Biblioteca normativa:** búsqueda por título, número de norma (ej. `RM 1176-2023-MINSA`), resumen y filtros por institución, tipo documental, materia y estado de vigencia.

## 2. Problema
Elegir una tecnología de búsqueda que ofrezca relevancia sólida en español y filtros combinados sin introducir infraestructura extra (RAM, sincronización de índices, licencias restrictivas) incompatible con un presupuesto US\$0 y un desarrollador individual.

## 3. Requisitos
- Soporte nativo de español (lematización básica, insensibilidad a tildes y mayúsculas) y tolerancia a faltas ortográficas menores.
- Coherencia transaccional inmediata entre aprobaciones en el backoffice (`Review`) y resultados ciudadanos (sin desfase de sincronización de índices externos).
- Cero servicios adicionales obligatorios en el despliegue MVP.
- Licencia OSS compatible con `Apache-2.0`.

## 4. Alternativas evaluadas
1. **Alternativa A — Búsqueda nativa en `PostgreSQL` (`Full Text Search` en configuración `spanish` + extensión `unaccent` + extensión `pg_trgm` + índices `GIN` y `B-tree`), con `SQLite FTS5` en pruebas unitarias locales.**
2. **Alternativa B — `Meilisearch` (motor dedicado de búsqueda).**
3. **Alternativa C — `OpenSearch` / `Elasticsearch`.**

## 5. Evidencia
- `F1-03` ([oss-evaluation.md](../research/oss-evaluation.md)): verificación de licencias (`PostgreSQL License`; `Meilisearch 1.59.0` Core `MIT` + EE; `OpenSearch 3.10.1` `Apache-2.0`; `Elasticsearch 9.5.7` `AGPL-3.0`/`SSPL`/`ELv2`) y prueba local reversible con `SQLite FTS5` sobre `27,101` filas RENIPRESS (indexación `86.7 ms`, consulta `0.27 ms`).
- Volumen acotado del MVP (<30k establecimientos activos + cientos/miles de fichas de metadatos normativos, sin OCR masivo).

## 6. Licencias
- **`PostgreSQL FTS` + `unaccent` + `pg_trgm`:** *PostgreSQL License* (permisiva, 100% compatible con `Apache-2.0`).
- **`Meilisearch`:** Core `MIT` (compatible), con funcionalidades empresariales separadas.
- **`Elasticsearch`:** Descartada por licenciamiento no permisivo (`AGPL-3.0`/`SSPL`/`ELv2`) y peso operativo.

## 7. Seguridad
- Reducción de superficie de ataque al eliminar un puerto/servicio de búsqueda adicional y credenciales de sincronización entre BD y motor externo.
- Consultas parametrizadas (`websearch_to_tsquery` / ORM) que evitan inyección SQL y errores de sintaxis ante entradas libres de usuarios; límites de longitud en `q` (`120–150` caracteres).

## 8. Coste operativo
- **Alternativa A (`PostgreSQL`):** US\$0 en licencias y **0 MB de RAM adicional en otro contenedor/servicio**; respaldos cubiertos por el mismo `pg_dump`.
- **Alternativa B (`Meilisearch`):** Añade un segundo servicio persistente, memoria RAM dedicada y pipeline de reindexación/sincronización innecesarios para <50k registros.
- **Alternativa C (`OpenSearch`/`Elasticsearch`):** Requiere 2–4 GB de RAM en JVM — completamente inviable bajo presupuesto inicial US\$0.

## 9. Ventajas (Alternativa A recomendada)
- Consistencia transaccional inmediata: al marcar una norma como `DEROGADA` o una IPRESS como inactiva, el cambio impacta los resultados al instante.
- Combina relevancia lingüística (`tsvector`/`spanish`/`unaccent`), tolerancia tipográfica (`pg_trgm` con índice `GIN`) y filtros exactos (`B-tree` sobre `ubigeo_code`, `operational_status`, `validity_status`).
- Simplicidad máxima de operación, pruebas y despliegue.

## 10. Desventajas
- Menos funciones avanzadas de sinónimos automáticos o *typo-tolerance* compleja fuera de la caja que `Meilisearch` (mitigable con diccionario controlado de sinónimos médicos/abreviaturas comunes en Perú como `CS` → `Centro de Salud`, `PS` → `Puesto de Salud`, `Hosp.` → `Hospital`).
- `SQLite FTS5` en desarrollo local no replica idénticamente `pg_trgm`, requiriendo pruebas de relevancia en `PostgreSQL` antes de F9.

## 11. Consecuencias
- Las entidades `Establishment` y `Document` incluirán columnas/índices derivados de búsqueda (`search_vector` `tsvector` + índices `GIN` trigram sobre nombre/título/número de norma) mantenidos en `PostgreSQL`.
- La arquitectura mantiene encapsulada la consulta tras servicios de aplicación (`EstablishmentSearchService`, `DocumentSearchService`), permitiendo evaluar `Meilisearch` en el futuro solo si métricas reales en producción demostraran insuficiencia de `PostgreSQL`.

## 12. Recomendación
Se recomienda aprobar **búsqueda nativa en `PostgreSQL` (`FTS spanish` + `unaccent` + `pg_trgm` + índices `B-tree`/`GIN`)** y no incorporar motores externos (`Meilisearch`, `OpenSearch`, `Elasticsearch`) en el MVP.

## 13. Estado
**`Aprobado`** (`2026-12-06`, por decisión expresa del propietario; sin implementación todavía).

## 14. Decisión adoptada por el propietario (`2026-12-06`)
El propietario aprobó expresamente **`PostgreSQL Full Text Search` (`spanish` + `unaccent`) + `pg_trgm`** (con índices `GIN`/`B-tree` y `SQLite FTS5` solo en pruebas locales no espaciales), descartando motores de búsqueda externos (`OpenSearch`/`Elasticsearch`) y reservando `Meilisearch` únicamente como contingencia futura. Esta decisión cierra `DEC-09`.

---

# ADR-04 — Estrategia geoespacial, calidad de coordenadas y límites territoriales (`DEC-07`)

- **Identificador:** `ADR-04`
- **Decisión asociada:** `DEC-07` ([docs/decisions/decision-register.md](./decision-register.md)) *(complementada por [ADR-10](./ADR-10-cartography-and-map-rendering.md) para `DEC-08` — cartografía y renderizado de mapas, también `Aprobado` el `2026-12-06`).*
- **Fase:** F2 — Arquitectura y diseño funcional
- **Fecha de redacción:** `2026-12-04`
- **Fecha de aprobación:** `2026-12-06`
- **Estado:** **`Aprobado`** *(por decisión expresa del propietario el `2026-12-06`; descarga de `DISTRITOS_LIMITES.zip` del IGN **diferida** — no descargar ni incorporar sin autorización posterior).*

---

## 1. Contexto
El análisis empírico `INV-03` ([geospatial-research.md](../research/geospatial-research.md)) sobre `RENIPRESS_30-11-2026.csv` demostró defectos críticos en los datos geográficos oficiales:
- `6,967` IPRESS activas sin coordenadas (`25.71%`: `193` públicas y `6,673` privadas).
- `2,123` IPRESS activas concentradas en `483` clústeres de coordenadas duplicadas exactas (`104` cruzan `UBIGEO`, `4` cruzan departamentos, un clúster con `126` IPRESS en un punto y `37` en un punto por defecto de Lima).
- `20` IPRESS activas desviadas a más de `500 km` de su departamento declarado.
- Inversión de columnas en el diccionario PDF oficial (`NORTE` es Latitud y `ESTE` es Longitud en `WGS84`).

Además, `DISTRITOS_LIMITES.zip` del IGN (`ODC-By 1.0`, PNDA) no se encuentra disponible localmente en esta fase y no ha sido descargado por restricción de autorización.

## 2. Problema
Publicar directamente las coordenadas crudas de RENIPRESS en un mapa ciudadano dirigiría a personas a ubicaciones falsas o a cientos de kilómetros de distancia, generando riesgo sanitario real. Por otro lado, usar `Nominatim` o `tile.openstreetmap.org` públicos para geocodificar o servir mapas infringiría sus políticas de uso.

## 3. Requisitos
- Nunca publicar coordenadas dudosas, inválidas o pertenecientes a clústeres no verificados como ubicaciones confiables.
- Prohibir el uso de centroides distritales como coordenadas de establecimientos.
- Preservar separación estricta entre coordenadas crudas (`raw_*`) y validadas (`validated_*`), con trazabilidad de procedencia y fecha.
- Validar contra límites administrativos oficiales verificados (`UBIGEO` + polígonos IGN `ODC-By` cuando se autorice su inspección).
- Respetar las políticas de OpenStreetMap (`ODbL`, *Tile Usage Policy*, *Nominatim Usage Policy*) y el presupuesto US\$0.

## 4. Alternativas evaluadas
1. **Alternativa A — Taxonomía de `7` estados de confianza + validación determinista por etapas (bounding box + detección de clústeres + cruce punto-en-polígono con IGN `DISTRITOS_LIMITES.zip` previa inspección) + revisión manual prioritaria de `193` IPRESS públicas con `QGIS` offline.**
2. **Alternativa B — Geocodificación automatizada masiva con `Nominatim` público o `Photon` autohospedado sobre los `6,967` faltantes.**
3. **Alternativa C — Publicación sin mapa (solo listado UBIGEO) descartando totalmente la capa espacial.**

## 5. Evidencia
- `INV-03` ([geospatial-research.md](../research/geospatial-research.md)): métricas reproducibles sobre `36,388` registros RENIPRESS, políticas OSM/Nominatim, ficha PNDA de `limites-departamentales` del IGN (`ODC-By`, `2023-08-01`) y taxonomía de `7` estados y `17` metadatos.
- Inspección local del `2026-12-04`: confirmado que `DISTRITOS_LIMITES.zip` no existe localmente; su inspección técnica de 9 puntos queda documentada como compuerta obligatoria previa a F4 ([f2-design-report.md](../architecture/f2-design-report.md), Sección 4.2).

## 6. Licencias
- **RENIPRESS (`SRC-01`):** `ODC-By 1.0` (atribución obligatoria a SUSALUD/PNDA).
- **Límites IGN (`limites-departamentales`):** `ODC-By 1.0` (atribución obligatoria a IGN/PNDA; contenido interno pendiente de inspección autorizada).
- **Fuentes excluidas por falta de licencia:** `GEOMINSA`/`GeoRIS` y `GEOIDEP`/`GeoPerú` permanecen excluidas (`NO IMPLEMENTAR por ahora`).
- **`QGIS` (QA offline):** `GPL-2.0` como herramienta de escritorio independiente (sin impacto sobre el código `Apache-2.0` de SANVIA).
- **Cartografía base (`DEC-08` → [ADR-10](./ADR-10-cartography-and-map-rendering.md), `Propuesto`):** `PMTiles` (`BSD-3-Clause`) con datos OSM (`ODbL 1.0` con atribución), evitando `tile.openstreetmap.org` y sin introducir derivaciones `ODbL` sobre RENIPRESS al no mezclar geocodificación OSM en el MVP.

## 7. Seguridad
- Privacidad ciudadana: el mapa basado en `PMTiles` estático propio (propuesto en [ADR-10](./ADR-10-cartography-and-map-rendering.md) / `DEC-08`) evita enviar la IP y consultas geográficas del ciudadano a servidores de teselas de terceros.
- Integridad: toda corrección manual de coordenadas exige un registro `Review` autenticado con fuente de corroboración y genera `AuditEvent`, sin sobrescribir `raw_norte_lat`/`raw_este_lon`.

## 8. Coste operativo
- **Licencias:** US\$0.
- **Esfuerzo humano:** Focalizado y manejable (`193` IPRESS públicas activas sin coordenadas frente a `6,673` privadas), sin coste de APIs comerciales de mapas ni servidores de geocodificación permanentes.

## 9. Ventajas (Alternativa A recomendada)
- Elimina el riesgo de mostrar pines erróneos (`>500 km`, `(0,0)`, clústeres de `126` establecimientos) sin ocultar los establecimientos en la búsqueda por listado/UBIGEO.
- Funciona en dos etapas sin bloquear F3: validación UBIGEO + bounding box + clústeres de inmediato, y activación de `ST_Contains` distrital en cuanto se inspeccione y apruebe `DISTRITOS_LIMITES.zip`.
- Cero infracciones de políticas de `Nominatim` u `OSM` y cero costes de APIs pagas.

## 10. Desventajas
- Inicialmente el `25.71%` de las IPRESS activas (y los clústeres multi-UBIGEO) no aparecerán como pines en el mapa, requiriendo comunicación clara en la UX.
- Hasta completar la inspección autorizada de `DISTRITOS_LIMITES.zip`, las coordenadas plausibles permanecerán en estado `DECLARADA_EN_PERU` y no podrán ascender automáticamente a `COINCIDENTE_CON_DISTRITO`.

## 11. Consecuencias
- El modelo `GeographicLocation` implementará los `7` estados de confianza y el flag derivado `is_mappable` ([data-model.md](../architecture/data-model.md)), y `/api/v1/establishments/locations` filtrará estrictamente `is_mappable = true` devolviendo además el conteo `unmapped_matching_count` ([ux-ui-and-api-contracts.md](../architecture/ux-ui-and-api-contracts.md)).
- Se establece como compuerta previa a F4 la descarga autorizada y verificación de los 9 criterios sobre `DISTRITOS_LIMITES.zip` del IGN (CRS, campos UBIGEO, `ST_IsValid`, cobertura sobre los `1,891` UBIGEOs `2026`).
- Queda vinculada a [ADR-10](./ADR-10-cartography-and-map-rendering.md) (`DEC-08`, `Propuesto`: selección entre `MapLibre GL JS` y `Leaflet + protomaps-leaflet` sobre `PMTiles` Perú).

## 12. Recomendación
Se recomienda aprobar la **Alternativa A** (taxonomía de `7` estados de confianza, reglas deterministas anti-clústeres y anti-inversión, prohibición de centroides, compuerta de inspección autorizada de `DISTRITOS_LIMITES.zip` del IGN y revisión manual prioritaria de IPRESS públicas) y rechazar la geocodificación masiva automática en el MVP.

## 13. Estado
**`Aprobado`** (`2026-12-06`, por decisión expresa del propietario; sin descarga de límites IGN ni implementación todavía).

## 14. Decisión adoptada por el propietario (`2026-12-06`)
El propietario aprobó expresamente la **Alternativa A** (`7` estados de confianza, reglas anti-inversión `NORTE=Lat`/`ESTE=Lon`, bloqueo de clústeres multi-UBIGEO y anomalías `>500 km`, prohibición de centroides y de `Nominatim` masivo, y revisión prioritaria con `QGIS` offline) cerrando `DEC-07`. **Compuerta diferida:** el propietario decidió expresamente **diferir la descarga e inspección de `DISTRITOS_LIMITES.zip` del IGN**; las tareas dependientes de polígonos IGN en F4 permanecen bloqueadas/diferidas hasta autorización independiente, manteniendo el respaldo determinista `UBIGEO` + *bounding box* (`DECLARADA_EN_PERU`).

---

# Especificación de Páginas y Estados del MVP — SANVIA (Fase F2 — Aprobado)

- **Estado:** **`Aprobado`** *(especificación aprobada el `2026-12-06` bajo [ADR-07](../decisions/ADR-07-frontend-architecture.md) y [ADR-11](../decisions/ADR-11-publication-retention-and-traceability.md); sin código ni vistas implementadas todavía).*
- **Aviso sobre ejemplos:** Cualquier nombre, número de norma o código mostrado en esta especificación con fines ilustrativos es **estrictamente FICTICIO** (marcado como `[EJEMPLO FICTICIO]`) y no representa datos oficiales vigentes.

---

## 1. Mapa de navegación del MVP

```mermaid
flowchart LR
    Home["/ (Inicio)"]
    Dir["/directorio (Búsqueda y Mapa IPRESS)"]
    DirDetail["/directorio/:cod_ipress (Ficha Establecimiento)"]
    Lib["/normativa (Biblioteca Normativa)"]
    LibDetail["/normativa/:id (Ficha Documental)"]
    About["/fuentes (Metadatos, Licencias y Límites)"]

    Home --> Dir
    Home --> Lib
    Home --> About
    Dir --> DirDetail
    Lib --> LibDetail
```

---

## 2. Página de Inicio (`/`)

- **Objetivo:** Orientar en menos de 10 segundos hacia el Directorio o la Biblioteca Normativa con claridad cívica y sin elementos promocionales.
- **Estructura vertical:**
  1. **Header global** (identidad `SANVIA`, navegación, enlace de emergencia `Línea 113 Salud`).
  2. **Cabecera editorial sobria (`max-w-[68ch]`):** `H1` (`text-7xl` escritorio / `text-5xl` móvil): propósito de SANVIA (información oficial pública de salud del Perú, trazable y verificable) + aviso visible de independencia no estatal.
  3. **Buscador principal unificado:** Selector de ámbito (`Establecimientos` | `Normas oficiales`) + campo de texto (`min-h-[44px]`) + botón `Buscar` (`action-primary`).
  4. **Dos tarjetas de acceso principal (`2 cols` escritorio / `1 col` móvil):**
     - *Directorio de establecimientos sanitarios:* búsqueda por nombre, categoría y `UBIGEO` sobre padrón `RENIPRESS` (`ESTADO = ACTIVO`) con transparencia de confianza geográfica.
     - *Biblioteca normativa oficial:* búsqueda por institución, materia y vigencia con enlaces directos a `Gob.pe`.
  5. **Bloque de cobertura, actualización y límites:** Resume las fuentes activas (`GET /api/v1/sources/metadata`), fecha del último corte aprobado, límites no clínicos (no diagnostica, no garantiza stock de vacunas ni citas) y derivación a **Línea 113 Salud**, `SIS`, `EsSalud` y `DIGEMID`.
  6. **Footer global.**

---

## 3. Directorio de establecimientos (`/directorio` y `/directorio/:cod_ipress`)

### 3.1 Listado y mapa (`/directorio`)
- **Barra de búsqueda y controles:** Buscador textual, selector de ordenamiento, tabs accesibles **`Lista` | `Mapa`** (en escritorio opción de vista combinada `Lista + Mapa` en `12 cols`; en móvil tabs separados para no saturar pantalla ni datos).
- **Filtros territoriales y sectoriales:** `Departamento → Provincia → Distrito` (`UBIGEO`), `Sector`, `Categoría`, casilla *"Solo ubicaciones verificadas en mapa"* y chips de filtros activos removibles.
- **Área de resultados:**
  - Contador accesible (`aria-live="polite"`): p. ej. `[EJEMPLO FICTICIO] Mostrando 1–20 de 142 establecimientos activos (108 con pin en mapa; 34 sin ubicación verificada visibles en lista)`.
  - Tarjetas `EstablishmentCard` con nombre, categoría, sector, dirección, distrito/provincia/departamento, código `COD_IPRESS`, `ConfidenceBadge` y fecha de corte.
  - Paginación sincronizada con parámetros URL (`?ubigeo=...&page=...`).
- **Visor de mapa (isla cliente `<ClientOnly>`):** Alimentado por `GET /api/v1/establishments/locations` (solo `is_mappable = true`), sobre `PMTiles` estático de Perú, con banner de aviso cuando `unmapped_matching_count > 0` y botón rápido para volver a la lista.

### 3.2 Ficha individual (`/directorio/:cod_ipress`)
- **Breadcrumbs:** `Inicio / Directorio / [Nombre establecimiento]`.
- **Bloque principal:** `H1` nombre oficial, badges de `ESTADO: ACTIVO`, `CATEGORIA`, `SECTOR`, código `COD_IPRESS` y red/microrred (si existe).
- **Bloque de ubicación:** Dirección completa, `UBIGEO` (`Departamento / Provincia / Distrito`), `ConfidenceBadge` explícito y:
  - Si `is_mappable = true`: mapa centrado en la coordenada validada/declarada + aviso acorde al nivel de confianza.
  - Si `is_mappable = false`: **sin mapa engañoso**; alerta `unverified` explicando que el establecimiento está activo pero carece de coordenada validada y recomendando confirmar la dirección.
- **Bloque de contacto y horario:** Muestra teléfono y horario únicamente si no son placeholders; incluye nota de que pueden cambiar sin previo aviso en la fuente oficial.
- **Bloque de procedencia y trazabilidad:** Fuente (`RENIPRESS — SUSALUD vía PNDA`), licencia (`ODC-By 1.0`), fecha del corte mensual y fecha de última verificación.
- **Aviso institucional:** Derivación visible a **Línea 113 Salud**.

---

## 4. Biblioteca normativa (`/normativa` y `/normativa/:id`)

### 4.1 Búsqueda normativa (`/normativa`)
- **Filtros:** Búsqueda textual (título, número de norma, resumen), `Institución`, `Tipo documental`, `Materia`, `Estado de vigencia` y `Rango de fechas`.
- **Resultados:** Tarjetas `DocumentCard` ordenadas por relevancia o fecha de publicación descendente, mostrando siempre `ValidityBadge` (`Vigente`, `Modificada`, `Derogada`, `Vigencia no verificada`), institución, número y fecha.

### 4.2 Ficha documental (`/normativa/:id`)
- **Breadcrumbs:** `Inicio / Biblioteca normativa / [Número de norma]`.
- **Encabezado:** `H1` título oficial, número y tipo documental, institución responsable, fecha de publicación, fecha de vigencia (si verificada) y `ValidityBadge` prominente.
- **Advertencia obligatoria permanente (alerta `warning`):** *"La localización de un documento oficial en SANVIA es estrictamente informativa y no equivale a una interpretación jurídica ni a un procedimiento sanitario validado para casos individuales."*
- **Banner obligatorio para documentos `SUSTITUIDO` (Opción 1 aprobada en `ADR-11`):** Cuando el usuario acceda a un documento con `publication_status = 'SUSTITUIDO'` (vía filtro histórico explícito `include_superseded=true` o enlace desde `NormativeRelationship`), la ficha muestra en cabecera una alerta `error` de alta prominencia con el texto exacto **`DOCUMENTO SUSTITUIDO — NO VIGENTE`**, enlace directo a la norma vigente sucesora y metaetiqueta `noindex`.
- **Enlace oficial:** Botón primario **"Abrir documento en fuente oficial"** hacia la URL verificada en `Gob.pe` / `cdn.www.gob.pe` (sin redistribuir copias de PDFs no autorizados).
- **Resumen editorial y relaciones normativas:** Resumen en lenguaje llano (si fue revisado) y lista enlazada de normas modificatorias/derogatorias (`NormativeRelationship`).
- **Procedencia:** Fuente, método de captura de metadatos, fecha de captura y fecha de última revisión humana.

---

## 5. Especificación obligatoria de estados generales y casos límite

| Estado | Comportamiento visual, mensaje al usuario y recuperación |
| :--- | :--- |
| **1. Carga inicial** | *Skeletons* estructurales que reservan altura (evitando *layout shift* CLS), `aria-busy="true"` y texto accesible *"Cargando información..."*; estáticos bajo `prefers-reduced-motion`. |
| **2. Error de API (`5xx` / timeout)** | Alerta `error` en lenguaje llano (*"No pudimos consultar el servicio en este momento. Tus filtros se conservaron."*), botón **"Reintentar"** y derivación alternativa a **Línea 113 Salud** o `Gob.pe`. |
| **3. Sin conexión (*offline*)** | Banner `warning` detectado vía evento `offline`/fallo de red (*"Parece que no tienes conexión a internet. Verifica tu red e intenta nuevamente."*), preservando la búsqueda escrita. |
| **4. Sin resultados** | Estado vacío limpio explicando qué filtros están aplicados, sugerencias breves (revisar ortografía o ampliar distrito) y botón **"Limpiar filtros"**. |
| **5. Recurso no disponible (`404` / IPRESS inactiva)** | Página `404` clara indicando que el establecimiento no existe o no figura como `ACTIVO` en el último corte oficial, o que el documento no está publicado, con enlaces al buscador correspondiente. |
| **6. Datos incompletos** | Cada campo ausente o placeholder (`CATEGORIA='0'`, `TELEFONO='NO TIENE'`, `HORARIO` vacío) muestra explícitamente *"No registrado en la fuente oficial"* en `text-tertiary`, nunca valores inventados ni cadenas basura. |
| **7. Coordenadas no verificadas** | Se omite el pin si `is_mappable = false` (o se etiqueta con `warning` si es `DECLARADA_EN_PERU`), mostrando siempre la dirección textual, `UBIGEO` y explicación clara del nivel de confianza. |
| **8. Documento con vigencia no verificada** | Badge `unverified` (*"Vigencia pendiente de revisión"*) + aviso de confirmar vigencia directamente en la fuente oficial enlazada (`Gob.pe` / `SPIJ`) antes de tomar decisiones. |

---

# Diseño UX/UI y Contratos API del MVP — SANVIA (Fase F2)

- **Estado:** **`Aprobado`** *(especificación funcional y de contratos aprobada por el propietario el `2026-12-06` bajo Paquete 1 y Opción 1 de [ADR-11](../decisions/ADR-11-publication-retention-and-traceability.md); sin componentes visuales ni endpoints implementados todavía).*
- **Alcance cubierto:** Exclusivamente los dos módulos aprobados para el MVP — **(1) Directorio de establecimientos sanitarios** y **(2) Biblioteca normativa con metadatos y enlaces oficiales**. No incluye módulos pospuestos (orientación sobre mordeduras/rabia, OCR masivo, IA conversacional ni cuentas ciudadanas).
- **Principios de experiencia:** *Mobile-first*, accesible (objetivo de diseño `WCAG 2.2 AA`, aún no implementado ni auditado sobre interfaz funcional; alineado con [accessibility.md](../design-system/accessibility.md) y [ADR-07](../decisions/ADR-07-frontend-architecture.md)), lenguaje llano en español peruano, bajo consumo de datos, transparencia de procedencia y límites no clínicos visibles en todo momento.

---

## 1. Principios transversales de interfaz ciudadana

1. **Identidad independiente y aviso no clínico:** Encabezado y pie claros indicando que SANVIA es una plataforma cívica independiente (no representa al MINSA ni a SUSALUD), no realiza diagnósticos ni garantiza disponibilidad en tiempo real de vacunas o citas, con enlace/botón visible a la **Línea 113 Salud** y emergencias.
2. **Privacidad sin fricción:** Acceso inmediato sin registro, sin cookies de seguimiento y sin solicitar ubicación GPS al cargar la página (si en el futuro se ofrece un botón voluntario *"Cerca de mí"*, se procesará solo en el navegador del usuario o en consulta efímera sin almacenamiento en servidor).
3. **Honestidad geográfica y normativa:** Todo dato mostrado exhibe **fuente oficial**, **fecha de corte/actualización** y **estado de confianza o vigencia** mediante etiquetas textuales + iconos accesibles (nunca dependientes solo del color).

---

## 2. Flujos UX/UI — Módulo 1: Directorio de establecimientos

```mermaid
flowchart TD
    Home["Página inicial: Buscador rápido, accesos Directorio/Normativa y aviso Línea 113"]
    Search["Búsqueda y filtros: Texto libre, UBIGEO, Sector, Categoría y Estado geográfico"]
    Results["Vista de resultados: Lista accesible (incluye IPRESS sin mapa) y Mapa opcional"]
    Detail["Ficha del establecimiento: Datos RENIPRESS, procedencia, fecha y confianza geográfica"]
    Map["Mapa interactivo: solo pines con is_mappable=true y contador de no mapeables"]

    Home --> Search
    Search --> Results
    Results --> Detail
    Results <--> Map
    Map --> Detail
```

### Pantallas y requisitos mínimos del Directorio
1. **Página inicial:** Barra única de búsqueda (nombre, distrito o código `COD_IPRESS`), acceso directo a *Directorio de establecimientos* y *Biblioteca normativa*, banner sobrio con límites no clínicos y derivación a **Línea 113 Salud** / servicios oficiales (`SIS`, `EsSalud`, `DIGEMID`).
2. **Búsqueda y filtros geográficos:**
   - Campo textual (tolera tildes y errores menores vía `unaccent` + `pg_trgm`).
   - Filtros encadenados `Departamento → Provincia → Distrito` (`UBIGEO`), `Sector` (Público MINSA/GORE/EsSalud/Sanidad vs. Privado), `Categoría` (`I-1`..`III-2`, `Sin categoría`) y casilla opcional *"Mostrar solo establecimientos con ubicación verificada en mapa"*.
   - Filtro permanente por defecto: solo IPRESS `ESTADO = 'ACTIVO'`.
3. **Vista de resultados:** Tarjetas ordenables por relevancia, nombre o categoría; muestra siempre nombre, categoría, sector, distrito/provincia/departamento, dirección y **etiqueta de confianza geográfica** (p. ej. `Ubicación verificada`, `Coordenada oficial sin corroborar`, `Sin ubicación en mapa — ver dirección`).
4. **Mapa:** Muestra **únicamente** pines con `is_mappable = true` (`VERIFICADA_MANUALMENTE`, `COINCIDENTE_CON_DISTRITO` o `DECLARADA_EN_PERU` no perteneciente a clústeres multi-UBIGEO). Incluye contador visible del tipo *"Mostrando X en mapa; Y establecimientos adicionales sin ubicación mapeable disponibles en la lista"* y atribución `© OpenStreetMap contributors` / `SUSALUD RENIPRESS (ODC-By)`.
5. **Ficha del establecimiento:**
   - Identificación (`NOMBRE`, `COD_IPRESS`, `CATEGORIA`, `CLASIFICACION`, `INSTITUCION`, red/microrred si aplica).
   - Ubicación textual (`DIRECCION`, `DISTRITO / PROVINCIA / DEPARTAMENTO`, `UBIGEO`).
   - Mapa embebido **solo si `is_mappable = true`**; en caso contrario, recuadro informativo claro (*"Este establecimiento está activo en RENIPRESS, pero sus coordenadas oficiales no están disponibles o no superaron la validación territorial. Verifica la dirección antes de desplazarte."*).
   - Teléfono y horario mostrados con advertencia cuando provengan sin validación directa (ocultando placeholders `NO TIENE`/`ACTUALIZAR`/`000-000000`).
   - Bloque obligatorio de **Procedencia y trazabilidad**: fuente (`RENIPRESS — SUSALUD vía PNDA`), licencia (`ODC-By`), fecha del corte mensual y fecha de última verificación.

---

## 3. Flujos UX/UI — Módulo 2: Biblioteca normativa

```mermaid
flowchart TD
    LibHome["Página de búsqueda normativa: Texto libre y filtros Institución/Tipo/Materia/Vigencia"]
    LibRes["Resultados normativos: Relevancia o fecha con distintivo de vigencia"]
    LibDetail["Ficha documental: Metadatos, vigencia, relaciones, enlace oficial y aviso no clínico"]
    OffURL["Fuente oficial externa (Gob.pe / cdn.www.gob.pe)"]

    LibHome --> LibRes
    LibRes --> LibDetail
    LibDetail --> OffURL
```

### Pantallas y requisitos mínimos de la Biblioteca Normativa
1. **Página de búsqueda:** Campo textual por título, número de norma (ej. `RM 1176-2023-MINSA`) o materia; filtros por `Institución emisora` (`MINSA`, `SUSALUD`, etc.), `Tipo documental` (`Ley`, `D.S.`, `R.M.`, `Directiva`, `NTS`, `Guía`), `Materia/Tema`, `Rango de fechas` y `Estado de vigencia` (`Vigente`, `Modificada`, `Derogada`, `No verificada`).
2. **Resultados:** Lista clara con título, número de norma, institución, fecha de publicación y distintivo visible de vigencia (`Vigente` / `Modificada` / `Derogada` / `Vigencia no verificada`).
3. **Ficha documental:**
   - Metadatos completos (institución responsable, tipo, número, fecha de publicación, fecha de vigencia si verificada, última revisión humana).
   - Resumen descriptivo breve (cuando exista revisión editorial) y lista de normas relacionadas (`Modifica a`, `Modificada por`, `Derogada por`).
   - Botón destacado **"Ver documento en fuente oficial"** apuntando a la URL verificada en `gob.pe` / `cdn.www.gob.pe` (sin redistribuir copias de PDFs no autorizados).
   - **Advertencia obligatoria permanente:** *"La localización de un documento oficial en SANVIA es estrictamente informativa y no equivale a una interpretación jurídica ni a un procedimiento o recomendación sanitaria validada para casos individuales. Ante dudas médicas o emergencias, comuníquese con la Línea 113 Salud o acuda a un establecimiento de salud."*

---

## 4. Contratos API REST v1 (propuestos)

- **Convenciones generales:**
  - Prefijo: `/api/v1/` (solo lectura `GET` para el dominio público del MVP).
  - Formato: `application/json; charset=utf-8`.
  - Paginación estándar: `page` (default `1`), `page_size` (default `20`, máximo `100`), devolviendo `meta: { total, page, page_size, total_pages }`.
  - Errores consistentes (`RFC 7807` / `application/problem+json`): `{ "type", "title", "status", "detail", "errors": [...] }` para `400` (parámetro inválido), `404` (no encontrado), `429` (límite de tasa excedido) y `500` (error interno sin trazas sensibles).
  - **Campos internos estrictamente excluidos de toda respuesta pública:** `reviewer_user_id`, notas internas de `Review`, `raw_payload_json`, `phone_raw` cuando sea placeholder, `raw_norte_lat`/`raw_este_lon` cuando `is_mappable = false`, detalles de `ValidationIssue` internos y registros `Establishment` con `operational_status != 'ACTIVO'`.

### 4.1 `GET /api/v1/establishments` — Buscar establecimientos
- **Parámetros de consulta:**
  - `q` (string, max `120`): búsqueda textual sobre nombre, dirección y código IPRESS.
  - `department_code` (2 dígitos), `province_code` (4 dígitos), `ubigeo` (6 dígitos).
  - `sector` (`PUBLICO` | `PRIVADO` | `MIXTO`), `organization` (slug/código), `category` (`I-1`..`III-2` | `SIN_CATEGORIA`).
  - `mappable_only` (`true` | `false`, default `false`), `confidence_state` (lista de estados permitidos).
  - `sort` (`relevance` | `name_asc` | `name_desc` | `category_asc`, default `relevance` si hay `q`, o `name_asc`).
  - `page`, `page_size`.
- **Respuesta `200 OK` (ejemplo de estructura):**
  ```json
  {
    "meta": { "total": 142, "page": 1, "page_size": 20, "total_pages": 8 },
    "data": [
      {
        "id": "est_00002806",
        "cod_ipress": "00002806",
        "name": "HOSPITAL NACIONAL ...",
        "category": "III-1",
        "institution": "MINSA",
        "sector": "PUBLICO",
        "status": "ACTIVO",
        "address": "AV. ...",
        "ubigeo": "150101",
        "department": "LIMA",
        "province": "LIMA",
        "district": "LIMA",
        "location": {
          "is_mappable": true,
          "confidence_state": "COINCIDENTE_CON_DISTRITO",
          "precision_level": "EXACTA",
          "lat": -12.0464,
          "lon": -77.0428
        },
        "provenance": {
          "source_code": "SRC-01",
          "source_name": "RENIPRESS (SUSALUD - PNDA)",
          "license": "ODC-By 1.0",
          "source_snapshot_date": "2026-11-30"
        }
      }
    ]
  }
  ```

### 4.2 `GET /api/v1/establishments/{cod_ipress}` — Consultar ficha de establecimiento
- **Parámetros:** `cod_ipress` (8 dígitos; valida formato y devuelve `400` si es inválido o `404` si no existe o no está `ACTIVO`).
- **Campos públicos adicionales:** `classification`, `facility_type`, `disa`, `red`, `microred`, `phone` (`null` si `phone_is_placeholder = true`), `schedule_text`, `location` (con `lat: null, lon: null` y `warning_message` cuando `is_mappable = false`), `provenance` (`captured_at`, `last_verified_at`, `official_source_url`, `attribution_text`), `disclaimer`.

### 4.3 `GET /api/v1/establishments/locations` — Consultar ubicaciones mapeables
- **Propósito:** Alimentar la capa de puntos del mapa en el visor sin transferir campos pesados de ficha y **excluyendo estrictamente registros con `is_mappable = false`**.
- **Parámetros:** `bbox` (`min_lon,min_lat,max_lon,max_lat`, validado dentro de los límites de Perú), mismos filtros `ubigeo`/`sector`/`category`/`q`, `limit` (default `500`, máximo `2000`).
- **Respuesta `200 OK`:** Colección `GeoJSON FeatureCollection` ligera (`cod_ipress`, `name`, `category`, `sector`, `confidence_state`) + `meta: { mapped_count, unmapped_matching_count }` para que la interfaz siempre advierta cuántos establecimientos coincidentes quedaron fuera del mapa por falta de ubicación confiable.

### 4.4 `GET /api/v1/documents` — Buscar documentos normativos
- **Parámetros de consulta:**
  - `q` (string, max `150`): búsqueda textual sobre título, número de norma y resumen.
  - `institution` (código/slug), `document_type` (`LEY`, `DS`, `RM`, `NTS`, `DIRECTIVA`, `GUIA`), `subject` (etiqueta temática), `validity_status` (`VIGENTE`, `MODIFICADA`, `DEROGADA`, `NO_VERIFICADA`).
  - `published_from`, `published_to` (`YYYY-MM-DD`).
  - `include_superseded` (`false` | `true`, default **`false`** — Opción 1 aprobada en [ADR-11](../decisions/ADR-11-publication-retention-and-traceability.md)).
  - `sort` (`relevance` | `published_desc` | `published_asc`, default `published_desc` sin `q`).
  - `page`, `page_size`.
- **Respuesta `200 OK`:** Lista paginada con `id`, `norm_number`, `title`, `document_type`, `institution`, `subjects`, `published_at`, `effective_from`, `validity_status`, `publication_status`, `superseded_by_document_id` *(nullable)*, `superseded_warning` *(obligatorio si `publication_status = 'SUSTITUIDO'`: `DOCUMENTO SUSTITUIDO — NO VIGENTE`)*, `last_reviewed_at`, `official_url`, `pdf_url` y `disclaimer_code`. *(Opción 1 aprobada el `2026-12-06`: por defecto devuelve exclusivamente `publication_status = 'PUBLICADO'` y `review_status = 'APROBADO_PUBLICACION'`; solo incluye `SUSTITUIDO` cuando `include_superseded=true`.)*

### 4.5 `GET /api/v1/documents/{id}` — Consultar ficha documental
- **Parámetros:** `id` (identificador canónico del documento). Permite consultar fichas `PUBLICADO` y, para trazabilidad histórica desde relaciones normativas (`NormativeRelationship`), fichas `SUSTITUIDO` (siempre con advertencia `DOCUMENTO SUSTITUIDO — NO VIGENTE`, enlace a norma sucesora y cabecera/metadato `noindex`). `NO_PUBLICADO`, `RETIRADO` y `ARCHIVADO` devuelven `404`.
- **Campos públicos:** Todos los metadatos del documento + `version` (`version_label`, `captured_at`, `extraction_method`, `summary_plain_language`), `official_sources` (lista de URLs oficiales y fecha de última comprobación HTTP), `relationships` (`modifies`, `modified_by`, `repeals`, `repealed_by`), `provenance` y `disclaimer` no clínico/no jurídico obligatorio.

### 4.6 `GET /api/v1/sources/metadata` — Consultar metadatos y procedencia
- **Propósito:** Transparencia pública sobre las fuentes activas en SANVIA, sus licencias, atribución y frescura de última ingesta aprobada.
- **Parámetros:** `source_code` (opcional, ej. `SRC-01`, `SRC-04`).
- **Respuesta `200 OK`:** Lista de fuentes activas con `source_code`, `name`, `institution`, `license_type`, `attribution_text`, `official_portal_url`, `last_approved_snapshot_date`, `last_approved_run_at`, `public_record_count` y `known_limitations` (sin exponer logs de errores internos ni rutas del servidor).

---

## 5. Comunicación Frontend Desacoplado ↔ API y Seguridad

En correspondencia con la arquitectura desacoplada propuesta en [ADR-07](../decisions/ADR-07-frontend-architecture.md) (`DEC-02`) y el [Modelo de Seguridad y Privacidad](./security-privacy-model.md):

### 5.1 Enrutamiento bajo un mismo dominio (reducción de CORS y complejidad)
Se recomienda servir el frontend ciudadano y la API backend **bajo un único dominio público** mediante proxy inverso (`https://sanvia...`):
- `/` y rutas ciudadanas (`/directorio/*`, `/normativa/*`, `/fuentes`) → **Frontend independiente estático** (`Vue 3 + TypeScript + Vite + Tailwind CSS v4` en `Cloudflare Pages`, Paquete 1 aprobado en `ADR-07`/`ADR-08`).
- `/api/v1/*` → **Backend API REST** (`Django + DRF`).
- `/admin/*` (ruta endurecida) → **Backoffice administrativo aislado** (`Django Admin`, nunca enlazado desde la interfaz ciudadana).
- `/tiles/peru.pmtiles` → **Almacenamiento estático** con soporte HTTP `Range`.

**Ventaja clave:** Al compartir origen (`scheme + host + port`), las llamadas del navegador hacia `/api/v1/*` son *same-origin*, eliminando *preflights* `OPTIONS` innecesarios y evitando configuraciones permisivas de CORS en producción.

### 5.2 Políticas de CORS, CSRF, sesiones y autenticación
- **CORS:** Deshabilitado o restringido estrictamente al dominio propio en producción; en desarrollo local Windows (`localhost:3000` → `localhost:8000`) habilitado únicamente mediante lista blanca exacta configurada por variable de entorno (`CORS_ALLOWED_ORIGINS`), nunca `*` con credenciales.
- **Sin autenticación ciudadana en MVP:** Todos los endpoints `/api/v1/*` del MVP son de **solo lectura (`GET`) y anónimos**; no se emiten cookies de sesión, JWT ni tokens al navegador ciudadano.
- **CSRF y sesiones administrativas:** Aisladas exclusivamente en el backoffice (`/admin/*`), con cookies `HttpOnly`, `Secure`, `SameSite=Strict/Lax`, protección CSRF obligatoria en toda escritura (`POST`/`PUT`/`PATCH`/`DELETE`) y sin compartir sesión ni estado con la aplicación ciudadana.
- **Protección de formularios ciudadanos:** Los formularios de búsqueda/filtros solo envían parámetros `GET` validados por esquema (longitud máxima, enumeraciones y formato `UBIGEO`) sin mutar estado del servidor.

### 5.3 Cabeceras de seguridad, variables de entorno, caché y resiliencia
- **Cabeceras HTTP obligatorias (en proxy/app):**
  - `Content-Security-Policy` (estricta: fuentes `Inter` y scripts propios `'self'`, sin `unsafe-inline` innecesario ni rastreadores de terceros).
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains` (bajo HTTPS).
  - `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` bloqueando cámara/micrófono y limitando geolocalización a origen propio si se habilita voluntariamente.
- **Variables de entorno y configuración por entorno:**
  - `PUBLIC_API_BASE` (ej. `/api/v1` en producción mismo-dominio; `http://localhost:8000/api/v1` en dev local) — solo valores no sensibles.
  - `INTERNAL_API_BASE` (solo lado servidor SSR, p. ej. `http://127.0.0.1:8000/api/v1`, nunca expuesto al navegador).
  - Prohibido colocar secretos, credenciales de BD o `SECRET_KEY` en variables públicas del frontend.
- **Límites de solicitudes (*rate limiting*):** Reglas proporcionales por IP en proxy/API (p. ej. `60 req/min` en `/api/v1/establishments*` y `/api/v1/documents*`, más estricto en `/admin/login`), devolviendo `429 Too Many Requests` con cabecera `Retry-After` y formato `RFC 7807`.
- **Caché HTTP:**
  - Fichas y búsquedas públicas: `Cache-Control: public, max-age=300, stale-while-revalidate=3600` + `ETag` derivado de la última ingesta aprobada (invalidación lógica tras cada nuevo corte aprobado).
  - `PMTiles` y fuentes `Inter` WOFF2: caché larga inmutable con versión en nombre de archivo.
- **Manejo accesible de errores de red:** Todo fallo (`4xx`, `5xx`, `429`, timeout o pérdida de conexión) anuncia un mensaje claro mediante `role="alert"` / `aria-live="polite"`, conserva intactos los filtros del usuario, ofrece botón **"Reintentar"** con estado `loading` y mantiene visible la derivación a **Línea 113 Salud** (ver [page-specifications.md](../design-system/page-specifications.md) y [accessibility.md](../design-system/accessibility.md)).

---

# Política de Publicación, Conservación y Trazabilidad — SANVIA (`DEC-12` y `DEC-13`)

- **Estado:** **`Aprobado`** *(especificación de gobernanza editorial y retención aprobada por el propietario el `2026-12-06` junto con [ADR-11](../decisions/ADR-11-publication-retention-and-traceability.md) y **Opción 1** para `SUSTITUIDO`; sin implementación todavía).*
- **Alcance:** Directorio de establecimientos (`RENIPRESS` `ODC-By`) y Biblioteca normativa (`Gob.pe MINSA`, metadatos propios + enlaces oficiales sin redistribuir PDFs).

---

## 1. Ciclo de vida en 9 etapas (separación estricta captura vs. publicación)

```mermaid
flowchart LR
    S1["1. Captura (Conector / IngestionRun)"]
    S2["2. Procesamiento (Normalización + SHA-256)"]
    S3["3. Validación Técnica (Pydantic + Reglas Espaciales)"]
    S4["4. Revisión Humana (Review / ValidationIssue)"]
    S5["5. Verificación de Vigencia (Normativa / Estado ACTIVO)"]
    S6["6. Aprobación de Publicación (Rol Validador)"]
    S7["7. Publicación (Catálogo Ciudadano /api/v1/*)"]
    S8["8. Sustitución o Retirada (Nueva versión o Retracción)"]
    S9["9. Conservación Histórica (AuditEvent + Evidence)"]

    S1 --> S2 --> S3 --> S4 --> S5 --> S6 --> S7 --> S8 --> S9
    S3 -->|"Error crítico / bloqueado"| S9
    S4 -->|"Rechazado"| S9
```

**Reglas invariantes:**
1. **Ningún conector publica directamente** en el catálogo ciudadano (etapa 1 nunca salta a etapa 7).
2. **Prohibida la sustitución silenciosa:** una nueva captura mensual o documental crea un nuevo `IngestionRun` / `Evidence` / `DocumentVersion` y registra diferencias en `AuditEvent`; nunca borra ni sobreescribe silenciosamente datos validados manualmente (`validated_*`).
3. **Prohibido inferir vigencia por disponibilidad HTTP:** que una URL en `gob.pe` o `cdn.www.gob.pe` siga devolviendo HTTP `200` **no** demuestra que la norma esté vigente.

---

## 2. Matriz de estados y transiciones permitidas

### 2.1 Biblioteca normativa (`Document` / `DocumentVersion`)

Para evitar sobrecargar un único atributo con conceptos distintos, el modelo de datos ([data-model.md](./data-model.md)) y esta política separan explícitamente **cuatro dimensiones de estado**:

| Dimensión (campo en `Document`) | Valores permitidos | Qué representa | Quién puede modificarlo |
| :--- | :--- | :--- | :--- |
| **Estado de procesamiento (`processing_status`)** | `ENCONTRADO` → `PROCESADO` → `CLASIFICADO` (o `DESCARTADO`) | Avance técnico de localización, normalización y clasificación. **Nunca convierte un documento ni un eventual resultado OCR en contenido publicable.** | Sistema (batch) / `Editor` en clasificación |
| **Estado de revisión (`review_status`)** | `PENDIENTE_REVISION` → `EN_REVISION` → `VIGENCIA_VERIFICADA` → `INTERPRETACION_REVISADA` *(si incluye resumen)* → `APROBADO_PUBLICACION` (o `RECHAZADO`) | Avance de validación humana (`Review`), sin transiciones automáticas desde el procesamiento. | `Editor` / `Validador` |
| **Estado de vigencia (`validity_status`)** | `NO_VERIFICADA` \| `VIGENTE` \| `MODIFICADA` \| `DEROGADA` | Vigencia jurídica contrastada por humano. **Nunca inferida de un HTTP `200`.** | `Editor` / `Validador` |
| **Estado de publicación (`publication_status`)** | `NO_PUBLICADO` → `PUBLICADO` → `SUSTITUIDO` / `RETIRADO` → `ARCHIVADO` | Autorización y visibilidad efectiva en el catálogo ciudadano (`/api/v1/documents`). | Exclusivamente `Validador` (y `Admin` en retirada de emergencia) |

**Matriz de estados del ciclo de vida y transiciones permitidas (sin transiciones automáticas a publicación):**

| Etapa / Estado | Dimensión afectada | Significado | Quién puede asignarlo | Transiciones permitidas | Visible en `/api/v1/documents` (regla provisional) |
| :--- | :--- | :--- | :--- | :--- | :---: |
| **`ENCONTRADO`** | `processing_status` | URL y metadato básico detectados por conector (`IngestionRun`); `publication_status = NO_PUBLICADO` | Sistema (batch) | → `PROCESADO`, `DESCARTADO` | No |
| **`PROCESADO`** | `processing_status` | Metadatos normalizados, URL verificada, `Evidence` registrada *(no publicable)* | Sistema (batch) | → `CLASIFICADO`, `DESCARTADO` | No |
| **`CLASIFICADO`** | `processing_status` | Asignados tipo documental, institución, número y materias; habilita cola de revisión humana | `Editor` / Sistema + revisión | → pasa a `review_status = EN_REVISION` (o `DESCARTADO`) | No |
| **`DESCARTADO`** | `processing_status` | Registro excluido por duplicado, ruido o fuera de alcance; `publication_status = NO_PUBLICADO` | Sistema (reglas) / `Editor` | Estado terminal técnico (conservado en historial) | No |
| **`VIGENCIA_VERIFICADA`** | `review_status` | Vigencia (`validity_status`) contrastada por humano y relaciones `NormativeRelationship` registradas | `Editor` / `Validador` | → `INTERPRETACION_REVISADA`, `APROBADO_PUBLICACION` *(solo ficha metadato+enlace sin resumen editorial)*, `RECHAZADO` | No |
| **`INTERPRETACION_REVISADA`** | `review_status` | Resumen en lenguaje llano y advertencias no clínicas revisadas por humano *(obligatorio si incluye resumen o guía)* | `Validador` *(+ profesional sanitario/legal si algún día se reactiva orientación)* | → `APROBADO_PUBLICACION`, `EN_REVISION`, `RECHAZADO` | No |
| **`APROBADO_PUBLICACION`** | `review_status` | Aprobado formalmente mediante `Review` con fecha y responsable | `Validador` | Habilita cambiar `publication_status` → `PUBLICADO` | No *(hasta marcar `PUBLICADO`)* |
| **`PUBLICADO`** | `publication_status` | Visible al ciudadano con enlace oficial, `validity_status` y fecha de revisión | `Validador` | → `SUSTITUIDO`, `RETIRADO` | **Sí** |
| **`SUSTITUIDO`** | `publication_status` | Reemplazado por nueva versión o norma derogatoria (se conserva trazabilidad histórica completa) | `Validador` | → `ARCHIVADO` | **No por defecto** *(Opción 1 aprobada: solo con `include_superseded=true` o desde `NormativeRelationship`)* |
| **`RETIRADO`** | `publication_status` | Ocultado de vista ciudadana por error grave, enlace inválido o aviso legal | `Validador` / `Admin` | → `review_status = EN_REVISION` o `publication_status = ARCHIVADO` | **No** |
| **`ARCHIVADO`** | `publication_status` | Registro histórico cerrado fuera de circulación pública | `Validador` / `Admin` | Estado terminal de publicación (conservado en historial) | **No** |

> **Regla aprobada sobre `SUSTITUIDO` en `/api/v1/documents` (*Opción 1 aprobada por el propietario el `2026-12-06` en [ADR-11](../decisions/ADR-11-publication-retention-and-traceability.md)*):**
> 1. La consulta por defecto de `GET /api/v1/documents` **oculta** documentos con `publication_status = 'SUSTITUIDO'` y devuelve únicamente registros con `publication_status = 'PUBLICADO'` y `review_status = 'APROBADO_PUBLICACION'`.
> 2. Se permite la **consulta histórica explícita** mediante el parámetro opt-in `include_superseded=true` o mediante acceso directo desde relaciones normativas (`NormativeRelationship`).
> 3. Toda visualización de un documento `SUSTITUIDO` exhibe obligatoriamente la advertencia prominente **`DOCUMENTO SUSTITUIDO — NO VIGENTE`**, enlace directo a la norma sucesora y directiva `noindex`, conservando íntegras todas las versiones (`DocumentVersion`), relaciones (`NormativeRelationship`) y eventos de auditoría (`AuditEvent`).

### 2.2 Establecimientos (`Establishment` / `GeographicLocation`)
| Estado editorial | Transiciones permitidas | Regla de publicación |
| :--- | :--- | :--- |
| **`CAPTURADO_STAGING`** → **`VALIDADO_TECNICAMENTE`** | Si no existen bloqueos críticos ni discrepancia con correcciones manuales previas, pasa a cola de **`APROBACION_LOTE`** (`Review` del corte mensual). | Nunca se publica si `operational_status != 'ACTIVO'`. |
| **`EN_REVISION_MANUAL`** | Abierto automáticamente ante `ValidationIssue` crítica/alta (p. ej. `193` IPRESS públicas sin coord., `483` clústeres, `>500 km`). | Puede publicarse en **lista** con `is_mappable = false` y etiqueta `unverified`, pero **nunca como pin en mapa**. |
| **`PUBLICADO`** → **`SUSTITUIDO`** / **`RETIRADO`** | Si un nuevo corte cambia `ESTADO` a `BAJA`/`CIERRE`, sale de la vista ciudadana (`is_publicly_visible = false`) conservando historial. | Cambio auditable en `AuditEvent`. |

---

## 3. Política de conservación, hashes, backups y retirada (`DEC-13`)

| Activo / Información | Regla de conservación y formato | Integridad y acceso | Retención y eliminación |
| :--- | :--- | :--- | :--- |
| **Evidencias originales `ODC-By` (`RENIPRESS`)** | Conservar metadatos de corte + hash `SHA-256` del CSV + `raw_payload_json` para registros cambiados; los CSV completos (~20 MB/mes) se archivan fuera de Git (o se reproducen desde PNDA con su SHA-256) | Hash `SHA-256` verificado al ingerir; solo lectura tras captura | Conservar metadatos y diffs indefinidamente; snapshots crudos >12 meses pueden archivarse en frío |
| **Documentos normativos (`Gob.pe`)** | **Solo metadatos propios + URL oficial + fecha de verificación HTTP** (sin redistribuir PDFs completos). `file_sha256` solo si existe base legal verificada para conservación interna | Prohibida redistribución de copias PDF sin revisión legal | Metadatos y relaciones normativas conservados indefinidamente para trazabilidad de derogaciones |
| **Registros normalizados, `Review` y `AuditEvent`** | `AuditEvent` estrictamente ***append-only*** (sin `UPDATE`/`DELETE` para roles operativos) | RBAC de mínimo privilegio; cifrado en tránsito (TLS) y en reposo en backups | Conservación histórica permanente para reconstrucción de cualquier estado publicado |
| **Datos personales / minimización** | Cero PII ciudadana; teléfonos placeholder en RENIPRESS ocultos; canales de rectificación/supresión para consultorios unipersonales | Revisión periódica de logs (sin IP completas ni consultas GPS) | Supresión o enmascaramiento trazable mediante `Review` + `AuditEvent` |
| **Backups y restauración** | `pg_dump` lógico diario comprimido y cifrado en ubicación separada de la app | Prueba trimestral de restauración local/staging antes de F9 | Retención rotativa (7 diarios, 4 semanales, 6 mensuales) |
| **Retirada de información incorrecta (retracción)** | Protocolo de emergencia: rol `Validador`/`Admin` cambia a `RETIRADO` en `<15 min` (efecto inmediato al invalidar caché) registrando motivo en `Review` + `AuditEvent` | Trazabilidad obligatoria del motivo (error de fuente, coordenada peligrosa, norma derogada o solicitud legal) | No se borra el historial; queda oculto al ciudadano hasta nueva verificación |

---

# ADR-11 — Política de publicación, conservación y trazabilidad (`DEC-12` y `DEC-13`)

- **Identificador:** `ADR-11`
- **Decisiones asociadas:** `DEC-12` (Política de publicación y validación de información) y `DEC-13` (Política de conservación de documentos y datos) ([docs/decisions/decision-register.md](./decision-register.md))
- **Fase:** F2 — Arquitectura y diseño funcional (segunda ola)
- **Fecha de redacción:** `2026-12-05`
- **Fecha de aprobación:** `2026-12-06`
- **Estado:** **`Aprobado`** *(por decisión expresa del propietario el `2026-12-06`, incluyendo **Opción 1** para visibilidad de documentos `SUSTITUIDO`; sin flujos implementados todavía).*

---

## 1. Problema y contexto
En salud pública, publicar información desactualizada, una norma derogada presentada como vigente o una ubicación incorrecta genera daño real. Los hallazgos de F1 confirmaron:
- En `Gob.pe` (`SRC-04`) una norma derogada sigue accesible con HTTP `200` sin campo estructurado de vigencia; además las guías narrativas están sujetas al `D.L. N.° 822` y no deben redistribuirse como PDFs completos sin revisión legal.
- En `RENIPRESS` (`SRC-01`) los cortes mensuales modifican cientos de registros (`317` en un mes) y existen anomalías espaciales (`25.71%` sin coord., `483` clústeres, `20` `>500 km`) que requieren curaduría humana persistente sin que el siguiente corte mensual sobrescriba silenciosamente las correcciones validadas.

## 2. Alternativas
1. **Alternativa A — Ciclo de vida explícito de 9 etapas con separación total entre captura, validación técnica, revisión humana, verificación de vigencia, aprobación y publicación + `AuditEvent` *append-only* + metadatos/enlaces sin redistribución de PDFs** (apoyable en `django-simple-history` + `django-fsm-2` si se aprueba `ADR-02`).
2. **Alternativa B — Publicación automática directa tras validación sintáctica (*auto-publish*) con *upsert* plano.** *(Descartada: expone normas derogadas o anomalías geográficas silenciosas y destruye historial.)*
3. **Alternativa C — Almacenamiento y redistribución local de todos los PDFs oficiales descargados.** *(Descartada en el MVP: viola la restricción jurídica `D.L. N.° 822` sobre guías narrativas sin autorización y multiplica coste de almacenamiento bajo presupuesto US\$0.)*

## 3. Criterios de evaluación
Prevención de publicación de información errónea o derogada, reconstrucción completa del historial de cambios, protección contra sustitución silenciosa, cumplimiento legal (`D.L. N.° 822`, `Ley N.° 29733`/`D.S. N.° 016-2024-JUS`, `ODC-By`), velocidad de retirada ante errores críticos y viabilidad operativa para un equipo pequeño.

## 4. Evidencia verificable (`2026-12-05`)
- Política detallada, diagrama de 9 etapas y matrices de transición y retención en [docs/architecture/publication-and-retention-policy.md](../architecture/publication-and-retention-policy.md).
- Verificación en PyPI el `2026-12-05` de paquetes candidatos de soporte (compatibles con `Apache-2.0`, aún no instalados):
  - `django-simple-history` `3.13.0` (`2026-07-22`, `BSD-3-Clause`, `github.com/django-commons/django-simple-history`).
  - `django-fsm-2` `4.3.0` (`2026-10-28`, `MIT`, `github.com/django-commons/django-fsm-2`).
  - `django-reversion` `6.5.2` (`2026-11-12`, `BSD-3-Clause`, `github.com/etianen/django-reversion`).
- Hallazgos jurídicos y de fuentes de `F1-01` ([source-inventory.md](../research/source-inventory.md)) y `F1-02` ([legal-research.md](../research/legal-research.md)).

## 5. Comparación y reglas centrales
- **Ciclo de 9 etapas obligatorio:** `1. Captura → 2. Procesamiento → 3. Validación técnica → 4. Revisión humana → 5. Verificación de vigencia → 6. Aprobación de publicación → 7. Publicación → 8. Sustitución o retirada → 9. Conservación histórica`.
- **Dimensiones de estado separadas (Biblioteca Normativa, alineadas con [data-model.md](../architecture/data-model.md) y [publication-and-retention-policy.md](../architecture/publication-and-retention-policy.md)):**
  - `processing_status`: `ENCONTRADO → PROCESADO → CLASIFICADO` (o `DESCARTADO`) — nunca implica autorización de publicación ni convierte contenido procesado/OCR en publicable.
  - `review_status`: `PENDIENTE_REVISION → EN_REVISION → VIGENCIA_VERIFICADA → INTERPRETACION_REVISADA` *(si incluye resumen)* `→ APROBADO_PUBLICACION` (o `RECHAZADO`) — exclusivamente mediante acción humana (`Review`), sin transiciones automáticas.
  - `validity_status`: `NO_VERIFICADA | VIGENTE | MODIFICADA | DEROGADA` — contrastado por humano.
  - `publication_status`: `NO_PUBLICADO → PUBLICADO → SUSTITUIDO / RETIRADO → ARCHIVADO` — controla la visibilidad en `/api/v1/documents`.
  - **Regla anti-inferencia:** Que un enlace oficial responda HTTP `200` **nunca** autoriza marcar automáticamente un documento como `VIGENTE`.
  - **Metadatos + enlaces:** Se publican únicamente metadatos propios y enlaces directos a la fuente oficial, sin redistribuir PDFs completos sin revisión legal.
- **No sustitución silenciosa:** Todo nuevo corte crea un `IngestionRun` y `Evidence` con hash `SHA-256`; si un registro modificado entra en conflicto con un campo `validated_*` previamente curado, se abre una `ValidationIssue` para decisión humana (`Review`) en vez de sobrescribir.
- **Auditoría, backups y retirada:** `AuditEvent` *append-only* (sin borrado/edición para roles operativos), backups lógicos diarios cifrados (`pg_dump`) con prueba periódica de restauración, minimización estricta de PII y protocolo de retirada de emergencia (`RETIRADO` con invalidación de caché y motivo auditado en `<15 min`).

## 6. Riesgos y limitaciones
- **Cuello de botella editorial humano:** Exigir revisión humana de vigencia normativa y curaduría de anomalías (`193` IPRESS públicas) demanda tiempo humano constante; el sistema debe priorizar colas por severidad y exhibir fechas de `última revisión` / `próxima revisión` (patrón `NHS.uk`).
- **Normativa sanitaria clínica pospuesta:** Si en fases futuras se reactivara la orientación sobre mordeduras/rabia, requerirá adicionalmente validación profesional sanitaria y revisión legal de descargos antes de alcanzar `INTERPRETACION_REVISADA` / `APROBADO_PUBLICACION`.

## 7. Recomendación
Aprobar la **Alternativa A** para **`DEC-12`** y **`DEC-13`**: ciclo de 9 etapas con máquina de estados estricta (implementable con `django-fsm-2` + `django-simple-history` si se aprueba `ADR-02`), prohibición de publicación directa y de sustitución silenciosa, conservación mediante `SHA-256` + `Evidence` + `AuditEvent` *append-only*, política de metadatos y enlaces oficiales para normativa sin redistribución de PDFs, y protocolo formal de retirada de emergencia.

## 8. Consecuencias técnicas
- Toda vista pública `/api/v1/establishments*` y `/api/v1/documents*` filtrará por defecto por `publication_status = 'PUBLICADO'` y `review_status = 'APROBADO_PUBLICACION'` (además de `operational_status = 'ACTIVO'` en IPRESS). Conforme a la **Opción 1 aprobada por el propietario (`2026-12-06`)**, los documentos con `publication_status = 'SUSTITUIDO'` quedan **ocultos por defecto** en `GET /api/v1/documents` y solo son consultables de forma histórica explícita mediante `include_superseded=true` o acceso desde `NormativeRelationship`, exhibiendo obligatoriamente advertencia prominente **`DOCUMENTO SUSTITUIDO — NO VIGENTE`**, enlace directo a la norma sucesora, directiva `noindex` y preservación íntegra de versiones, relaciones y `AuditEvent`.
- Las transiciones entre `processing_status`, `review_status`, `validity_status` y `publication_status` serán validadas en la capa de dominio (impidiendo saltos ilegales o automáticos como `PROCESADO → PUBLICADO`) y escribirán automáticamente un `AuditEvent`.

## 9. Consecuencias operativas y económicas
- Coste de licencias: **US\$0** (`BSD-3` / `MIT`).
- Coste de almacenamiento bajo control al evitar guardar PDFs completos y fotografías `IMAGEN_1..3` (manteniendo la BD cómodamente por debajo de `500 MB`–`1 GB` en el MVP).
- Exige disciplina editorial documentada con fechas de caducidad de revisión.

## 10. Decisión adoptada por el propietario (`2026-12-06`)
El propietario aprobó expresamente la **Alternativa A** ([publication-and-retention-policy.md](../architecture/publication-and-retention-policy.md): ciclo de 9 etapas, cuatro dimensiones de estado, `AuditEvent` *append-only*, metadatos+enlaces sin redistribuir PDFs, `SHA-256`, backups y retirada `<15 min`) junto con la **Opción 1 para documentos `SUSTITUIDO`** (ocultos por defecto en `GET /api/v1/documents`; consulta histórica explícita mediante `include_superseded=true` o relaciones normativas; advertencia prominente `DOCUMENTO SUSTITUIDO — NO VIGENTE`; enlace a norma sucesora; `noindex`; conservación íntegra de versiones, relaciones y auditoría). Esta decisión cierra `DEC-12` y `DEC-13`.

## 11. Criterios que obligarían a revisar la decisión
Aprobación futura de asesoría legal que autorice almacenar/indexar copias locales de PDFs estatales (`DEC-06` OCR), reactivación futura del módulo de orientación sobre mordeduras/rabia, o crecimiento del equipo editorial que requiera flujos multi-nivel de aprobación.

---

# Modelo de Datos Inicial y Trazabilidad — SANVIA (Fase F2)

- **Estado:** **`Aprobado`** *(diseño conceptual y lógico aprobado por el propietario el `2026-12-06` en [ADR-06](../decisions/ADR-06-data-model-and-traceability.md) / `DEC-10`; sin migraciones ni tablas creadas todavía — base obligatoria para F3).*
- **Alcance cubierto:** Directorio de establecimientos sanitarios (`INCLUIR`) y Biblioteca normativa basada en metadatos y enlaces oficiales (`INCLUIR`). Excluye cuentas ciudadanas, historiales clínicos, orientación sobre mordeduras/rabia (`POSPONER`) y texto completo OCR masivo (`POSPONER`).
- **Principio rector:** Separar explícitamente **datos originales de fuente (crudo)**, **datos normalizados** y **datos validados/publicables**, garantizando trazabilidad completa e historial reconstruible.

---

## 1. Arquitectura de tres capas de datos

```mermaid
flowchart LR
    A["Capa 1: Ingesta y Evidencia Cruda (Source, SourceResource, IngestionRun, Evidence)"]
    B["Capa 2: Normalización y Revisión (Establishment, GeographicLocation, Document, ValidationIssue, Review)"]
    C["Capa 3: Vista Ciudadana Publicada (Solo registros validados y ACTIVO con confianza y vigencia)"]

    A -->|"Transformación determinista"| B
    B -->|"Aprobación humana y reglas"| C
    B -.->|"Bitácora inmutable"| D["AuditEvent (Trazabilidad e historial)"]
```

1. **Capa cruda (`Source`, `SourceResource`, `IngestionRun`, `Evidence`):** Conserva qué se consultó, cuándo, desde qué URL, con qué método y qué hash SHA-256 presentó. Nunca se destruye al actualizar.
2. **Capa normalizada y de control (`Establishment`, `GeographicLocation`, `Document`, `ValidationIssue`, `Review`):** Aplica reglas deterministas (`NORTE=Latitud`/`ESTE=Longitud`, limpieza de placeholders telefónicos, clasificación de `7` estados de confianza, detección de clústeres) y registra incidencias de calidad antes de publicar.
3. **Capa publicada (vista ciudadana):** Solo expone registros cuyo estado editorial esté aprobado/publicable (`ESTADO = 'ACTIVO'` para IPRESS), ocultando pines de ubicaciones dudosas y mostrando procedencia, fecha de corte y estado de vigencia normativa.

---

## 2. Diagrama Entidad-Relación (ER)

```mermaid
erDiagram
    Source ||--o{ SourceResource : "expone"
    SourceResource ||--o{ IngestionRun : "ejecuta"
    IngestionRun ||--o{ Evidence : "produce"

    Organization ||--o{ Establishment : "administra"
    EstablishmentType ||--o{ Establishment : "clasifica"
    AdministrativeArea ||--o{ Address : "ubica_territorio"
    AdministrativeArea ||--o{ AdministrativeArea : "jerarquia_ubigeo"

    Establishment ||--o{ Address : "tiene"
    Establishment ||--o{ GeographicLocation : "tiene"
    Evidence ||--o{ Establishment : "respalda"
    Evidence ||--o{ GeographicLocation : "respalda_coord"

    Organization ||--o{ Document : "emite"
    Document ||--o{ DocumentVersion : "versiona"
    DocumentVersion ||--o{ DocumentSource : "referencia"
    SourceResource ||--o{ DocumentSource : "origina"
    Evidence ||--o{ DocumentVersion : "evidencia"
    Document ||--o{ NormativeRelationship : "origen"
    Document ||--o{ NormativeRelationship : "destino"

    IngestionRun ||--o{ ValidationIssue : "detecta"
    ValidationIssue ||--o{ Review : "resuelve"
    Review ||--o{ AuditEvent : "registra"
```

---

## 3. Catálogo de entidades (17 entidades justificadas)

Se conservan las 17 entidades evaluadas porque cada una responde a una separación de responsabilidades real verificada en F1 (fuentes heterogéneas, anomalías espaciales en RENIPRESS y ausencia de control de vigencia en Gob.pe):

### 3.1 Bloque de fuentes, ingesta y evidencia
| Entidad | Propósito | Campos clave |
| :--- | :--- | :--- |
| **`Source`** | Registro maestro de fuentes institucionales (`SRC-01` RENIPRESS PNDA, `SRC-04` Gob.pe MINSA, IGN PNDA). | `id`, `code`, `name`, `institution`, `license_type` (`ODC-By`, `ART_9B_DL822`, `NO_VERIFICADA`), `redistribution_allowed`, `terms_url`, `active`. |
| **`SourceResource`** | Recurso o endpoint concreto de una fuente (p. ej., feed DCAT XML de RENIPRESS, índice filtrado de `gob.pe/institucion/minsa/normas-legales`). | `id`, `source_id`, `resource_identifier`, `canonical_url`, `format` (`CSV`, `HTML`, `XML`, `SHP`), `expected_frequency`, `robots_policy_checked_at`. |
| **`IngestionRun`** | Ejecución trazable de un conector independiente. | `id`, `source_resource_id`, `started_at`, `finished_at`, `extraction_method`, `source_published_at`, `resource_hash_sha256`, `records_seen`, `records_changed`, `errors_count`, `validation_status`, `approval_status` (`PENDING`, `APPROVED`, `REJECTED`). |
| **`Evidence`** | Registro de evidencia puntual que enlaza un corte/captura con una entidad o campo derivado (preservando el payload crudo normalizado en JSON cuando la licencia lo permite, o solo metadato+hash+URL cuando no). | `id`, `ingestion_run_id`, `external_record_id`, `captured_at`, `source_url`, `payload_sha256`, `raw_payload_json` *(nullable; prohibido para contenido cuya copia no esté autorizada)*, `license_note`. |

### 3.2 Bloque del directorio de establecimientos y geografía
| Entidad | Propósito | Campos clave |
| :--- | :--- | :--- |
| **`Organization`** | Institución responsable o administradora (MINSA, SUSALUD, GORE, EsSalud, Sanidad FFAA/PNP, Privado, PCM). Reutilizada tanto para IPRESS como para emisores normativos. | `id`, `name`, `short_name`, `sector_type` (`PUBLICO`, `PRIVADO`, `MIXTO`), `level` (`NACIONAL`, `REGIONAL`, `LOCAL`). |
| **`EstablishmentType`** | Catálogo normalizado de clasificación/tipo/categoría IPRESS (`I-1`..`III-2`, `SIN_CATEGORIA` para `CATEGORIA='0'`, hospitales, centros, puestos, consultorios). | `id`, `classification`, `facility_type`, `category_code`, `description`. |
| **`AdministrativeArea`** | Jerarquía oficial INEI/IGN de 3 niveles (`DEPARTAMENTO` 2 dígitos → `PROVINCIA` 4 → `DISTRITO` 6 dígitos `UBIGEO`). | `id`, `ubigeo_code` *(único, 6 dígitos en distrito)*, `level` (`DEP`, `PROV`, `DIST`), `name`, `parent_id`, `geom_multipolygon` *(nullable hasta validar IGN `DISTRITOS_LIMITES.zip`)*, `geometry_source`, `geometry_version_date`. |
| **`Establishment`** | Entidad canónica del establecimiento sanitario. | `id`, `source_id`, `origin_identifier`, `cod_ipress` *(8 dígitos con ceros a la izquierda, único)*, `name`, `establishment_type_id`, `organization_id`, `category_raw`, `operational_status` (`ACTIVO`, `CIERRE_TEMPORAL`, `BAJA_PROVISIONAL`, `BAJA_DEFINITIVA`), `phone_raw`, `phone_normalized`, `phone_is_placeholder`, `schedule_raw`, `activity_start_date`, `disa_name`, `red_name`, `microred_name`, `is_publicly_visible`, `captured_at`, `last_verified_at`, `primary_evidence_id`. |
| **`Address`** | Dirección original y normalizada asociada a un establecimiento y su `AdministrativeArea` (`UBIGEO`). | `id`, `establishment_id`, `administrative_area_id`, `address_raw`, `address_normalized`, `department_raw`, `province_raw`, `district_raw`, `ubigeo_raw`, `is_current`, `evidence_id`. |
| **`GeographicLocation`** | Separación explícita entre coordenadas crudas de fuente y coordenadas validadas, con nivel de confianza y detección de clústeres. | `id`, `establishment_id`, `raw_norte_lat`, `raw_este_lon`, `validated_lat`, `validated_lon`, `geom_point` *(WGS84 `EPSG:4326`, solo poblado si es válido)*, `confidence_state` *(7 estados)*, `precision_level` (`EXACTA`, `APROXIMADA`, `NINGUNA`), `cluster_id`, `cluster_size`, `crosses_ubigeo`, `distance_to_declared_dept_km`, `corroboration_source`, `is_mappable`, `captured_at`, `last_verified_at`, `evidence_id`. |

### 3.3 Bloque de biblioteca normativa
| Entidad | Propósito | Campos clave |
| :--- | :--- | :--- |
| **`Document`** | Identidad lógica de una norma o documento oficial sanitario (independiente de sus versiones o modificaciones). Separa explícitamente procesamiento, revisión, vigencia y publicación (alineado con [publication-and-retention-policy.md](./publication-and-retention-policy.md) y [ADR-11](../decisions/ADR-11-publication-retention-and-traceability.md), ambos `Propuesto`). | `id`, `organization_id`, `title`, `document_type` (`LEY`, `DS`, `DL`, `RM`, `RD`, `DIRECTIVA`, `NTS`, `GUIA`), `norm_number`, `subject_tags`, `published_at`, `effective_from`, `processing_status` (`ENCONTRADO`, `PROCESADO`, `CLASIFICADO`, `DESCARTADO`), `review_status` (`PENDIENTE_REVISION`, `EN_REVISION`, `VIGENCIA_VERIFICADA`, `INTERPRETACION_REVISADA`, `APROBADO_PUBLICACION`, `RECHAZADO`), `validity_status` (`NO_VERIFICADA`, `VIGENTE`, `MODIFICADA`, `DEROGADA`), `publication_status` (`NO_PUBLICADO`, `PUBLICADO`, `SUSTITUIDO`, `RETIRADO`, `ARCHIVADO`), `last_reviewed_at`, `next_review_due_at`, `non_clinical_disclaimer_required`. |
| **`DocumentVersion`** | Captura/versión concreta de un documento (metadatos + referencia de extracción + hash solo si conservación legal está autorizada). | `id`, `document_id`, `version_label`, `captured_at`, `extraction_method` (`HTML_METADATA`, `PDF_NATIVE_META`, `MANUAL`), `file_sha256` *(nullable; solo si se conserva legalmente)*, `summary_plain_language`, `processing_status`, `review_status`, `publication_status`, `evidence_id`. |
| **`DocumentSource`** | Vínculo entre una versión documental y una o más URLs oficiales (`gob.pe`, `cdn.www.gob.pe`, `bvs.minsa.gob.pe`). | `id`, `document_version_id`, `source_resource_id`, `official_url`, `pdf_url`, `is_primary_official`, `last_http_status`, `last_checked_at`, `redistribution_policy` (`LINK_ONLY`, `METADATA_AND_LINK`). |
| **`NormativeRelationship`** | Grafo explícito de relaciones entre normas (`MODIFICA`, `DEROGA`, `REGLAMENTA`, `COMPLEMENTA`, `SUSTITUYE`). | `id`, `source_document_id`, `target_document_id`, `relation_type`, `effective_date`, `evidence_note`, `verified_by_review_id`. |

### 3.4 Bloque de calidad, revisión humana y auditoría
| Entidad | Propósito | Campos clave |
| :--- | :--- | :--- |
| **`ValidationIssue`** | Incidencia detectada automáticamente o manualmente (coordenada `(0,0)`, clúster multi-UBIGEO, desvío `>500 km`, teléfono placeholder, URL oficial rota, vigencia normativa sin verificar). | `id`, `ingestion_run_id`, `entity_type`, `entity_id`, `issue_code`, `severity` (`CRITICA`, `ALTA`, `MEDIA`, `BAJA`), `description`, `status` (`ABIERTA`, `EN_REVISION`, `RESUELTA`, `DESCARTADA`), `detected_at`. |
| **`Review`** | Decisión humana documentada de validación, corrección o aprobación editorial (separa ingesta de publicación). | `id`, `reviewer_user_id`, `entity_type`, `entity_id`, `validation_issue_id`, `action` (`APROBAR`, `RECHAZAR`, `CORREGIR_COORDENADA`, `MARCAR_VIGENCIA`, `OCULTAR_PIN`), `rationale`, `supporting_source_url`, `reviewed_at`. |
| **`AuditEvent`** | Bitácora append-only (inmutable) de cambios relevantes sobre entidades y acciones administrativas. | `id`, `occurred_at`, `actor_type` (`SYSTEM_INGESTION`, `ADMIN_USER`), `actor_id`, `entity_type`, `entity_id`, `event_type`, `diff_before_json`, `diff_after_json`, `ingestion_run_id`, `review_id`. |

---

## 4. Reglas obligatorias de calidad y negocio

### 4.1 Directorio de establecimientos (`RENIPRESS` — `SRC-01`)
1. **Filtrado de visibilidad ciudadana:** Solo los establecimientos con `operational_status = 'ACTIVO'` son visibles en la vista pública (los `9,287` inactivos/cerrados/de baja se conservan en base de datos para trazabilidad histórica e integridad referencial).
2. **Mapeo espacial verificado:** Siempre interpretar `NORTE` como **Latitud** y `ESTE` como **Longitud** en `WGS84 (EPSG:4326)` — ignorando la inversión defectuosa del diccionario PDF oficial.
3. **Prohibición de publicación automática de coordenadas dudosas:** `is_mappable = false` para `SIN_COORDENADAS`, `COORDENADA_INVALIDA`, `FUERA_DE_PERU`, `INCONSISTENCIA_TERRITORIAL` y cualquier clúster con `crosses_ubigeo = true` o `cluster_size >= 3` sin verificación manual individual.
4. **Prohibición de centroides distritales como ubicación de IPRESS:** Nunca poblar `validated_lat`/`validated_lon` con el centroide de `AdministrativeArea`. Los establecimientos no mapeables siguen siendo consultables por búsqueda textual y filtros `UBIGEO` con advertencia explícita.
5. **Limpieza de teléfonos y exclusión de fotografías:** Marcar `NO TIENE`, `ACTUALIZAR`, `0`, `S/N`, `000-000000` y números repetidos masivamente como `phone_is_placeholder = true` (no mostrar como teléfono confirmado); excluir completamente `IMAGEN_1..3` hasta contar con licencia verificada.

### 4.2 Biblioteca normativa (`Gob.pe MINSA` — `SRC-04`)
1. **Separación de procesamiento, revisión, vigencia y publicación:** Un documento recién localizado ingresa con `processing_status = 'ENCONTRADO'`, `review_status = 'PENDIENTE_REVISION'`, `validity_status = 'NO_VERIFICADA'` y `publication_status = 'NO_PUBLICADO'`. Ningún conector ni proceso técnico (incluyendo un eventual OCR futuro) puede promover automáticamente un registro a `PUBLICADO` ni marcar una norma como `VIGENTE` sin revisión humana (`Review`). La exposición pública se gobierna exclusivamente por `publication_status` (ver regla provisional conservadora en [publication-and-retention-policy.md](./publication-and-retention-policy.md) y [ux-ui-and-api-contracts.md](./ux-ui-and-api-contracts.md)).
2. **Solo metadatos propios + enlaces oficiales:** En el MVP no se almacenan ni redistribuyen copias de PDFs de guías narrativas (`redistribution_policy = 'METADATA_AND_LINK'`). `file_sha256` solo se registra cuando exista base legal verificada para conservar copia local.
3. **Advertencia permanente:** Toda ficha documental indica que la localización del documento no equivale a interpretación jurídica ni a procedimiento sanitario aprobado para casos individuales.

### 4.3 Reconstrucción del historial
- Toda actualización de `Establishment`, `GeographicLocation`, `Document`, `DocumentVersion` o `NormativeRelationship` genera un `AuditEvent` con `diff_before_json` y `diff_after_json` (y en implementación Django se evalúa apoyar el versionado de modelos con `django-simple-history` y máquinas de estado con `django-fsm-2`, ver [ADR-06](../decisions/ADR-06-data-model-and-traceability.md)).
- Nunca se sobrescriben `raw_norte_lat`, `raw_este_lon`, `phone_raw` ni `Evidence` cuando un revisor corrige manualmente un registro: la corrección se guarda en los campos `validated_*` enlazados a su `Review`.

---

# ADR-09 — Arquitectura de adquisición de fuentes y estrategia de actualización (`DEC-05` y `DEC-14`)

- **Identificador:** `ADR-09`
- **Decisiones asociadas:** `DEC-05` (Sistema de adquisición de datos) y `DEC-14` (Estrategia de actualización de fuentes) ([docs/decisions/decision-register.md](./decision-register.md))
- **Fase:** F2 — Arquitectura y diseño funcional (segunda ola)
- **Fecha de redacción:** `2026-12-05`
- **Fecha de aprobación:** `2026-12-06`
- **Estado:** **`Aprobado`** *(por decisión expresa del propietario el `2026-12-06`; sin conectores implementados ni descargas ejecutadas todavía).*

---

## 1. Problema y contexto
SANVIA depende de fuentes públicas heterogéneas y con ritmos distintos:
- **`SRC-01` — RENIPRESS en PNDA (SUSALUD):** snapshots CSV completos mensuales (~20 MB) descubribles vía XML DCAT (`ODC-By 1.0`, verificado nuevamente HTTP `200` el `2026-12-05`), con `317` registros cambiados en un solo mes y riesgo documentado de desacople entre fecha de metadato y contenido real en PNDA.
- **`SRC-04` — Gob.pe MINSA:** fichas HTML y enlaces oficiales a PDFs de normas, sin API ni RSS oficial y con `robots.txt` activo (`24` líneas, `Crawl-delay` presente, verificado HTTP `200` el `2026-12-05`).

Las fuentes **`REUNIS`** (`© Derechos Reservados 2026`), **`GEOMINSA`**, **`GEOIDEP`**, **`DIGEMID`** y fotografías **`IMAGEN_1..3`** carecen de licencia abierta verificada y **permanecen excluidas** (`NO IMPLEMENTAR por ahora`).

## 2. Alternativas
### Adquisición (`DEC-05`)
1. **Alternativa A — Conectores Python independientes con `HTTPX` (o `Requests`) + `BeautifulSoup4` + `Pydantic` + `pandas` + `pytest`**, ejecutados por interfaz `SourceConnector` hacia capa de staging.
2. **Alternativa B — Framework crawler completo (`Scrapy`) + automatización de navegador (`Playwright`)**.
### Orquestación y actualización (`DEC-14`)
1. **Alternativa 1 — Planificador ligero nativo (`Cron` en Linux / `Task Scheduler` en Windows / `GitHub Actions` programado en repo público)** + detección por `ETag`, `Last-Modified`, XML DCAT y hash `SHA-256`.
2. **Alternativa 2 — Colas distribuidas (`Celery` + `Redis` / `RQ`)**.

## 3. Criterios de evaluación
Licencia compatible con `Apache-2.0`, respeto estricto de `robots.txt` y tasas bajas, idempotencia y trazabilidad, manejo de errores parciales y reprocesamiento, compatibilidad Windows/Linux, bajo consumo de recursos (US\$0) y aislamiento absoluto respecto del catálogo ciudadano publicado.

## 4. Evidencia verificable (`2026-12-05`)
Verificación directa en PyPI y fuentes primarias el `2026-12-05`:
- `httpx` `0.29.0` (`2026-11-26`, `BSD-3-Clause`, `github.com/encode/httpx`) | `requests` `2.34.2` (`2026-05-14`, `Apache-2.0`, `github.com/psf/requests`).
- `beautifulsoup4` `4.15.0` (`2026-06-07`, `MIT`) | `pydantic` `2.14.4` (`2026-11-19`, `MIT`, `github.com/pydantic/pydantic`).
- `pandas` `3.1.2` (`2026-11-30`, `BSD-3-Clause`) | `pytest` `9.2.0` (`2026-10-27`, `MIT`, `github.com/pytest-dev/pytest`).
- `apscheduler` `3.11.3` (`2026-06-28`, `MIT`) | `scrapy` `2.20.0` (`2026-11-06`, `BSD-3-Clause`) | `playwright` `1.65.3` (`2026-12-01`, `Apache-2.0`).
- **Gobernanza de fuentes verificada (`2026-12-05`):** ficha PNDA RENIPRESS respondió HTTP `200` confirmando **`Open Data Commons Attribution License (ODC-By)`** (atribución obligatoria a SUSALUD/PNDA; no demuestra derecho automático a redistribuir el XML del portal, por lo que `renipress-dcat-metadata.xml` sigue excluido); `gob.pe/robots.txt` respondió HTTP `200` (`24` líneas, `Crawl-delay` activo).

## 5. Comparación y contrato conceptual de conectores
- **`HTTPX + BeautifulSoup4 + Pydantic + pandas + pytest`** supera a `Scrapy`/`Playwright` en el MVP porque `SRC-01` es descarga HTTP directa y `SRC-04` es HTML paginado cortés donde HTTP basta (evitando el coste en RAM/binarios de Chromium en `Playwright` y la sobrecarga de `Scrapy` para solo 2 fuentes).
- **`Cron` / `Task Scheduler` / `GitHub Actions`** supera a `Celery`/`RQ` al no requerir broker `Redis` adicional (US\$0) ni `fork()` POSIX (que falla en Windows en `RQ`).

### Contrato conceptual obligatorio `SourceConnector`
Todo conector independiente debe emitir y persistir en `IngestionRun` + `Evidence` + `ValidationIssue`:
1. **Identificación:** `source_code`, `source_resource_id`, `canonical_url`, `extraction_method`.
2. **Parámetros y cortesía HTTP:** `User-Agent` identificable de SANVIA, `timeout` acotado (`15–30 s`), reintentos con *exponential backoff* + *jitter* solo en `429`/`5xx`/timeout (máx. `3`), concurrencia `1` por dominio, lectura previa de `robots.txt` y `Crawl-delay` mínimo (`>= 5 s` en `gob.pe`).
3. **Detección de cambios e idempotencia:** envío de `If-None-Match` (`ETag`) y `If-Modified-Since` (`Last-Modified`), cálculo obligatorio de **`SHA-256`** del recurso descargado; si el `SHA-256` coincide con el último `IngestionRun` exitoso, se registra ejecución sin cambios (`NO_CHANGES`) sin duplicar registros.
4. **Salida y métricas:** `started_at`, `finished_at`, `source_published_at`, `resource_hash_sha256`, `records_seen`, `records_changed`, `errors_count`, `warnings_count`, lista de `ValidationIssue` y `approval_status = 'PENDING'`.
5. **Recuperación y reprocesamiento:** un error en una fila o página registra error parcial sin abortar ni corromper lotes previos validados; cada `IngestionRun` puede reprocesarse de forma idempotente usando la `Evidence` conservada.
6. **Frontera estricta:** **Ningún conector tiene permisos para publicar en `/api/v1/*`**; solo escribe en staging y dispara la cola de revisión humana (`Review`, ver [ADR-11](./ADR-11-publication-retention-and-traceability.md)).

### Frecuencias y monitoreo (`DEC-14`)
- **`SRC-01` (RENIPRESS):** chequeo semanal del XML DCAT + verificación reforzada entre los días 28 y 5 de cada mes (corte mensual); alerta si pasan `>40 días` sin nuevo `SHA-256`.
- **`SRC-04` (Gob.pe MINSA):** consulta cortés paginada por rango de fechas (`start_date`/`end_date`) con frecuencia semanal sobre metadatos + enlaces oficiales; alerta ante cambios de estructura HTML (`0` registros parseados o HTTP `4xx`/`5xx` repetidos).

## 6. Riesgos y limitaciones
- Cambios silenciosos de columnas en RENIPRESS o HTML en `Gob.pe` → mitigado con validación estricta `Pydantic` + alertas automáticas que bloquean promoción a catálogo.
- Falsa sensación de actualización por fecha de metadato PNDA sin cambio real de datos → mitigado validando siempre `SHA-256` real del CSV.
- Bloqueo por términos de uso o `robots.txt` → cualquier cambio restrictivo en `gob.pe/robots.txt` detiene automáticamente el conector hasta revisión humana.
- `PyMuPDF` (`AGPL-3.0`) y OCR masivo (`DEC-06`) quedan estrictamente fuera de esta arquitectura.

## 7. Recomendación
Aprobar:
- Para **`DEC-05`:** conectores independientes en Python con **`HTTPX` + `BeautifulSoup4` + `Pydantic` + `pandas` + `pytest`** (descartando `Scrapy` y `Playwright` en el MVP) bajo el contrato `SourceConnector` hacia staging.
- Para **`DEC-14`:** orquestación ligera mediante **`Cron` (VPS Linux) / `Task Scheduler` (Windows local) o `GitHub Actions` programado** (descartando `Celery` y `RQ`), con detección por `ETag`/`Last-Modified`/`SHA-256` y alertas de frescura/fallo.

## 8. Consecuencias técnicas
- El código de conectores vivirá en un módulo desacoplado del ORM web (`ingestion/connectors/`), con pruebas unitarias offline sobre fixtures pequeños en `pytest`.
- Cada ejecución alimenta `IngestionRun`, `Evidence`, `ValidationIssue` y `AuditEvent` definidos en [data-model.md](../architecture/data-model.md).

## 9. Consecuencias operativas y económicas
- Coste de licencias: **US\$0** (todas las librerías son `BSD-3`/`MIT`/`Apache-2.0`).
- Coste operativo mínimo: ejecución mensual/semanal que tarda segundos y no requiere workers 24/7 ni `Redis`.

## 10. Decisión adoptada por el propietario (`2026-12-06`)
El propietario aprobó expresamente la **Alternativa A (`DEC-05`)** (`HTTPX + BeautifulSoup4 + Pydantic + pandas + pytest` bajo el contrato `SourceConnector` hacia staging) y la **Alternativa 1 (`DEC-14`)** (`Cron` / `Task Scheduler` / `GitHub Actions` programado con `ETag`/`Last-Modified`/`SHA-256`), manteniendo descartados `Scrapy`, `Playwright`, `Celery`, `RQ` y `APScheduler` en el MVP y **manteniendo excluidas todas las fuentes sin licencia verificada** (`REUNIS`, `GEOMINSA`, `GEOIDEP`, `DIGEMID`, fotos `IMAGEN_1..3` y redistribución de PDFs). Esta decisión cierra `DEC-05` y `DEC-14`.

## 11. Criterios que obligarían a revisar la decisión
Incorporación futura autorizada de `>5` portales institucionales complejos (que justifique `Scrapy`), aparición de una API oficial REST de `Gob.pe` o `SUSALUD`, reactivación futura de OCR (`DEC-06`) que exija colas asíncronas, o restricciones nuevas en `robots.txt`.

----

# ADR-06 — Modelo de datos inicial, separación crudo/validado y trazabilidad (`DEC-10`)

- **Identificador:** `ADR-06`
- **Decisión asociada:** `DEC-10` ([docs/decisions/decision-register.md](./decision-register.md)) *(alineada con [ADR-11](./ADR-11-publication-retention-and-traceability.md) para `DEC-12` y `DEC-13`, ambos `Aprobado` el `2026-12-06`).*
- **Fase:** F2 — Arquitectura y diseño funcional
- **Fecha de redacción:** `2026-12-04`
- **Fecha de aprobación:** `2026-12-06`
- **Estado:** **`Aprobado`** *(por decisión expresa del propietario el `2026-12-06`; sin migraciones ni tablas creadas todavía).*

---

## 1. Contexto
SANVIA transforma datos oficiales dispersos y con problemas verificados de calidad (`RENIPRESS` con `25.52%` inactivos, `25.71%` activos sin coordenadas, `483` clústeres y teléfonos placeholder; `Gob.pe` sin campo estructurado de vigencia normativa) en un directorio y una biblioteca confiables. Cualquier error silencioso o pérdida de linaje compromete la credibilidad cívica y la seguridad informativa del proyecto.

## 2. Problema
Se requiere definir un modelo de datos canónico que: (a) preserve intacta la procedencia y los valores originales de fuente sin sobrescribirlos al normalizar o corregir manualmente, (b) impida que conectores automatizados publiquen directamente datos sin validar, (c) distinga documento capturado de norma vigente, y (d) permita reconstruir el historial completo de cambios.

## 3. Requisitos
- Separación explícita en 3 capas: **crudo (`Evidence`/`IngestionRun`) → normalizado/en revisión (`ValidationIssue`/`Review`) → publicado**.
- Cobertura completa de los campos exigidos para el Directorio (17 atributos/trazabilidad) y la Biblioteca Normativa (14 atributos/trazabilidad) definidos en [docs/architecture/data-model.md](../architecture/data-model.md).
- Cero entidades de cuentas ciudadanas, pacientes o historiales clínicos en el MVP.
- Historial auditable y reconstruible de cambios administrativos y de ingesta.

## 4. Alternativas evaluadas
1. **Alternativa A — Modelo relacional normalizado en 17 entidades con capa de evidencia (`Source`, `SourceResource`, `IngestionRun`, `Evidence`), entidades de dominio separadas (`Establishment`, `Address`, `GeographicLocation`, `AdministrativeArea`, `Document`, `DocumentVersion`, `DocumentSource`, `NormativeRelationship`) y auditoría explícita (`ValidationIssue`, `Review`, `AuditEvent`), apoyable en `django-simple-history` y `django-fsm-2` si se aprueba `ADR-02`.**
2. **Alternativa B — Modelo plano simplificado (2–3 tablas con sobrescritura directa *upsert* por cada corte mensual).**
3. **Alternativa C — Event Sourcing puro sobre almacén de eventos.**

## 5. Evidencia
- `F1-01` ([source-inventory.md](../research/source-inventory.md)): `317` registros cambiaron entre los cortes mensuales de octubre y noviembre 2026 en RENIPRESS (`104` cambios de `ESTADO`, `24` de coordenadas) y las bajas nunca se eliminan físicamente.
- `F1-04` ([geospatial-research.md](../research/geospatial-research.md)): modelo conceptual de `17` metadatos de trazabilidad geográfica.
- `F1-05` ([competitive-analysis.md](../research/competitive-analysis.md)): verificación de `django-simple-history 3.13.0` (`BSD-3`), `django-fsm-2 4.3.0` (`MIT`) y `django-reversion 6.5.2` (`BSD-3`).
- Especificación detallada y diagrama ER en [docs/architecture/data-model.md](../architecture/data-model.md).

## 6. Licencias
- Esquema propio de SANVIA bajo `Apache-2.0` (`ADR-01`).
- Paquetes auxiliares candidatos de auditoría/estados (si se aprueba `ADR-02`): `django-simple-history` (`BSD-3-Clause`), `django-fsm-2` (`MIT`), `django-reversion` (`BSD-3-Clause`) — todos permisivos y 100% compatibles con `Apache-2.0`.
- `raw_payload_json` en `Evidence` se poblará únicamente para fuentes con licencia que permita conservación/reutilización (`ODC-By`); para fuentes `LINK_ONLY`/`METADATA_AND_LINK` (`Gob.pe` guías) solo se guardan metadatos propios, URL oficial y marca de verificación.

## 7. Seguridad
- `AuditEvent` es *append-only* (sin permisos de edición o borrado para roles `Editor`/`Validador`).
- Campos internos (`raw_payload_json`, notas de `Review`, `reviewer_user_id`, `ValidationIssue`) nunca se exponen en los contratos públicos `/api/v1/*`.
- Ausencia total de tablas PII/PHI ciudadanas, reduciendo la superficie regulatoria bajo `Ley N.° 29733` y `D.S. N.° 016-2024-JUS`.

## 8. Coste operativo
- **Alternativa A:** Complejidad moderada y manejable en `PostgreSQL` (`17` tablas claras); evita el coste operativo y cognitivo del *Event Sourcing* puro (Alternativa C) y evita la pérdida irreversible de evidencia y correcciones humanas que sufriría un *upsert* plano (Alternativa B).

## 9. Ventajas (Alternativa A recomendada)
- Protege las correcciones manuales verificadas (ej. las `193` IPRESS públicas sin coordenadas): un nuevo corte mensual de RENIPRESS actualiza `raw_*` y genera `ValidationIssue` si hay discrepancia, pero nunca destruye `validated_*`.
- Permite auditar exactamente qué versión de fuente respaldó cada dato mostrado en una fecha determinada.
- Separa `Document` (identidad normativa), `DocumentVersion` (captura), `DocumentSource` (URLs oficiales) y `NormativeRelationship` (modificaciones/derogaciones), resolviendo la carencia de control de vigencia de `Gob.pe`.

## 10. Desventajas
- Requiere más migraciones, consultas `JOIN` y disciplina en pruebas que un modelo plano de 3 tablas (mitigable mediante vistas/consultas optimizadas y servicios de dominio bien encapsulados).
- Las políticas de retención de `Evidence` y `AuditEvent` y las cuatro dimensiones de estado documental (`processing_status`, `review_status`, `validity_status`, `publication_status`) se articulan con [ADR-11](./ADR-11-publication-retention-and-traceability.md) (`DEC-12` y `DEC-13`, `Propuesto`) y [publication-and-retention-policy.md](../architecture/publication-and-retention-policy.md).

## 11. Consecuencias
- Si se aprueba, las migraciones iniciales de F3/F4/F5 seguirán el catálogo de 17 entidades de [docs/architecture/data-model.md](../architecture/data-model.md).
- Impone que ningún conector de F3 pueda publicar directamente en vistas ciudadanas sin atravesar las reglas de validación y aprobación humana ([ADR-11](./ADR-11-publication-retention-and-traceability.md) / `DEC-12`, `Propuesto`).
- Mantiene la puerta abierta para añadir en fases posteriores (sin alterar el núcleo) el esquema declarativo versionado de orientación ciudadana cuando el propietario autorice reactivar ese módulo.

## 12. Recomendación
Se recomienda aprobar la **Alternativa A** (modelo relacional normalizado en 17 entidades con separación estricta crudo/normalizado/validado e historial reconstruible vía `AuditEvent`, complementable con `django-simple-history` y `django-fsm-2` si se aprueba `ADR-02`).

## 13. Estado
**`Aprobado`** (`2026-12-06`, por decisión expresa del propietario; sin migraciones ni código implementado todavía).

## 14. Decisión adoptada por el propietario (`2026-12-06`)
El propietario aprobó expresamente la **Alternativa A** para el núcleo F3: modelo relacional normalizado en **`17` entidades**, arquitectura de **tres capas** (`crudo → normalizado/revisión → publicado`), **cuatro dimensiones de estado documental** (`processing_status`, `review_status`, `validity_status`, `publication_status`) y bitácora **`AuditEvent` *append-only*** (complementable con `django-simple-history` y `django-fsm-2` sobre el backend aprobado en `ADR-02`). Esta decisión cierra `DEC-10`.

---

# ADR-02 — Framework backend y arquitectura de aplicación (`DEC-01`)

- **Identificador:** `ADR-02`
- **Decisión asociada:** `DEC-01` ([docs/decisions/decision-register.md](./decision-register.md))
- **Fase:** F2 — Arquitectura y diseño funcional
- **Fecha de redacción:** `2026-12-04`
- **Fecha de aprobación:** `2026-12-06`
- **Estado:** **`Aprobado`** *(por decisión expresa del propietario el `2026-12-06`; todavía sin dependencias instaladas ni código funcional implementado).*

---

## 1. Contexto
SANVIA operará un MVP acotado a dos módulos (**Directorio de establecimientos sanitarios** y **Biblioteca normativa con metadatos y enlaces oficiales**), con un desarrollador individual en entorno **Windows**, presupuesto inicial de **US\$0**, licencia aprobada **`Apache-2.0`** (`ADR-01` / `DEC-11`) y una necesidad crítica de backoffice humano para revisar anomalías espaciales de RENIPRESS y vigencias normativas de Gob.pe.

## 2. Problema
Se requiere seleccionar un framework backend OSS que soporte un monolito modular, exponga contratos API REST v1 (`/api/v1/*`), permita construir un backoffice de curaduría/validación humana con mínimo esfuerzo operativo, ofrezca compatibilidad con `PostGIS` y sea sostenible a largo plazo sin licencias comerciales ni sobreingeniería.

## 3. Requisitos
- Licencia OSS plenamente compatible con `Apache-2.0`.
- Soporte maduro para ORM relacional, migraciones versionadas, consultas espaciales (`PostGIS`) y búsqueda textual (`PostgreSQL FTS`).
- Controles nativos o estándar de seguridad web (CSRF, autenticación administrativa, RBAC, sesiones seguras).
- Desarrollo fluido en Windows (`venv` nativo sin requerir `Docker Desktop`) y despliegue sencillo en Linux.
- Bajo coste de mantenimiento para un desarrollador individual.

## 4. Alternativas evaluadas
1. **Alternativa A — Monolito modular con `Django` + `Django REST Framework (DRF)`** *(evaluando también `GeoDjango` y `Django Admin`)*.
2. **Alternativa B — `FastAPI` + `SQLAlchemy` + `Alembic` (+ `GeoAlchemy2` + panel admin externo)**.
3. **Alternativa C — `Directus` / `CKAN` (descartadas ya en `F1-05` / `F1-06`):** `Directus` por licencia no-OSI (`BSL`/`Monospace Sustainable Core License 1.0`) y `CKAN` por `AGPL-3.0` y peso operativo excesivo (`Solr` + `Redis` + `PostgreSQL`).

## 5. Evidencia
- `F1-03` ([oss-evaluation.md](../research/oss-evaluation.md)): verificación en PyPI/GitHub de `Django 6.1.4` (`BSD-3-Clause`), `DRF 3.18.3` (`BSD-3-Clause`), `FastAPI 0.165.0` (`MIT`), `SQLAlchemy 2.1.9` (`MIT`) y `Alembic 1.20.1` (`MIT`); además de verificación en vivo de `Django LICENSE` el `2026-12-04`.
- `F1-05` ([competitive-analysis.md](../research/competitive-analysis.md)): validación de paquetes maduros de auditoría/flujos editoriales para Django (`django-simple-history`, `django-fsm-2`, `django-reversion`).
- Análisis comparativo en 14 criterios en [docs/architecture/f2-design-report.md](../architecture/f2-design-report.md) (Sección C.2).

## 6. Licencias
- **`Django` + `DRF`:** `BSD-3-Clause` — permisiva, 100% compatible con `Apache-2.0` (`DEC-11`).
- **`FastAPI` + `SQLAlchemy` + `Alembic`:** `MIT` — permisiva, 100% compatible con `Apache-2.0` (`DEC-11`).
- Ambas opciones permiten usar `Pydantic` (`MIT`) en el pipeline de ingesta sin conflicto de licencias.

## 7. Seguridad
- **`Django`:** Incluye de fábrica protección CSRF, sesiones seguras, hashing de contraseñas robusto, escape automático de plantillas contra XSS, ORM parametrizado contra SQLi y sistema RBAC de permisos por modelo.
- **`FastAPI`:** Ofrece validación estricta por tipos con `Pydantic`, pero exige ensamblar y mantener manualmente sesiones, CSRF, RBAC y backoffice administrativo (mayor superficie de error de configuración para 1 desarrollador).

## 8. Coste operativo
- **Licencias:** US\$0 en ambas alternativas.
- **Mantenimiento y recursos:** `Django` consume ~100–200 MB de RAM en producción ligera (un único proceso WSGI/ASGI) y ahorra semanas de desarrollo de backoffice al proveer `Django Admin` + permisos + ecosistema de auditoría. `FastAPI` consume ligeramente menos RAM base (~60–120 MB), pero aumenta el coste humano al exigir desarrollar y mantener una interfaz administrativa separada.

## 9. Ventajas (opción recomendada: `Django + DRF`)
- Monolito modular cohesionado ideal para 1 desarrollador y 2 módulos MVP.
- `Django Admin` cubre inmediatamente las necesidades de curaduría humana (`ValidationIssue`, `Review`, vigencia normativa) y reduce deuda de mantenimiento.
- Integración nativa con `GeoDjango` (`PostGIS`), `PostgreSQL FTS` (`django.contrib.postgres.search`) y paquetes auditados (`django-simple-history`, `django-fsm-2`).
- Mantiene plena vigencia bajo la directriz de frontend desacoplado ([ADR-07](./ADR-07-frontend-architecture.md) / `DEC-02`): `Django + DRF` se concentra en la API REST `/api/v1/*`, servicios de dominio, ingesta y el backoffice interno aislado (`Django Admin`), sin mezclar la capa ciudadana.

## 10. Desventajas
- `GeoDjango` en Windows requiere librerías nativas `GDAL`/`GEOS` si se ejecuta `PostGIS` directamente en local (mitigable usando abstracción espacial/SQLite en pruebas unitarias locales y `PostGIS` en entorno Linux/staging o instalación controlada de OSGeo4W).
- Menor rendimiento bruto en concurrencia asíncrona extrema que `FastAPI` (no crítico para el tráfico de lectura de un MVP cívico con caché HTTP).

## 11. Consecuencias
- Si se aprueba, la estructura de código en F3 se organizará en apps/módulos Django desacoplados (`sources`, `ingestion`, `establishments`, `documents`, `geography`, `reviews`, `audit`), conservando los conectores de ingesta desacoplados del ORM para facilitar pruebas unitarias con `Pydantic` + `pytest`.
- **Actualización de coherencia con `DEC-02` (`2026-12-04`):** Tras la solicitud del propietario de adoptar un frontend independiente ([ADR-07](./ADR-07-frontend-architecture.md)), `Django` **no** servirá plantillas ciudadanas; expondrá únicamente `/api/v1/*` para el frontend independiente y `/admin/*` como interfaz administrativa interna aislada. Esto reduce acoplamiento visual, exige mantener contratos API estrictos y mantiene intacto el ahorro operativo de `Django Admin`.
- Impacta directamente `DEC-02` (contratos REST + proxy en mismo dominio), `DEC-03` (`GeoDjango`/`psycopg`), `DEC-04` (despliegue WSGI/ASGI junto al frontend) y `DEC-10` (modelos y auditoría).

## 12. Recomendación
Se recomienda adoptar un **monolito modular en `Django` + `Django REST Framework`** (con `Pydantic` en la capa de validación de ingesta), reservando `FastAPI + SQLAlchemy + Alembic` como alternativa válida únicamente si el propietario prioriza una arquitectura estrictamente *API-first* con frontend SPA y panel administrativo construidos por separado.

## 13. Estado
**`Aprobado`** (`2026-12-06`, por decisión expresa del propietario; sin dependencias instaladas ni código implementado todavía — se implementará en F3+).

## 14. Decisión adoptada por el propietario (`2026-12-06`)
El propietario aprobó expresamente **`Django` + `Django REST Framework (DRF)`** como monolito modular del núcleo F3 (API REST `/api/v1/*`, capa de dominio/ingesta con `Pydantic` y backoffice aislado `/admin/*`), conservando `FastAPI + SQLAlchemy + Alembic` como alternativa evaluada y no seleccionada. Esta decisión cierra `DEC-01`.
