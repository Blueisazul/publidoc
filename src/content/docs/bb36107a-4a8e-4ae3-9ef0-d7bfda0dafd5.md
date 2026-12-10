---
title: F4-02-CIERRE-B
category: minsa
description: ''
createdAt: 2026-12-10T19:55:00.000Z
updatedAt: 2026-12-10T19:55:00.000Z
---

Ran verify Git state, gh auth, and scan docs for F4 contradictions
Analyzed ARCHITECTURE.md:L1-120
Analyzed 0003_geographic_hardening_constraints_and_indexes.py:L1-81
Analyzed postgis_extensions.sql:L1-180
Analyzed ARCHITECTURE.md:L121-208
Analyzed README.md:L1-50
Analyzed admin.py:L1-101
Analyzed geo_quality.py:L1-120
Edited ROADMAP.md
Edited PROJECT_CONTEXT.md
Edited ARCHITECTURE.md
Edited README.md
Edited F4-readiness-audit.md
Edited F4-02-CIERRE-AUDIT.md
Edited README.md
Analyzed CHANGELOG.md:L1-16
Edited CHANGELOG.md
Ran verify git diff, links, leaks, and F4 consistency across all 8 docs

Se completó la ejecución de **`F4-02-CIERRE`** sobre el estado real del repositorio y de GitHub, conciliando localmente la documentación prioritaria sin crear commits, sin `git push`, sin cambios de código y sin iniciar `F4-03`.

---

### Informe final — `F4-02-CIERRE`

1. **Identificación:** `F4-02-CIERRE` (Fase F4 — Directorio sanitario y georreferenciación).
2. **Estado final:** **`PARCIAL`** *(integración en `origin/main` y `15/15` pasos CI en `completed / success` verificados vía API oficial; cierre formal pendiente únicamente de la inspección textual de los logs crudos de Steps `6`–`11` del Job `149250619690`)*.
3. **Resumen ejecutivo:**
   - **Verificado directamente:** Integración de [PR `#3`](https://github.com/Blueisazul/salud-publica-platform/pull/3) en `origin/main` (`294772a3ef8cd4afb240fc1e4b1d6f588ed3528c`), equivalencia exacta del árbol de código con `88582b1be414809417d20e22f89ec50932e00b55`, runs CI [`48568001696`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48568001696) (`pull_request`) y [`48574327731`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731) (`push` en `main`) con `15/15` pasos `completed / success`, anotación `warning` de Node.js 20, controles de flujo editorial/Admin/geoespacial/publicación en código, migraciones (`0001`–`0003`) y suite local (`63 passed, 0 failed, 7 skipped`, `0 warnings`, `manage.py check` y `makemigrations --check --dry-run` limpios).
   - **No accesible (pendiente de verificación):** Los logs crudos de stdout del Job `149250619690` (`GET /actions/jobs/149250619690/logs` → **`HTTP 403 Forbidden`** sin sesión autenticada; `gh auth status` → `exit 1`; Chrome remote debugging `DevToolsActivePort` no activo; `0` artefactos y `output.summary = null` en el check-run). Por regla de evidencia, no se declaran verificadas línea-a-línea las `5` pruebas `@pytest.mark.postgis` ni el stdout literal de `migrate --no-input` sin leer dichos logs.
4. **PR y commits:**
   - [PR `#3`](https://github.com/Blueisazul/salud-publica-platform/pull/3): `closed`, `merged: true` (`2026-12-10T14:58:13Z`), `feat/f4-02-geospatial-hardening` → `main`.
   - Merge commit en `origin/main`: `294772a3ef8cd4afb240fc1e4b1d6f588ed3528c` (`Merge: 6df66b1 88582b1`; `4` commits: `b6e8117`, `89da76b`, `d039294`, `88582b1`; `23` archivos, `+3,129 / -60`).
   - Estado local: rama `feat/f4-02-geospatial-hardening` (`88582b1`, árbol de código idéntico a `origin/main`); rama local `main` aún en `6df66b1`; únicamente `7` Markdown modificados y `1` informe nuevo sin commit ni push.
5. **CI:**
   - Workflow: [.github/workflows/backend-postgis-ci.yml](file:///c:/Users/sant1/Downloads/salud-publica-platform/.github/workflows/backend-postgis-ci.yml) (`postgis/postgis:17-3.5@sha256:01a6a70e41e6c4467c8f55f6063555ed72db2d6662cd0d571040d42eadaeb6f6`, `ubuntu-24.04`, Python `3.13`, `SANVIA_REQUIRE_POSTGIS="1"`).
   - **PR `#3` (`pull_request`, SHA `88582b1`):** Run [`48568001696`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48568001696) / Job `149227985178` — `completed / success` (`47 s`, `15/15` pasos `success`).
   - **Post-merge (`push` en `main`, SHA `294772a`):** Run [`48574327731`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731) / Job [`149250619690`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731/job/149250619690) — `completed / success` (`50 s`, `15/15` pasos `success`: Step 6 salud PostgreSQL `1 s`, Step 7 `check`+`makemigrations --check` `1 s`, Step 8 `migrate --no-input` `1 s`, Step 9 `postgis_extensions.sql` `<1 s`, Step 10 `pytest -m "not postgis" -v` `4 s`, Step 11 `pytest -m postgis -v` `3 s`).
   - **Advertencia verificada vía API:** `Node.js 20 is deprecated` en `actions/checkout@v4` y `actions/setup-python@v5` (ejecutadas forzadamente en Node.js 24; no bloqueante hoy, sin cambios en el workflow).
6. **Pruebas:**
   - **Local Windows (SQLite no espacial, árbol exacto `294772a`):** `63 passed, 0 failed, 7 skipped` (`6.06 s`, `0 warnings`) — `2` `@pytest.mark.live_source` opt-in (`SANVIA_RUN_LIVE_*`) + `5` `@pytest.mark.postgis` (omitidas por diseño sin PostGIS local; nunca simuladas en SQLite).
   - **CI (`backend-postgis-ci.yml`):** Recolección determinista verificada en código: Step 10 (`-m "not postgis"`, `exit 0`, `4 s`) selecciona `65/70` pruebas (`63` offline + `2` `live_source` opt-in); Step 11 (`-m postgis`, `exit 0`, `3 s`, `SANVIA_REQUIRE_POSTGIS="1"`) selecciona `5/70` pruebas sin posibilidad de `skipif` de módulo. **Pendiente:** constatación individual línea-a-línea en el stdout bruto del Job `149250619690`.
7. **Migraciones:**
   - Verificadas en código (`9` migraciones propias de `6` apps, incluida [0003_geographic_hardening_constraints_and_indexes.py](file:///c:/Users/sant1/Downloads/salud-publica-platform/backend/apps/establishments/migrations/0003_geographic_hardening_constraints_and_indexes.py) aditiva con `is_current`, `6` índices y `7` constraints DB, más [postgis_extensions.sql](file:///c:/Users/sant1/Downloads/salud-publica-platform/backend/apps/establishments/postgis_extensions.sql)) y en CI Steps 7, 8 y 9 (`completed / success`, `exit 0` sobre PostgreSQL 17 + PostGIS 3.5 efímero). Salida textual exacta de `migrate --no-input` y `SELECT version();` pendiente de log bruto.
8. **Controles verificados (intactos):**
   - **Flujo editorial y Admin:** [establishments/admin.py](file:///c:/Users/sant1/Downloads/salud-publica-platform/backend/apps/establishments/admin.py) (`6` modelos) y `ValidationIssueAdmin`/`ReviewAdmin` heredan de `StrictlyReadOnlyGovernanceAdmin` (sin escritura/acciones masivas ni `save_related`); [editorial.py](file:///c:/Users/sant1/Downloads/salud-publica-platform/backend/apps/establishments/editorial.py) exige `Review` humana + `AuditEvent` y bloquea publicación con `PublicationDisabledError`.
   - **Integridad geoespacial:** [postgis_extensions.sql](file:///c:/Users/sant1/Downloads/salud-publica-platform/backend/apps/establishments/postgis_extensions.sql) define `trg_geo_location_sync_geom_point` (`SRID 4326`, `ST_MakePoint(lon, lat)`, rechazo de `(0,0)` / fuera de Perú / `DECLARADA_EN_PERU`, limpieza a `NULL` si `is_mappable=False`), `chk_geo_geom_point_*` e `idx_geo_location_mappable_current_gist`; [geo_quality.py](file:///c:/Users/sant1/Downloads/salud-publica-platform/backend/apps/validation/geo_quality.py) preserva `raw_*` sin centroides ni dependencia IGN.
   - **Publicación y límites:** `SANVIA_PUBLIC_CATALOG_ENABLED = False` en [base.py](file:///c:/Users/sant1/Downloads/salud-publica-platform/backend/config/settings/base.py#L157); [urls.py](file:///c:/Users/sant1/Downloads/salud-publica-platform/backend/config/urls.py) expone solo `/admin/` y `/api/v1/health/`; `0` endpoints públicos de catálogo; `0` publicación automática; `0` archivos IGN (`DISTRITOS_LIMITES*`).
9. **Documentos modificados / creados (solo locales, `BROKEN_LINKS=[]`, `git diff --check` limpio, sin commit ni push):**
   - [docs/audits/F4-02-CIERRE-AUDIT.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/audits/F4-02-CIERRE-AUDIT.md) — Informe completo de cierre post-merge `F4-02-CIERRE`, evidencia CI, tabla de pruebas, skips, Node.js 20 y condición de desbloqueo de `F4-03`.
   - [ROADMAP.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/ROADMAP.md) — Eliminadas afirmaciones obsoletas (`F4 permanece NO INICIADA` en L111 y `F4-02` sin PR/CI); registrados PR `#3` (`294772a`), CI `48568001696`/`48574327731`, estado prudente `PARCIAL` y `F4-03` no desbloqueado.
   - [PROJECT_CONTEXT.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/PROJECT_CONTEXT.md) — Actualizado a `2026-12-10` con `origin/main` `294772a`, PR `#3`, runs CI, enlace a `F4-02-CIERRE-AUDIT.md` y brecha de logs.
   - [ARCHITECTURE.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/ARCHITECTURE.md) — Corregida contradicción `F4 NO INICIADA` y resumida la arquitectura real integrada por `F4-02` manteniendo `SANVIA_PUBLIC_CATALOG_ENABLED = False`.
   - [backend/README.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/backend/README.md) — Registrados runs `48568001696`/`48574327731` y corregido el conteo desactualizado de `4` → `5` pruebas `@pytest.mark.postgis`.
   - [docs/audits/F4-readiness-audit.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/docs/audits/F4-readiness-audit.md) — Agregada Sección 19 cronológica (sin reescribir la Sección 18 histórica) enlazando PR `#3` y `F4-02-CIERRE-AUDIT.md`.
   - [README.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/README.md) y [CHANGELOG.md](file:///c:/Users/sant1/Downloads/salud-publica-platform/CHANGELOG.md) — Eliminadas referencias obsoletas de `F4 permanece NO INICIADA` y registrado el corte `2026-12-10` bajo `[Unreleased]`.
10. **Riesgos y pendientes:**
    - **P0 (bloqueo de cierre formal de `F4-02`):** Lectura de logs brutos de Steps `6`–`11` del Job `149250619690` (`HTTP 403 Forbidden` sin auth).
    - **P2 (mantenimiento CI):** Deprecación de Node.js 20 en `actions/checkout@v4` y `actions/setup-python@v5`.
    - **Operativo Git:** Rama local `main` (`6df66b1`) pendiente de *fast-forward* a `origin/main` (`294772a`), y cambios documentales locales pendientes de revisión/autorización para rama documental y PR.
    - **Heredados de F4/F9:** Compuerta IGN (`DISTRITOS_LIMITES.zip`), API pública de lectura con throttling/lista blanca y provisión SQL `REVOKE` DBA en F9.
11. **Decisiones:**
    - **Concluido por auditoría:** `F4-02` está integrado correctamente en `origin/main` (`294772a`), sus controles de seguridad/publicación siguen intactos, ambos workflows CI terminaron `15/15` pasos en `success` y la documentación local quedó sin contradicciones bajo estado prudente **`PARCIAL`**.
    - **Requiere intervención del propietario:** (1) Compartir el log de Steps `6`–`11` del Job [`149250619690`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731/job/149250619690) (o autenticar `gh` / activar Chrome remote debugging) para certificar individualmente las `5` pruebas PostGIS y cerrar formalmente `F4-02` como `COMPLETADA Y VERIFICADA`; (2) autorizar el respaldo vía rama y PR documental de los `8` archivos Markdown reconciliados.
12. **Condición para continuar el roadmap (`F4-03`):**
    - **`F4-03` NO está desbloqueado todavía.** Permanecerá bloqueado hasta completar la verificación de logs brutos del Job `149250619690` y declarar el cierre formal de `F4-02`. Una vez cerrado `F4-02`, el siguiente bloque recomendado será `F4-03` (conservando la compuerta de autorización expresa, revisión de licencia `ODC-By 1.0`, procedencia y auditoría de 9 puntos para cualquier incorporación de `DISTRITOS_LIMITES.zip` del IGN).

---

# SANVIA

**SANVIA** es una plataforma independiente de orientación y acceso informativo a servicios públicos de salud del Perú. Busca transformar información oficial dispersa (establecimientos sanitarios, normativa y rutas de orientación) en información comprensible, verificable y trazable para la ciudadanía.

> **Estado actual (`2026-12-10`):** Fases **`F0` (`COMPLETADA Y RESPALDADA`, `280b276`)**, **`F1` (`CERRADA FORMALMENTE`, veredicto histórico `VIABLE CON CONDICIONES`, `280b276`/`f503276`)**, **`F2` (`CERRADA FORMALMENTE`, `6df20a7`, `ADR-01`–`ADR-11` aprobados)**, **`F3` — Adquisición y procesamiento (`COMPLETADA Y VERIFICADA`, `2026-12-09`)** ([PR `#1`](https://github.com/Blueisazul/salud-publica-platform/pull/1) `da8ad25`, [PR `#2`](https://github.com/Blueisazul/salud-publica-platform/pull/2) `6df66b1`, CI [`48377341003`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48377341003); ver [F3-closure-audit-consolidated.md](./docs/audits/F3-closure-audit-consolidated.md)) y **`F4` — Directorio sanitario y georreferenciación (`EN CURSO — PARCIAL`)**: `F4-01` `COMPLETADO Y VERIFICADO` ([F4-readiness-audit.md](./docs/audits/F4-readiness-audit.md)) y `F4-02` integrado en `origin/main` vía [PR `#3`](https://github.com/Blueisazul/salud-publica-platform/pull/3) (`294772a`, head `88582b1`) con CI PostgreSQL 17 + PostGIS 3.5 en `completed / success` (`15/15` pasos en [`48568001696`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48568001696) y [`48574327731`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731)), en estado de cierre formal **`PARCIAL`** pendiente de lectura de logs brutos del Job `149250619690` ([F4-02-CIERRE-AUDIT.md](./docs/audits/F4-02-CIERRE-AUDIT.md)).
> **Aviso importante:** **Todavía no existe producto público, frontend, publicación ciudadana ni servicios desplegados (`SANVIA_PUBLIC_CATALOG_ENABLED = False`).** La protección de `main` vía Ruleset `29032373` (con check obligatorio `Django + PostgreSQL 17 + PostGIS 3.5 + FTS/unaccent/pg_trgm` y `Require branches to be up to date` ON) y `Dependency Graph` están verificados vía API; *Dependabot alerts*, *Dependabot security updates*, *Secret scanning*, *Secret scanning alerts* y *Push protection* fueron confirmados ON por el propietario en GitHub UI. **`F4-03` no está desbloqueado** hasta el cierre formal de `F4-02`; `DECLARADA_EN_PERU` continúa no mapeable, la compuerta territorial IGN sigue diferida y OCR masivo y piloto antirrábico siguen pospuestos.

## Límites del proyecto

SANVIA **no** diagnostica, prescribe ni realiza triaje clínico excluyente, **no** sustituye al personal sanitario ni a los canales oficiales de emergencia (como la **Línea 113 Salud**), **no** garantiza disponibilidad de vacunas o servicios en tiempo real y **no** representa al MINSA ni a SUSALUD.

## Alcance confirmado del MVP (definido al cierre de F1 y formalizado en F2)

El propietario confirmó el siguiente alcance para el MVP *(el diseño y los ADRs `ADR-01`–`ADR-11` quedaron aprobados en F2 y el motor interno de ingesta completado en F3, sin autorizar todavía publicación ciudadana de datos sanitarios ni el piloto antirrábico)*:

| Componente | Decisión confirmada |
| :--- | :--- |
| Directorio de establecimientos | **INCLUIR** |
| Biblioteca normativa con metadatos y enlaces oficiales | **INCLUIR** |
| Orientación sobre mordeduras y profilaxis antirrábica | **POSPONER** |
| OCR masivo | **POSPONER** |
| Integraciones sin licencia o autorización verificada | **NO IMPLEMENTAR por ahora** |

## Documentación del proyecto

### Gobernanza y línea base (F0)
- [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md) — Identidad, visión, límites, estado de fases `F0`–`F4` y pendientes vigentes.
- [ROADMAP.md](./ROADMAP.md) — Fases `F0`–`F9`, estados verificados, entregables y criterios de aceptación.
- [ARCHITECTURE.md](./ARCHITECTURE.md) — Arquitectura aprobada del MVP con 5 diagramas Mermaid y estado verificado (`F3` completada, `F4` `EN CURSO — PARCIAL`, sin producto público ni servicios desplegados).
- [backend/README.md](./backend/README.md) — Documentación técnica del backend modular (`F3` + endurecimiento geoespacial/editorial `F4-02`: `Django + DRF`, `17` entidades, `SRC-01`, `SRC-04`, promoción controlada, servicio editorial Capa 2→3, Admin solo lectura, sincronización PostGIS `geom_point`, `geo_quality.py` y CI PostgreSQL 17/PostGIS 3.5).
- [docs/audits/F3-closure-audit-consolidated.md](./docs/audits/F3-closure-audit-consolidated.md) — Auditoría consolidada y cierre post-merge de F3 (`COMPLETADA Y VERIFICADA`).
- [docs/audits/F4-readiness-audit.md](./docs/audits/F4-readiness-audit.md) | [docs/audits/F4-02-CIERRE-AUDIT.md](./docs/audits/F4-02-CIERRE-AUDIT.md) — Auditoría de preparación `F4-01` (`COMPLETADO Y VERIFICADO`) y auditoría post-merge `F4-02-CIERRE` (`PARCIAL`).
- [docs/decisions/decision-register.md](./docs/decisions/decision-register.md) — Registro de decisiones `DEC-01`–`DEC-14` (`13` aprobadas en `ADR-01`–`ADR-11`; `DEC-06` pospuesta).
- [docs/decisions/owner-decision-brief.md](./docs/decisions/owner-decision-brief.md) | [docs/audits/F2-DECISION-REVIEW.md](./docs/audits/F2-DECISION-REVIEW.md) — Paquete de resolución y auditoría técnica de decisiones F2 (`F2-DECISION-GATE`).
- ADRs aprobados (`Estado: Aprobado`): [ADR-01](./docs/decisions/ADR-01-software-license.md) (`DEC-11`) | [ADR-02](./docs/decisions/ADR-02-backend-framework.md) (`DEC-01`) | [ADR-03](./docs/decisions/ADR-03-database-engine.md) (`DEC-03`) | [ADR-04](./docs/decisions/ADR-04-geospatial-and-territorial-limits.md) (`DEC-07`) | [ADR-05](./docs/decisions/ADR-05-search-strategy.md) (`DEC-09`) | [ADR-06](./docs/decisions/ADR-06-data-model-and-traceability.md) (`DEC-10`) | [ADR-07](./docs/decisions/ADR-07-frontend-architecture.md) (`DEC-02`, Paquete 1 + `#4DC6E2`) | [ADR-08](./docs/decisions/ADR-08-deployment-and-zero-budget-hosting.md) (`DEC-04`, Paquete 1) | [ADR-09](./docs/decisions/ADR-09-data-acquisition-and-update-strategy.md) (`DEC-05`/`DEC-14`) | [ADR-10](./docs/decisions/ADR-10-cartography-and-map-rendering.md) (`DEC-08`) | [ADR-11](./docs/decisions/ADR-11-publication-retention-and-traceability.md) (`DEC-12`/`DEC-13`, Opción 1 `SUSTITUIDO`).
- Diseño detallado F2 (`Estado: Aprobado`; núcleo backend/datos implementado en F3; frontend, catálogo ciudadano y despliegue aún sin implementar): [Informe Integral de Diseño F2](./docs/architecture/f2-design-report.md) | [Modelo de Datos](./docs/architecture/data-model.md) | [Seguridad y Privacidad](./docs/architecture/security-privacy-model.md) | [UX/UI y Contratos API](./docs/architecture/ux-ui-and-api-contracts.md) | [Despliegue US\$0](./docs/architecture/deployment-and-hosting-evaluation.md) | [Publicación y Conservación](./docs/architecture/publication-and-retention-policy.md).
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

# Backend Modular, Pipeline de Ingesta y Endurecimiento Geoespacial — SANVIA (Fases F3–F4)

> **Estado (`2026-12-10`):** Fase **F3 `COMPLETADA Y VERIFICADA`** (`2026-12-09`, [PR `#1`](https://github.com/Blueisazul/salud-publica-platform/pull/1) `da8ad25`, [PR `#2`](https://github.com/Blueisazul/salud-publica-platform/pull/2) `6df66b1`, CI post-merge PostgreSQL 17 + PostGIS 3.5 run [`48410465283`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48410465283) `success`). Fase **F4 `EN CURSO — PARCIAL`**: auditoría inicial **`F4-01` `COMPLETADO Y VERIFICADO`** ([F4-readiness-audit.md](../docs/audits/F4-readiness-audit.md)) y bloque **`F4-02` integrado en `origin/main`** mediante [PR `#3`](https://github.com/Blueisazul/salud-publica-platform/pull/3) (`294772a`, head `88582b1`) con CI PostgreSQL 17 + PostGIS 3.5 en `completed / success` (`15/15` pasos) en [`48568001696`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48568001696) (`pull_request`) y [`48574327731`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731) (`push` en `main`), y cierre formal en estado prudente **`PARCIAL`** ([F4-02-CIERRE-AUDIT.md](../docs/audits/F4-02-CIERRE-AUDIT.md)) hasta inspeccionar los logs crudos de Steps `6`–`11` del Job `149250619690` (`63` pruebas locales no espaciales aprobadas, `5` `@pytest.mark.postgis` + `2` `@pytest.mark.live_source` omitidas en Windows local). **Catálogo público estrictamente deshabilitado (`SANVIA_PUBLIC_CATALOG_ENABLED = False`), `DECLARADA_EN_PERU` no mapeable, IGN diferido y `F4-03` no desbloqueado, sin despliegues ni publicación ciudadana.**

---

## 1. Arquitectura modular (`backend/`)

```text
backend/
├── manage.py
├── requirements.lock                     # Versiones fijadas reproducibles (Windows Python 3.13)
├── config/
│   ├── settings/{base,local,test,production}.py
│   ├── urls.py                           # Solo /api/v1/health/ y /admin/ aislado
│   ├── asgi.py / wsgi.py
├── apps/
│   ├── sources/                          # Entidades 1-2: Source, SourceResource
│   ├── ingestion/                        # Entidades 3-4: IngestionRun, Evidence (+ factual_metadata_json; Admin solo lectura)
│   │   ├── connectors/                   # Desacoplados del ORM: SourceConnector, PoliteHttpClient, RenipressPndaConnector (SRC-01), GobPeMinsaConnector (SRC-04), SyntheticFixtureConnector
│   │   ├── management/commands/          # ingest_renipress_staging, ingest_gobpe_minsa_staging, promote_staging_records, check_source_freshness
│   │   ├── pipeline.py                   # StagingIngestionPipeline (idempotencia SHA-256/304, staging estricto y reprocesamiento factual SRC-04)
│   │   ├── promotion.py                  # StagingPromotionService (promocion controlada con Review, proteccion de curados y reversibilidad auditable)
│   │   └── freshness.py                  # SourceFreshnessChecker (comprobacion basica de frescura ADR-09 / DEC-14)
│   ├── establishments/                   # Entidades 5-10 + editorial.py (Capa 2->3) + Admin solo lectura + postgis_extensions.sql (sync geom_point)
│   ├── documents/                        # Entidades 11-14 (4 dimensiones de estado + Opción 1 SUSTITUIDO)
│   ├── validation/                       # Entidades 15-16: ValidationIssue, Review (Admin solo lectura) + schemas.py + geo_quality.py (F4-02)
│   └── audit/                            # Entidad 17: AuditEvent append-only (guardas de aplicación)
└── tests/
    ├── fixtures/                         # Fixtures 100% sintéticos (sin datos sanitarios ni personales)
    ├── unit/                             # Lógica no espacial y arranque DRF
    ├── models/                           # 17 entidades, relaciones y reglas de negocio
    ├── connectors/                       # HTTP simulado (httpx.MockTransport, robots.txt, 304, reintentos)
    ├── pipeline/                         # Ingesta offline, SHA-256, idempotencia y aislamiento staging
    ├── audit/                            # Inmutabilidad append-only de AuditEvent
    └── integration_postgis/              # Pruebas reales PostgreSQL+PostGIS (omitidas si no hay instancia)
```

---

## 2. Contrato `SourceConnector` (`ADR-09`)

Todo conector desacoplado implementa [backend/apps/ingestion/connectors/base.py](./apps/ingestion/connectors/base.py):

`fetch_metadata() → download_or_collect() → parse_to_staging() → validate() → emit_run_report()`

Reglas comunes implementadas en [http_client.py](./apps/ingestion/connectors/http_client.py):
- `User-Agent` identificable de SANVIA (`SANVIA_CONNECTOR_USER_AGENT`).
- Timeout acotado (`1–30 s`, por defecto `20 s`).
- Máximo `3` reintentos con *backoff* exponencial + *jitter* únicamente ante `429`, `5xx` y `TimeoutException` (nunca en `400`/`403`/`404`).
- Concurrencia máxima de `1` solicitud simultánea por dominio.
- Verificación de `robots.txt` y `Crawl-delay`, imponiendo mínimo `>= 5.0 s` en `gob.pe` / `*.gob.pe`.
- Cabeceras condicionales `If-None-Match` (`ETag`) e `If-Modified-Since` (`Last-Modified`) con soporte HTTP `304`, más verificación de integridad por `SHA-256`.
- **Aislamiento de staging:** `StagingIngestionPipeline` deja siempre `approval_status = 'PENDING'` y nunca crea ni publica registros ciudadanos.
- **Conector real `SRC-01` (RENIPRESS / PNDA):** [renipress.py](./apps/ingestion/connectors/renipress.py) y [connector-src01-renipress.md](../docs/architecture/connector-src01-renipress.md). Descarga streaming con `PoliteHttpClient.download_to_file()`, validación de dominio/HTTPS en redirecciones, verificación de licencia `ODC-By`, exclusión de `IMAGEN_1..3` y preservación de artefactos crudos bajo `backend/var/` (excluido de Git).

```powershell
# Ejecucion controlada de SRC-01 hacia staging (offline sobre CSV local)
$env:DJANGO_SETTINGS_MODULE = "config.settings.local"
.\.venv\Scripts\python.exe backend\manage.py ingest_renipress_staging --offline-csv <ruta_csv>

# Ejecucion controlada de SRC-01 en vivo contra PNDA (opt-in explicito, nunca en CI automatico)
.\.venv\Scripts\python.exe backend\manage.py ingest_renipress_staging --live --confirm-live

# Ejecucion controlada de SRC-04 Gob.pe/MINSA (solo metadatos y enlaces, sin PDFs ni sheet=)
.\.venv\Scripts\python.exe backend\manage.py ingest_gobpe_minsa_staging --offline-html <ruta_html>
.\.venv\Scripts\python.exe backend\manage.py ingest_gobpe_minsa_staging --live --confirm-live

# Promocion controlada staging -> Capa 2 (exige Review humana APROBAR; nunca publica)
.\.venv\Scripts\python.exe backend\manage.py promote_staging_records --evidence-ids 1,2 --review-id 1

# Comprobacion basica de frescura de fuentes (ADR-09 / DEC-14; >40 dias para SRC-01)
.\.venv\Scripts\python.exe backend\manage.py check_source_freshness
```

---

## 3. Desarrollo local y pruebas reproducibles en Windows

```powershell
# 1. Crear entorno virtual (Python >= 3.12; verificado en Python 3.13.3)
python -m venv .venv

# 2. Instalar dependencias fijadas (sin PostgreSQL/PostGIS/GDAL)
.\.venv\Scripts\python.exe -m pip install -r backend\requirements.lock

# 3. Verificación del proyecto Django
$env:DJANGO_SETTINGS_MODULE = "config.settings.test"
.\.venv\Scripts\python.exe backend\manage.py check

# 4. Ejecutar suite automatizada completa
.\.venv\Scripts\python.exe -m pytest -v

# 5. Ejecutar por categoría
.\.venv\Scripts\python.exe -m pytest -m unit
.\.venv\Scripts\python.exe -m pytest -m models
.\.venv\Scripts\python.exe -m pytest -m connectors
.\.venv\Scripts\python.exe -m pytest -m idempotency
.\.venv\Scripts\python.exe -m pytest -m audit
```

### Validación real contra PostgreSQL + PostGIS *(COMPLETADA Y VERIFICADA en CI — no simulada en SQLite)*

El workflow [.github/workflows/backend-postgis-ci.yml](../.github/workflows/backend-postgis-ci.yml) ejecuta la validación real sobre un contenedor efímero fijado por digest (`postgis/postgis:17-3.5@sha256:01a6a70e41e6c4467c8f55f6063555ed72db2d6662cd0d571040d42eadaeb6f6`) con `SANVIA_REQUIRE_POSTGIS=1`:

- **Últimas ejecuciones verificadas en CI (`2026-12-08` a `2026-12-10 UTC`):**
  - `F3-06` en `main` (`f9d0e67afc29`): run [`48087729279`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48087729279) (`job 147552707951`, `15/15` pasos `success`).
  - `pull_request` en [PR `#1`](https://github.com/Blueisazul/salud-publica-platform/pull/1): runs [`48323714442`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48323714442) (`412f1a6`) y [`48324617268`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48324617268) (`a227a47`), ambos `15/15` pasos `success`.
  - **Cierre post-merge F3 en `main` (`da8ad25e626965386e5521b2ee28da53bd2fe7b5`):** run [`48377341003`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48377341003) (`job 148565569711`, `15/15` pasos `completed / success`; `47/47` pruebas no espaciales y `4/4` pruebas `@pytest.mark.postgis` en F3).
  - **`F4-02` en [PR `#3`](https://github.com/Blueisazul/salud-publica-platform/pull/3) y post-merge en `main` (`2026-12-10`):** runs [`48568001696`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48568001696) (`pull_request`, SHA `88582b1`, `job 149227985178`, `47 s`) y [`48574327731`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731) (`push` en `main`, SHA `294772a`, `job 149250619690`, `50 s`) — ambos **`15/15` pasos `completed / success`** (incluyendo `manage.py check`, `makemigrations --check --dry-run`, `migrate --no-input` con `establishments.0003`, `postgis_extensions.sql`, suite `-m "not postgis"` [`65` recolectadas: `63` offline + `2` `live_source`] y suite `-m postgis` [`5` recolectadas con `SANVIA_REQUIRE_POSTGIS="1"`]). *(Nota de auditoría [`F4-02-CIERRE`](../docs/audits/F4-02-CIERRE-AUDIT.md): el endpoint de descarga de logs brutos devolvió `HTTP 403 Forbidden` sin sesión autenticada, por lo que el cierre formal de `F4-02` permanece en `PARCIAL` hasta inspeccionar textualmente el stdout de Steps `6`–`11`. Advertencia no bloqueante vigente: deprecación de Node.js 20 en `actions/checkout@v4` y `actions/setup-python@v5`.)*
- En desarrollo local Windows sin instancia PostgreSQL + PostGIS dedicada, las `5` pruebas `@pytest.mark.postgis` (y las `2` opt-in `@pytest.mark.live_source`) se omiten explícitamente sin simularse en SQLite.

Para reproducir la validación contra una instancia dedicada de PostgreSQL + PostGIS:

```powershell
.\.venv\Scripts\python.exe -m pip install "psycopg[binary]==3.3.9"
$env:SANVIA_DB_ENGINE = "postgresql"
$env:SANVIA_POSTGIS_DATABASE_URL = "postgresql://usuario:clave@127.0.0.1:5432/sanvia_test"
$env:SANVIA_REQUIRE_POSTGIS = "1"
.\.venv\Scripts\python.exe backend\manage.py migrate
# Aplicar backend/apps/establishments/postgis_extensions.sql con psql
.\.venv\Scripts\python.exe -m pytest -m postgis -v
```

### Limitación documentada y endurecimiento de gobierno, edición y sincronización PostGIS (`F3-06` + `F4-02`)
Las guardas en [apps/audit/models.py](./apps/audit/models.py) bloquean `save()` sobre PK existente, `delete()`, `QuerySet.update()`, `QuerySet.delete()`, `update_or_create()`, `bulk_update()` y `bulk_create(..., update_conflicts=True)` a nivel ORM/aplicación; adicionalmente, `AuditEventAdmin`, `EvidenceAdmin`, `IngestionRunAdmin`, las `6` clases de [apps/establishments/admin.py](./apps/establishments/admin.py) y las `2` de [apps/validation/admin.py](./apps/validation/admin.py) heredan de `StrictlyReadOnlyGovernanceAdmin` (sin alta/edición/borrado, sin `save_related`, sin `inlines` ni acciones masivas, respetando permisos `view_*`). Toda curaduría geográfica o transición Capa 2 → Capa 3 debe pasar por [apps/establishments/editorial.py](./apps/establishments/editorial.py) (`EstablishmentEditorialService`), con `SANVIA_PUBLIC_CATALOG_ENABLED = False` y `DECLARADA_EN_PERU` estrictamente no mapeable (respaldado por `CheckConstraint`s de BD en la migración `0003`). En PostgreSQL + PostGIS, [postgis_extensions.sql](./apps/establishments/postgis_extensions.sql) añade el trigger único `trg_geo_location_sync_geom_point` (SRID `4326`, `ST_MakePoint(lon, lat)`, limpieza automática a `NULL` si `is_mappable=False`), los constraints espaciales `chk_geo_geom_point_*`, el índice parcial `idx_geo_location_mappable_current_gist`, el trigger `trg_audit_event_append_only` y la plantilla `REVOKE UPDATE, DELETE, TRUNCATE` reservada al aprovisionamiento DBA real en **F9**.

---

# Auditoría de Preparación y Viabilidad Técnica — Fase F4 (`F4-01`)

- **Identificador del bloque:** `F4-01` *(verificado libre en todo el repositorio antes de adoptarlo)*
- **Proyecto:** SANVIA ([Blueisazul/salud-publica-platform](https://github.com/Blueisazul/salud-publica-platform))
- **Fase objetivo:** F4 — Directorio sanitario y georreferenciación
- **Tipo de bloque:** Preparación, auditoría técnica y evaluación de viabilidad *(sin implementación funcional, sin cambios de modelos/migraciones, sin descarga IGN, sin publicación y sin `commit`/`push`)*
- **Fecha de ejecución:** `2026-12-09`
- **Rama y commit inspeccionados:** `main` @ `6df66b1f08dfb0fd42a411fb04e7df8e1a023b92` (`HEAD == origin/main`)
- **Estado del bloque `F4-01`:** **`COMPLETADO Y VERIFICADO`**
- **Estado de fase F4:** **`NO INICIADA`** *(este bloque no autoriza ni inicia la implementación de F4)*
- **Veredicto de preparación para F4:** **`LISTA PARA DISEÑO/IMPLEMENTACIÓN CONTROLADA POR ETAPAS (CON PRECONDICIONES TÉCNICAS Y COMPUERTA IGN)`** — la base de datos/staging F3 es sólida, pero **no es apta todavía para habilitar una API pública ni un catálogo ciudadano** sin resolver antes brechas concretas de endurecimiento de revisión/Admin, calidad geográfica avanzada, sincronización espacial PostGIS y contratos API de solo lectura.

---

## 1. Resumen ejecutivo

La inspección directa del código real (`backend/apps/`, `backend/config/`, `backend/tests/`, `8` migraciones y `postgis_extensions.sql`), del snapshot local histórico `RENIPRESS_30-11-2026.csv` (excluido de Git) y de la suite de pruebas (`47 passed, 6 skipped, 0 failed`) responde con evidencia a las ocho preguntas de preparación de F4:

1. **Entidades existentes para el directorio:** Las `6` entidades nucleares del directorio (`Organization`, `EstablishmentType`, `AdministrativeArea`, `Establishment`, `Address`, `GeographicLocation`) y las `6` de gobernanza/linaje (`Source`, `SourceResource`, `IngestionRun`, `Evidence`, `ValidationIssue`, `Review`, `AuditEvent`) ya existen en `backend/apps/`, pero faltan índices de consulta pública, `CheckConstraint` en BD, un puntero explícito de ubicación vigente y la sincronización hacia la columna PostGIS `geom_point`.
2. **Datos RENIPRESS disponibles:** Existe una copia local histórica `ODC-By` (`0ebc091815f7926f_RENIPRESS_30-11-2026.csv`, `36,388` filas, `27,101` `ACTIVO`) en `backend/var/` (excluida de Git) y bases SQLite locales de prueba de F3-03 con `36,368` registros en `Evidence`, **`0` revisiones humanas**, **`0` establecimientos promovidos a Capa 2** y **`0` publicados**.
3. **Controles geográficos existentes:** Coordenadas ausentes, `(0,0)`, no numéricas, *bounding box* Perú (`NORTE = Latitud`, `ESTE = Longitud`), duplicados de `COD_IPRESS`, clústeres exactos multi-UBIGEO y mismo-UBIGEO `>=3`, y guarda de modelo `is_mappable` en `.save()`.
4. **Validaciones faltantes:** Cruce punto-en-polígono distrital (`ST_Contains`, bloqueado por compuerta IGN), cálculo de `distance_to_declared_dept_km` (`>500 km`), redondeo a 5–6 decimales en clústeres y asignación de `cluster_id`, detección explícita de ejes invertidos, detección de baja precisión (`<=2` decimales) y de direcciones incompletas/placeholder, y bloqueo de lote si `>5%` cae fuera de Perú.
5. **Condiciones legales de cartografía:** `MapLibre GL JS` + `PMTiles` + `@protomaps/basemaps` (`BSD-3-Clause`) sobre datos OSM (`ODbL 1.0` con atribución visible) y RENIPRESS (`ODC-By 1.0`, atribución a SUSALUD/PNDA), estrictamente desacoplados para evitar contaminación *Share-Alike*; prohibido `tile.openstreetmap.org` y `nominatim.openstreetmap.org`; extracto `PMTiles` `<25 MiB` bajo Paquete 1 y vista Lista accesible obligatoria.
6. **Herramientas OSS aprobadas reutilizables:** `Django 6.1.4`, `DRF 3.18.3`, `PostgreSQL 17 + PostGIS 3.5` (`FTS`/`unaccent`/`pg_trgm`), `Pydantic 2.14.4`, `pytest 9.2.0` (ya instalados/validados) y, para bloques futuros aprobados, `QGIS` (`GPL-2.0` offline), `MapLibre GL JS` + `PMTiles` (`BSD-3-Clause`) y `Vue 3 + TS + Vite + Tailwind CSS v4` (`MIT`).
7. **Limitaciones que impiden habilitar consulta pública hoy:** `0` registros revisados/publicados, **ruta de elusión en Django Admin** (`Establishment` y `GeographicLocation` usan `ModelAdmin` por defecto sin exigir `Review` ni `AuditEvent`), ausencia de servicio editorial Capa 2 → Capa 3, `0` serializadores/ViewSets/throttling/paginación pública en DRF, `geom_point` sin poblar, y compuerta IGN sin ejecutar.
8. **Primer bloque de implementación recomendado (`F4-02`):** **Endurecimiento del núcleo de dominio geográfico, flujo editorial/revisión auditado (cierre de bypass en Admin), motores deterministas de calidad geográfica faltantes y pruebas PostGIS — sin habilitar aún endpoints ciudadanos ni descargar IGN** (salvo autorización expresa independiente para la compuerta IGN).

---

## 2. Estado real del repositorio

Verificado el `2026-12-09` tras `git fetch origin` y sincronización *fast-forward* de `main`:

- **Rama activa y línea base:** `main` @ `6df66b1f08dfb0fd42a411fb04e7df8e1a023b92` (`HEAD == origin/main`), árbol de trabajo limpio antes de crear este informe.
- **Integraciones verificadas vía Git y API de GitHub:**
  - [PR `#1`](https://github.com/Blueisazul/salud-publica-platform/pull/1): `closed / merged` (`2026-12-09T18:43:43Z`), merge commit `da8ad25e626965386e5521b2ee28da53bd2fe7b5` (`11` archivos: workflow `pull_request` + cierre técnico/auditoría F3).
  - [PR `#2`](https://github.com/Blueisazul/salud-publica-platform/pull/2): `closed / merged` (`2026-12-09T21:33:22Z`), merge commit `6df66b1f08dfb0fd42a411fb04e7df8e1a023b92` (`12` archivos Markdown: reconciliación documental post-merge F3).
- **Estado de fases confirmado en documentos vigentes:** `F0` `COMPLETADA Y RESPALDADA`, `F1` `CERRADA FORMALMENTE` (`VIABLE CON CONDICIONES`), `F2` `CERRADA FORMALMENTE` (`ADR-01`–`ADR-11` aprobados), `F3` `COMPLETADA Y VERIFICADA`, **`F4` `NO INICIADA`**.
- **Nota de estructura real:** El backend modular vive en `backend/apps/{sources,ingestion,establishments,documents,validation,audit}/`. No existen directorios `backend/geo/` ni `backend/quality/` separados: las entidades geográficas y el DDL PostGIS residen en [backend/apps/establishments/](../../backend/apps/establishments/) y los modelos/esquemas de calidad residen en [backend/apps/validation/](../../backend/apps/validation/).

---

## 3. Evidencias de F3 relevantes

- **CI PostgreSQL 17 + PostGIS 3.5 verificado vía API de GitHub Actions:**
  - Run [`48377341003`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48377341003) (`push` post-merge PR `#1`, SHA `da8ad25`): `completed / success` (`15/15` pasos).
  - Run [`48399113023`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48399113023) (`pull_request` PR `#2`, SHA `3a2cf1b`): `completed / success`.
  - Run [`48410465283`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48410465283) (`push` post-merge PR `#2`, SHA `6df66b1`): `completed / success`.
- **Auditoría consolidada de cierre F3:** [docs/audits/F3-closure-audit-consolidated.md](./F3-closure-audit-consolidated.md).
- **Reglas de protección activas:** Ruleset `Protect main` (`29032373`) exigiendo PR y check obligatorio `Django + PostgreSQL 17 + PostGIS 3.5 + FTS/unaccent/pg_trgm` con ramas actualizadas.

---

## 4. Inventario de componentes geográficos existentes

| Componente / Archivo | Ubicación real | Estado real | Reutilización en F4 |
| :--- | :--- | :--- | :--- |
| Modelos territoriales y de IPRESS (`6` entidades) | [backend/apps/establishments/models.py](../../backend/apps/establishments/models.py) | Implementado y probado (`0001`, `0002`) | Base directa; requiere índices, `CheckConstraint` y estrategia de ubicación vigente |
| Extensiones y DDL espacial/búsqueda | [backend/apps/establishments/postgis_extensions.sql](../../backend/apps/establishments/postgis_extensions.sql) | Validado en CI (`postgis`, `unaccent`, `pg_trgm`, `GiST`, `GIN`, `geom_point`, `geom_multipolygon`) | Reutilizable; falta poblar `geom_point` y corregir comentario obsoleto L5–L6 |
| Esquemas de validación y coordenadas `SRC-01` | [backend/apps/validation/schemas.py](../../backend/apps/validation/schemas.py) | Implementado (`RenipressEstablishmentRow`, `PERU_LAT/LON`, `NORTE=Lat`/`ESTE=Lon`) | Reutilizable; extender reglas de precisión, ejes invertidos y direcciones |
| Conector `SRC-01` RENIPRESS + detector de clústeres | [backend/apps/ingestion/connectors/renipress.py](../../backend/apps/ingestion/connectors/renipress.py) | Implementado y probado (offline + CI + captura controlada F3-03) | Reutilizable; alinear redondeo 5–6 dec., `cluster_id` y regla `>5%` bbox |
| Promoción controlada Capa 1 → Capa 2 | [backend/apps/ingestion/promotion.py](../../backend/apps/ingestion/promotion.py) | Implementado (`Review` obligatoria, protección `validated_*`, reversibilidad, `AuditEvent`) | Reutilizable para carga a Capa 2; no cubre publicación Capa 2 → Capa 3 |
| Comandos CLI de staging/promoción/frescura | [backend/apps/ingestion/management/commands/](../../backend/apps/ingestion/management/commands/) | `4` comandos operativos | Base para comandos futuros de auditoría geográfica y publicación |
| Pruebas de integración PostGIS + FTS | [backend/tests/integration_postgis/test_postgis_integration.py](../../backend/tests/integration_postgis/test_postgis_integration.py) | `4` pruebas reales verificadas en CI | Extender para `geom_point`, `bbox`, `ST_Contains` y consultas de directorio |
| Administración Django de establecimientos | [backend/apps/establishments/admin.py](../../backend/apps/establishments/admin.py) | Registro bare `admin.site.register(...)` | **Requiere endurecimiento** (actualmente permite eludir `Review`/`AuditEvent`) |
| `django.contrib.gis` / Serializers / ViewSets / Frontend | *(no existen)* | `0` archivos (`API_OR_GIS_HITS=[]`) | Pendiente de diseño/implementación en bloques posteriores de F4 |

---

## 5. Auditoría del modelo de datos

Inspección directa de [establishments/models.py](../../backend/apps/establishments/models.py), [sources/models.py](../../backend/apps/sources/models.py), [ingestion/models.py](../../backend/apps/ingestion/models.py), [validation/models.py](../../backend/apps/validation/models.py), [audit/models.py](../../backend/apps/audit/models.py) y las `8` migraciones (`0001_initial` en `6` apps + `0002` en `establishments` e `ingestion`):

| Entidad | Campos clave verificados | Relaciones y restricciones | Capacidades confirmadas | Brechas para F4 |
| :--- | :--- | :--- | :--- | :--- |
| **`Organization`** | `name` (unique, 255), `short_name`, `sector_type` (`PUBLICO`/`PRIVADO`/`MIXTO`), `level` | `1:N` hacia `Establishment` y `Document` (`PROTECT`) | Clasificación de sector e institución | Sin slug/código estable para filtro `organization` de [ux-ui-and-api-contracts.md](../architecture/ux-ui-and-api-contracts.md) |
| **`EstablishmentType`** | `classification` (`512`, ampliado en `0002`), `facility_type` (`255`), `category_code` (`32`) | `UniqueConstraint(classification, facility_type, category_code)` | Soporta valores reales de hasta `257` chars sin truncamiento | Sin índice directo en `category_code` (solo en constraint compuesto) |
| **`AdministrativeArea`** | `ubigeo_code` (unique, regex 2/4/6 dígitos + `clean()`), `level` (`DEP`/`PROV`/`DIST`), `name`, `geometry_source`, `geometry_version_date` | Auto-FK `parent` (`PROTECT`); `geom_multipolygon` (`4326`) + `GiST` en `postgis_extensions.sql` | Jerarquía INEI/IGN de 3 niveles | `0` registros cargados; columna `geom_multipolygon` fuera del ORM (`GeoDjango` no activado) |
| **`Establishment`** | `cod_ipress` (unique, 8 dígitos), `name` (`255`), `operational_status` (4 estados), `editorial_status` (7 estados), `is_publicly_visible` (`False`), `phone_*`, `schedule_raw`, `disa/red/microred_name`, `captured_at`, `last_verified_at` | FK `source`, `establishment_type`, `organization`, `primary_evidence` (`PROTECT`). `clean()` exige `ACTIVO` + `PUBLICADO` para `is_publicly_visible=True` | Procedencia completa y guarda ORM anti-publicación de inactivos | Sin índices en `(is_publicly_visible, operational_status, editorial_status)`; sin `CheckConstraint` en BD (eludible por `QuerySet.update()`) |
| **`Address`** | `address_raw/normalized` (`500`), `department/province/district_raw`, `ubigeo_raw` (`16`), `is_current` (`True`) | FK `establishment`, `administrative_area` (nullable), `evidence` (`PROTECT`) | Conserva múltiples direcciones históricas por IPRESS | Sin `UniqueConstraint` parcial para garantizar a lo sumo `1` `is_current=True` por establecimiento; sin índice en `ubigeo_raw` |
| **`GeographicLocation`** | `raw_norte_lat/raw_este_lon` (`Decimal(10,7)`), `validated_lat/validated_lon` (`Decimal(10,7)`), `confidence_state` (`7` estados), `precision_level` (`3`), `cluster_id`, `cluster_size`, `crosses_ubigeo`, `distance_to_declared_dept_km`, `corroboration_source`, `is_mappable` (`False`), `captured_at`, `last_verified_at` | FK `establishment`, `evidence` (`PROTECT`). `clean()` bloquea `is_mappable=True` en los `4` estados no mapeables, sin coords., `crosses_ubigeo=True` o `cluster_size>=3` sin verificación manual. `geom_point` (`4326`) + `GiST` en `postgis_extensions.sql` | **Sí** conserva múltiples ubicaciones históricas por establecimiento y **sí** diferencia `raw_*` de `validated_*` | (1) **`geom_point` nunca se puebla** en `promotion.py` ni por trigger; (2) sin campo `is_current` ni índice en `(is_mappable, confidence_state)`; (3) `clean()` permite `is_mappable=True` en `DECLARADA_EN_PERU` sin validar bbox/(0,0) y sin `CheckConstraint` en BD; (4) `clean()` no exige `corroboration_source`/`last_verified_at` para `VERIFICADA_MANUALMENTE` |
| **`Source` / `SourceResource` / `IngestionRun` / `Evidence`** | Licencias, `redistribution_allowed`, `resource_hash_sha256`, `ETag`/`Last-Modified`, `payload_sha256`, `raw_payload_json`, `factual_metadata_json` (`0002`) | `UniqueConstraint(ingestion_run, external_record_id)`; `PROTECT` en toda la cadena | Trazabilidad completa origen → ejecución → evidencia | La BD local SQLite histórica de F3-03 (`staging_src01_verified.sqlite3`) precede a `0002` y no contiene `factual_metadata_json` |
| **`ValidationIssue` / `Review` / `AuditEvent`** | Severidad/estado de incidencias; `Review` con `reviewer_user`, `action` (`7` acciones incluida `CORREGIR_COORDENADA`, `OCULTAR_PIN`), `rationale`, `supporting_source_url`; `AuditEvent` append-only ORM + trigger PostgreSQL | `AuditEvent` protegido por manager/save/delete + trigger `trg_audit_event_append_only` | Trazabilidad auditable en promoción Capa 1 → Capa 2 | `Review.entity_id` es `CharField` polimórfico sin integridad referencial a `Establishment`/`GeographicLocation`; `Review.reviewer_user` es nullable en modelo (solo validado en `promotion.py`, no en `Review.clean()`) |

---

## 6. Auditoría de calidad geográfica

Evaluación directa de los `10` controles exigidos en el código real ([schemas.py](../../backend/apps/validation/schemas.py), [renipress.py](../../backend/apps/ingestion/connectors/renipress.py), [establishments/models.py](../../backend/apps/establishments/models.py) y [promotion.py](../../backend/apps/ingestion/promotion.py)):

| # | Control de calidad geográfica | Estado real en código | Evidencia en código y pruebas | Brecha verificada |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **Coordenadas ausentes** | **Implementado y probado** | `RenipressEstablishmentRow.evaluate_coordinates()` → `SIN_COORDENADAS`, `is_mappable=False`, issue `MEDIA` (`test_renipress_connector.py`) | Ninguna en staging |
| 2 | **Coordenadas fuera de Perú** | **Implementado y probado (parcial en lote)** | Bounding box `Lat [-18.5, 0.1]`, `Lon [-81.5, -68.5]` y `(0,0)` → `FUERA_DE_PERU`/`COORDENADA_INVALIDA`, `is_mappable=False` | Falta regla de rechazo de lote si `>5%` de coordenadas válidas caen fuera de Perú ([f2-design-report.md](../architecture/f2-design-report.md) §4.1) |
| 3 | **Latitud y longitud invertidas** | **Parcial** | Fija `NORTE = Lat`, `ESTE = Lon` sin intercambio silencioso; una inversión cae en `FUERA_DE_PERU` | No existe código de incidencia específico (`SUSPECTED_LAT_LON_SWAP`) que distinga inversión de ejes frente a coordenada corrupta |
| 4 | **Coordenadas repetidas** | **Implementado y probado (parcial)** | `renipress.py` agrupa `(str(parsed_lat), str(parsed_lon))` en `DECLARADA_EN_PERU` | Agrupa por texto exacto (480 clústeres) en lugar de redondear a 5–6 dec. (483 clústeres a 6 dec.); no genera `cluster_id`; no distingue `2` consultorios en distinta dirección dentro del mismo UBIGEO |
| 5 | **Clústeres sospechosos** | **Implementado y probado (parcial)** | Marca `COORDINATE_CLUSTER_MULTI_UBIGEO` (`INCONSISTENCIA_TERRITORIAL`) y `COORDINATE_CLUSTER_SAME_UBIGEO` (`>=3`, `is_mappable=False`) | No calcula `distance_to_declared_dept_km` (`0` usos en código; omite detección automática de anomalías `>500 km` sin IGN) ni degrada precisión `<=2` decimales (`13` IPRESS activas en `30-11-2026`) a `COORDENADA_INVALIDA` |
| 6 | **Establecimientos con múltiples registros** | **Implementado y probado** | `DUPLICATE_COD_IPRESS` (`renipress.py`), `DUPLICATE_EXTERNAL_RECORD_ID` (`pipeline.py`), `cod_ipress` `unique=True` | No existe detección de posibles duplicados semánticos (mismo nombre + dirección con distinto `COD_IPRESS`) |
| 7 | **Discrepancias distrito declarado vs. ubicación** | **No implementado (bloqueado por IGN)** | `ign_polygon_validated = False` fijo; `COINCIDENTE_CON_DISTRITO` nunca se asigna automáticamente | Requiere compuerta IGN (`DISTRITOS_LIMITES.zip`) o respaldo determinista de bounding boxes departamentales (`distance_to_declared_dept_km`) |
| 8 | **Establecimientos inactivos** | **Implementado y probado** | `normalize_renipress_operational_status()` + `Establishment.clean()` impide `is_publicly_visible=True` si `!= ACTIVO` | Falta `CheckConstraint` en BD para proteger frente a `QuerySet.update()` |
| 9 | **Direcciones incompletas** | **No implementado** | Solo `_collapse_spaces(self.DIRECCION)`; sin advertencias | En `30-11-2026` existen `4` direcciones activas vacías/placeholder (`S/N`, `-`, etc.) y `1,685` con `<8` caracteres sin `ValidationIssue` |
| 10 | **Coordenadas sin evidencia suficiente de procedencia** | **Implementado y probado (parcial)** | `GeographicLocation.evidence` es FK `NOT NULL` (`PROTECT`); `promotion.py` exige `Evidence` + `Review` | `GeographicLocation.clean()` no exige `corroboration_source` + `last_verified_at` cuando se asigna `VERIFICADA_MANUALMENTE` |

Confirmado por inspección del código: **no se utilizan centroides distritales** como coordenadas en ningún módulo y **ninguna coordenada original se marca automáticamente como verificada ni mapeable** en el pipeline ni en la promoción (`is_mappable=False`, `geo_verified=False`).

---

## 7. Estado de la revisión y publicación

Cadena verificada:
`IngestionRun → Evidence → ValidationIssue → Review (action=APROBAR) → StagingPromotionService → Establishment / Address / GeographicLocation (Capa 2, NO publicado) + AuditEvent`

### Controles confirmados en [promotion.py](../../backend/apps/ingestion/promotion.py)
- Exige `Review` humana persistida (`reviewer_user != None`, `action=APROBAR`, `rationale` no vacío, sin `RECHAZAR` posterior).
- Transacción atómica (`@transaction.atomic`), idempotencia (`UNCHANGED`), protección de campos curados (`validated_lat`, `validated_lon`, `confidence_state`, `is_mappable`, `last_verified_at`, `Establishment.name`/`operational_status`/`editorial_status`/`is_publicly_visible`), apertura de `CURATED_FIELD_CONFLICT`, reversibilidad auditable (`revert_promotion`) sin borrar `Evidence` ni historial, y emisión obligatoria de `AuditEvent`.
- Garantiza `is_publicly_visible=False`, `is_mappable=False` y `editorial_status in {VALIDADO_TECNICAMENTE, EN_REVISION_MANUAL}`.

### Rutas de elusión y brechas detectadas (hallazgos críticos para F4)
1. **Bypass directo en Django Admin (`ALTA`):** [backend/apps/establishments/admin.py](../../backend/apps/establishments/admin.py) registra `Establishment`, `GeographicLocation`, `Address` y `AdministrativeArea` con `admin.site.register(...)` por defecto (sin `StrictlyReadOnlyGovernanceAdmin` ni formulario controlado). Cualquier usuario `staff` con permiso de cambio puede marcar `editorial_status=PUBLICADO`, `is_publicly_visible=True`, `confidence_state=VERIFICADA_MANUALMENTE` e `is_mappable=True` **sin crear un `Review`, sin justificación ni `supporting_source_url`, y sin emitir un `AuditEvent`**. Lo mismo ocurre en [backend/apps/validation/admin.py](../../backend/apps/validation/admin.py), donde `Review` y `ValidationIssue` son editables/borrables en Admin.
2. **Ausencia de servicio editorial Capa 2 → Capa 3 (`ALTA`):** No existe aún un servicio controlado de verificación geográfica (`CORREGIR_COORDENADA` / `OCULTAR_PIN` / `VERIFICADA_MANUALMENTE`) ni de publicación editorial (`APROBACION_LOTE` → `PUBLICADO`, `is_publicly_visible=True`). Hoy solo existe el salto Capa 1 → Capa 2.
3. **Bypass ORM (`QuerySet.update()` / `bulk_update()`) (`MEDIA`):** Las guardas de `Establishment.clean()` y `GeographicLocation.clean()` no tienen respaldo de `CheckConstraint` en PostgreSQL.
4. **Permisividad en `DECLARADA_EN_PERU` (`MEDIA`):** `GeographicLocation.clean()` admite `is_mappable=True` en estado `DECLARADA_EN_PERU` solo con `raw_norte_lat`/`raw_este_lon` presentes, sin verificar que las coordenadas estén dentro de Perú, sin `(0,0)` y sin exigir `corroboration_source` en `VERIFICADA_MANUALMENTE`.

---

## 8. Auditoría de API y seguridad

Inspección directa de [backend/config/urls.py](../../backend/config/urls.py), [backend/config/settings/base.py](../../backend/config/settings/base.py) y todo `backend/apps/`:

- **Catálogo público deshabilitado (confirmado):** Únicamente existen `admin/` y `GET /api/v1/health/` (`AllowAny`, devuelve `{"service": "sanvia-backend", "phase": "F3", "status": "ok", "public_catalog_enabled": false}`).
- **Configuración DRF vigente:** `JSONRenderer`/`JSONParser`, `DEFAULT_PERMISSION_CLASSES = [IsAdminUser]`, `PageNumberPagination` (`PAGE_SIZE = 20`), `UNAUTHENTICATED_USER = None`.
- **Componentes API existentes:** `0` Serializers, `0` ViewSets, `0` FilterBackends, `0` Throttle classes (`API_OR_GIS_HITS=[]`).
- **Controles obligatorios antes de exponer cualquier API de consulta de solo lectura (`/api/v1/establishments*`):**
  1. **Enumeración y abuso de consultas:** Configurar DRF *throttling* (`AnonRateThrottle` / `ScopedRateThrottle`, p. ej. `60 req/min` + proxy rate limit), tope estricto `page_size <= 100` y `limit <= 2000` en `/locations`, y rechazo `400` (`RFC 7807`) ante parámetros fuera de rango.
  2. **Consultas geográficas costosas:** Validar `bbox` estrictamente dentro de los límites de Perú, limitar tamaño de resultado, exigir índice `GiST` real en `geom_point`, usar `select_related`/`only()` en el endpoint GeoJSON y evitar `ST_Distance` sin prefiltro espacial (`&&` / `ST_DWithin`).
  3. **Exposición de metadatos internos y auditoría:** Serializadores de lista blanca estricta que excluyan `reviewer_user_id`, `Review`, `AuditEvent`, `ValidationIssue`, `raw_payload_json`, `primary_evidence_id`, `phone_raw` cuando `phone_is_placeholder=True`, y `raw_norte_lat`/`raw_este_lon` cuando `is_mappable=False`.
  4. **Filtrado insuficiente de registros no publicados:** Encapsular un `QuerySet`/manager obligatorio (`Establishment.objects.public_catalog()`) que filtre incondicionalmente `is_publicly_visible=True`, `operational_status=ACTIVO` y `editorial_status=PUBLICADO` (y en `/locations` además `is_mappable=True` sobre ubicación vigente), cubierto por pruebas de regresión de autorización/filtrado.
  5. **Seguridad HTTP:** Mantener `/admin/` aislado y nunca enlazado desde la API/frontend, `CORS` cerrado en producción (mismo dominio vía proxy inverso según [ux-ui-and-api-contracts.md](../architecture/ux-ui-and-api-contracts.md) §5) y pruebas dedicadas de autorización (`403`/`405` en escrituras anónimas, `404` en registros no publicados o inactivos).

---

## 9. Evaluación OSS-first

Revisión de componentes aprobados en `F1`/`F2` frente a lo ya instalado en `.venv` ([backend/requirements.lock](../../backend/requirements.lock), `25` paquetes exactos):

| Necesidad F4 | Componente OSS | Estado actual | Licencia | Clasificación |
| :--- | :--- | :--- | :--- | :--- |
| API REST solo lectura, paginación, throttling y serialización | `Django 6.1.4` + `DRF 3.18.3` | **Ya instalado** (`requirements.lock`) | `BSD-3-Clause` | `[INTEGRACIÓN_OSS]` |
| Motor espacial (`ST_Contains`, `bbox`, `GiST`) y búsqueda (`FTS spanish`, `unaccent`, `pg_trgm`) | `PostgreSQL 17` + `PostGIS 3.5` + `psycopg[binary] 3.3.9` (CI) | **Validado en CI** | `PostgreSQL` / `GPL-2.0` (servidor) / `LGPL-3.0` (driver) | `[INTEGRACIÓN_OSS]` |
| Validación de esquemas y parámetros | `Pydantic 2.14.4` | **Ya instalado** | `MIT` | `[INTEGRACIÓN_OSS]` |
| Pruebas automatizadas | `pytest 9.2.0` + `pytest-django 4.14.0` | **Ya instalado** | `MIT` / `BSD-3-Clause` | `[INTEGRACIÓN_OSS]` |
| Endurecimiento de Django Admin para `Establishment`/`GeographicLocation`/`Review` | `StrictlyReadOnlyGovernanceAdmin` + `ModelAdmin` controlado | **Ya existe parcialmente en `apps/audit/admin.py`** | `Apache-2.0` (propio) | `[REFACTOR_FIX]` |
| Reglas de dominio: flujo editorial Capa 2 → Capa 3, `distance_to_declared_dept_km`, precisión/clústeres/direcciones y sincronización `geom_point` | Módulos Python/Django + SQL propios | **Faltante** | `Apache-2.0` (propio) | `[DESARROLLO_PROPIO_JUSTIFICADO]` |
| QA geográfico offline y curaduría de `264` IPRESS públicas sin coordenadas | `QGIS` (herramienta de escritorio independiente) | **No instalado (externo offline)** | `GPL-2.0` (no vincula código) | `[INTEGRACIÓN_OSS]` |
| Renderizado cartográfico futuro (bloque frontend posterior) | `MapLibre GL JS` + `PMTiles` + `@protomaps/basemaps` (`ADR-10`) | **No instalado** (diferido a fase frontend/mapa) | `BSD-3-Clause` (datos OSM `ODbL 1.0`) | `[ADAPTACIÓN_OSS]` |
| Filtros API declarativos (evaluar si DRF + QuerySet manual basta) | `django-filter` *(no instalado ni autorizado aún)* | **No instalado** | `BSD-3-Clause` | Evaluar; evitable en MVP con validadores DRF/Pydantic sin sumar dependencias |

**Decisiones conservadas:** No se propone `Leaflet` (contingencia solo si falla WebGL según `ADR-10` §11), ni geocodificadores externos (`Nominatim`, `Photon`), ni servicios comerciales (`Google Maps`, `Mapbox`, `MapTiler`), ni instalación de dependencias nuevas en este bloque.

---

## 10. Matriz de fuentes, licencias y cartografía

Separación explícita de las cinco capas legales/operativas:

| Recurso / Capa | Tipo | Licencia del software | Licencia de datos / mapa | Condiciones de alojamiento / servicio externo | Estado para F4 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Código SANVIA** | Software | `Apache-2.0` ([LICENSE](../../LICENSE)) | N/A | GitHub público | **APROBADO** |
| **`SRC-01` RENIPRESS (SUSALUD / PNDA)** | Datos IPRESS | N/A | **`ODC-By 1.0`** *(atribución obligatoria a SUSALUD/PNDA; excluir `IMAGEN_1..3`)* | Conservación en BD/staging fuera de Git (`backend/var/`) | **APROBADO (datos en staging, `0` publicados)** |
| **IGN `DISTRITOS_LIMITES.zip` (PNDA)** | Polígonos territoriales | N/A | **`ODC-By 1.0` declarada en ficha PNDA** *(pendiente verificación actual y archivo interno)* | No redistribuir copia bruta en Git; carga controlada en `AdministrativeArea` | **BLOQUEADO POR COMPUERTA DE AUTORIZACIÓN** |
| **Base cartográfica `peru.pmtiles` (OSM / Protomaps)** | Mapa base estático | `MapLibre GL JS` + `PMTiles` + `@protomaps/basemaps` (`BSD-3-Clause`) | **OSM `ODbL 1.0`** *(atribución visible `© OpenStreetMap contributors`; sin mezclar con RENIPRESS `ODC-By`)* | Archivo estático compacto **`<25 MiB`** en `Cloudflare Pages` (`HTTP Range`, Paquete 1 US\$0) + vista Lista obligatoria; **prohibido `tile.openstreetmap.org` y `nominatim.openstreetmap.org`** | **APROBADO EN ADR-10 (sin generar ni desplegar aún)** |
| **`QGIS` + `PostGIS`** | Herramientas SIG | `GPL-2.0` (herramienta de escritorio / servidor BD independiente) | N/A | Uso offline local (`QGIS`) y servidor PostgreSQL/Neon (`PostGIS`) sin afectar `Apache-2.0` | **APROBADO** |
| **`GEOMINSA`, `GEOIDEP`/`GeoPerú`, `REUNIS`, `DIGEMID`, `IMAGEN_1..3`** | Fuentes excluidas | N/A | **`NO VERIFICADA` / Derechos reservados** | Prohibida su extracción, copia o integración | **EXCLUIDAS** |

### Evaluación del snapshot local de RENIPRESS (`SRC-01`, recálculo offline `2026-12-09`)

- **Archivo verificado localmente (sin nueva descarga):** `backend/var/staging_artifacts/SRC-01/0ebc091815f7926f_RENIPRESS_30-11-2026.csv` (`20,025,579` bytes, `SHA-256: 0ebc091815f7926f8cc3439d5cd8375a7dd5733ccbe9a0cb74f916288eb9d8be`, excluido de Git: `git check-ignore = True`).
- **Advertencia de frescura:** Corresponde al corte histórico del **`30-11-2026`**; no representa garantía de cobertura ni cambios posteriores en PNDA.
- **Métricas recalculadas directamente sobre el CSV local (`31` columnas, `6` de imágenes excluidas por el conector):**
  - Total: `36,388` filas (`20` sin `NOMBRE`, `0` `COD_IPRESS` duplicados; longitudes máximas: `NOMBRE=124`, `CLASIFICACION=257`, `DIRECCION=149`).
  - `ACTIVO`: **`27,101`** (`9,780` públicas bajo `RENIPRESS_PUBLIC_INSTITUTIONS`, `17,086` privadas, `235` `OTRO`/no mapeadas) en `1,891` `UBIGEO`s distintos; inactivas (`CIERRE TEMPORAL`/`BAJA*`): `9,287`.
  - Calidad espacial sobre `27,101` `ACTIVO`: **`6,967` (`25.71%`) sin coordenadas** (`264` en el conjunto ampliado `RENIPRESS_PUBLIC_INSTITUTIONS`, frente a `193` del subconjunto estricto MINSA/GORE/EsSalud/Sanidad medido en F1), `1` en `(0,0)`, `3` fuera de Perú (`0` candidatas de ejes invertidos), `13` con precisión `<=2` decimales.
  - Clústeres sobre `ACTIVO` en bbox Perú: por coincidencia textual exacta (como implementa hoy `renipress.py`) **`480` clústeres / `2,109` registros** (`103` multi-UBIGEO / `914` registros; `124` mismo-UBIGEO `>=3` / `689` registros); redondeando a `6` decimales **`483` clústeres / `2,123` registros** (`104` multi-UBIGEO / `918` registros; `127` mismo-UBIGEO `>=3` / `701` registros).
  - Direcciones y teléfonos sobre `ACTIVO`: `4` direcciones vacías/placeholder (`S/N`, `-`, etc.), `1,685` direcciones cortas (`<8` caracteres), `794` teléfonos placeholder.
- **Estado de procesamiento en bases SQLite locales (`backend/var/staging_src01_verified.sqlite3`, solo lectura):**
  - En staging (`Evidence`): `36,368` (`13,845` `ValidationIssue`s).
  - Revisados (`Review`): **`0`**.
  - Promovidos a Capa 2 (`Establishment` / `GeographicLocation`): **`0`**.
  - Publicados (`is_publicly_visible = True`): **`0`**.

---

## 11. Estado de la compuerta IGN (`DISTRITOS_LIMITES.zip`)

- **Estado local confirmado:** `IGN_LOCAL_FILES=[]` — **NO descargado, NO procesado ni redistribuido** en cumplimiento estricto de las restricciones del bloque.
- **Fuente oficial documentada ([geospatial-research.md](../research/geospatial-research.md) §4, [f2-design-report.md](../architecture/f2-design-report.md) §4.2):**
  - **Entidad:** Instituto Geográfico Nacional (IGN) vía Plataforma Nacional de Datos Abiertos (PNDA).
  - **Dataset ID:** `6c5c52fd-047d-4ba7-9ac7-3865860118c2` (`limites-departamentales`).
  - **URL oficial:** `https://www.datosabiertos.gob.pe/dataset/limites-departamentales`.
  - **Recursos declarados:** `DEPARTAMENTOS_LIMITES.zip` y `DISTRITOS_LIMITES.zip`.
  - **Versión y licencia documentadas en F1 (`2026-12-02`):** última modificación `2023-08-01`; licencia `ODC-By 1.0` (atribución obligatoria a IGN/PNDA).
- **Condiciones todavía desconocidas / no verificadas (pendientes de descarga autorizada):**
  1. Vigencia actual de la licencia `ODC-By 1.0` y del recurso en PNDA en la fecha de descarga real.
  2. Estructura interna exacta del ZIP (archivos `.shp`/`.dbf`/`.shx`/`.prj`/`.cpg`) y hash `SHA-256`.
  3. CRS real declarado en `.prj` (`EPSG:4326` vs. UTM) y escala/resolución oficial.
  4. Nombre exacto y formato del campo `UBIGEO` de `6` dígitos.
  5. Validez geométrica (`ST_IsValid`) y topología de multipolígonos.
  6. Cobertura real frente a los **`1,891` UBIGEOs `2026`** de RENIPRESS (distritos creados por ley entre agosto de `2023` y `2026`).
- **Validaciones requeridas cuando se autorice:** auditoría reproducible de los `9` criterios definidos en [f2-design-report.md](../architecture/f2-design-report.md) §4.2 en un directorio local fuera de Git, sin comprometer copias brutas al repositorio. Mientras tanto, la estrategia de respaldo determinista permite avanzar en controles de dominio y API dejando las ubicaciones sin corroboración poligonal en `DECLARADA_EN_PERU` (nunca `COINCIDENTE_CON_DISTRITO`).

---

## 12. Riesgos técnicos y legales

1. **Bypass de publicación/curaduría en Django Admin (`ALTA`):** Un administrador puede modificar `Establishment` o `GeographicLocation` sin `Review` ni `AuditEvent`.
2. **Desalineación ORM vs. PostGIS (`ALTA`):** `geom_point` no se puebla automáticamente, lo que impediría consultas `bbox` con índice `GiST` hasta implementar sincronización controlada.
3. **Coordenadas erróneas no detectadas sin IGN (`ALTA`):** Las ~`20` IPRESS activas desviadas `>500 km` de su departamento declarado y las `13` con precisión `<=2` decimales no son detectadas todavía por el motor automático actual.
4. **Riesgo de contaminación `ODbL` (`MEDIA`):** Cualquier intento futuro de geocodificar faltantes con OSM contaminaría el padrón RENIPRESS (`ODC-By`); debe mantenerse prohibición estricta.
5. **Brecha de cobertura urbana y datos obsoletos (`MEDIA`):** `25.71%` de IPRESS activas sin coordenadas (hasta `45.3%` en Callao y `39.4%` en Lima) y corte local con fecha `30-11-2026`; nunca debe prometerse cobertura nacional completa ni frescura en tiempo real.
6. **Abuso/scraping y consultas espaciales costosas en API futura (`MEDIA`):** DRF carece aún de *throttling*, límites de área `bbox` y serializadores de lista blanca.
7. **Mantenimiento heredado no bloqueante (`BAJA`):** Advertencia de deprecación de Node.js 20 en `actions/checkout@v4` y `actions/setup-python@v5` en CI, y provisión SQL `REVOKE` de rol DBA reservada a F9.

---

## 13. Pruebas ejecutadas y resultados

Ejecutadas el `2026-12-09` en entorno local Windows (`Python 3.13.3`, `.venv`, `Django 6.1.4`, `DRF 3.18.3`, `pytest 9.2.0`, sin alterar datos ni archivos del repositorio):

| Comando / Categoría | Clasificación | Resultado real |
| :--- | :--- | :--- |
| `manage.py check` (`config.settings.test`) | **Ejecutada y aprobada** | `exit 0` — `System check identified no issues (0 silenced)` |
| `manage.py makemigrations --check --dry-run` | **Ejecutada y aprobada** | `exit 0` — `No changes detected` (`8` migraciones coherentes) |
| `pip check` + revisión `backend/requirements.lock` | **Ejecutada y aprobada** | `exit 0` — `No broken requirements found` (`25` paquetes fijados) |
| `pytest -v` (unit `4`, models `7`, connectors `13`, idempotency `17`, audit `6`) | **Ejecutada y aprobada (SQLite no espacial)** | `exit 0` — **`47 passed, 0 failed`** (`2.12s`, `0 warnings`) |
| `test_postgis_integration.py` (`4` pruebas `@pytest.mark.postgis`) | **Omitida — pendiente de entorno local** *(verificada en CI)* | `4 skipped` en Windows local (`SANVIA_POSTGIS_DATABASE_URL` no definida; **NO simuladas en SQLite**; aprobadas en CI runs `48087729279`, `48377341003` y `48410465283`) |
| `test_live_renipress_*` y `test_live_gobpe_*` (`2` pruebas `@pytest.mark.live_source`) | **Omitida (opt-in red externa)** | `2 skipped` por política de no ejecutar conectores reales sin autorización |
| Pruebas de API de directorio, throttling, permisos de lectura pública, publicación Capa 2 → Capa 3 y `ST_Contains` IGN | **No disponible todavía** | No existen aún (F4 no iniciada) |
| Pruebas fallidas | **Ninguna** | `0 failed` |

---

## 14. Brechas identificadas

1. **Gobernanza y flujo editorial (P0):** Endurecer `EstablishmentAdmin`, `GeographicLocationAdmin`, `AddressAdmin`, `ValidationIssueAdmin` y `ReviewAdmin` para impedir modificaciones sin `Review` ni `AuditEvent`; crear servicio auditado de curaduría geográfica y publicación Capa 2 → Capa 3; exigir `reviewer_user` en `Review.clean()` y `corroboration_source`/`last_verified_at` para `VERIFICADA_MANUALMENTE`.
2. **Integridad espacial en BD y ORM (P0):** Sincronizar `GeographicLocation.geom_point` en PostgreSQL/PostGIS (trigger SQL o servicio en transacción); añadir `CheckConstraint` en BD para `is_publicly_visible` e `is_mappable`; añadir índices B-tree/parciales de directorio y mecanismo explícito de ubicación vigente.
3. **Motor determinista de calidad geográfica (P1):** Redondeo 5–6 dec. y `cluster_id` en detección de clústeres, detección de precisión `<=2` dec., código `SUSPECTED_LAT_LON_SWAP`, cálculo de `distance_to_declared_dept_km` (`>500 km`), regla de rechazo de lote `>5%` fuera de Perú y advertencias para direcciones vacías/placeholder o cortas.
4. **Compuerta territorial IGN (P1):** Descarga e inspección autorizada de `DISTRITOS_LIMITES.zip` (9 criterios) para habilitar `ST_Contains` y promoción a `COINCIDENTE_CON_DISTRITO`.
5. **Re-staging bajo esquema post-`F3-06` (P1):** La BD SQLite local histórica de F3-03 carece de `factual_metadata_json`; cualquier promoción controlada de RENIPRESS en F4 deberá partir de una carga en esquema vigente (`0002` aplicada).
6. **API de lectura pública y seguridad (P1, fase posterior de F4):** Serializadores de lista blanca, queryset obligatorio `public_catalog()`, validación estricta de `bbox`/`q`/`ubigeo`, *throttling* DRF, formato `RFC 7807` y pruebas de autorización/no fuga.

---

## 15. Decisiones pendientes del propietario

Antes de autorizar el inicio de implementación de F4, se requiere decisión expresa del propietario sobre:

1. **Autorización de inicio de F4 y alcance de `F4-02`:** Confirmar si autoriza abrir el primer bloque de implementación de F4 centrado en **endurecimiento del dominio geográfico, flujo editorial/revisión y motor de calidad** (manteniendo aún deshabilitada la API pública).
2. **Compuerta IGN (`DISTRITOS_LIMITES.zip`):** Decidir si autoriza desde ahora la descarga controlada fuera de Git y auditoría técnica de los 9 criterios sobre `DISTRITOS_LIMITES.zip` (`ODC-By 1.0`, PNDA), o si prefiere ejecutar `F4-02` con respaldo determinista (`DECLARADA_EN_PERU` + bounding box departamental) y evaluar IGN en `F4-03`.
3. **Política de mapeabilidad para `DECLARADA_EN_PERU`:** Confirmar si en la futura API pública los registros `DECLARADA_EN_PERU` (únicos, fuera de clústeres y dentro de bounding box/distrito) podrán ser `is_mappable = True` con etiqueta explícita *"Coordenada oficial sin corroborar"* (como prevé [ux-ui-and-api-contracts.md](../architecture/ux-ui-and-api-contracts.md) §2.4) o si únicamente se mostrarán pines con `COINCIDENTE_CON_DISTRITO` / `VERIFICADA_MANUALMENTE`.
4. **Actualización de snapshot RENIPRESS:** Decidir si para pruebas de promoción en F4 se reutiliza offline el archivo ya conservado (`RENIPRESS_30-11-2026.csv`) o se autoriza una nueva descarga controlada en vivo desde PNDA.

---

## 16. Criterios de aceptación propuestos para F4

Para poder cerrar F4 en el futuro se proponen los siguientes criterios verificables:

1. **Cero bypass editorial:** Ningún cambio en `editorial_status`, `is_publicly_visible`, `validated_lat`/`validated_lon`, `confidence_state` o `is_mappable` puede ejecutarse desde servicios ni Django Admin sin `Review` humana (responsable + justificación) y `AuditEvent` append-only.
2. **Integridad en base de datos:** `CheckConstraint` en PostgreSQL y `geom_point` sincronizado con índice `GiST` verificados en CI PostgreSQL 17 + PostGIS 3.5.
3. **Cobertura completa de los 10 controles de calidad geográfica:** Todos los controles de la Sección 6 implementados y cubiertos por pruebas unitarias y de integración (con validación poligonal IGN si fue autorizada, o con estado explícito `DECLARADA_EN_PERU` sin auto-corroboración si siguió diferida).
4. **Separación estricta staging → Capa 2 → publicación:** Ningún registro inactivo, no publicado o con estado geográfico dudoso/clúster aparece en `/api/v1/establishments*` ni en `/api/v1/establishments/locations`.
5. **Contratos API v1 verificados y seguros:** Búsqueda por nombre (`FTS spanish` + `unaccent` + `pg_trgm`), filtros `UBIGEO`/sector/categoría, ficha con procedencia/confianza/última verificación, endpoint GeoJSON con `unmapped_matching_count`, *throttling* activo, cero exposición de metadatos internos/auditoría/placeholders y pruebas de seguridad/autorización aprobadas en CI PostGIS.
6. **Alternativa de lista y transparencia cartográfica:** Diseño/contrato listo para vista Lista accesible independiente del mapa, atribución `ODC-By` y `ODbL`, y prohibición verificada de centroides distritales y de `tile.openstreetmap.org`/`nominatim.openstreetmap.org`.

---

## 17. Recomendación del siguiente bloque

- **Bloque recomendado:** **`F4-02 — Endurecimiento del dominio geográfico, flujo auditado de revisión/publicación y motor determinista de calidad espacial`** *(requiere autorización expresa del propietario antes de iniciar)*.
- **Alcance acotado sugerido para `F4-02`:**
  1. Cerrar los bypass de [establishments/admin.py](../../backend/apps/establishments/admin.py) y [validation/admin.py](../../backend/apps/validation/admin.py) y crear el servicio auditado de curaduría geográfica y publicación controlada Capa 2 → Capa 3.
  2. Añadir migración aditiva con índices de directorio, `CheckConstraint`s, indicador de ubicación vigente y sincronización PostGIS de `geom_point` validada en CI.
  3. Completar los controles de calidad faltantes (redondeo clústeres + `cluster_id`, `distance_to_declared_dept_km`, precisión `<=2` dec., `SUSPECTED_LAT_LON_SWAP`, regla `>5%` bbox y direcciones incompletas).
  4. Mantener todavía `public_catalog_enabled: False` hasta que `F4-03` implemente y pruebe los endpoints de solo lectura `/api/v1/establishments*` con throttling y lista blanca de campos (y, si el propietario lo autoriza, ejecutar la auditoría de 9 puntos sobre `DISTRITOS_LIMITES.zip` del IGN en un sub-bloque dedicado).

---

## 18. Addendum — Implementación del bloque `F4-02` (`2026-12-09`)

- **Rama local:** `feat/f4-02-geospatial-hardening` (creada desde `main` @ `6df66b1f08dfb0fd42a411fb04e7df8e1a023b92`, sin `push`, sin PR y sin modificar `main`).
- **Estado de `F4-02`:** **`IMPLEMENTADO, PENDIENTE DE VALIDACIÓN`** *(validación local completa aprobada; falta la ejecución en CI PostgreSQL 17 + PostGIS 3.5 tras autorización de publicación de rama y PR)*.
- **Decisiones del propietario aplicadas estrictamente:**
  1. **IGN diferido a `F4-03`:** cero descargas de `DISTRITOS_LIMITES.zip` y cero `ST_Contains` dependiente de IGN.
  2. **`DECLARADA_EN_PERU` no mapeable:** `GeographicLocation.NON_MAPPABLE_STATES`, `GeographicLocation.clean()`, `ck_geo_mappable_requires_corroborated_state` y el trigger PostGIS `trg_geo_location_sync_geom_point` bloquean cualquier intento de marcar `DECLARADA_EN_PERU` como `is_mappable=True` o poblar `geom_point`.
  3. **RENIPRESS histórico intacto:** cero descargas nuevas; snapshot local `0ebc091815f7926f_RENIPRESS_30-11-2026.csv` intacto y excluido de Git.
  4. **Catálogo público deshabilitado:** `SANVIA_PUBLIC_CATALOG_ENABLED = False` en [settings/base.py](../../backend/config/settings/base.py) y [urls.py](../../backend/config/urls.py); `publish_establishment()` bloqueado con `PublicationDisabledError`.

### Resolución verificada de hallazgos de `F4-01`

| Hallazgo `F4-01` | Resolución implementada en `F4-02` | Evidencia y pruebas |
| :--- | :--- | :--- |
| **1. Bypass en Django Admin** | `StrictlyReadOnlyGovernanceAdmin` ampliado (`inlines=()`, `save_related` → `PermissionDenied`) y aplicado a las `6` clases de [establishments/admin.py](../../backend/apps/establishments/admin.py) y a `ValidationIssueAdmin`/`ReviewAdmin` en [validation/admin.py](../../backend/apps/validation/admin.py); conservada lectura bajo `view_*` | [test_f4_admin_bypass_hardening.py](../../backend/tests/audit/test_f4_admin_bypass_hardening.py) (`9` pruebas aprobadas) |
| **2. Falta flujo editorial Capa 2 → Capa 3** | Implementado `EstablishmentEditorialService` en [establishments/editorial.py](../../backend/apps/establishments/editorial.py): `verify_location_manually`, `hide_location_pin`, `authorize_for_publication` (`APROBACION_LOTE`, `is_publicly_visible=False`), `publish_establishment` (bloqueado por `SANVIA_PUBLIC_CATALOG_ENABLED=False`), `revert_editorial_action` no destructiva y `describe_lifecycle_stage` | [test_f4_editorial_service.py](../../backend/tests/pipeline/test_f4_editorial_service.py) (`4` pruebas aprobadas: atomicidad, idempotencia, revisión obsoleta/rechazada, reversión y `CheckConstraint` DB) |
| **3. Sincronización `geom_point` PostGIS y restricciones DB** | Migración aditiva [0003_geographic_hardening_constraints_and_indexes.py](../../backend/apps/establishments/migrations/0003_geographic_hardening_constraints_and_indexes.py) (`is_current`, `6` índices, `7` constraints DB); trigger único `trg_geo_location_sync_geom_point` (SRID `4326`, `ST_MakePoint(lon, lat)`, limpieza automática a `NULL`), constraints `chk_geo_geom_point_*` e índice parcial `idx_geo_location_mappable_current_gist` en [postgis_extensions.sql](../../backend/apps/establishments/postgis_extensions.sql) | [test_postgis_integration.py](../../backend/tests/integration_postgis/test_postgis_integration.py) (`5` pruebas `@pytest.mark.postgis` listas para validación real en CI PostgreSQL 17 + PostGIS 3.5) |
| **4. Motor determinista de calidad geográfica** | Nuevo módulo [validation/geo_quality.py](../../backend/apps/validation/geo_quality.py) integrado en [schemas.py](../../backend/apps/validation/schemas.py) y [renipress.py](../../backend/apps/ingestion/connectors/renipress.py): precisión `<=2` dec., redondeo 6 dec. + `cluster_id` determinista sin mutar `raw_*`, `SUSPECTED_LAT_LON_SWAP`, distancia `>500 km` por bbox departamental (`0` falsos positivos en `27,101` activos offline), direcciones incompletas y regla de lote `>5%` fuera de Perú | [test_f4_geo_quality_engine.py](../../backend/tests/unit/test_f4_geo_quality_engine.py) (`3` pruebas aprobadas) + regresión F3 intacta |

- **Pruebas locales ejecutadas tras `F4-02`:** `manage.py check` (`0` issues), `makemigrations --check --dry-run` (`No changes detected`), `pip check` (`0` errores, `0` dependencias nuevas) y `pytest` (**`63 passed, 0 failed, 7 skipped, 0 warnings`** — `5` `@pytest.mark.postgis` pendientes de CI real + `2` `@pytest.mark.live_source` opt-in).
- **Reservado a `F4-03`:** (1) validación en CI PostgreSQL 17 + PostGIS 3.5 de la rama `feat/f4-02-geospatial-hardening` al autorizarse su push/PR, (2) compuerta IGN (`DISTRITOS_LIMITES.zip` + auditoría de 9 puntos + `ST_Contains`), y (3) diseño/implementación controlada de la API de solo lectura `/api/v1/establishments*` con *throttling* y lista blanca de campos.

---

## 19. Addendum — Integración PR `#3` y Auditoría `F4-02-CIERRE` (`2026-12-10`)

*(Conservando la cronología del corte `2026-12-09` de la Sección 18)*:

- **Integración verificada en `origin/main`:** [PR `#3`](https://github.com/Blueisazul/salud-publica-platform/pull/3) (`feat/f4-02-geospatial-hardening` → `main`) fue fusionado el `2026-12-10T14:58:13Z` mediante el merge commit `294772a3ef8cd4afb240fc1e4b1d6f588ed3528c` (head `88582b1be414809417d20e22f89ec50932e00b55`, `4` commits, `23` archivos).
- **Ejecuciones CI PostgreSQL 17 + PostGIS 3.5 verificadas vía API de GitHub:**
  - Pre-merge (`pull_request` sobre `88582b1`): Run [`48568001696`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48568001696) / Job `149227985178`, `completed / success` (`47 s`, `15/15` pasos `success`).
  - Post-merge (`push` en `main` sobre `294772a`): Run [`48574327731`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731) / Job [`149250619690`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731/job/149250619690), `completed / success` (`50 s`, `15/15` pasos `success`).
- **Estado de cierre formal (`F4-02-CIERRE`):** **`PARCIAL`** — ver informe detallado [F4-02-CIERRE-AUDIT.md](./F4-02-CIERRE-AUDIT.md). Aunque la integración en `main`, la ejecución local reproducible (`63 passed, 0 failed, 7 skipped`) y los `15/15` pasos CI en `success` están confirmados, los logs brutos del Job `149250619690` devolvieron `HTTP 403 Forbidden` sin sesión autenticada, por lo que la verificación línea-a-línea de las `5` pruebas `@pytest.mark.postgis` y del stdout de migraciones permanece pendiente.
- **Condición de continuidad:** **`F4-03` NO está desbloqueado** hasta completar la verificación de logs brutos y el cierre formal de `F4-02`. Permanecen vigentes `SANVIA_PUBLIC_CATALOG_ENABLED = False`, `DECLARADA_EN_PERU` no mapeable y la compuerta de autorización IGN.

---

# Changelog — SANVIA

Este archivo registra cronológicamente los hitos relevantes del proyecto siguiendo [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). **Los hitos de F0–F2 bajo `[Unreleased]` corresponden a auditoría, investigación, gobernanza y arquitectura aprobada (`F0` `COMPLETADA Y RESPALDADA`, `F1` `CERRADA FORMALMENTE` con veredicto `VIABLE CON CONDICIONES`, `F2` `CERRADA FORMALMENTE` con `ADR-01`–`ADR-11` aprobados); F3 quedó `COMPLETADA Y VERIFICADA` (`2026-12-09`, [PR `#1`](https://github.com/Blueisazul/salud-publica-platform/pull/1) `da8ad25`, [PR `#2`](https://github.com/Blueisazul/salud-publica-platform/pull/2) `6df66b1`, CI `48377341003`); y F4 se encuentra `EN CURSO — PARCIAL` (`2026-12-10`: `F4-01` `COMPLETADO Y VERIFICADO`; `F4-02` integrado en `origin/main` vía [PR `#3`](https://github.com/Blueisazul/salud-publica-platform/pull/3) `294772a` con CI `48568001696`/`48574327731` `15/15` pasos `success`, cierre formal `PARCIAL` por logs brutos `HTTP 403`; `F4-03` no desbloqueado). No existe producto público (`SANVIA_PUBLIC_CATALOG_ENABLED = False`), frontend ni servicios desplegados.**

## [Unreleased]

### Fase F4 — `F4-01`, integración de `F4-02` ([PR `#3`](https://github.com/Blueisazul/salud-publica-platform/pull/3)) y auditoría `F4-02-CIERRE` (`2026-12-09` / `2026-12-10`, F4 `EN CURSO — PARCIAL`, `F4-02-CIERRE` `PARCIAL`)
- **Added**
  - [docs/audits/F4-readiness-audit.md](./docs/audits/F4-readiness-audit.md): auditoría de preparación `F4-01` (`COMPLETADO Y VERIFICADO`) y addenda `F4-02` / `F4-02-CIERRE`.
  - [docs/audits/F4-02-CIERRE-AUDIT.md](./docs/audits/F4-02-CIERRE-AUDIT.md): auditoría post-merge de cierre de `F4-02` con inventario de pruebas, migraciones, skips, advertencia Node.js 20 y brecha verificada de logs crudos.
  - Endurecimiento geoespacial y editorial `F4-02` integrado en `origin/main` mediante [PR `#3`](https://github.com/Blueisazul/salud-publica-platform/pull/3) (`294772a3ef8cd4afb240fc1e4b1d6f588ed3528c`, head `88582b1be414809417d20e22f89ec50932e00b55`): `StrictlyReadOnlyGovernanceAdmin` en las `6` entidades de `establishments` y `ValidationIssue`/`Review`, `EstablishmentEditorialService` (Capa 2 → Capa 3 con `PublicationDisabledError` mientras `SANVIA_PUBLIC_CATALOG_ENABLED = False`), migración aditiva `establishments/0003_geographic_hardening_constraints_and_indexes`, trigger PostGIS `trg_geo_location_sync_geom_point` (`SRID 4326`, orden `(lon, lat)`, `DECLARADA_EN_PERU` no mapeable) y motor determinista `backend/apps/validation/geo_quality.py`.
- **Verified**
  - Fusión de [PR `#3`](https://github.com/Blueisazul/salud-publica-platform/pull/3) en `origin/main` (`294772a`, `4` commits, `23` archivos) y ejecución de `.github/workflows/backend-postgis-ci.yml` en `completed / success` (`15/15` pasos) en runs [`48568001696`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48568001696) (`pull_request`, `47 s`) y [`48574327731`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731) (`push` en `main`, `50 s`, Job `149250619690`).
  - Reproducción local sobre el árbol exacto de `294772a`: `manage.py check` (`0 issues`), `makemigrations --check --dry-run` (`No changes detected`) y `pytest` (`63 passed, 0 failed, 7 skipped`: `5` `@pytest.mark.postgis` + `2` `@pytest.mark.live_source`).
- **Changed**
  - [ROADMAP.md](./ROADMAP.md), [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md), [ARCHITECTURE.md](./ARCHITECTURE.md), [backend/README.md](./backend/README.md), [README.md](./README.md), [CHANGELOG.md](./CHANGELOG.md) y [docs/audits/F4-readiness-audit.md](./docs/audits/F4-readiness-audit.md): reconciliación documental local (sin `commit` ni `push`) eliminando referencias obsoletas (`F4 NO INICIADA`, `F4-02` sin PR/CI y conteo antiguo de `4` pruebas PostGIS) y conservando el estado prudente `PARCIAL` para `F4-02-CIERRE`.
- **Note**
  - El endpoint de descarga de logs brutos de Job `149250619690` devolvió `HTTP 403 Forbidden` sin autenticación GitHub; por lo tanto, `F4-02-CIERRE` permanece **`PARCIAL`** y **`F4-03` NO está desbloqueado** hasta verificar individualmente el stdout de Steps `6`–`11`. Catálogo público deshabilitado, sin publicación automática y compuerta IGN intacta.

### Fase F3 — Cierre documental post-merge de F3 (`2026-12-09`, [PR `#1`](https://github.com/Blueisazul/salud-publica-platform/pull/1) fusionado en `da8ad25`, F3 `COMPLETADA Y VERIFICADA`, F4 `NO INICIADA`)
- **Verified**
  - Fusión de [PR `#1`](https://github.com/Blueisazul/salud-publica-platform/pull/1) en `origin/main` mediante el merge commit [`da8ad25e626965386e5521b2ee28da53bd2fe7b5`](https://github.com/Blueisazul/salud-publica-platform/commit/da8ad25e626965386e5521b2ee28da53bd2fe7b5) (`2026-12-09T18:43:43Z`, `3` commits, `11` archivos).
  - Validación CI `pull_request` previa a la fusión en runs [`48323714442`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48323714442) (`412f1a6`) y [`48324617268`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48324617268) (`a227a47`, commit solo documental), y validación CI post-merge sobre `main` en run [`48377341003`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48377341003) (`job 148565569711`, `15/15` pasos `completed / success`), registrando la advertencia no bloqueante de deprecación de Node.js 20 en `actions/checkout@v4` y `actions/setup-python@v5`.
  - Controles verificados directamente vía API de GitHub: Ruleset `Protect main` (`29032373`, `enforcement: active`, `deletion`, `non_fast_forward`, `pull_request`, `required_status_checks` con `Django + PostgreSQL 17 + PostGIS 3.5 + FTS/unaccent/pg_trgm` [`integration_id: 15368`] y `strict_required_status_checks_policy: true`) y `Dependency Graph` (runs [`48104418944`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48104418944) y [`48372551096`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48372551096)).
  - Controles confirmados ON por el propietario mediante la interfaz de GitHub (no consultables por API pública sin autenticación admin): *Dependabot alerts*, *Dependabot security updates*, *Secret scanning*, *Secret scanning alerts* y *Push protection*.
- **Changed**
  - [docs/audits/F3-closure-audit-consolidated.md](./docs/audits/F3-closure-audit-consolidated.md), [ROADMAP.md](./ROADMAP.md), [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md), [ARCHITECTURE.md](./ARCHITECTURE.md), [README.md](./README.md), [SECURITY.md](./SECURITY.md), [backend/README.md](./backend/README.md), [CHANGELOG.md](./CHANGELOG.md), [docs/audits/F3-05-closure-audit.md](./docs/audits/F3-05-closure-audit.md), [docs/audits/F3-06-implementation-audit.md](./docs/audits/F3-06-implementation-audit.md), [CONTRIBUTING.md](./CONTRIBUTING.md) y [docs/decisions/decision-register.md](./docs/decisions/decision-register.md): reconciliación exclusivamente documental reflejando **F3 `COMPLETADA Y VERIFICADA`** y **F4 `NO INICIADA`**, conservando la cronología histórica y todos los riesgos/pendientes vigentes (Node.js 20 en Actions, provisión SQL `REVOKE` en F9, límites IGN en F4, ausencia de producto público y exclusión de OCR masivo/piloto antirrábico).
- **Note**
  - Cierre exclusivamente documental sin cambios de código, dependencias, workflows, ADRs ni licencias; sin commit ni push en este bloque. El cierre documental de F3 no autoriza por sí mismo la implementación de F4.

### Fase F3 — `F3-06-RESPALDO-CI` / `F3-06` / `F3-05`: Auditoría de cierre, promoción controlada, reprocesamiento factual `SRC-04`, endurecimiento Admin, frescura `DEC-14` y validación CI (`2026-12-08`, respaldado en `origin/main`; F3 continúa `PARCIAL`)
- **Added**
  - [docs/audits/F3-05-closure-audit.md](./docs/audits/F3-05-closure-audit.md) (commit `c9bbb345cd7c9bee93573505168a9225b3552fea`): auditoría integral `F3-05` que identificó los bloqueos resolubles previos al cierre de F3.
  - [backend/apps/ingestion/promotion.py](./backend/apps/ingestion/promotion.py) y [promote_staging_records.py](./backend/apps/ingestion/management/commands/promote_staging_records.py): servicio controlado `StagingPromotionService` (selección explícita de `Evidence.id`, `Review` humana obligatoria con `action=APROBAR` y `reviewer_user`, conciliación de 4 ramas protectora de campos curados `validated_*`/`validity_status`/`publication_status`, reversibilidad auditable no destructiva `revert_promotion`, trazabilidad `AuditEvent` y cero autopublicación).
  - [backend/apps/ingestion/freshness.py](./backend/apps/ingestion/freshness.py) y [check_source_freshness.py](./backend/apps/ingestion/management/commands/check_source_freshness.py): comprobación básica de frescura `SourceFreshnessChecker` conforme a `ADR-09` / `DEC-14` (`>40 días` sin nuevo `SHA-256` para `SRC-01`, diferenciando `FRESH`, `UNCHANGED_WITHIN_THRESHOLD`, `STALE`, `NEVER_FETCHED` y `LAST_RUN_FAILED`).
  - Migraciones aditivas y no destructivas: [establishments/0002_alter_establishmenttype_classification_and_more.py](./backend/apps/establishments/migrations/0002_alter_establishmenttype_classification_and_more.py) (`classification` 128→512, `facility_type` 128→255) e [ingestion/0002_evidence_factual_metadata_json.py](./backend/apps/ingestion/migrations/0002_evidence_factual_metadata_json.py) (`Evidence.factual_metadata_json` nullable).
  - Pruebas automatizadas: [test_promotion_service.py](./backend/tests/pipeline/test_promotion_service.py), [test_src04_factual_reprocessing.py](./backend/tests/pipeline/test_src04_factual_reprocessing.py), [test_admin_read_only_hardening.py](./backend/tests/audit/test_admin_read_only_hardening.py) y [test_freshness_dec14.py](./backend/tests/pipeline/test_freshness_dec14.py), más [docs/audits/F3-06-implementation-audit.md](./docs/audits/F3-06-implementation-audit.md).
- **Changed**
  - [backend/apps/ingestion/models.py](./backend/apps/ingestion/models.py), [pipeline.py](./backend/apps/ingestion/pipeline.py), [gob_pe_minsa.py](./backend/apps/ingestion/connectors/gob_pe_minsa.py) y [synthetic.py](./backend/apps/ingestion/connectors/synthetic.py): persistencia factual allowlisted en `Evidence.factual_metadata_json` (manteniendo `raw_payload_json=None`, sin HTML ni PDFs) y reprocesamiento idempotente `FACTUAL_METADATA` para `SRC-04`.
  - [backend/apps/audit/admin.py](./backend/apps/audit/admin.py), [backend/apps/ingestion/admin.py](./backend/apps/ingestion/admin.py) y [backend/apps/establishments/postgis_extensions.sql](./backend/apps/establishments/postgis_extensions.sql): `StrictlyReadOnlyGovernanceAdmin` aplicado a `AuditEventAdmin`, `EvidenceAdmin` e `IngestionRunAdmin` (sin alta/edición/borrado ni acciones masivas) y extensión de plantilla SQL `REVOKE` para provisión DBA.
  - [ARCHITECTURE.md](./ARCHITECTURE.md), [SECURITY.md](./SECURITY.md), [backend/README.md](./backend/README.md), [connector-src01-renipress.md](./docs/architecture/connector-src01-renipress.md), [connector-src04-gobpe-minsa.md](./docs/architecture/connector-src04-gobpe-minsa.md), [ROADMAP.md](./ROADMAP.md) y [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md): reconciliados con los commits respaldados y evidencia real de CI.
- **Verified**
  - Respaldo autorizado en `origin/main` en dos commits separados (`c9bbb345cd7c9bee93573505168a9225b3552fea` y `f9d0e67afc29c0763fcf3f82f16602ca12af9f40`) sin *force-push*.
  - Validación CI PostgreSQL 17 + PostGIS 3.5 completada en GitHub Actions run [`48087729279`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48087729279) (`job 147552707951`, `completed / success`; migraciones `0002`, `postgis_extensions.sql`, `47/47` pruebas no espaciales y `4/4` pruebas reales PostGIS/FTS/trigger DB aprobadas).
  - **Reauditoría integral, DevSecOps y validación CI en PR `#1` (`2026-12-08` / `2026-12-09`, [PR `#1`](https://github.com/Blueisazul/salud-publica-platform/pull/1), rama `chore/f3-ci-pr-and-closure-audit`, [F3-closure-audit-consolidated.md](./docs/audits/F3-closure-audit-consolidated.md)):** verificados Ruleset `29032373` (`Protect main`: `deletion`, `non_fast_forward`, `pull_request`) y `Dependency Graph` activos; actualizado [.github/workflows/backend-postgis-ci.yml](./.github/workflows/backend-postgis-ci.yml) para disparar en `pull_request` hacia `main` sin filtro `paths:` bloqueante y **validado en vivo** en [PR `#1`](https://github.com/Blueisazul/salud-publica-platform/pull/1) mediante el run [`48323714442`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48323714442) (`job 148372930068`, check `Django + PostgreSQL 17 + PostGIS 3.5 + FTS/unaccent/pg_trgm`, **`15/15` pasos `success`**). Veredicto: **`F3 PARCIAL`** hasta que el propietario añada el check obligatorio al Ruleset `29032373`, confirme *Secret Protection*/*Dependabot alerts* en GitHub UI y fusione [PR `#1`](https://github.com/Blueisazul/salud-publica-platform/pull/1). F4 permanece **`NO INICIADA`**.

### Fase F3 — `F3-04-RESPALDO-CI`: Respaldo controlado y validación CI de `SRC-04` Gob.pe / MINSA (`2026-12-07`/`2026-12-08 UTC`, respaldado en `origin/main`)
- **Verified**
  - Respaldo explícito de los `16` archivos autorizados de `F3-04` en `origin/main` mediante el commit `ac631b6945a7b316bb9da22a351c0fea4143ecbb` (`feat(ingestion): add controlled Gob.pe MINSA SRC-04 metadata connector`).
  - Validación CI PostgreSQL 17 + PostGIS 3.5 completada con éxito en GitHub Actions run [`47970900646`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47970900646) (`job 147156428114`, `conclusion: success`; `manage.py check`, `makemigrations --check`, `migrate`, `postgis_extensions.sql`, `32` pruebas offline y `4/4` pruebas reales PostgreSQL/PostGIS/`FTS`/`AuditEvent` aprobadas).
- **Changed**
  - [ROADMAP.md](./ROADMAP.md), [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md), [CHANGELOG.md](./CHANGELOG.md), [README.md](./README.md), [backend/README.md](./backend/README.md) y [docs/architecture/connector-src04-gobpe-minsa.md](./docs/architecture/connector-src04-gobpe-minsa.md): actualizados con el SHA `ac631b6945a7b316bb9da22a351c0fea4143ecbb` y el run CI [`47970900646`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47970900646), manteniendo F3 en estado **`PARCIAL`**.

### Fase F3 — `F3-04`: Evaluación e integración controlada de `SRC-04` Gob.pe / MINSA y reconciliación documental de `F3-03` (`2026-12-07`, registro histórico previo a `F3-04-RESPALDO-CI`; F3 continúa `PARCIAL`)
- **Added**
  - [backend/apps/ingestion/connectors/gob_pe_minsa.py](./backend/apps/ingestion/connectors/gob_pe_minsa.py): conector controlado `GobPeMinsaConnector` (`SRC-04`) sobre `SourceConnector` y `PoliteHttpClient`, operando estrictamente en modo `METADATA_AND_LINK` (`Art. 9.b D.L. N.° 822`), bloqueando paginación `?sheet=`/`&sheet=` prohibida por `www.gob.pe/robots.txt`, sin descargar PDFs de `cdn.www.gob.pe`, escribiendo únicamente sidecars `.provenance.json` fuera de Git y aplicando `SHA-256` canónico sobre metadatos extraídos para idempotencia frente a `csrf-token` dinámico.
  - [backend/apps/ingestion/management/commands/ingest_gobpe_minsa_staging.py](./backend/apps/ingestion/management/commands/ingest_gobpe_minsa_staging.py): comando controlado de staging (`--offline-html` o `--live --confirm-live`) con `redistribution_allowed=False` (`Evidence.raw_payload_json=None`) y `approval_status=PENDING`.
  - [backend/tests/connectors/test_gobpe_minsa_connector.py](./backend/tests/connectors/test_gobpe_minsa_connector.py) y fixtures sintéticos ([gobpe_minsa_normas_v1.html](./backend/tests/fixtures/gobpe_minsa_normas_v1.html), [gobpe_minsa_normas_v2_changed.html](./backend/tests/fixtures/gobpe_minsa_normas_v2_changed.html)): `4` pruebas offline integrales + `1` prueba opt-in `@pytest.mark.live_source` (`SANVIA_RUN_LIVE_GOBPE=1`).
  - [docs/architecture/connector-src04-gobpe-minsa.md](./docs/architecture/connector-src04-gobpe-minsa.md): evaluación de recursos Gob.pe/MINSA, matriz de permisos de 6 niveles, recursos aceptados y descartados con justificación, y evidencia de verificación controlada en vivo (`29` normas, `0` `raw_payload_json`, idempotencia `NO_CHANGES`).
- **Changed**
  - [backend/apps/ingestion/connectors/http_client.py](./backend/apps/ingestion/connectors/http_client.py) y [__init__.py](./backend/apps/ingestion/connectors/__init__.py): añadido soporte de comodines `*` en directivas `Disallow` de `robots.txt` (en particular `/*?sheet=` y `/*&sheet=`) tanto en solicitudes directas como en redirecciones (`event_hooks`), y exportación de `GobPeMinsaConnector`.
  - [backend/apps/validation/schemas.py](./backend/apps/validation/schemas.py): añadido esquema Pydantic `GobPeMinsaNormRow` con validación de dominio HTTPS oficial y estados iniciales no verificados (`validity_status=NO_VERIFICADA`, `publication_status=NO_PUBLICADO`).
  - **Reconciliación documental `F3-03-VALIDACIÓN`:** [README.md](./README.md), [ROADMAP.md](./ROADMAP.md), [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md), [CHANGELOG.md](./CHANGELOG.md), [backend/README.md](./backend/README.md), [docs/research/source-inventory.md](./docs/research/source-inventory.md) y [docs/architecture/connector-src01-renipress.md](./docs/architecture/connector-src01-renipress.md) actualizados registrando el respaldo verificado de `F3-03` (`24cca7a7a66f55b4d20674bf78ea38951f96603d`, CI PostgreSQL 17/PostGIS 3.5 run [`47934767254`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47934767254)) y el estado local de `F3-04`.
- **Note**
  - *Nota histórica del corte `F3-04` (ya superada por `F3-04-RESPALDO-CI`):* al concluir `F3-04` estos cambios quedaron locales sin `commit`/`push`; posteriormente fueron respaldados en `origin/main` (`ac631b6945a7b316bb9da22a351c0fea4143ecbb`) y validados en CI PostgreSQL 17/PostGIS 3.5 (run [`47970900646`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47970900646)). F3 continúa `PARCIAL`.

### Fase F3 — `F3-03-VALIDACIÓN`: Respaldo controlado y validación CI de `SRC-01` (`2026-12-07`, respaldado en `origin/main`)
- **Verified**
  - Respaldo explícito de los `22` archivos revisados de `F3-03` en `origin/main` mediante el commit `24cca7a7a66f55b4d20674bf78ea38951f96603d` (`feat(ingestion): add RENIPRESS PNDA SRC-01 connector`).
  - Validación CI PostgreSQL 17 + PostGIS 3.5 completada con éxito en GitHub Actions run [`47934767254`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47934767254) (`job 147032381284`, `conclusion: success`).

### Fase F3 — `F3-03`: Primer conector real `SRC-01` RENIPRESS / PNDA y procesamiento controlado en staging (`2026-12-07`, registro histórico previo a `F3-03-VALIDACIÓN`; F3 continúa `PARCIAL`)
- **Added**
  - [backend/apps/ingestion/connectors/renipress.py](./backend/apps/ingestion/connectors/renipress.py): adaptador `RenipressPndaConnector` sobre el contrato `SourceConnector` con verificación de licencia `ODC-By` (`BeautifulSoup4`), parseo de DCAT XML oficial (`1e0be7ce-922c-4a84-a434-619d7d9987f9`), procesamiento con `csv` estándar (`utf-8-sig`, separador `;`), exclusión de `IMAGEN_1..3`, preservación no destructiva de artefactos crudos y sidecars `.evidence.json` bajo `backend/var/` (excluido de Git) y detección de clústeres espaciales multi-UBIGEO (`INCONSISTENCIA_TERRITORIAL`).
  - [backend/apps/ingestion/management/commands/ingest_renipress_staging.py](./backend/apps/ingestion/management/commands/ingest_renipress_staging.py): comando controlado de staging (`--offline-csv` o `--live --confirm-live`) con informe JSON reproducible y `approval_status = PENDING`.
  - [backend/tests/connectors/test_renipress_connector.py](./backend/tests/connectors/test_renipress_connector.py) y fixtures sintéticos (`renipress_synthetic_v1.csv`, `renipress_synthetic_v2_changed.csv`, `renipress_synthetic_dcat.xml`, `renipress_synthetic_dataset.html`): cobertura offline de los 9 escenarios del pipeline más prueba opt-in `@pytest.mark.live_source` (`SANVIA_RUN_LIVE_RENIPRESS=1`).
  - [docs/architecture/connector-src01-renipress.md](./docs/architecture/connector-src01-renipress.md): especificación operativa y de trazabilidad del conector `SRC-01`.
- **Changed**
  - [backend/apps/ingestion/connectors/http_client.py](./backend/apps/ingestion/connectors/http_client.py), [base.py](./backend/apps/ingestion/connectors/base.py), [__init__.py](./backend/apps/ingestion/connectors/__init__.py) y [pipeline.py](./backend/apps/ingestion/pipeline.py): añadida descarga streaming `download_to_file()` con control de truncamiento (`Content-Length`), validación de dominio/HTTPS en solicitudes y redirecciones (`event_hooks`), exportación del conector `SRC-01`, manejo auditable de fallos en `fetch_metadata()` e inserción eficiente en lotes (`bulk_create`) para cortes completos (`36,388` filas).
  - [backend/apps/validation/schemas.py](./backend/apps/validation/schemas.py): añadido esquema Pydantic `RenipressEstablishmentRow` con normalización no destructiva (`NORTE=Latitud`, `ESTE=Longitud`, sin intercambio silencioso ni auto-verificación).
  - [.gitignore](./.gitignore) y [pyproject.toml](./pyproject.toml): excluido `backend/var/` del repositorio y registrado marcador `live_source`.
  - [ROADMAP.md](./ROADMAP.md), [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md), [CHANGELOG.md](./CHANGELOG.md), [backend/README.md](./backend/README.md) y [docs/research/source-inventory.md](./docs/research/source-inventory.md): registrada evidencia real verificada de `RENIPRESS_30-11-2026.csv` (`SHA-256: 0ebc091815f7926f8cc3439d5cd8375a7dd5733ccbe9a0cb74f916288eb9d8be`, `36,388` leídos, `36,368` válidos en staging, `20` inválidos sin `NOMBRE`, idempotencia `HTTP 304` y `SHA-256`, `0` publicaciones automáticas).
- **Note**
  - *Nota histórica del corte `F3-03` (ya superada por `F3-03-VALIDACIÓN`):* al concluir `F3-03` estos cambios quedaron locales sin `commit`/`push`; posteriormente fueron respaldados en `origin/main` (`24cca7a7a66f55b4d20674bf78ea38951f96603d`) y validados en CI PostgreSQL 17/PostGIS 3.5 (run [`47934767254`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47934767254)).

### Fase F3 — Respaldo controlado de F3 y validación real PostgreSQL/PostGIS en CI (`2026-12-07`, F3 continúa `PARCIAL`)
- **Added**
  - [.github/workflows/backend-postgis-ci.yml](./.github/workflows/backend-postgis-ci.yml) (commits `acd850b` y `ace09ad`): workflow de GitHub Actions con contenedor efímero fijado por digest `postgis/postgis:17-3.5@sha256:01a6a70e41e6c4467c8f55f6063555ed72db2d6662cd0d571040d42eadaeb6f6`, permisos mínimos `contents: read`, credenciales sintéticas de pruebas, disparadores `workflow_dispatch` y `push` acotado a rutas backend/CI en `main`.
- **Changed**
  - **Respaldo Git del primer bloque F3:** Publicados los `76` archivos exactos preparados en `F3-01` en `origin/main` mediante el commit `9af0ea9287e383661bbe161ee444adc622fed923` (`feat(backend): initialize F3 backend skeleton, 17 entities, and offline staging pipeline`), manteniendo excluidos `renipress-dcat-metadata.xml` y `.venv/`.
  - [backend/tests/integration_postgis/test_postgis_integration.py](./backend/tests/integration_postgis/test_postgis_integration.py): ampliada la suite real a `4` pruebas `@pytest.mark.postgis` (extensiones/tipos `geometry(4326)`/`ST_IsValid`/`ST_Contains`/`bbox`, `FTS spanish` + `sanvia_unaccent` + `pg_trgm`, `7` índices `GiST`/`GIN` + bloqueo SQL `UPDATE`/`DELETE` por trigger `trg_audit_event_append_only`, y ejecución real del ORM Django + `StagingIngestionPipeline` sobre PostgreSQL) con modo estricto `SANVIA_REQUIRE_POSTGIS=1` en CI.
  - [ROADMAP.md](./ROADMAP.md), [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md), [CHANGELOG.md](./CHANGELOG.md) y [backend/README.md](./backend/README.md): actualizados con la evidencia real de ejecución en GitHub Actions run [`47889514632`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47889514632) (`conclusion: success`; `23/23` pruebas no espaciales + `4/4` pruebas PostgreSQL/PostGIS aprobadas, `0` fallidas, `0` omitidas; intento inicial [`47889159323`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47889159323) fallido por digest SHA-256 truncado y corregido en `ace09ad`).
- **Note**
  - F3 permanece en estado **`PARCIAL`** (conectores reales `SRC-01` RENIPRESS y `SRC-04` Gob.pe pendientes; compuerta IGN diferida para F4; controles manuales de GitHub pendientes del propietario; cero cambios sobre el PostgreSQL local de Windows).

### Fase F3 — Auditoría independiente del bloque inicial, endurecimiento de staging/auditoría y preparación de validación PostgreSQL/PostGIS (`2026-12-07`, resultado global `PARCIAL`; sin commit ni push)
- **Changed**
  - [backend/apps/ingestion/pipeline.py](./backend/apps/ingestion/pipeline.py): añadido rechazo explícito de fuentes inactivas o con `license_type = NO_VERIFICADA` (`UnverifiedSourceError`) y manejo de identificadores externos duplicados en un mismo lote mediante `ValidationIssue` (`DUPLICATE_EXTERNAL_RECORD_ID`) sin abortar la transacción.
  - [backend/apps/audit/models.py](./backend/apps/audit/models.py): reforzado `AppendOnlyAuditManager` bloqueando también `update_or_create()` y `bulk_create(..., update_conflicts=True)` en capa ORM.
  - [backend/apps/establishments/models.py](./backend/apps/establishments/models.py) y [backend/apps/documents/models.py](./backend/apps/documents/models.py): añadidas validaciones de longitud `UBIGEO` por nivel (`DEP`/`PROV`/`DIST`), exigencia de coordenadas en `GeographicLocation` cuando `is_mappable = True` y guarda anti-autopublicación en `DocumentVersion`.
  - [backend/apps/establishments/postgis_extensions.sql](./backend/apps/establishments/postgis_extensions.sql) y [backend/tests/integration_postgis/test_postgis_integration.py](./backend/tests/integration_postgis/test_postgis_integration.py): añadidos índices `PostgreSQL FTS` (`spanish` + `unaccent`), `pg_trgm` sobre `norm_number`, trigger PostgreSQL `trg_audit_event_append_only` + plantilla `REVOKE UPDATE, DELETE` y suite real de `3` pruebas `PostGIS`/`FTS`/`AuditEvent` (todas **`PENDIENTE` / omitidas** al comprobarse que el PostgreSQL `18.4` local carece de `postgis.control` y de base aislada autorizada).
  - [CHANGELOG.md](./CHANGELOG.md), [README.md](./README.md), [ARCHITECTURE.md](./ARCHITECTURE.md), [SECURITY.md](./SECURITY.md), [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md), [ROADMAP.md](./ROADMAP.md) y [backend/README.md](./backend/README.md): corregida la discrepancia documental que declaraba ausencia total de código pese a existir el primer bloque técnico local de F3 (`23` pruebas locales no espaciales aprobadas; `3` pruebas reales PostgreSQL/PostGIS omitidas; F3 continúa `PARCIAL`).

### Fase F3 — Primer bloque técnico: esqueleto backend `Django + DRF`, `17` entidades y pipeline offline de staging (`2026-12-06`, local Windows; sin commit/push, sin descargas reales y sin despliegues)
- **Added**
  - [pyproject.toml](./pyproject.toml), [.env.example](./.env.example), [backend/requirements.lock](./backend/requirements.lock) y [backend/README.md](./backend/README.md): entorno reproducible Python `3.13` con dependencias OSS aprobadas (`Django 6.1.4`, `djangorestframework 3.18.3`, `httpx 0.29.0`, `beautifulsoup4 4.15.0`, `pydantic 2.14.4`, `pytest 9.2.0`, `pytest-django 4.14.0`).
  - `backend/config/` y `backend/manage.py`: configuración modular por entorno (`base`, `local`, `test`, `production`) sin secretos en repositorio y endpoint técnico `GET /api/v1/health/` (sin publicación ciudadana).
  - `backend/apps/{sources,ingestion,establishments,documents,validation,audit}/`: implementación de las `17` entidades aprobadas en `docs/architecture/data-model.md`, migraciones iniciales `0001_initial.py`, cuatro dimensiones de estado documental + Opción 1 `SUSTITUIDO`, `AuditEvent` append-only y [postgis_extensions.sql](./backend/apps/establishments/postgis_extensions.sql) (pendiente de validación contra PostgreSQL + PostGIS reales).
  - `backend/apps/ingestion/connectors/` y `backend/apps/ingestion/pipeline.py`: contrato desacoplado `SourceConnector`, `PoliteHttpClient` (`User-Agent`, timeout, reintentos `429`/`5xx`/timeout máx. 3, concurrencia `1`/dominio, `robots.txt` + `>=5 s` `gob.pe`, `ETag`/`Last-Modified`/`304`, `SHA-256`), `SyntheticFixtureConnector` y `StagingIngestionPipeline`.
  - `backend/tests/`: fixtures sintéticos y suite `pytest` separada (`unit`, `models`, `connectors`, `idempotency`, `audit`, `postgis`) — `21` pruebas aprobadas localmente y `1` prueba real `PostGIS` omitida por falta de instancia PostgreSQL local.
- **Changed**
  - [.gitignore](./.gitignore): añadidas reglas de exclusión para entorno Python/Django/pytest (`.venv/`, `__pycache__/`, `.pytest_cache/`, etc.) preservando la exclusión de `renipress-dcat-metadata.xml`.
  - [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md) y [ROADMAP.md](./ROADMAP.md): actualizado estado de F3 a **`En curso — PARCIAL`** (sin marcar F3 completa).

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

# Auditoría de Cierre Post-Merge — `F4-02-CIERRE`

- **Proyecto:** SANVIA ([Blueisazul/salud-publica-platform](https://github.com/Blueisazul/salud-publica-platform))
- **Fase:** F4 — Directorio sanitario y georreferenciación
- **Bloque auditado:** `F4-02` / Expediente de cierre `F4-02-CIERRE`
- **Fecha de auditoría:** `2026-12-10`
- **Tipo de ejecución:** `[AUDITORÍA] + [TESTING_VALIDACIÓN] + [DOCUMENTACIÓN_GOBERNANZA]` *(sin cambios de lógica de negocio, sin nuevas dependencias, sin habilitar catálogo público, sin publicación automática, sin iniciar `F4-03` y sin `git push`)*
- **Commit de `origin/main` auditado:** `294772a3ef8cd4afb240fc1e4b1d6f588ed3528c` (`Merge pull request #3 from Blueisazul/feat/f4-02-geospatial-hardening`)
- **Commit de implementación integrado:** `88582b1be414809417d20e22f89ec50932e00b55`
- **Ejecución CI post-merge auditada:** Run [`48574327731`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731) / Job [`149250619690`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731/job/149250619690)
- **Estado formal propuesto para `F4-02`:** **`PARCIAL`** *(integración en `main` y `15/15` pasos CI en `completed / success` verificados vía API oficial; auditoría individual línea-a-línea de las `5` pruebas PostGIS y del stdout de migraciones/pytest incompleta por indisponibilidad de logs crudos `HTTP 403 Forbidden` sin autenticación GitHub)*
- **Estado de fase F4:** **`PARCIAL`**

---

## 1. Resumen ejecutivo y veredicto de auditoría

La auditoría post-merge confirma con evidencia directa de Git y de la API oficial de GitHub que:

1. [PR `#3`](https://github.com/Blueisazul/salud-publica-platform/pull/3) (`F4-02: geospatial hardening and audited editorial workflow`) fue fusionado en `origin/main` el `2026-12-10T14:58:13Z` mediante el merge commit `294772a3ef8cd4afb240fc1e4b1d6f588ed3528c`, integrando exactamente `4` commits (`b6e8117`, `89da76b`, `d039294`, `88582b1`) y `23` archivos (`+3,129 / -60`) sobre la base `6df66b1f08dfb0fd42a411fb04e7df8e1a023b92`.
2. El workflow [.github/workflows/backend-postgis-ci.yml](../../.github/workflows/backend-postgis-ci.yml) se ejecutó dos veces de forma satisfactoria a nivel de job y de los `15/15` pasos:
   - Pre-merge (`pull_request` sobre `88582b1be414809417d20e22f89ec50932e00b55`): Run [`48568001696`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48568001696) / Job `149227985178`, `completed / success`, `47 s` (`15/15` pasos `success`).
   - Post-merge (`push` en `main` sobre `294772a3ef8cd4afb240fc1e4b1d6f588ed3528c`): Run [`48574327731`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731) / Job [`149250619690`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731/job/149250619690), `completed / success`, `50 s` (`15/15` pasos `success`).
3. Sobre el árbol de código idéntico al merge commit `294772a` (`git diff --stat HEAD origin/main` vacío), la verificación local reproducible confirmó `manage.py check` (`0 issues`), `manage.py makemigrations --check --dry-run` (`No changes detected`), `63 passed, 0 failed, 7 skipped` en SQLite no espacial, recolección determinista de `5/70` pruebas para `-m postgis` y `65/70` para `-m "not postgis"`, y vigencia estricta de `SANVIA_PUBLIC_CATALOG_ENABLED = False`, `DECLARADA_EN_PERU` no mapeable y cero descarga de datos IGN.

**Limitación crítica que impide declarar `COMPLETADA Y VERIFICADA` en este corte:**

- El endpoint oficial de descarga de logs crudos de GitHub Actions (`GET /repos/Blueisazul/salud-publica-platform/actions/jobs/149250619690/logs`) devolvió **`HTTP 403 Forbidden`** por ausencia de sesión autenticada (`gh auth status` → `exit 1`; sin plugins autenticados).
- El intento de inspección de solo lectura mediante navegador integrado falló porque Chrome remote debugging (`DevToolsActivePort`) no está activo en el host.
- El run `48574327731` no generó artefactos (`total_count: 0`) y `check-runs/149250619690` no contiene `output.summary` ni `output.text` (`null`).

En cumplimiento estricto de las reglas de auditoría (*no declarar pruebas individuales verificadas si no hay logs que lo demuestren* y *no convertir el estado agregado de GitHub en validación línea-a-línea sin inspeccionar salida*), **`F4-02` se clasifica formalmente como `PARCIAL`** hasta revisar el log bruto de salida estándar de los pasos `6`–`11` del Job `149250619690`. Conforme a las reglas de gobernanza documental, los documentos de continuidad del repositorio fueron reconciliados localmente (sin `commit` ni `push`) para eliminar afirmaciones obsoletas (*"F4 no iniciada"* o *"F4-02 sin push/PR/CI"*) **conservando estrictamente el estado prudente `PARCIAL`** y documentando exactamente la evidencia faltante (Sección 8).

---

## 2. Verificación de Git, `main` y PR #3

Inspección directa de solo lectura (`git fetch origin`, `git rev-parse`, `git show`, `git diff` y API REST de GitHub):

| Concepto | Valor verificado | Fuente |
| :--- | :--- | :--- |
| Repositorio | `Blueisazul/salud-publica-platform` | `git remote -v` + API GitHub |
| PR integrado | [PR `#3`](https://github.com/Blueisazul/salud-publica-platform/pull/3) — `F4-02: geospatial hardening and audited editorial workflow` (`closed`, `merged: true`, `2026-12-10T14:58:13Z`) | API `/pulls/3` |
| `origin/main` | `294772a3ef8cd4afb240fc1e4b1d6f588ed3528c` (`Merge: 6df66b1 88582b1`) | `git fetch origin` + `git show` |
| Commit de implementación (`head_sha` de PR `#3`) | `88582b1be414809417d20e22f89ec50932e00b55` | API `/pulls/3` + `git rev-parse HEAD` |
| Base previa (`base_sha` de PR `#3`) | `6df66b1f08dfb0fd42a411fb04e7df8e1a023b92` | API `/pulls/3` + `git rev-parse main` |
| Alcance del merge | `4` commits (`b6e8117`, `89da76b`, `d039294`, `88582b1`), `23` archivos (`+3,129 / -60`) | `git show --stat 294772a` |
| Equivalencia de árbol local vs. `origin/main` | `git diff --stat HEAD origin/main` vacío (`0` diferencias de contenido) | `git diff` |
| Observación sobre rama local `main` | La referencia local `main` sigue en `6df66b1` (detrás de `origin/main` `294772a`); rama activa local: `feat/f4-02-geospatial-hardening` | `git rev-parse` |

---

## 3. Evidencia de CI: entorno PostgreSQL/PostGIS, pasos y migraciones

### 3.1 Identificación de las ejecuciones CI

| Ejecución | Evento | SHA | Job ID | Runner / Contenedor | Duración | Conclusión |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Run [`48568001696`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48568001696) | `pull_request` (PR `#3`) | `88582b1be414809417d20e22f89ec50932e00b55` | `149227985178` | `ubuntu-24.04` + `postgis/postgis:17-3.5@sha256:01a6a70e41e6c4467c8f55f6063555ed72db2d6662cd0d571040d42eadaeb6f6` | `47 s` (`14:27:29Z`–`14:28:16Z`) | `completed / success` (`15/15` pasos) |
| Run [`48574327731`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731) | `push` (`main`) | `294772a3ef8cd4afb240fc1e4b1d6f588ed3528c` | `149250619690` | `ubuntu-24.04` + `postgis/postgis:17-3.5@sha256:01a6a70e41e6c4467c8f55f6063555ed72db2d6662cd0d571040d42eadaeb6f6` | `50 s` (`14:58:16Z`–`14:59:06Z`) | `completed / success` (`15/15` pasos) |

### 3.2 Desglose paso a paso del Job `149250619690` (Run `48574327731`)

Verificado directamente en `/actions/runs/48574327731/jobs` y contrastado con [.github/workflows/backend-postgis-ci.yml](../../.github/workflows/backend-postgis-ci.yml) en el commit auditado:

| Paso # | Nombre del paso | Inicio (UTC) | Fin (UTC) | Estado API | Comando definido en workflow | Nivel de evidencia |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `Set up job` | `14:58:21Z` | `14:58:22Z` | `completed / success` | Inicialización de runner `ubuntu-24.04` | API GitHub |
| 2 | `Initialize containers` | `14:58:22Z` | `14:58:38Z` | `completed / success` | Servicio `postgis/postgis:17-3.5` (digest fijado) + healthcheck `pg_isready` | API GitHub + YAML |
| 3 | `Checkout repository` | `14:58:38Z` | `14:58:39Z` | `completed / success` | `actions/checkout@v4` | API GitHub *(warning Node 20)* |
| 4 | `Setup Python 3.13` | `14:58:39Z` | `14:58:39Z` | `completed / success` | `actions/setup-python@v5` (`python-version: "3.13"`) | API GitHub *(warning Node 20)* |
| 5 | `Install locked backend dependencies and PostgreSQL driver` | `14:58:39Z` | `14:58:52Z` | `completed / success` | `pip install -r backend/requirements.lock` + `psycopg[binary]==3.3.9` | API GitHub + YAML |
| 6 | `Verify PostgreSQL service health` | `14:58:52Z` | `14:58:53Z` | `completed / success` | `psycopg.connect(SANVIA_POSTGIS_DATABASE_URL)` → `SELECT version();` | API `success` *(stdout `version()` no leído por `403`)* |
| 7 | `Run Django system check and migration consistency check` | `14:58:53Z` | `14:58:54Z` | `completed / success` | `manage.py check` + `manage.py makemigrations --check --dry-run` | API `success` + verificado localmente (`0 issues`, `No changes detected`) |
| 8 | `Apply Django migrations cleanly to ephemeral PostgreSQL database` | `14:58:54Z` | `14:58:55Z` | `completed / success` | `manage.py migrate --no-input` (`config.settings.local`, `SANVIA_DB_ENGINE=postgresql`) | API `success` *(stdout línea-a-línea de `migrate` no leído por `403`)* |
| 9 | `Apply PostGIS, FTS/unaccent/pg_trgm, and AuditEvent DB DDL` | `14:58:55Z` | `14:58:55Z` | `completed / success` | `psql "$SANVIA_POSTGIS_DATABASE_URL" -v ON_ERROR_STOP=1 -f backend/apps/establishments/postgis_extensions.sql` | API `success` *(stdout `psql` no leído por `403`)* |
| 10 | `Run non-spatial unit, model, connector, idempotency, and audit suite` | `14:58:55Z` | `14:58:59Z` | `completed / success` | `python -m pytest -m "not postgis" -v` (`4 s`) | API `success` + reproducido localmente (`63 passed, 2 live skipped`) *(stdout CI no leído por `403`)* |
| 11 | `Run real PostgreSQL/PostGIS, FTS, and DB append-only integration suite` | `14:58:59Z` | `14:59:02Z` | `completed / success` | `python -m pytest -m postgis -v` (`3 s`, `SANVIA_REQUIRE_POSTGIS="1"`) | API `success` + análisis estructural *(stdout individual por prueba NO leído por `403`)* |
| 20 | `Post Setup Python 3.13` | `14:59:02Z` | `14:59:02Z` | `completed / success` | Limpieza post-acción | API GitHub |
| 21 | `Post Checkout repository` | `14:59:02Z` | `14:59:02Z` | `completed / success` | Limpieza post-acción | API GitHub |
| 22 | `Stop containers` | `14:59:02Z` | `14:59:02Z` | `completed / success` | Detención contenedor PostGIS efímero | API GitHub |
| 23 | `Complete job` | `14:59:02Z` | `14:59:03Z` | `completed / success` | Cierre del job | API GitHub |

### 3.3 Inventario de migraciones y DDL bajo prueba

Verificadas en disco y mediante `manage.py showmigrations --list` (`9` migraciones propias de `6` apps + `18` migraciones estándar de `admin`, `auth`, `contenttypes`, `sessions`):

- `sources`: `0001_initial`
- `ingestion`: `0001_initial`, `0002_evidence_factual_metadata_json`
- `establishments`: `0001_initial`, `0002_alter_establishmenttype_classification_and_more`, **`0003_geographic_hardening_constraints_and_indexes`** *(nueva migración aditiva de `F4-02`)*
- `documents`: `0001_initial`
- `validation`: `0001_initial`
- `audit`: `0001_initial`
- DDL espacial y de auditoría: [backend/apps/establishments/postgis_extensions.sql](../../backend/apps/establishments/postgis_extensions.sql) (extensiones `postgis`, `unaccent`, `pg_trgm`, columnas `geom_multipolygon`/`geom_point`, `8` índices GiST/GIN incluido `idx_geo_location_mappable_current_gist`, trigger `trg_geo_location_sync_geom_point`, constraints `chk_geo_geom_point_srid_4326` y `chk_geo_geom_point_mappable_coherence`, y trigger `trg_audit_event_append_only`).

**Evaluación honesta de migraciones:**
- **Verificado en API:** Los pasos `7`, `8` y `9` ejecutaron `check`, `makemigrations --check --dry-run`, `migrate --no-input` y `psql -v ON_ERROR_STOP=1` sobre la instancia efímera `postgis/postgis:17-3.5` y finalizaron con código de salida `0` (`completed / success`).
- **Pendiente de inspección textual:** No se pudo leer el stdout de `migrate --no-input` para ver la línea `Applying establishments.0003_geographic_hardening_constraints_and_indexes... OK` ni el texto exacto impreso por `SELECT version();` debido a `HTTP 403 Forbidden` en el endpoint de logs.

---

## 4. Tabla de pruebas con resultado individual

### 4.1 Las cinco pruebas `@pytest.mark.postgis` ([test_postgis_integration.py](../../backend/tests/integration_postgis/test_postgis_integration.py))

Verificado mediante `python -m pytest -m postgis --collect-only -q` que el marcador selecciona exactamente **`5/70` pruebas** (`65 deselected`).

**Análisis estructural del comportamiento en CI (Step 11):**
- En [.github/workflows/backend-postgis-ci.yml](../../.github/workflows/backend-postgis-ci.yml) (`L55–L56`), el job define `SANVIA_POSTGIS_DATABASE_URL` y `SANVIA_REQUIRE_POSTGIS: "1"`.
- En [test_postgis_integration.py](../../backend/tests/integration_postgis/test_postgis_integration.py) (`L46–L53`), `pytest.mark.skipif(not POSTGIS_URL and not REQUIRE_POSTGIS, ...)` evalúa a `False` en CI, por lo que el `skipif` de módulo **no puede dispararse**.
- En Step 6 ya se importó y conectó `psycopg` con éxito (`psycopg[binary]==3.3.9` instalado en Step 5), por lo que `pytest.importorskip("psycopg")` en las pruebas `1`–`3` tampoco omite en ese entorno; las pruebas `4` y `5` no usan `importorskip` y validan subprocesos Django sobre `connection.vendor == 'postgresql'`.
- Step 11 (`python -m pytest -m postgis -v`) corrió durante `3 s` (`14:58:59Z`–`14:59:02Z`) y terminó con `conclusion: success` (`exit 0`).
- **Distinción obligatoria de evidencia:** Aunque la combinación anterior aporta evidencia estructural fuerte de ejecución sin fallos, **sin leer el log crudo del Step 11 no existe constatación textual línea-a-línea de cada `PASSED` individual**.

| # | Prueba (`backend/tests/integration_postgis/test_postgis_integration.py`) | Alcance verificado en código | Resultado local Windows (SQLite) | Evidencia CI Step 11 (Run `48574327731`) | Estado de verificación individual |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | `test_postgis_extensions_spatial_types_gist_and_st_contains` | `PostGIS_Version()`, extensiones `postgis`/`unaccent`/`pg_trgm`, columnas `geometry`, `ST_IsValid`, `ST_Contains` y `&&` bbox | `SKIPPED` *(sin PG/PostGIS local; no simulada)* | Incluida en Step 11 (`pytest -m postgis -v`, `exit 0`, `3 s`, `SANVIA_REQUIRE_POSTGIS=1`) | **NO VERIFICADA INDIVIDUALMENTE EN LOGS** *(log bruto `HTTP 403`)* |
| 2 | `test_postgresql_fts_unaccent_and_pg_trgm_spanish_search` | `sanvia_unaccent`, `FTS spanish` con tildes, `similarity` (`pg_trgm`), vacíos y duplicados | `SKIPPED` *(sin PG/PostGIS local; no simulada)* | Incluida en Step 11 (`exit 0`) | **NO VERIFICADA INDIVIDUALMENTE EN LOGS** *(log bruto `HTTP 403`)* |
| 3 | `test_postgresql_ddl_indexes_and_audit_event_db_immutability` | `8` índices GiST/GIN (incl. `idx_geo_location_mappable_current_gist`), trigger `trg_audit_event_append_only` bloqueando `UPDATE`/`DELETE` SQL | `SKIPPED` *(sin PG/PostGIS local; no simulada)* | Incluida en Step 11 (`exit 0`) | **NO VERIFICADA INDIVIDUALMENTE EN LOGS** *(log bruto `HTTP 403`)* |
| 4 | `test_django_orm_and_staging_pipeline_against_real_postgresql` | ORM Django (`connection.vendor == 'postgresql'`) + `StagingIngestionPipeline` + idempotencia `NO_CHANGES` + `AuditEvent` | `SKIPPED` *(sin PG/PostGIS local; no simulada)* | Incluida en Step 11 (`exit 0`) | **NO VERIFICADA INDIVIDUALMENTE EN LOGS** *(log bruto `HTTP 403`)* |
| 5 | `test_postgis_geom_point_sync_trigger_srid_constraints_and_invalidation` | Trigger `trg_geo_location_sync_geom_point` (`SRID 4326`, `ST_X=lon`, `ST_Y=lat`), bloqueo de `DECLARADA_EN_PERU` + `is_mappable=True`, actualización de coords., rechazo de `(0,0)`, limpieza `NULL` al ocultar pin y `4` `pg_constraint` | `SKIPPED` *(sin PG/PostGIS local; no simulada)* | Incluida en Step 11 (`exit 0`) | **NO VERIFICADA INDIVIDUALMENTE EN LOGS** *(log bruto `HTTP 403`)* |

### 4.2 Pruebas no espaciales (`-m "not postgis"`, `65/70` recolectadas)

Ejecutadas directamente en entorno local sobre el árbol idéntico a `294772a` (`Python 3.13.3`, `Django 6.1.4`, `pytest 9.2.0`, `6.06 s`, `0 warnings`, `exit 0`): **`63 passed, 0 failed, 2 skipped` (`live_source`)**. En CI Step 10 (`python -m pytest -m "not postgis" -v`): `completed / success` (`4 s`, `exit 0`, sin lectura del stdout bruto).

| Suite / Archivo | Recolectadas | Aprobadas (local) | Omitidas (local) | Fallidas | Cobertura principal |
| :--- | :-: | :-: | :-: | :-: | :--- |
| `backend/tests/audit/test_admin_read_only_hardening.py` | 4 | 4 | 0 | 0 | Solo lectura en `EvidenceAdmin`, `IngestionRunAdmin`, `AuditEventAdmin` |
| `backend/tests/audit/test_audit_event_append_only.py` | 2 | 2 | 0 | 0 | Inmutabilidad append-only ORM y Admin de `AuditEvent` |
| `backend/tests/audit/test_f4_admin_bypass_hardening.py` | 9 | 9 | 0 | 0 | Cierre de bypass Admin en `6` modelos de `establishments` + `ValidationIssue`/`Review`, mínimo privilegio |
| `backend/tests/connectors/test_gobpe_minsa_connector.py` | 5 | 4 | 1 (`live_source`) | 0 | `SRC-04` `METADATA_AND_LINK`, `robots.txt`, `?sheet=`, `304`, errores |
| `backend/tests/connectors/test_http_client_and_connector.py` | 6 | 6 | 0 | 0 | `PoliteHttpClient`, reintentos, concurrencia, `robots.txt`, BS4 |
| `backend/tests/connectors/test_renipress_connector.py` | 6 | 5 | 1 (`live_source`) | 0 | `SRC-01` DCAT/ODC-By, CSV, `IMAGEN_1..3`, coordenadas, clústeres, `304` |
| `backend/tests/models/test_domain_entities.py` | 6 | 6 | 0 | 0 | `17` entidades aprobadas, no autopublicación, bloqueo `DECLARADA_EN_PERU` |
| `backend/tests/pipeline/test_f4_editorial_service.py` | 4 | 4 | 0 | 0 | `EstablishmentEditorialService` Capa 2→3, `PublicationDisabledError`, reversión, `CheckConstraint` |
| `backend/tests/pipeline/test_freshness_dec14.py` | 2 | 2 | 0 | 0 | Frescura `DEC-14` y comando `check_source_freshness` |
| `backend/tests/pipeline/test_offline_pipeline.py` | 5 | 5 | 0 | 0 | Ingesta offline, SHA-256, idempotencia, aislamiento staging |
| `backend/tests/pipeline/test_promotion_service.py` | 6 | 6 | 0 | 0 | Promoción controlada Capa 1→2 con `Review`, protección de curados |
| `backend/tests/pipeline/test_src04_factual_reprocessing.py` | 3 | 3 | 0 | 0 | Reprocesamiento `factual_metadata_json` sin HTML ni PDFs |
| `backend/tests/unit/test_f4_geo_quality_engine.py` | 3 | 3 | 0 | 0 | Precisión `<=2` dec., swap lat/lon, distancia `>500 km`, direcciones, corte lote `>5%` |
| `backend/tests/unit/test_schemas_and_health.py` | 4 | 4 | 0 | 0 | Arranque DRF `/api/v1/health/`, SHA-256 y esquemas Pydantic |
| **Total no espacial (`-m "not postgis"`)** | **65** | **63** | **2** | **0** | **Regresión completa F3 + pruebas no espaciales F4-02** |

---

## 5. Registro y justificación de skips

| Prueba omitida | Marcador | Clasificación | Comportamiento en local Windows | Comportamiento esperado en CI | Justificación verificada |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `test_live_gobpe_minsa_controlled_metadata_staging` | `@pytest.mark.live_source` | **Optativa (red externa)** | `SKIPPED` | `SKIPPED` *(esperado)* | Requiere opt-in explícito `SANVIA_RUN_LIVE_GOBPE=1`; prohibido consultar Gob.pe en CI automático por política de cortesía/red |
| `test_live_renipress_controlled_staging_acquisition` | `@pytest.mark.live_source` | **Optativa (red externa)** | `SKIPPED` | `SKIPPED` *(esperado)* | Requiere opt-in explícito `SANVIA_RUN_LIVE_RENIPRESS=1`; prohibido descargar RENIPRESS (~20 MB) en CI automático |
| `5` pruebas en `test_postgis_integration.py` | `@pytest.mark.postgis` | **Requerida en CI PostGIS** | `SKIPPED` *(esperado en host sin PostGIS)* | **NO omitibles** (`SANVIA_REQUIRE_POSTGIS="1"` en YAML) | Nunca se simulan en SQLite (`ADR-03`); en CI deben ejecutarse obligatoriamente contra `postgis/postgis:17-3.5` *(confirmación textual de `0 skipped` en Step 11 pendiente de log bruto)* |

---

## 6. Advertencia de obsolescencia Node.js 20 en GitHub Actions

Verificada textualmente en `/check-runs/149250619690/annotations` (nivel `warning`, presente tanto en Run `48568001696` como en Run `48574327731`):

> `Node.js 20 is deprecated. The following actions target Node.js 20 but are being forced to run on Node.js 24: actions/checkout@v4, actions/setup-python@v5. For more information see: https://github.blog/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/`

**Análisis de compatibilidad (sin modificar el workflow en este bloque):**

- **Estado actual:** No bloqueante; GitHub Actions forzó la ejecución de `actions/checkout@v4` y `actions/setup-python@v5` sobre Node.js 24 en `ubuntu-24.04` y ambos pasos terminaron en `completed / success`.
- **Riesgo de mantenimiento:** Una vez que GitHub deje de forzar compatibilidad o endurezca el soporte de acciones antiguas en Node.js 24, los pasos `Checkout repository` y `Setup Python 3.13` podrían dejar de funcionar o romper el check obligatorio del Ruleset `Protect main`.
- **Ruta de actualización recomendada (PR de mantenimiento independiente, previa verificación de *release notes* y digests/tags):**
  - `actions/checkout@v4` → evaluar actualización a `actions/checkout@v5` o `@v6` (soporte nativo Node.js 24; verificar comportamiento de `git` y permisos mínimos `contents: read`).
  - `actions/setup-python@v5` → evaluar actualización a `actions/setup-python@v6` o `@v7` (soporte nativo Node.js 24; verificar resolución de `python-version: "3.13"` en `ubuntu-24.04`).
- **Confirmación:** No se modificó `.github/workflows/backend-postgis-ci.yml` durante `F4-02-CIERRE`.

---

## 7. Verificación de restricciones de seguridad y alcance

Confirmado directamente en código sobre el árbol exacto de `294772a`:

- **Catálogo público deshabilitado:** `SANVIA_PUBLIC_CATALOG_ENABLED = False` en [backend/config/settings/base.py](../../backend/config/settings/base.py#L157); [backend/config/urls.py](../../backend/config/urls.py#L27-L34) únicamente expone `/admin/` y `/api/v1/health/`; cero endpoints públicos de establecimientos.
- **Publicación automática deshabilitada:** `EstablishmentEditorialService.publish_establishment()` en [backend/apps/establishments/editorial.py](../../backend/apps/establishments/editorial.py#L661-L665) lanza `PublicationDisabledError` mientras `SANVIA_PUBLIC_CATALOG_ENABLED = False`; `authorize_for_publication()` fija `is_publicly_visible = False`.
- **Política `DECLARADA_EN_PERU`:** sigue bloqueada como no mapeable en modelo, `CheckConstraint` (`0003`) y trigger PostGIS (`postgis_extensions.sql`).
- **Compuerta IGN respetada:** `0` archivos `DISTRITOS_LIMITES*` en el repositorio; `F4-03` no iniciada.
- **Sin nuevas dependencias ni cambios de lógica:** [backend/requirements.lock](../../backend/requirements.lock) sin modificaciones y `0` archivos de código modificados en este bloque.

---

## 8. Contraste documental y reconciliación local aplicada

### 8.1 Contradicciones detectadas antes de la reconciliación

1. [ROADMAP.md](../../ROADMAP.md) (`L3`, `L14`, `L111`, `L125`): describía `F4-02` como *"en rama local `feat/f4-02-geospatial-hardening` ... pendientes de ejecución en CI"* y la sección de F3 (`L111`) cerraba aún con **`F4 permanece NO INICIADA`**.
2. [PROJECT_CONTEXT.md](../../PROJECT_CONTEXT.md) (`L3`–`L4`, `L26`, `L28`, `L96`): referenciaba `origin/main` en `da8ad25` y `F4-02` en rama local sin PR/merge ni runs CI `48568001696` / `48574327731`.
3. [ARCHITECTURE.md](../../ARCHITECTURE.md) (`L3`, `L12`–`L13`): indicaba `F4 NO INICIADA` y `main @ da8ad25`, omitiendo el endurecimiento `F4-02` ya integrado en `294772a`.
4. [backend/README.md](../../backend/README.md) (`L1`, `L3`, `L106`–`L110`): listaba como último CI el de F3 (`48377341003` / `48410465283`) y mencionaba **`4` pruebas `@pytest.mark.postgis`** en lugar de las **`5`** actuales.
5. [README.md](../../README.md) (`L5`–`L6`, `L29`–`L31`) y [CHANGELOG.md](../../CHANGELOG.md) (`L3`): mantenían la afirmación obsoleta **`F4 permanece NO INICIADA`**.
6. [docs/audits/F4-readiness-audit.md](./F4-readiness-audit.md) (`L290`–`L291`, `L308`): su Sección 18 correspondía al corte histórico `2026-12-09` previo al push y al PR `#3`.

### 8.2 Reconciliación documental aplicada localmente (sin `commit` ni `push`)

Se actualizaron localmente (dejándolos revisables, sin `commit`, sin `push` y sin declarar `F4-02` cerrada ni `F4` completa) los documentos anteriores para reflejar fielmente la distinción entre **integración** (PR `#3` `294772a`), **validación CI a nivel de pasos** (runs `48568001696` y `48574327731`, `15/15` pasos `success`) y **cierre formal `PARCIAL`** (pendiente de lectura de logs brutos Job `149250619690`):

- [ROADMAP.md](../../ROADMAP.md)
- [PROJECT_CONTEXT.md](../../PROJECT_CONTEXT.md)
- [ARCHITECTURE.md](../../ARCHITECTURE.md)
- [backend/README.md](../../backend/README.md)
- [README.md](../../README.md)
- [CHANGELOG.md](../../CHANGELOG.md)
- [docs/audits/F4-readiness-audit.md](./F4-readiness-audit.md) *(agregada Sección 19 cronológica sin alterar la Sección 18 histórica)*
- [docs/audits/F4-02-CIERRE-AUDIT.md](./F4-02-CIERRE-AUDIT.md) *(este informe)*

Una vez verificados los logs brutos de Steps `6`–`11` del Job `149250619690`, solo restará anexar el extracto verificado a este informe y promover `F4-02` de `PARCIAL` a `COMPLETADA Y VERIFICADA` antes de abrir el PR documental correspondiente.

---

## 9. Riesgos y tareas residuales

1. **Verificación de logs brutos de CI (`P0` para cierre formal de `F4-02`):** Obtener o leer de forma autenticada el log de texto de Job [`149250619690`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731/job/149250619690) (Steps `6`–`11`) para certificar individualmente cada una de las `5` pruebas `@pytest.mark.postgis`, la salida literal de `migrate --no-input` y la ausencia de advertencias ocultas en `pytest`.
2. **Mantenimiento de acciones Node.js 24 (`P2`):** Evaluar en un PR acotado la actualización de `actions/checkout@v4` y `actions/setup-python@v5` en `.github/workflows/backend-postgis-ci.yml`.
3. **Sincronización local de `main` (`Operativo`):** La rama local `main` (`6df66b1`) está un merge detrás de `origin/main` (`294772a`); sincronizar con *fast-forward* cuando se autorice preparar el PR de reconciliación documental.
4. **Riesgos heredados de F4 (fuera del alcance de `F4-02`):** Compuerta IGN (`DISTRITOS_LIMITES.zip` + 9 criterios + `ST_Contains`), diseño/seguridad de API de solo lectura `/api/v1/establishments*` (throttling, lista blanca, paginación, `bbox`), provisión SQL `REVOKE` DBA en F9 y mantenimiento de exclusión de fuentes sin licencia verificada.

---

## 10. Recomendación formal de estado y condición para `F4-03`

- **Estado formal de `F4-02-CIERRE` / `F4-02`:** **`PARCIAL`** *(no promover aún a `COMPLETADA Y VERIFICADA` hasta adjuntar o inspeccionar los logs brutos de Steps `6`–`11` del Job `149250619690`)*.
- **¿Está desbloqueado `F4-03`?** **NO.** Conforme a las reglas de continuidad del roadmap, `F4-03` permanece **bloqueado** hasta completar la verificación textual de logs brutos y declarar el cierre formal de `F4-02`.
- **Acción mínima para desbloquear el cierre formal de `F4-02`:** Que el propietario comparta el log de Steps `6`–`11` del Job `149250619690` (o autentique `gh` / habilite Chrome remote debugging) para certificar individualmente las `5` pruebas `@pytest.mark.postgis` y el stdout de migraciones.
- **Compuertas permanentes para el futuro `F4-03` (una vez cerrada `F4-02`):** la eventual incorporación de límites distritales IGN (`DISTRITOS_LIMITES.zip`) deberá conservar su compuerta de autorización expresa, revisión de licencia vigente (`ODC-By 1.0`), procedencia y auditoría de los `9` criterios de calidad; el catálogo público y la publicación ciudadana seguirán deshabilitados hasta autorización expresa.

---

# Roadmap de SANVIA

> **Estado del documento:** Actualizado el `2026-12-10` tras la fusión de [PR `#1`](https://github.com/Blueisazul/salud-publica-platform/pull/1) (`da8ad25`), [PR `#2`](https://github.com/Blueisazul/salud-publica-platform/pull/2) (`6df66b1`) y [PR `#3`](https://github.com/Blueisazul/salud-publica-platform/pull/3) (`294772a`, head `88582b1`) y la auditoría [`F4-02-CIERRE`](./docs/audits/F4-02-CIERRE-AUDIT.md): **F0 `COMPLETADA Y RESPALDADA`**, **F1 `CERRADA FORMALMENTE`** (`VIABLE CON CONDICIONES`), **F2 `CERRADA FORMALMENTE`** (`ADR-01`–`ADR-11` aprobados), **F3 `COMPLETADA Y VERIFICADA`** y **F4 `EN CURSO — PARCIAL`** (`F4-01` `COMPLETADO Y VERIFICADO`; `F4-02` integrado en `origin/main` con CI [`48568001696`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48568001696) y [`48574327731`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731) en `completed / success` [`15/15` pasos], **cierre formal `PARCIAL`** pendiente de verificación línea-a-línea de logs crudos del Job `149250619690` por `HTTP 403 Forbidden` sin auth GitHub; `public_catalog_enabled = False`; `DECLARADA_EN_PERU` no mapeable; compuerta IGN diferida y `F4-03` **no desbloqueado** hasta cerrar `F4-02`).
> **Convención:** No se incluyen porcentajes de avance ni fechas estimadas de finalización; el avance se gobierna por criterios de aceptación verificados y autorización expresa entre fases.

## Resumen de fases

| Fase | Nombre | Dependencias principales | Estado actual |
| :--- | :--- | :--- | :--- |
| **F0** | Auditoría e inicialización | Ninguna | **`COMPLETADA Y RESPALDADA`** (`BLOCK-00` verificado y publicado en `origin/main`, commit `280b276`) |
| **F1** | Investigación de fuentes, OSS y viabilidad | Cierre verificado de F0 | **`CERRADA FORMALMENTE`** (`2026-12-04`; veredicto histórico preservado: `VIABLE CON CONDICIONES` / `F1 SUPERADA CON CONDICIONES`; `6/6` entregables en `280b276` y cierre formal en `f503276`, excluyendo `renipress-dcat-metadata.xml`) |
| **F2** | Arquitectura y diseño funcional | Cierre formal de F1 + autorización expresa | **`CERRADA FORMALMENTE`** (`2026-12-06`; `ADR-01`–`ADR-11` **`Aprobado`** bajo Paquete 1, `#4DC6E2` y Opción 1 `SUSTITUIDO`; `DEC-06` pospuesta; IGN diferido a F4) |
| **F3** | Adquisición y procesamiento de información | F2 cerrada formalmente + ADRs aprobados | **`COMPLETADA Y VERIFICADA`** (`2026-12-09`; backend `17` entidades, `SRC-01`, `SRC-04`, promoción controlada con `Review`, Admin solo lectura, frescura `DEC-14`, `47/47` pruebas locales, CI PostGIS 3.5 en `push`/`pull_request`/post-merge [`48087729279`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48087729279)/[`48323714442`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48323714442)/[`48377341003`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48377341003), [PR `#1`](https://github.com/Blueisazul/salud-publica-platform/pull/1) fusionado en `da8ad25`, Ruleset `29032373` con check obligatorio verificado por API y controles de seguridad confirmados por el propietario) |
| **F4** | Directorio sanitario y georreferenciación | F2, F3 + autorización expresa | **`EN CURSO — PARCIAL`** (`2026-12-10`; `F4-01` auditoría de preparación `COMPLETADO Y VERIFICADO`; `F4-02` integrado en `main` vía [PR `#3`](https://github.com/Blueisazul/salud-publica-platform/pull/3) `294772a` con CI [`48568001696`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48568001696)/[`48574327731`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731) `15/15` pasos `success`, cierre formal **`PARCIAL`** pendiente de logs crudos Job `149250619690`; `public_catalog_enabled = False`, IGN diferido y `F4-03` no desbloqueado) |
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
- **Criterios de aceptación:** `6/6` entregables de investigación aceptados y respaldados en `origin/main` (commit `280b2764604ba9ea796a68f9b292beef9bcff152`, `2026-12-04`, excluyendo `docs/research/source-samples/renipress-dcat-metadata.xml` del respaldo público por redistribución pendiente de autorización); veredicto histórico de viabilidad preservado (`VIABLE CON CONDICIONES`); cero código de producción implementado ni dependencias instaladas; diferimiento de `DEC-11` al primer ADR de F2 y alcance inicial de F2 confirmados por el propietario; cierre formal de F1 e inicio de F2 autorizados por el propietario. *(Nota histórica de F1: los controles manuales de GitHub registrados como pendientes en `2026-12-04` quedaron configurados y verificados/confirmados al cierre de F3 el `2026-12-09`.)*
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
  - **Pendientes trasladados en el corte de F2 (`2026-12-06`):** (1) configuración manual de seguridad en GitHub a cargo del propietario *(resuelta al cierre de F3 el `2026-12-09`)*; (2) descarga e inspección de `DISTRITOS_LIMITES.zip` (IGN) **diferida/bloqueada** para tareas dependientes de F4 *(permanece vigente)*.
- **Dependencias:** Cierre formal de F1, respaldo Git (`280b276` y `f503276` en `origin/main`) y autorización expresa del propietario *(cumplidas)*.
- **Entregables completados:** [ADR-01](./docs/decisions/ADR-01-software-license.md)–[ADR-11](./docs/decisions/ADR-11-publication-retention-and-traceability.md) (`Aprobado`) + [LICENSE](./LICENSE), [ARCHITECTURE.md](./ARCHITECTURE.md), `docs/architecture/`, `docs/design-system/` (`#4DC6E2`), [docs/audits/F2-DECISION-REVIEW.md](./docs/audits/F2-DECISION-REVIEW.md) y [docs/decisions/owner-decision-brief.md](./docs/decisions/owner-decision-brief.md).
- **Criterios de aceptación:** Decisiones críticas (`DEC-01`–`DEC-14`, con `DEC-06` pospuesta) aprobadas y formalizadas; controles de privacidad, confianza geográfica y límites sanitarios integrados en el diseño; paquete tecnológico coherente definido sin ambigüedad; validaciones documentales aprobadas y respaldo Git autorizado.
- **Riesgos conocidos (vigentes para F4–F9):** Cuotas y *cold starts* (`~50–60 s`) de `Topología A` / Paquete 1 y tope `25 MiB` en `Cloudflare Pages` para `PMTiles`; compuerta IGN diferida antes de validación poligonal en F4.
- **Estado:** **`CERRADA FORMALMENTE`** (`2026-12-06`; `ADR-01`–`ADR-11` aprobados).

---

## F3 — Adquisición y procesamiento de información

- **Objetivo:** Implementar el pipeline trazable de ingesta de fuentes oficiales, almacenamiento crudo/versionado y procesamiento documental/OCR con control de calidad.
- **Alcance:** Conectores de adquisición según fuentes aprobadas en F1/F2, preservación de evidencia original (metadatos, fechas, hashes), pipeline de extracción/OCR, validación automática de esquemas y colas de revisión ante baja confianza.
- **Dependencias:** Arquitectura, modelo de datos y políticas aprobadas en F2.
- **Entregables:** Módulos de ingesta y procesamiento documental/OCR, pruebas automatizadas sobre muestras representativas, registro de linaje de fuentes y documentación operativa.
- **Criterios de aceptación:** Trazabilidad verificable desde cada registro procesado hasta su documento/fuente original; errores de ingesta y baja confianza OCR detectados y aislados sin sobrescribir datos validados; cobertura de pruebas definida en F2 superada.
- **Riesgos conocidos:** Errores silenciosos de OCR en tablas o escaneos degradados; caídas o cambios de estructura en fuentes externas; consumo elevado de recursos en procesamiento por lotes.
- **Estado actual:** **`COMPLETADA Y VERIFICADA` (`2026-12-09`)** — Desglose verificado en [backend/README.md](./backend/README.md) y [F3-closure-audit-consolidated.md](./docs/audits/F3-closure-audit-consolidated.md):
  - **Auditoría de código F3:** **`COMPLETADA Y VERIFICADA`** (`73` archivos auditados; corregidas validaciones de fuentes no verificadas, duplicados en lote, `AuditEvent` ORM, `AdministrativeArea`, `DocumentVersion`, `GeographicLocation` y DDL `FTS`/`AuditEvent`).
  - **Respaldo Git del primer bloque F3:** **`COMPLETADA Y VERIFICADA`** (`76` archivos respaldados en `origin/main`, commit `9af0ea9287e383661bbe161ee444adc622fed923`, excluyendo `renipress-dcat-metadata.xml` y `.venv/`).
  - **Workflow de CI con PostgreSQL/PostGIS efímero:** **`COMPLETADA Y VERIFICADA`** ([.github/workflows/backend-postgis-ci.yml](./.github/workflows/backend-postgis-ci.yml), commits `acd850b`, `ace09ad`, `fe9e8ac` y merge `da8ad25`; imagen fijada `postgis/postgis:17-3.5@sha256:01a6a70e41e6c4467c8f55f6063555ed72db2d6662cd0d571040d42eadaeb6f6`).
  - **Validación local no espacial (`SQLite`):** **`COMPLETADA Y VERIFICADA`** (`47` pruebas `pytest` offline aprobadas tras `F3-06`, `0` fallidas, `0` warnings; `4` `@pytest.mark.postgis` y `2` `@pytest.mark.live_source` omitidas en local sin simularse).
  - **Validación real PostgreSQL/PostGIS y búsqueda (`FTS`, `unaccent`, `pg_trgm`) + `AuditEvent` DB en CI:** **`COMPLETADA Y VERIFICADA`** *(GitHub Actions runs [`47889514632`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47889514632), [`47890049644`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47890049644), [`47934767254`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47934767254), [`47970900646`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47970900646), [`48087729279`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48087729279), `pull_request` [`48323714442`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48323714442)/[`48324617268`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48324617268) y post-merge [`48377341003`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48377341003): `15/15` pasos `success`, `47/47` pruebas no espaciales y `4/4` pruebas reales `PostGIS`/`FTS`/`unaccent`/`pg_trgm`/`AuditEvent` DB/ORM PostgreSQL aprobadas)*.
  - **Conector real `SRC-01` RENIPRESS / PNDA (`F3-03` + `F3-03-VALIDACIÓN`):** **`COMPLETADA Y VERIFICADA`** *(respaldado en `origin/main` mediante el commit `24cca7a7a66f55b4d20674bf78ea38951f96603d` y validado en CI PostgreSQL 17/PostGIS 3.5 run [`47934767254`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47934767254); adquisición controlada real `RENIPRESS_30-11-2026.csv` [`36,388` leídos, `36,368` válidos en staging, `20` sin `NOMBRE` rechazados, idempotencia `HTTP 304`/`SHA-256`, `0` publicaciones automáticas]; ver [connector-src01-renipress.md](./docs/architecture/connector-src01-renipress.md))*.
  - **Conector controlado `SRC-04` Gob.pe / MINSA (`F3-04` + `F3-04-RESPALDO-CI`):** **`COMPLETADO Y VALIDADO`** *(respaldado en `origin/main` mediante el commit `ac631b6945a7b316bb9da22a351c0fea4143ecbb` y validado en CI PostgreSQL 17/PostGIS 3.5 runs [`47970900646`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47970900646) y [`47971401629`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47971401629); modo estricto `METADATA_AND_LINK`, sin descarga de PDFs ni HTML crudo ni `?sheet=`/`&sheet=`; ver [connector-src04-gobpe-minsa.md](./docs/architecture/connector-src04-gobpe-minsa.md))*.
  - **Auditoría de cierre `F3-05` (`2026-12-08`, corte histórico):** **`F3 PARCIAL — BLOQUEOS RESOLUBLES IDENTIFICADOS`** ([docs/audits/F3-05-closure-audit.md](./docs/audits/F3-05-closure-audit.md)).
  - **Resolución de brechas `F3-06` + `F3-06-RESPALDO-CI` (`2026-12-08`):** **`COMPLETADA Y VERIFICADA`** ([docs/audits/F3-06-implementation-audit.md](./docs/audits/F3-06-implementation-audit.md)) — respaldada en `origin/main` mediante `c9bbb345cd7c9bee93573505168a9225b3552fea` (`F3-05`) y `f9d0e67afc29c0763fcf3f82f16602ca12af9f40` (`F3-06`, `26` archivos) y validada en GitHub Actions PostgreSQL 17 + PostGIS 3.5 run [`48087729279`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48087729279) (`job 147552707951`, `completed / success`).
  - **Cierre post-merge y DevSecOps (`2026-12-09`, [F3-closure-audit-consolidated.md](./docs/audits/F3-closure-audit-consolidated.md)):** **`COMPLETADA Y VERIFICADA`** — [PR `#1`](https://github.com/Blueisazul/salud-publica-platform/pull/1) fusionado en `main` (`da8ad25e626965386e5521b2ee28da53bd2fe7b5`), CI post-merge run [`48377341003`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48377341003) (`15/15` pasos `success`), Ruleset `29032373` (`Protect main`: check obligatorio `Django + PostgreSQL 17 + PostGIS 3.5 + FTS/unaccent/pg_trgm` + `Require branches to be up to date` ON) y `Dependency Graph` **verificados directamente vía API**, y *Dependabot alerts*, *Dependabot security updates*, *Secret scanning*, *Secret scanning alerts* y *Push protection* **confirmados ON por el propietario en GitHub UI**.
  - **Riesgos y pendientes conservados fuera del cierre de F3:** (1) advertencia no bloqueante de GitHub Actions sobre Node.js 20 en `actions/checkout@v4` y `actions/setup-python@v5` (mantenimiento futuro); (2) provisión SQL `REVOKE` del rol DBA reservada a **F9**; (3) validación territorial IGN (`DISTRITOS_LIMITES.zip`) diferida a **F4**; (4) sin producto público ni catálogo ciudadano habilitado; (5) OCR masivo (`DEC-06`) y piloto antirrábico pospuestos; (6) restricciones legales, de privacidad, trazabilidad y publicación intactas. *(Nota histórica al cierre de F3 el `2026-12-09`: F4 permanecía `NO INICIADA` en ese corte; posteriormente F4 fue iniciada y se encuentra `EN CURSO — PARCIAL`.)*

---

## F4 — Directorio sanitario y georreferenciación

- **Objetivo:** Construir y validar el directorio estructurado de establecimientos sanitarios con georreferenciación verificable y consulta cartográfica confiable.
- **Alcance:** Catálogo de establecimientos, normalización de direcciones, geocodificación con registro de precisión/fuente, visualización y búsqueda geográfica conforme a `DEC-07` y `DEC-08`, y mecanismos de verificación de ubicaciones.
- **Dependencias:** F2 (modelo de datos y ADRs cartográficos) y F3 (datos ingeridos y trazables).
- **Entregables:** API/capa de consulta del directorio sanitario, pipeline de normalización/georreferenciación, interfaz de consulta geográfica y pruebas de precisión y regresión.
- **Criterios de aceptación:** Cada establecimiento muestra fuente oficial, última fecha de verificación y nivel de precisión geográfica; las ubicaciones ambiguas o no verificadas se señalan explícitamente y no se presentan como validadas.
- **Riesgos conocidos:** Coordenadas erróneas que conduzcan a un centro inexistente o mal ubicado; duplicidad de registros entre distintas fuentes oficiales; límites de uso o licencias de proveedores cartográficos.
- **Estado actual:** **`EN CURSO — PARCIAL` (`2026-12-10`)**:
  - **`F4-01` (Auditoría de preparación F4):** **`COMPLETADO Y VERIFICADO`** ([docs/audits/F4-readiness-audit.md](./docs/audits/F4-readiness-audit.md)).
  - **`F4-02` (Cierre bypass Admin, flujo editorial Capa 2 → Capa 3, sincronización PostGIS `geom_point` y motor de calidad geográfica):** **Integrado en `origin/main`** mediante [PR `#3`](https://github.com/Blueisazul/salud-publica-platform/pull/3) (`294772a3ef8cd4afb240fc1e4b1d6f588ed3528c`, head `88582b1be414809417d20e22f89ec50932e00b55`), con CI PostgreSQL 17 + PostGIS 3.5 en `completed / success` (`15/15` pasos) en [`48568001696`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48568001696) (`pull_request`) y [`48574327731`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731) (`push` en `main`), y `63 passed, 0 failed, 7 skipped` verificados localmente sobre el mismo árbol (`5` `@pytest.mark.postgis` + `2` `@pytest.mark.live_source`). **Estado de cierre formal (`F4-02-CIERRE`): `PARCIAL`** ([docs/audits/F4-02-CIERRE-AUDIT.md](./docs/audits/F4-02-CIERRE-AUDIT.md)) hasta inspeccionar los logs brutos de Steps `6`–`11` del Job `149250619690` (`HTTP 403 Forbidden` en API sin autenticación GitHub) para certificar individualmente las `5` pruebas PostGIS y la salida literal de migraciones. Controles vigentes intactos: `public_catalog_enabled = False`, `DECLARADA_EN_PERU` no mapeable e IGN diferido.
  - **Condición de desbloqueo para `F4-03`+:** **`F4-03` NO está desbloqueado todavía** hasta completar la verificación de logs brutos y el cierre formal de `F4-02`. Pendiente posterior (bajo autorización expresa): compuerta territorial IGN (`DISTRITOS_LIMITES.zip`, licencia y 9 criterios + `ST_Contains`), API de lectura controlada `/api/v1/establishments*` con throttling y lista blanca, y validación integral de cierre de F4.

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

# Contexto del Proyecto — SANVIA

> **Estado del documento:** Actualizado el `2026-12-10` tras la fusión de [PR `#1`](https://github.com/Blueisazul/salud-publica-platform/pull/1) (`da8ad25`), [PR `#2`](https://github.com/Blueisazul/salud-publica-platform/pull/2) (`6df66b1`) y [PR `#3`](https://github.com/Blueisazul/salud-publica-platform/pull/3) (`294772a`, head `88582b1`) y la auditoría [`F4-02-CIERRE`](./docs/audits/F4-02-CIERRE-AUDIT.md): **F3 `COMPLETADA Y VERIFICADA`** · **F4 `EN CURSO — PARCIAL`** (`F4-01` `COMPLETADO Y VERIFICADO`; `F4-02` integrado en `origin/main` con CI [`48568001696`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48568001696) y [`48574327731`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731) en `completed / success` [`15/15` pasos], **cierre formal `PARCIAL`** pendiente de verificación línea-a-línea de logs crudos del Job `149250619690` por `HTTP 403 Forbidden`; `public_catalog_enabled = False`, `DECLARADA_EN_PERU` no mapeable, compuerta IGN diferida y `F4-03` **no desbloqueado**).
> **Última actualización:** 2026-12-10.

## 1. Identidad y estado de continuidad

- **Nombre del proyecto:** SANVIA
- **Repositorio GitHub:** [Blueisazul/salud-publica-platform](https://github.com/Blueisazul/salud-publica-platform) *(conserva el slug inicial; renombrado internamente a SANVIA en `d48edbf`)*.
- **Jurisdicción inicial verificada en F1:** Perú.
- **Estado por fases:**
  - **F0 (Auditoría e inicialización):** **`COMPLETADA Y RESPALDADA`** en `origin/main` (commit `280b276`).
  - **F1 (Investigación y viabilidad):** **`CERRADA FORMALMENTE`** (`2026-12-04`, respaldo completo en `f503276`) — `6/6` entregables de investigación (`INV-01` a `INV-05` + `F1-06`) aceptados y respaldados en `origin/main` (línea base `280b276` y acta de cierre formal en `f503276`, excluyendo `docs/research/source-samples/renipress-dcat-metadata.xml` del respaldo público); veredicto histórico preservado: **`VIABLE CON CONDICIONES`**.
  - **F2 (Arquitectura y diseño funcional):** **`CERRADA FORMALMENTE`** (`2026-12-06`) — Línea base documental reconciliada respaldada en `origin/main` (`f503276`) y decisiones formalizadas por aprobación expresa del propietario: **`11/11` ADRs del MVP aprobados** ([ADR-01](./docs/decisions/ADR-01-software-license.md)–[ADR-11](./docs/decisions/ADR-11-publication-retention-and-traceability.md)), bajo **Paquete 1** (`Django + DRF`, `PostgreSQL + PostGIS`, `17` entidades, `HTTPX/BS4/Pydantic/pandas/pytest`, `Vue 3 + TS + Vite + Tailwind CSS v4`, `MapLibre GL JS + PMTiles` `<25 MiB` + Lista, `Cloudflare Pages/Workers + Render Free Web + Neon Free PostGIS + GitHub Actions`), **color principal `#4DC6E2`** y **Opción 1** para `SUSTITUIDO`; `DEC-06` (OCR masivo) y orientación rabia/mordeduras siguen **pospuestas**.
  - **F3 (Adquisición y procesamiento):** **`COMPLETADA Y VERIFICADA` (`2026-12-09`)** —
    - *Auditoría de código F3:* **`COMPLETADA Y VERIFICADA`** (`73` archivos auditados + hallazgos corregidos).
    - *Respaldo Git del primer bloque F3:* **`COMPLETADA Y VERIFICADA`** (`76` archivos en `origin/main`, commit `9af0ea9287e383661bbe161ee444adc622fed923`).
    - *Workflow CI PostgreSQL/PostGIS efímero:* **`COMPLETADA Y VERIFICADA`** ([.github/workflows/backend-postgis-ci.yml](./.github/workflows/backend-postgis-ci.yml), commits `acd850b` / `ace09ad` / `fe9e8ac` / merge `da8ad25`, imagen `postgis/postgis:17-3.5@sha256:01a6a70e41e6c4467c8f55f6063555ed72db2d6662cd0d571040d42eadaeb6f6`).
    - *Validación local no espacial (`SQLite`):* **`COMPLETADO Y VERIFICADO`** (`47` pruebas `pytest` offline aprobadas tras `F3-06`, `0` fallidas, `0` advertencias; `4` pruebas `@pytest.mark.postgis` y `2` `@pytest.mark.live_source` omitidas por defecto).
    - *Validación real PostgreSQL/PostGIS, búsqueda (`FTS`, `unaccent`, `pg_trgm`) y `AuditEvent` DB en CI:* **`COMPLETADA Y VERIFICADA`** en `push`, `pull_request` y post-merge sobre `da8ad25e626965386e5521b2ee28da53bd2fe7b5` (runs [`47889514632`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47889514632), [`47934767254`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47934767254), [`47970900646`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47970900646), [`48087729279`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48087729279), `pull_request` [`48323714442`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48323714442)/[`48324617268`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48324617268) y post-merge [`48377341003`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48377341003) — job `148565569711`, `15/15` pasos `completed / success`).
    - *Conector real `SRC-01` RENIPRESS / PNDA (`F3-03` + `F3-03-VALIDACIÓN`):* **`COMPLETADA Y VERIFICADA`** (respaldado en `24cca7a7a66f55b4d20674bf78ea38951f96603d` y validado en CI run [`47934767254`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47934767254); licencia `ODC-By`, `robots.txt` `Crawl-delay: 10`, descarga streaming controlada `RENIPRESS_30-11-2026.csv` [`36,388` leídos / `36,368` válidos en staging / `20` sin `NOMBRE` rechazados], idempotencia `HTTP 304` + `SHA-256`, artefacto crudo en `backend/var/` excluido de Git y `0` publicaciones automáticas; ver [connector-src01-renipress.md](./docs/architecture/connector-src01-renipress.md)).
    - *Conector controlado `SRC-04` Gob.pe / MINSA (`F3-04` + `F3-04-RESPALDO-CI`):* **`COMPLETADO Y VALIDADO`** (respaldado en `ac631b6945a7b316bb9da22a351c0fea4143ecbb` y validado en CI runs [`47970900646`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47970900646) y [`47971401629`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/47971401629); modo estricto `METADATA_AND_LINK` bajo `Art. 9.b D.L. N.° 822`, prohibiendo `?sheet=`/`&sheet=` y descarga de PDFs; ver [connector-src04-gobpe-minsa.md](./docs/architecture/connector-src04-gobpe-minsa.md)).
    - *Auditoría de cierre `F3-05` (`2026-12-08`):* **`COMPLETADA Y VERIFICADA`** (respaldada en `c9bbb345cd7c9bee93573505168a9225b3552fea`; [F3-05-closure-audit.md](./docs/audits/F3-05-closure-audit.md)).
    - *Resolución de brechas `F3-06` + `F3-06-RESPALDO-CI` (`2026-12-08`):* **`COMPLETADA Y VERIFICADA`** ([F3-06-implementation-audit.md](./docs/audits/F3-06-implementation-audit.md)) — respaldada en `f9d0e67afc29c0763fcf3f82f16602ca12af9f40` y validada en CI PostgreSQL 17 + PostGIS 3.5 run [`48087729279`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48087729279) (`job 147552707951` `completed / success`): `StagingPromotionService` + `promote_staging_records`, `Evidence.factual_metadata_json` + reprocesamiento `FACTUAL_METADATA` para `SRC-04` (`raw_payload_json=None`), `EvidenceAdmin`/`IngestionRunAdmin`/`AuditEventAdmin` en solo lectura, `SourceFreshnessChecker` + `check_source_freshness` (`DEC-14`), ampliación no destructiva de `EstablishmentType.classification` (`512` chars) y reconciliación documental.
    - *Cierre post-merge y DevSecOps (`2026-12-09`, [F3-closure-audit-consolidated.md](./docs/audits/F3-closure-audit-consolidated.md)):* **`COMPLETADA Y VERIFICADA`** — [PR `#1`](https://github.com/Blueisazul/salud-publica-platform/pull/1) fusionado en `main` (`da8ad25e626965386e5521b2ee28da53bd2fe7b5`), CI post-merge run [`48377341003`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48377341003) (`15/15` pasos `success`), Ruleset `29032373` (`Protect main`: check obligatorio `Django + PostgreSQL 17 + PostGIS 3.5 + FTS/unaccent/pg_trgm` + `Require branches to be up to date` ON) y `Dependency Graph` **verificados directamente vía API**, y *Dependabot alerts*, *Dependabot security updates*, *Secret scanning*, *Secret scanning alerts* y *Push protection* **confirmados ON por el propietario en GitHub UI**.
  - **F4 (Directorio sanitario y georreferenciación):** **`EN CURSO — PARCIAL` (`2026-12-10`)** — `F4-01` (`COMPLETADO Y VERIFICADO`, [F4-readiness-audit.md](./docs/audits/F4-readiness-audit.md)); `F4-02` integrado en `origin/main` mediante [PR `#3`](https://github.com/Blueisazul/salud-publica-platform/pull/3) (`294772a3ef8cd4afb240fc1e4b1d6f588ed3528c`, head `88582b1be414809417d20e22f89ec50932e00b55`: cierre de bypass en Django Admin, `EstablishmentEditorialService` Capa 2 → Capa 3 con revisión humana y auditoría, migración aditiva `0003` con `CheckConstraint`s e índices, sincronización PostGIS `geom_point` SRID `4326` y motor determinista `geo_quality.py`), con CI PostgreSQL 17 + PostGIS 3.5 en `completed / success` (`15/15` pasos) en [`48568001696`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48568001696) (`pull_request`) y [`48574327731`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731) (`push` en `main`), y cierre formal en estado prudente **`PARCIAL`** ([F4-02-CIERRE-AUDIT.md](./docs/audits/F4-02-CIERRE-AUDIT.md)) hasta inspeccionar los logs crudos de Steps `6`–`11` del Job `149250619690` (`HTTP 403 Forbidden` sin auth GitHub). Permanecen intactos `SANVIA_PUBLIC_CATALOG_ENABLED = False`, `DECLARADA_EN_PERU` no mapeable y la compuerta IGN diferida; **`F4-03` no está desbloqueado**.
  - **F5–F9:** **`NO INICIADA`**.
- **Estado técnico real:** Motor completo de adquisición y procesamiento F3 más endurecimiento geoespacial y editorial `F4-02` (`Django + DRF`, `17` entidades, `SourceConnector`, `StagingIngestionPipeline`, `SRC-01` RENIPRESS, `SRC-04` Gob.pe/MINSA, promoción controlada staging → Capa 2, `EstablishmentEditorialService` Capa 2 → Capa 3, migración `0003`, trigger PostGIS `trg_geo_location_sync_geom_point`, motor `geo_quality.py`, endurecimiento Admin solo lectura y frescura `DEC-14`) integrados en `origin/main` (`294772a`) con ejecución CI PostgreSQL `17` + PostGIS `3.5` en `completed / success` (`15/15` pasos en runs [`48377341003`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48377341003) [cierre F3], [`48568001696`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48568001696) [PR `#3`] y [`48574327731`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731) [post-merge PR `#3`, pendiente lectura de logs crudos Job `149250619690`]); sin frontend, sin catálogo ciudadano ni publicación pública y sin servicios desplegados.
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
- **Candidatos OSS evaluados en F1 (resueltos y aprobados posteriormente en `ADR-01`–`ADR-11` al cierre de F2):** `Django` vs. `FastAPI`, `PostgreSQL + PostGIS + FTS` (y `SQLite` local), `Vue 3 + TypeScript`, `MapLibre GL JS` / `Leaflet` + `PMTiles` estático de Perú, `HTTPX` / `Requests` + `Beautiful Soup`, `Pydantic` + `pandas` + `pytest`, `django-simple-history` + `django-fsm-2` (+ evaluar `Wagtail`) y `QGIS` solo como herramienta offline de QA.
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

## 6. Estado de cierre de F3 y pendientes vigentes para fases posteriores

- **Hitos completados y verificados (`2026-12-04` a `2026-12-09`):**
  1. Exclusión permanente de `docs/research/source-samples/renipress-dcat-metadata.xml` vía `.gitignore` (copia local conservada).
  2. Respaldo Git de la línea base F0–F1 (`280b276`) y de la documentación reconciliada de F2 (`f503276af9af6de88bc7370d61dbeac57cd16bca`, `Apache-2.0` detectada en GitHub).
  3. **Aprobación expresa de `ADR-01`–`ADR-11`** (`2026-12-04` / `2026-12-06`) y **cierre formal de F2** (`6df20a7`).
  4. **Cierre de F3 (`2026-12-09`, `COMPLETADA Y VERIFICADA`):** integración de [PR `#1`](https://github.com/Blueisazul/salud-publica-platform/pull/1) en `main` (`da8ad25e626965386e5521b2ee28da53bd2fe7b5`), CI post-merge PostgreSQL 17 + PostGIS 3.5 (run [`48377341003`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48377341003), `15/15` pasos `success`), Ruleset `29032373` (`Protect main`: `deletion`, `non_fast_forward`, `pull_request`, check obligatorio `Django + PostgreSQL 17 + PostGIS 3.5 + FTS/unaccent/pg_trgm` y `Require branches to be up to date` ON) y `Dependency Graph` **verificados directamente vía API**, y *Dependabot alerts*, *Dependabot security updates*, *Secret scanning*, *Secret scanning alerts* y *Push protection* **confirmados ON por el propietario en GitHub UI**.
- **Riesgos y pendientes que permanecen vigentes tras el cierre de F3:**
  1. **Mantenimiento de GitHub Actions (Node.js 20):** advertencia no bloqueante sobre deprecación de Node.js 20 en `actions/checkout@v4` y `actions/setup-python@v5` (run `48377341003`); no es fallo de CI ni bloqueo de F3.
  2. **Provisión SQL `REVOKE` (F9):** los permisos `REVOKE UPDATE, DELETE, TRUNCATE` para el rol DBA/aplicación en PostgreSQL permanecen reservados al aprovisionamiento real en **F9**.
  3. **Compuerta del IGN (DIFERIDA para F4):** descarga, inspección y validación territorial de `DISTRITOS_LIMITES.zip` (`ODC-By`) pendiente para las tareas geográficas de **F4**; no descargar ni incorporar sin autorización expresa.
  4. **Sin producto público ni despliegue:** no existe todavía un producto público desplegado, frontend ni catálogo ciudadano habilitado.
  5. **Módulos pospuestos y restricciones permanentes:** no iniciar OCR masivo (`DEC-06`) ni el piloto de orientación antirrábica; conservar íntegras las restricciones legales, de privacidad, trazabilidad y publicación (`public_catalog_enabled = False`, `DECLARADA_EN_PERU` no mapeable, IGN diferido a `F4-03`). **F4 permanece `PARCIAL` (no completada)** y **`F4-03` permanece bloqueado** hasta completar la verificación de logs brutos de Steps `6`–`11` del Job `149250619690` para el cierre formal de `F4-02` ([F4-02-CIERRE-AUDIT.md](./docs/audits/F4-02-CIERRE-AUDIT.md)) y obtener autorización expresa para bloques posteriores (`F4-03`+).

## 7. Documentación relacionada

- [README.md](./README.md) | [ROADMAP.md](./ROADMAP.md) | [ARCHITECTURE.md](./ARCHITECTURE.md) | [CHANGELOG.md](./CHANGELOG.md) | [LICENSE](./LICENSE)
- [SECURITY.md](./SECURITY.md) | [CONTRIBUTING.md](./CONTRIBUTING.md)
- [docs/audits/BLOCK-00-repository-audit.md](./docs/audits/BLOCK-00-repository-audit.md) | [docs/audits/F2-DECISION-REVIEW.md](./docs/audits/F2-DECISION-REVIEW.md) | [docs/audits/F3-closure-audit-consolidated.md](./docs/audits/F3-closure-audit-consolidated.md) | [docs/audits/F4-readiness-audit.md](./docs/audits/F4-readiness-audit.md) | [docs/audits/F4-02-CIERRE-AUDIT.md](./docs/audits/F4-02-CIERRE-AUDIT.md) | [docs/decisions/owner-decision-brief.md](./docs/decisions/owner-decision-brief.md) | [docs/decisions/decision-register.md](./docs/decisions/decision-register.md) | [ADR-01](./docs/decisions/ADR-01-software-license.md) | [ADR-02](./docs/decisions/ADR-02-backend-framework.md) | [ADR-03](./docs/decisions/ADR-03-database-engine.md) | [ADR-04](./docs/decisions/ADR-04-geospatial-and-territorial-limits.md) | [ADR-05](./docs/decisions/ADR-05-search-strategy.md) | [ADR-06](./docs/decisions/ADR-06-data-model-and-traceability.md) | [ADR-07](./docs/decisions/ADR-07-frontend-architecture.md) | [ADR-08](./docs/decisions/ADR-08-deployment-and-zero-budget-hosting.md) | [ADR-09](./docs/decisions/ADR-09-data-acquisition-and-update-strategy.md) | [ADR-10](./docs/decisions/ADR-10-cartography-and-map-rendering.md) | [ADR-11](./docs/decisions/ADR-11-publication-retention-and-traceability.md)
- [docs/architecture/f2-design-report.md](./docs/architecture/f2-design-report.md) | [docs/architecture/data-model.md](./docs/architecture/data-model.md) | [docs/architecture/security-privacy-model.md](./docs/architecture/security-privacy-model.md) | [docs/architecture/ux-ui-and-api-contracts.md](./docs/architecture/ux-ui-and-api-contracts.md) | [docs/architecture/deployment-and-hosting-evaluation.md](./docs/architecture/deployment-and-hosting-evaluation.md) | [docs/architecture/publication-and-retention-policy.md](./docs/architecture/publication-and-retention-policy.md)
- [docs/design-system/sanvia-design-system.md](./docs/design-system/sanvia-design-system.md) | [design-tokens.md](./docs/design-system/design-tokens.md) | [component-guidelines.md](./docs/design-system/component-guidelines.md) | [accessibility.md](./docs/design-system/accessibility.md) | [page-specifications.md](./docs/design-system/page-specifications.md)
- [docs/research/source-inventory.md](./docs/research/source-inventory.md) | [docs/research/legal-research.md](./docs/research/legal-research.md) | [docs/research/oss-evaluation.md](./docs/research/oss-evaluation.md) | [docs/research/geospatial-research.md](./docs/research/geospatial-research.md) | [docs/research/competitive-analysis.md](./docs/research/competitive-analysis.md) | [docs/research/feasibility-report.md](./docs/research/feasibility-report.md)

---

# Arquitectura del MVP — SANVIA (Diseño Aprobado F2)

> **Estado arquitectónico actual (`2026-12-10`):** **DISEÑO F2 CERRADO FORMALMENTE (`2026-12-06`, `ADR-01`–`ADR-11` APROBADOS), FASE F3 `COMPLETADA Y VERIFICADA` (`2026-12-09`, [PR `#1`](https://github.com/Blueisazul/salud-publica-platform/pull/1) `da8ad25`, [PR `#2`](https://github.com/Blueisazul/salud-publica-platform/pull/2) `6df66b1`, CI [`48377341003`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48377341003)) Y FASE F4 `EN CURSO — PARCIAL` (`F4-01` `COMPLETADO Y VERIFICADO`; `F4-02` integrado en `origin/main` mediante [PR `#3`](https://github.com/Blueisazul/salud-publica-platform/pull/3) `294772a` con CI [`48568001696`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48568001696)/[`48574327731`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731) en `completed / success` [`15/15` pasos], cierre formal `PARCIAL` por logs brutos `HTTP 403`; `SANVIA_PUBLIC_CATALOG_ENABLED = False`, `DECLARADA_EN_PERU` no mapeable, IGN diferido, SIN PRODUCTO PÚBLICO, SIN FRONTEND NI SERVICIOS DESPLEGADOS).**
> - **Licencia aprobada (`DEC-11`):** **`Apache-2.0`** ([ADR-01](./docs/decisions/ADR-01-software-license.md), [LICENSE](./LICENSE)).
> - **ADRs técnicos en estado `Aprobado` (`10`, `2026-12-06`):** [ADR-02](./docs/decisions/ADR-02-backend-framework.md) (`DEC-01`), [ADR-03](./docs/decisions/ADR-03-database-engine.md) (`DEC-03`), [ADR-04](./docs/decisions/ADR-04-geospatial-and-territorial-limits.md) (`DEC-07`, IGN diferido), [ADR-05](./docs/decisions/ADR-05-search-strategy.md) (`DEC-09`), [ADR-06](./docs/decisions/ADR-06-data-model-and-traceability.md) (`DEC-10`), [ADR-07](./docs/decisions/ADR-07-frontend-architecture.md) (`DEC-02`, Paquete 1 + `#4DC6E2`), [ADR-08](./docs/decisions/ADR-08-deployment-and-zero-budget-hosting.md) (`DEC-04`, Paquete 1 / `Topología A`), [ADR-09](./docs/decisions/ADR-09-data-acquisition-and-update-strategy.md) (`DEC-05`/`DEC-14`), [ADR-10](./docs/decisions/ADR-10-cartography-and-map-rendering.md) (`DEC-08`, `MapLibre GL JS + PMTiles` `<25 MiB` + Lista) y [ADR-11](./docs/decisions/ADR-11-publication-retention-and-traceability.md) (`DEC-12`/`DEC-13`, Opción 1 `SUSTITUIDO`).
> - **Documentación detallada de diseño F2 (`Aprobado`):** [Informe Integral de Diseño F2](./docs/architecture/f2-design-report.md) | [Modelo de Datos](./docs/architecture/data-model.md) | [Modelo de Seguridad y Privacidad](./docs/architecture/security-privacy-model.md) | [UX/UI y Contratos API](./docs/architecture/ux-ui-and-api-contracts.md) | [Evaluación de Despliegue US\$0](./docs/architecture/deployment-and-hosting-evaluation.md) | [Política de Publicación y Conservación](./docs/architecture/publication-and-retention-policy.md) | [Sistema de Diseño SANVIA (`#4DC6E2`)](./docs/design-system/sanvia-design-system.md) | [Paquete de Decisión](./docs/decisions/owner-decision-brief.md).

---

## 1. Estado real verificado y alcance confirmado del MVP

Comprobado en el repositorio local y remoto (`origin/main` @ `294772a3ef8cd4afb240fc1e4b1d6f588ed3528c`, auditoría `F4-02-CIERRE` el `2026-12-10`):
- **Estado técnico real:**
  - **F3 (`COMPLETADA Y VERIFICADA`, `2026-12-09`, [PR `#1`](https://github.com/Blueisazul/salud-publica-platform/pull/1) `da8ad25` + [PR `#2`](https://github.com/Blueisazul/salud-publica-platform/pull/2) `6df66b1`, [F3-closure-audit-consolidated.md](./docs/audits/F3-closure-audit-consolidated.md)):** Implementado y validado en [backend/](./backend/README.md) el motor completo de F3 (`Django 6.1.4 + DRF 3.18.3`, `17` entidades aprobadas, `SourceConnector`, `PoliteHttpClient`, conectores `SRC-01` RENIPRESS y `SRC-04` Gob.pe/MINSA en modo `METADATA_AND_LINK`, `StagingIngestionPipeline`, `StagingPromotionService` con conciliación protectora de campos curados y reversibilidad auditable, reprocesamiento factual `SRC-04` sin HTML/PDFs, endurecimiento solo lectura de `EvidenceAdmin`/`IngestionRunAdmin`/`AuditEventAdmin` y comprobación de frescura `DEC-14`), con validación CI PostgreSQL 17 + PostGIS 3.5 en `push` ([`48087729279`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48087729279)), `pull_request` ([`48323714442`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48323714442) / [`48324617268`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48324617268)) y post-merge ([`48377341003`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48377341003), `15/15` pasos `success`), Ruleset `29032373` (`Protect main` + check obligatorio CI) y `Dependency Graph` verificados vía API y controles de seguridad confirmados por el propietario.
  - **F4 (`EN CURSO — PARCIAL`, `2026-12-10`, [F4-readiness-audit.md](./docs/audits/F4-readiness-audit.md) + [F4-02-CIERRE-AUDIT.md](./docs/audits/F4-02-CIERRE-AUDIT.md)):** `F4-01` (`COMPLETADO Y VERIFICADO`); `F4-02` integrado en `origin/main` mediante [PR `#3`](https://github.com/Blueisazul/salud-publica-platform/pull/3) (`294772a`, head `88582b1`) incorporando endurecimiento solo lectura `StrictlyReadOnlyGovernanceAdmin` en las `6` entidades de `establishments` y `ValidationIssue`/`Review`, el servicio editorial auditado `EstablishmentEditorialService` (Capa 2 → Capa 3 con `PublicationDisabledError` mientras `SANVIA_PUBLIC_CATALOG_ENABLED = False`), la migración aditiva `0003` (`CheckConstraint`s e índices), la sincronización PostGIS de `geom_point` (`trg_geo_location_sync_geom_point`, SRID `4326`, orden `(lon, lat)`, bloqueo de `DECLARADA_EN_PERU`) y el motor determinista `geo_quality.py`. Las ejecuciones CI [`48568001696`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48568001696) (`pull_request`) y [`48574327731`](https://github.com/Blueisazul/salud-publica-platform/actions/runs/48574327731) (`push` en `main`) concluyeron `completed / success` (`15/15` pasos); el cierre formal de `F4-02` permanece en estado prudente **`PARCIAL`** hasta inspeccionar los logs crudos de Steps `6`–`11` del Job `149250619690` (`HTTP 403 Forbidden` sin auth GitHub), por lo que **`F4-03` no está desbloqueado**.
  - **Pendientes vigentes conservados:** inspección de logs crudos Job `149250619690` para cierre formal de `F4-02`, advertencia no bloqueante de Node.js 20 en `actions/checkout@v4`/`actions/setup-python@v5`, provisión SQL `REVOKE` DBA en F9, compuerta territorial IGN diferida a `F4-03` y `0` endpoints públicos de catálogo, frontend o servicios desplegados.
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

Siguiendo la directriz expresa del propietario (`DEC-02` / [ADR-07](./docs/decisions/ADR-07-frontend-architecture.md)), el **frontend ciudadano es una aplicación independiente** que consume únicamente la API REST `/api/v1/*`, mientras el **backend opera como monolito modular** con administración interna aislada (`Django Admin`, aprobado en `ADR-02`) y proceso batch de ingesta separado:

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

## 7. Stack arquitectónico aprobado (`2026-12-06`; núcleo backend y pruebas instalados localmente en `.venv` durante F3)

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
