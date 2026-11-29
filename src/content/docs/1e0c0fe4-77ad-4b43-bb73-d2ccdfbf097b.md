---
title: R5-4-INFO
category: ruta
description: ''
createdAt: 2026-11-29T03:35:00.000Z
updatedAt: 2026-11-29T03:35:00.000Z
---

Ran inspect 4 secondary portals and robots.txt · Exited with code 1
Created inspect_4_portals.py
Ran execute inspection of 4 portals
Created deep_inspect_4_portals.py
Ran deep inspect 4 secondary portals
Ran inspect ConvocatoriasPeruHoy HTML
Ran inspect bottom of ConvocatoriasPeruHoy
Ran inspect cargarJSON in ConvocatoriasPeruHoy
Ran find JSON_URL in ConvocatoriasPeruHoy · Exited with code 1
Created inspect_cph_json.py
Ran inspect ConvocatoriasPeruHoy JSON feed
Created inspect_ce_detail.py
Ran inspect ConvocatoriasEstado detail pages
Ran inspect links in MINJUS detail page · Exited with code 1
Created inspect_minjus.py
Ran run inspect_minjus.py · Exited with code 1
Created inspect_cp_es.py
Ran inspect convocatorias.pe and empleasuyo.com
Created check_licenses.py
Ran check repo licenses on GitHub
Created get_repo_trees.py
Ran get repo trees from GitHub API
Ran fetch convocatorias_client.py
Created inspect_mtpe_ckan.py
Ran query CKAN API for MTPE datasets · Exited with code 1
Edited inspect_mtpe_ckan.py
Ran run CKAN inspection of MTPE datasets
Ran check CKAN response format
Created inspect_mtpe_ckan2.py
Ran run inspect_mtpe_ckan2.py
Created inspect_csv_header.py
Ran inspect CSV headers of MTPE datasets
Ran find TASK-R5-04 in roadmap
Created temp_audit.md
Created R5-04-COMPLEMENTARY-SOURCES-AND-OSS-EVALUATION.md
Analyzed VELORA-MASTER-ROADMAP.md:L250-310
Analyzed VELORA-MASTER-ROADMAP.md:L310-350
Edited VELORA-MASTER-ROADMAP.md
Ran run validation suite
Ran check git status
Analyzed R5-04-COMPLEMENTARY-SOURCES-AND-OSS-EVALUATION.md:L1-100
Analyzed R5-04-COMPLEMENTARY-SOURCES-AND-OSS-EVALUATION.md:L101-229

# INFORME TÉCNICO DE INVESTIGACIÓN COMPLEMENTARIA R5.4
## Evaluación de Fuentes Secundarias, Datos Abiertos y Proyectos OSS para Velora

Documento de auditoría creado: [`docs/audits/R5-04-COMPLEMENTARY-SOURCES-AND-OSS-EVALUATION.md`](file:///c:/Users/sant1/Downloads/EmpleoWeb/docs/audits/R5-04-COMPLEMENTARY-SOURCES-AND-OSS-EVALUATION.md)  
Roadmap actualizado: [`docs/roadmap/VELORA-MASTER-ROADMAP.md`](file:///c:/Users/sant1/Downloads/EmpleoWeb/docs/roadmap/VELORA-MASTER-ROADMAP.md)

---

### 1. Identificación y alcance

- **Proyecto:** Velora (`Blueisazul/WebRutaSistemas`).
- **Fase del Roadmap:** R5 — Cobertura nacional de oportunidades (Evaluación técnica complementaria).
- **Rol:** Senior Software Architect, OSS Integration Specialist, Technical Auditor y responsable de gobernanza de fuentes.
- **Clasificación:** `[INVESTIGACIÓN_TÉCNICA]` + `[REUTILIZACIÓN_INTERNA]`.
- **Modo:** `READ-ONLY` estricto sobre datos y catálogo (0 modificaciones en `data/opportunities.json`, 0 mutaciones en staging/inbox, 0 conectores implementados, 0 dependencias añadidas, 0 operaciones git).
- **Alcance evaluado:** 
  1. Cuatro portales secundarios pendientes (`convocatoriasestado.pe`, `convocatorias.pe`, `empleasuyo.com`, `convocatoriasperuhoy.com`) y el estado vigente de `laboral.pe`.
  2. Dos proyectos de código abierto comunitarios (`gov-ai-scout` y `aiesec-opportunities`).
  3. Dos datasets oficiales del MTPE publicados en `datosabiertos.gob.pe` (Vacantes y Competencias de la Bolsa de Trabajo).

---

### 2. Metodología y limitaciones de la investigación

- **Metodología empírica:** Sondas HTTP directas y no intrusivas (`HEAD`, `GET` acotados), inspección de encabezados, árboles de dependencias, políticas `robots.txt`, microdatos JSON-LD, feeds RSS/Sitemaps, metadatos y schemas CKAN API de `datosabiertos.gob.pe`, y análisis estático de repositorios OSS en GitHub.
- **Parámetros de cortesía:** Intervalos mínimos de 2,0 a 2,5 segundos entre solicitudes; User-Agent descriptivo de auditoría técnica; muestreos limitados a 1–3 páginas por fuente.
- **Limitaciones encontradas:**
  - `convocatoriasestado.pe`: Ausencia de API pública oficial o feed RSS; presencia de rate-limiting ante ráfagas cortas no espaciadas; enlaces salientes externos enrutados a veces mediante `/ir/` (monetización/afiliación).
  - `convocatorias.pe`: Ausencia de buscador temático por URL limpia; páginas pesadas (>1 MB de HTML) con intermediación previa a las bases oficiales.
  - `datosabiertos.gob.pe`: Desfase temporal de los archivos descargables (15 meses de antigüedad real) y anonimización criptográfica total de los empleadores (`IDEMPRESA`).
  - Proyectos OSS: Uno carece por completo de archivo de licencia (`aiesec-opportunities`), lo que prohíbe legalmente la copia o adaptación de su código.

---

### 3. Evaluación de portales secundarios (Matriz de 5 fuentes)

| Portal | Operador y Perfil | Cobertura y Relevancia TI | Mecanismos Técnicos | Calidad de Enlaces | Dictamen de Gobernanza |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`convocatoriasestado.pe`** | Privado especializado (Marca comercial registrada) | **Muy Alta:** >2,857 convocatorias activas; **129 vacantes de TI** vigentes bajo `/convocatorias/?q=sistemas`. | HTML server-rendered, microdatos JSON-LD en fichas, sin CAPTCHA. `robots.txt` permite `/convocatorias/`. | **Alta:** Enlaces directos a bases institucionales (`gob.pe`, portales CAS). | **`RECOMMEND_FOR_ASSISTED_DISCOVERY`** *(P1)* |
| **`www.convocatorias.pe`** | Portal privado de avisos de larga data | **Media-Alta:** Diversas vacantes TI, pero sin filtro temático por URL limpia (>340 links por página). | HTML pesado (>1 MB/pág), sin JSON-LD nativo ni RSS público. | **Media:** Redirige a páginas intermedias internas antes de la entidad oficial. | **`MANUAL_RADAR_ONLY`** *(P3)* |
| **`empleasuyo.com`** | Blog personal en WordPress | **Nula:** 0 avisos de TI identificados (100% salud y agropecuario). | WordPress estándar, feed RSS en `/feed/` (solo 1 KB con texto truncado). | **Baja:** Notas breves con enlaces dispersos. | **`REJECT`** *(Descarte formal)* |
| **`convocatoriasperuhoy.com`** | Proyecto personal (`kenfsagitario14`) | **Baja y Obsoleta:** 68 avisos estáticos; último scraping el **30-04-2026**. | Frontend SPA que lee JSON en GitHub Pages. `robots.txt` responde HTTP 404. | **Pésima:** Requisitos genéricos e inventados sin respaldo factual. | **`REJECT`** *(Descarte formal)* |
| **`laboral.pe`** | Agregador con feed RSS | **Marginal (1% TI):** Revalidado en `R5-04-04`. Enlaces salientes a SERVIR con HTTP 503 (Imperva). | RSS sin links a fuentes primarias; HTML con WAF. | **Nula:** Cero enlaces directos a entidades oficiales. | **`REMAINS_RETIRED`** *(Confirmado retirado)* |

---

### 4. Evaluación de proyectos OSS

#### A. `JavierPachas/gov-ai-scout`
- **Licencia:** **MIT License** confirmada (Copyright 2026 Javier Pachas).
- **Stack:** Next.js 14 (App Router), Tailwind CSS, Supabase Postgres (Docker local), Claude API.
- **Análisis de Dominio:** Diseñado para consultores independientes que buscan procesos de contratación pública bajo la Ley de Contrataciones del Estado (licitaciones SEACE, órdenes de servicio <= 8 UIT, OECE OCDS). Requiere RNP y emisión de facturas. No aplica a vacantes laborales dependientes (CAS, 728, 276) ni prácticas pre/profesionales reguladas por la Ley 28518.
- **Reutilización:** Stack incompatible con el runtime estático sin backend de Velora. Sin embargo, su patrón de consumo de la **API pública JSON del SEACE** es un insumo técnico de referencia valioso para una futura vertical de consultorías independientes.
- **Dictamen:** **`RECOMMEND_FOR_FUTURE_INTEGRATION_RESEARCH`** *(Prioridad P3 / Fase R9)*.

#### B. `hfmamh/aiesec-opportunities`
- **Licencia:** **SIN LICENCIA EXPLÍCITA** (404 en `LICENSE` en rama `main`).
- **Restricción de Propiedad Intelectual:** Conforme a las normas de propiedad intelectual y la gobernanza de Velora, **queda estrictamente prohibido copiar, transcribir o incorporar código de este repositorio**.
- **Análisis Arquitectónico:** Emplea Python con GitHub Actions cada 4 h y persistencia en Supabase Postgres y Object Storage para almacenar snapshots diarios inmutables (`raw-snapshots/{source}/{date}.json`).
- **Hallazgo Crítico:** Su módulo `scripts/convocatorias_client.py` demuestra conceptualmente la viabilidad de consultar `convocatoriasestado.pe` mediante el parámetro server-side `?q=kw1,kw2` (semántica OR), evitando descargas masivas del portal.
- **Dictamen:** **`INSUFFICIENT_EVIDENCE`** *(para reutilización de código por riesgo de copyright)*. El patrón conceptual de consulta por palabra clave se adopta de forma limpia e independiente.

---

### 5. Evaluación de datasets del MTPE (Plataforma Nacional de Datos Abiertos)

- **Licencia:** **Open Data Commons Attribution License (ODC-By)**. Exige atribución al MTPE.
- **Datasets:**
  1. *Vacantes de la Bolsa de Trabajo:* Metadata actualizada en sept-2026, pero el archivo real descargable es `Dataset_Vacantes_07.08.2025.csv` (agosto de 2025). `IDEMPRESA` es un hash criptográfico anonimizado (`B1C264D2DFF4...`) que oculta la identidad real de la empresa. Carece de URLs de postulación.
  2. *Competencias de las Vacantes:* `DataSet_Datos_Competencia_29.04.2025.csv`, vinculado 1:N con las vacantes mediante `AVISOID`.

#### Separación de Aplicabilidad: R5 (Catálogo Activo) vs. R8 (Inteligencia Laboral)
- **Para Fase R5 (Catálogo Activo): INVIABLE.** Los datos tienen más de 15 meses de antigüedad, las vacantes están cerradas, los empleadores están ocultos y no existen enlaces web para postular. Incorporarlos en R5 violaría los principios de procedencia verificable y oportunidad útil de Velora.
- **Para Fase R8 (Análisis y Tendencias): RECOMENDADO.** Excelente recurso para estudios retrospectivos de demanda, distribución geográfica por UBIGEO y mapeo de habilidades blandas y técnicas hacia el estándar internacional ESCO.
- **Dictamen:** **`RECOMMEND_FOR_R8_HISTORICAL_ANALYTICS`** *(Prioridad P2 / Fase R8)*. Prohibida su ingesta en el catálogo de producción de R5.

---

### 6. Matriz de licenciamiento y reutilización OSS

| Recurso | Licencia Declarada | Compatibilidad con Velora | Nivel de Riesgo Legal / Operativo | Restricción / Vía Autorizada |
| :--- | :--- | :---: | :---: | :--- |
| **`convocatoriasestado.pe`** | Web pública (`robots.txt` OK) | Compatible (Modelo B) | Bajo (con cortesía >= 2s) | Descubrimiento asistido; solo captura de ID oficial y derivación a fuente primaria. |
| **`gov-ai-scout`** | **MIT License** | Compatible | Nulo (Permisiva) | Inspiración conceptual para endpoints SEACE; no adoptar su stack (Docker/Next.js/Postgres). |
| **`aiesec-opportunities`** | **Sin Licencia** *(All Rights Reserved)* | **Incompatible** | **Alto** (Infracción IP) | **Prohibida la copia de código**. Solo aprovechamiento de la idea de búsqueda server-side. |
| **Datasets MTPE** | **ODC-By** | Compatible | Bajo | Exclusivo para analítica agregada en Fase R8 con atribución expresa al MTPE. |

---

### 7. Análisis de brecha frente a la meta R5

- **Meta de Fase R5:** Cobertura de convocatorias públicas con al menos **5 oportunidades vigentes de TI** en el Estado peruano verificadas con procedencia oficial.
- **Estado Actual del Hito:** **`MILESTONE_NOT_MET`** (Fase R5 permanece abierta y en progreso).
  - `TASK-R5-01` (Gob.pe): Conector operativo bajo Demanda (Decisión 6, Opción B). Identificó 21 convocatorias históricas concluidas y 0 vacantes de TI activas al momento de ejecución.
  - `TASK-R5-02` (SERVIR): Bloqueada por WAF Imperva Incapsula y arquitectura JSF con estado.
- **Vía de Resolución Identificada:** `convocatoriasestado.pe` cuenta con 129 avisos de TI vigentes y enlaza directamente a convocatorias CAS institucionales (`gob.pe`, portales de ministerios y bases en PDF). Representa la alternativa técnica más sólida para alcanzar las 5 oportunidades estatales requeridas bajo el **Modelo B (Descubrimiento Asistido)** sin infringir los bloqueos perimetrales de SERVIR.

---

### 8. Fuentes y proyectos descartados formalmente

1. **`empleasuyo.com` (`REJECT`):** Nula densidad técnica (0 vacantes de TI en muestreo; 100% agro/salud). No justifica seguimiento.
2. **`convocatoriasperuhoy.com` (`REJECT`):** Proyecto personal estático abandonado desde abril de 2026 con 68 registros obsoletos y requisitos ficticios.
3. **`laboral.pe` (`REMAINS_RETIRED`):** Confirmada su retirada. Enlaces externos hacia SERVIR bloqueados por Imperva (HTTP 503) y feed RSS sin enlaces salientes oficiales.
4. **`aiesec-opportunities` (`INSUFFICIENT_EVIDENCE` / Código descartado):** Descarte total para adopción, fork o copia de módulos por carecer de licencia de software libre.
5. **Datasets MTPE para Fase R5 (`REJECT` para R5):** Descarte formal como fuente de vacantes activas debido al desfase de 15 meses y la anonimización de empresas.

---

### 9. Propuesta de siguiente paso (Único y concreto)

**`TASK-R5-04-05` — Prueba de Campo y Validación de ConvocatoriasEstado.pe como Radar Asistido**

- **Objetivo:** Ejecutar una prueba asistida de bajo volumen (máx. 10 peticiones, demora de cortesía $\ge 2.5$ s) sobre la ruta `/convocatorias/?q=sistemas,informatica` de `convocatoriasestado.pe`.
- **Procedimiento:** Extraer exclusivamente los enlaces hacia las bases oficiales (`gob.pe`, portales institucionales CAS o PDF de bases) de las primeras 5 a 10 convocatorias de TI vigentes, cargarlas a staging y verificar la procedencia de al menos 5 para resolver definitivamente el hito pendiente de la Fase R5.

---

### 10. Estado final de la tarea

**`COMPLETED`**

*(La investigación complementaria R5.4 ha concluido con evidencia empírica exhaustiva, matrices de evaluación, resguardo de propiedad intelectual, informe formal registrado en `docs/audits/` y actualización en el Roadmap Maestro. Cero modificaciones en código o catálogo canónico).*

---

# VELORA-MASTER-ROADMAP — Roadmap Maestro Evolutivo de Velora

- **Versión:** 1.0.0
- **Fecha de emisión:** 23 de noviembre de 2026
- **Estado rector:** Aprobado para evaluación técnica y decisión del propietario
- **Fuente de verdad:** Este documento sustituye las referencias dispersas y unifica el estado histórico con la evolución futura de Velora.

---

## 1. Visión y Principios Rectores

### 1.1 Visión
Convertir a **Velora** en el catálogo nacional confiable de oportunidades profesionales para estudiantes, bachilleres, egresados y profesionales de **Ingeniería de Sistemas, Informática, Computación, Software, Ciberseguridad, Datos y Tecnología en el Perú**.

### 1.2 Principios Rectores de Ingeniería y Producto
1. **Verificabilidad Absoluta (*Fail-Closed*):** Ninguna oportunidad se publica sin evidencia de procedencia, enlace al canal oficial del empleador y confirmación de vigencia.
2. **Claridad sobre Promesas:** Velora no promete trabajo, ascensos ni continuidad; informa condiciones objetivas, modalidades contractuales y riesgos de forma explicable.
3. **OSS-First:** Priorizar herramientas abiertas y estándar (Python standard library, SQLite, Tailwind OSS, herramientas nativas) antes de incorporar servicios comerciales o frameworks pesados.
4. **Backend-less Ligero:** Mantener la distribución estática de alta disponibilidad y bajo costo, delegando la adquisición y validación a procesos locales o CI/CD reproducibles.
5. **No Exclusión por Nivel:** Los niveles formativos (Prácticas), Junior, Mid y Senior son facetas de filtrado para entender oportunidades, no motivos automáticos de exclusión.

---

## 2. Reconciliación Histórica de Hitos (R0 a R4)

Para garantizar trazabilidad sin reabrir bloques ya completados, se formaliza el estado de las fases anteriores:

| Fase / Hito | Denominación Histórica | Estado Real | Evidencia en Repositorio |
|---|---|---|---|
| **R0** | Diagnóstico y Alcance MVP | `DONE` | `docs/architecture/r0-decisiones-y-alcance-2026-11-12.md` |
| **R1** | Estabilización Técnica y UI | `DONE` | `index.html`, `styles.css`, Canvas WebGL2, 0 errores sintácticos |
| **R2** | Flujo Editorial Real | `DONE` | Primera vacante real (`OP-005` CookUnity), contrato editorial de 21 campos |
| **R2-OSS** | Integración Tecnológica OSS | `DONE` | Conectores ATS, extractor JSON-LD, deduplicación determinista, CLI local |
| **R3** | Alpha Privada y Rediseño UX | `DONE` | Rediseño de tarjeta, modal de detalle, comparador, paginación, feedback interno |
| **R4-01 a R4-07** | Piloto Multifuente y Auditorías | `DONE` | Motor `collector/`, validación de evidencias, reconciliación editorial |
| **R4-08** | Promoción de Opción B | `DONE` | 84 vacantes aprobadas de Canonical y Sezzle desplegadas a producción |
| **R4-09** | Integración de Fuentes Peruanas | `DONE` | Conectores OSITRAN, Defensoría, UTP HiringRoom y extractor nativo PDF |
| **R4-10** | Release Nacional y Encora Perú | `DONE` | Incorporación de Encora (`encora10`), catálogo canónico ampliado a 112 fichas |

---

## 3. Estructura de Fases del Roadmap Maestro

```
Fase Inmediata (R4-11) ────────► Estabilización: Paridad Vercel/Pages, Branding Velora y Corrección TTL
       │
Fase Cobertura Nacional (R5) ──► Adquisición Estado (Gob.pe / SERVIR) + Empresas Privadas en Perú
       │
Fase Automatización (R6) ─────► Auto-Publicación Basada en Reglas + Revalidación Background
       │
Fase Valor Profesional (R7) ──► Régimen Laboral (CAS/728), Habilidades y Trayectorias
```

---

## 4. Matriz de Tareas del Roadmap

### FASE INMEDIATA: Estabilización Operativa, Marca y Resiliencia (R4-11)

#### `TASK-R4-11-01` — Sincronización y Despliegue de GitHub Pages
- **Prioridad:** `P0` (Bloqueante operativo)
- **Tipo:** `[REFACTOR/FIX]`
- **Estado:** `DONE` (Completado y verificado en producción el 24-11-2026)
- **Dependencias:** `TASK-R4-11-03` (Integrado en `main` previamente).
- **Objetivo:** Lograr paridad exacta del 100% entre GitHub Pages y Vercel (servir las 112 oportunidades en ambos).
- **Alcance y Ejecución:**
  - Integrado PR #1 (`8b87173`) con la lógica corregida de frescura.
  - Resuelto containment de desbordamiento horizontal en viewport estrecho (`88b244f`).
  - Workflow de CI/CD `.github/workflows/refresh-catalog.yml` ejecutado exitosamente (Run ID: `45433311932`).
  - Artefacto Pages generado con Python 3.12 y publicado a `blueisazul.github.io/WebRutaSistemas/`.
- **Criterios de Aceptación Verificados:**
  1. `https://blueisazul.github.io/WebRutaSistemas/data/opportunities.json` responde HTTP 200, tamaño 537,807 bytes, `total opps: 112` y `schemaVersion: 2` (paridad exacta con Vercel).
  2. En el navegador se renderizan 107 oportunidades activas verificadas, 12 tarjetas en la primera página y 0 errores de consola/página.
- **Evidencia:** Auditada y documentada en `docs/audits/R4-11-RELEASE-VERIFICATION.md`.

#### `TASK-R4-11-02` — Transición Oficial de Identidad Visual y Marca a "Velora"
- **Prioridad:** `P0` (Estratégico de producto)
- **Tipo:** `[DESARROLLO_PROPIO - Justificado]`
- **Estado:** `DONE` (Integrado en `main` mediante squash merge en PR #2 commit `54bab29`, verificado en CI run `45461949978` y desplegado en producción en GitHub Pages y Vercel)
- **Dependencias:** `TASK-R4-11-01` y `TASK-R4-11-03` (ambas DONE). Decisión 1 de `VELORA-OPEN-DECISIONS.md` aprobada por el propietario.
- **Objetivo:** Unificar la marca del producto bajo el nombre oficial **Velora** en toda la interfaz, metadatos, configuración y documentación.
- **Alcance y Ejecución:**
  - Actualizado `<title>Velora — Oportunidades y Trayectorias en Tecnología</title>` en `index.html`.
  - Actualizado logotipo y texto de cabecera en `index.html`: sustituido "Ruta Sistemas" por "Velora" conservando el distintivo tipográfico y accesibilidad WCAG 2.1 AA.
  - Actualizados textos del Hero (`<span>Oportunidades y trayectorias en tecnología</span>`) y pie de página.
  - Incorporados metadatos OpenGraph (`og:title`, `og:site_name`, `og:description`) y Twitter Cards.
  - Actualizado `app.js` (títulos en vista standalone, 404, retorno a catálogo y consola).
  - Actualizados `canvas.js` y `server.py` con la nueva identidad.
  - Actualizado `package.json` y `package-lock.json` (`name: "velora"`).
  - Reescrito completamente `README.md` público reflejando la escala real de 112 oportunidades, Schema 2, modelo de frescura desacoplado y guías operativas.
  - Actualizadas aserciones en `tests/test_static_contract.py` y `tests/e2e/catalog.spec.cjs`.
- **Criterios de Aceptación Cumplidos y Verificados en Producción:**
  1. La interfaz web muestra consistentemente "Velora" en cabecera, hero, footer y títulos de pestaña en GitHub Pages y Vercel Production.
  2. Todas las pruebas unitarias (232 Python + 14 JS) y 45 pruebas E2E de Playwright aprobaron tanto localmente como en el pipeline de GitHub Actions (`validate` step).
  3. Despliegue automático exitoso vía GitHub Actions run `45461949978` (jobs `validate` y `publish` exitosos).
  4. Cero violaciones de accesibilidad (WCAG 2.1 AA verificado con Axe-core).
  5. Ninguna dependencia externa nueva incorporada; esquema de catálogo Schema v2 intacto.
  6. Catálogo verificado en producción: 112 registros exactos, paridad byte a byte e igualdad de hash SHA-256 (`417b3847942b76dca5eb8750583656626517302637310ddc2759a3d656f62ed8`) entre GitHub Pages y Vercel.
- **Evidencia Documental:** `docs/audits/R4-11-02-VELORA-BRAND-VERIFICATION.md` y `docs/audits/R4-11-02-PR-FINAL-REVIEW.md`.

#### `TASK-R4-11-03` — Desacople del TTL de Frescura en Frontend (Protección contra Apagones y Corrección de Aceptación)
- **Prioridad:** `P0` (Resiliencia y veracidad del catálogo)
- **Tipo:** `[REFACTOR/FIX]`
- **Estado:** `DONE` (Fusionado en `main` mediante PR #1 commit `8b87173` y desplegado en producción)
- **Dependencias:** Ninguna.
- **Objetivo:** Separar ortogonalmente el estado editorial de publicación, el estado de verificación y la antigüedad de la evidencia, garantizando que ninguna oportunidad cuya evidencia superó el TTL se presente falsamente como activa y verificada, sin provocar la desaparición destructiva de las fichas ni un apagón informativo del catálogo.
- **Modelo de Tres Dimensiones Implementado:**
  1. **Estado de Publicación (`publicationStatus`):** Expresa si el registro puede presentarse como oportunidad activa (`active`), si necesita revisión (`unconfirmed`), o si es de consulta histórica (`historical`).
  2. **Estado de Verificación (`verificationStatus`):** Expresa si la vigencia fue confirmada recientemente (`verified`), si está pendiente de revalidación (`stale`), o si no cuenta con evidencia completa (`unverified`).
  3. **Antigüedad de la Evidencia (`lastVerifiedAt` vs `verificationTtlDays`):** Determina deterministamente si la comprobación se encuentra dentro de la ventana de frescura (<= 7 días) o si requiere revalidación (> 7 días, ausente, inválida o futura).
- **Comportamiento Final de los Estados:**
  - **Evidencia reciente y vigente (<= 7 días):** `publicationStatus: 'active'`, `verificationStatus: 'verified'`. Se muestra en la vista activa por defecto con badge `Activa · revisión reciente` y CTA `Ir a postulación`.
  - **Evidencia superior al TTL (> 7 días, ausente o futura):** `publicationStatus: 'unconfirmed'`, `verificationStatus: 'stale'`, `opportunityStatus: 'open'`. Deja de aparecer en la vista activa principal; se conserva accesible mediante el toggle de revisión (`#include-unconfirmed`). Se presenta con badge ámbar `Pendiente de revalidación`, alerta explícita de vigencia no confirmada, acceso a `Ver publicación original` y `Postulación deshabilitada`.
  - **Plazo vencido (`deadline < today`):** `opportunityStatus: 'expired'`, `publicationStatus: 'historical'`.
  - **Cierre confirmado:** `opportunityStatus: 'closed'`, `publicationStatus: 'historical'`.
  - **Inconsistencia estructural:** `publicationStatus: 'unconfirmed'`, `verificationStatus: 'unverified'`.
  - **Ficha demostrativa:** `recordKind: 'demonstration'`, nunca se publica como activa (`unconfirmed` o `historical`).
- **Criterios de Aceptación Cumplidos:**
  1. Registros con verificación reciente aparecen como activos verificados.
  2. Registros en el límite exacto (7 días) mantienen estado activo verificado.
  3. Registros que superan 7 días salen de los resultados activos y pasan a revisión como `stale / unconfirmed`.
  4. Fechas ausentes, inválidas o futuras no son consideradas evidencia vigente y pasan a revisión.
  5. Convocatorias vencidas o cerradas son clasificadas como históricas sin reactivación por TTL.
  6. Métricas segregan estrictamente `#metric-total` (activas verificadas) de `#metric-secondary` (sin evidencia vigente / en revisión).
  7. El comparador y el modal de detalle no inducen a postular a registros pendientes de revalidación.
  8. **Simulación masiva a +30 días:** Todas las 107 oportunidades salen del listado activo por defecto (0 activas mostradas), pero se conservan íntegras (107) y accesibles en la vista de revisión (`#include-unconfirmed`), preservando trazabilidad sin apagón informativo.
- **Pruebas y Resultados Reales:**
  - `node tests/catalog_ui.test.cjs`: 100% aprobado (14 escenarios de estados, filtros, métricas, UI y simulación masiva a +30 días).
  - `python -m pytest -q`: 232 passed, 43 subtests passed en 8.06s.
  - `scripts/build_catalog.py --check` y `scripts/validate_catalog.py`: 112 fichas válidas en paridad exacta con la fuente canónica.
- **Siguiente Acción Técnica Recomendada:**
  - Realizar la revisión de integración de `TASK-R4-11-03` (commit atómico, push a rama remota y Pull Request hacia `main`).
  - No ejecutar `TASK-R4-11-01` (despliegue en GitHub Pages) hasta que esta corrección de aceptación esté integrada en `main`.

---

### FASE COBERTURA NACIONAL: Sector Público y Ecosistema Privado Peruano (R5)

#### `TASK-R5-01` — Conector de Convocatorias Estatales Gob.pe (`gobpe-convocatorias`)
- **Prioridad:** `P1` (Alto impacto nacional)
- **Tipo:** `[INTEGRACIÓN_OSS]` (Reutilización de parsers HTML y PDF nativos)
- **Estado:** `COMPLETED_WITH_LIMITATIONS` (Software, conector, pruebas y Schema 2 completados y validados localmente; criterio de >= 5 oportunidades vigentes no cumplido por inexistencia coyuntural de vacantes abiertas de TI en la fuente oficial; 21 convocatorias históricas conservadas en staging)
- **Dependencias:** `TASK-R4-11-01` (DONE).
- **Objetivo:** Adquirir convocatorias públicas vigentes de TI y Sistemas publicadas en la plataforma única del Estado (`gob.pe`).
- **Alcance y Ejecución:**
  - Implementado en `collector/pe_connectors.py` el conector `gobpe-convocatorias` para rastrear convocatorias públicas estructuradas en portales institucionales de `gob.pe` (portal oficial de INDECOPI enlazado a publicaciones en `www.gob.pe` y documentos en `cdn.www.gob.pe`).
  - Integrada extracción defensiva de bases en PDF mediante `extract_text_from_pdf_bytes`.
  - Registrada fuente oficial en `collector/sources.json` (`gobpe-indecopi-convocatorias`), junto con registros deshabilitados *fail-closed* para entidades con restricciones de acceso o formularios dinámicos (SUNAT y RENIEC).
  - Validada clasificación determinista incorporando patrones directos (`desarrollo`, `help desk`).
  - Ejecutada adquisición controlada: 668 oportunidades evaluadas, 21 oportunidades tecnológicas capturadas y validadas con Schema 2 en `data/candidates/inbox.local.json`.
  - Realizada auditoría crítica de vigencia: se constató que los 21 candidatos tecnológicos capturados corresponden a procesos concluidos (`CLOSED` / `EXPIRED`). En la fuente oficial existen 16 procesos abiertos vigentes, pero todos corresponden a áreas legales/económicas/administrativas (cero de TI en la fecha de corte).
- **Criterios de Aceptación y Estado Real:**
  1. Extracción exitosa de convocatorias oficiales con enlaces a bases en CDN de Gob.pe y publicaciones legales de `gob.pe`: `CUMPLIDO`.
  2. Incorporación de al menos 5 oportunidades estatales vigentes al staging: `NO CUMPLIDO (NOT_MET)` debido a la realidad coyuntural de la fuente oficial (0 vacantes de TI abiertas; 21 vacantes de TI históricas concluidas). Se mantiene formalmente como criterio no alcanzado sin alteración artificial.
  3. Integridad canónica certificada: `data/opportunities.seed.json` y `data/opportunities.json` 100% intactos: `CUMPLIDO`.
  4. Suite de pruebas: 235 pruebas pasando exitosamente en 4.34s, incluyendo cobertura explícita de los 12 escenarios de borde y ciclo de vida: `CUMPLIDO`.
  5. Cero exposición de PII y esquema Candidate Schema 2 conforme: `CUMPLIDO`.
- **Gobernanza y Modalidad Operativa Aprobada:**
  - **Decisión 6 (APROBADA POR EL PROPIETARIO — 28 de noviembre de 2026):** Se aprobó formalmente la **Opción B (Adquisición Asistida Bajo Demanda)**.
  - La adquisición estatal de Gob.pe opera de forma local asistida y bajo demanda del equipo editorial (`python scripts/editorial_cli.py acquire --source gobpe-indecopi-convocatorias`), activándose ante alertas del radar manual auxiliar (`postulate.pe` bajo Decisión 7).
  - Queda prohibida la automatización recurrente en CI/CD (`.github/workflows/`), garantizando que los pipelines de despliegue permanezcan 100% aislados de la red estatal.
  - Se preserva el requisito estricto de revisión editorial: todo candidato ingresa a staging (`data/candidates/inbox.local.json`) bajo estado `pending_review` y no se promueve al catálogo canónico sin verificación humana de bases oficiales.
  - **Adquisición Operativa Controlada de Fuentes Estatales (28 de noviembre de 2026):**
    - Ejecutada la operación controlada de adquisición de fuentes públicas aprobadas (`ositran-convocatorias` y `defensoria-del-pueblo-cas`) mediante `scripts/editorial_cli.py acquire`.
    - Conector `gobpe-indecopi-convocatorias` evaluado bajo la **Decisión 6 (Opción B)**: no se ejecutó al constatarse la ausencia de eventos válidos de radar manual (`postulate.pe`) o alertas de procesos abiertos de TI en INDECOPI.
    - Resultados de adquisición:
      - OSITRAN: 10 convocatorias evaluadas, 3 pertinentes a TI (todas duplicadas de procesos concluidos con resultados finales publicados), 0 candidatos nuevos.
      - Defensoría del Pueblo: 306 convocatorias evaluadas, 8 filtradas, 7 duplicadas, 1 nuevo candidato incorporado a staging bajo `pending_review` (`CAND-defensoria-del-pueblo-cas-CAS-23-2026-DP`). Auditoría técnica determinó que corresponde a Economía en Descentralización Socioeconómica y se encuentra concluido.
    - **Resultado del Hito de Cobertura Estatal (>= 5 oportunidades vigentes de TI en staging):** Dictaminado objetivamente como `MILESTONE_NOT_MET` (0 oportunidades estatales vigentes encontradas en las fuentes institucionales directas a la fecha de corte).
    - Integridad de catálogo: `data/opportunities.seed.json` y `data/opportunities.json` 100% intactos con 112 registros. Staging ampliado de 297 a 298 registros (34 estatales).
    - Propuesta de formalización registrada: `TASK-R5-01-OPS` (pendiente de confirmación del propietario).
- **Siguiente Acción Técnica Recomendada en R5:**
  - Mantener abierta la Fase R5 debido a que el primer hito estatal continúa como `MILESTONE_NOT_MET`.
  - Monitorear mediante radar manual (`postulate.pe` bajo Decisión 7) la apertura de nuevas convocatorias estatales de TI en Gob.pe y portales institucionales para activar adquisiciones asistidas bajo demanda.
  - Consolidar la disposición editorial de las 6 oportunidades privadas aprobadas de `TASK-R5-03` retenidas en staging (`approved_for_catalog`) para su posterior release programado.
- **Evidencias Documentales:**
  - `docs/audits/R5-01-GOBPE-CONNECTOR-VERIFICATION.md` (Verificación técnica de software).
  - `docs/audits/R5-01-ACCEPTANCE-AND-FRESHNESS-REVIEW.md` (Auditoría crítica de vigencia y procedencia).
  - `docs/audits/R5-01-DECISION-6-GOBPE-ACQUISITION-EVALUATION.md` (Expediente técnico y matriz comparativa de alternativas para la Decisión 6).
  - `docs/audits/R5-01-STATE-ACQUISITION-OPERATIONAL-AUDIT.md` (Auditoría de adquisición operativa controlada y evaluación del hito de 5 oportunidades).
  - `docs/audits/VELORA-OPEN-DECISIONS.md` (Decisión 6: Términos y modalidad de acceso a portales Gob.pe — APROBADA).

#### `TASK-R5-02` — Protocolo Institucional y Consulta Controlada de Talento Perú (SERVIR)
- **Prioridad:** `P1` (Estratégico estatal)
- **Tipo:** `[INVESTIGACIÓN_TÉCNICA - READ_ONLY]`
- **Estado:** `BLOCKED` (Preservado formalmente; inviabilidad técnica de scraping desatendido por WAF Imperva y JSF stateful; sometido a decisión del propietario)
- **Dependencias:** Aprobación del propietario en `VELORA-OPEN-DECISIONS.md` (Decisión 3).
- **Objetivo:** Determinar la viabilidad técnica y de gobernanza para incorporar las convocatorias de empleo público de SERVIR.
- **Alcance y Hallazgos de la Investigación (26-11-2026):**
  - **Arquitectura de Servidor:** JavaServer Faces 2.0 (Mojarra) con PrimeFaces 5.3 sobre Apache y clúster Tomcat/JBoss (`.node31`).
  - **Seguridad Perimetral:** Protegido activamente por WAF Imperva Incapsula (`X-CDN: Imperva`, cookies `visid_incap_*`, `incap_ses_*`, script `_Incapsula_Resource`) y librerías de CAPTCHA (`RealPerson`).
  - **Endpoints y Datos Abiertos:** Inexistencia absoluta de API REST/JSON/XML documentada o no documentada. La Plataforma Nacional de Datos Abiertos (`datosabiertos.gob.pe`) no cuenta con feeds diarios de convocatorias (solo compendios estadísticos anuales estáticos). `robots.txt` responde HTTP 404.
  - **Inexistencia de Permalinks:** Las URLs de detalle (`detalle_ofertas_laborales.xhtml`) son estrictamente *stateful*; peticiones GET directas sin sesión previa devuelven plantillas vacías sin datos de la vacante.
  - **Muestra en Vivo:** 210 vacantes vigentes de Sistemas e Informática identificadas mediante simulación AJAX controlada.
  - **Trazabilidad a Fuente Primaria:** El campo `DETALLE` de la vacante contiene el enlace oficial al portal de la entidad convocante donde residen las bases completas en PDF (ej. `https://redsaludhuaylasnorte.gob.pe/`).
  - **Clasificación:** `Escenario E / Escenario D (Híbrido)`.
- **Criterios de Aceptación:**
  1. Registro auditable de investigación técnica y viabilidad de gobernanza completado: `CUMPLIDO`.
  2. Preservación estricta de estado `BLOCKED` y prioridad `P1` sin modificaciones en código de producción ni catálogo canónico: `CUMPLIDO`.
- **Evidencias Documentales:**
  - `docs/audits/R5-02-SERVIR-OFFICIAL-ENDPOINT-INVESTIGATION.md`
  - `docs/audits/VELORA-OPEN-DECISIONS.md` (Decisión 3)
- **Riesgo:** Alto riesgo de bloqueo perimetral por Imperva e inestabilidad de `ViewState` ante cualquier intento de scraping recurrente desatendido.


#### `TASK-R5-03` — Ampliación de Empresas de Tecnología y Finanzas en Perú
- **Prioridad:** `P1` (Diversificación privada)
- **Tipo:** `[ADAPTACIÓN_OSS]`
- **Estado:** `COMPLETED_FORMALIZED` (Cumplimiento del 100% de criterios; Opción A de la Decisión 8 aprobada formalmente por el propietario; conector nativo `hiringroom-board` generalizado en `collector/pe_connectors.py` con observancia estricta de límites operativos: `minDelayMs: 1500`, tope duro de 15 peticiones por corrida y manejo fail-closed; 4 fuentes corporativas privadas autorizadas y 20 candidatos en staging preservados en `pending_review`; suite de pruebas ampliada a 345 pruebas aprobadas al 100%)
- **Dependencias:** Ninguna.
- **Objetivo:** Incorporar 3 a 5 nuevas fuentes corporativas de tecnología con presencia física y contratación directa en el Perú.
- **Alcance y Ejecución:**
  - Auditados los canales ATS del mercado corporativo peruano: constatado que HiringRoom (`*.hiringroom.com`) es el estándar *de facto* para consultoras de TI y banca, mientras que Belcorp (Rankmi/Pandapé SPA) y BCP/Yape (Krowdy/Bumeran) operan bajo portales dinámicos sin feed público desatendido (registrados como `pending_review` bajo el principio de *fail-closed*).
  - Generalizado el adaptador `hiringroom-board` en `collector/pe_connectors.py` para soporte multitenant integral, soportando extracción dual (JSON-LD Schema.org y metadatos OpenGraph/DOM con desescapado HTML y limpieza de prefijos).
  - Registradas y configuradas en `collector/sources.json` 4 fuentes corporativas privadas aprobadas:
    1. `stefanini-hiringroom` (Stefanini IT Solutions Perú S.A.C.)
    2. `canvia-hiringroom` (Canvia)
    3. `myapps-hiringroom` (MyApps Soluciones S.A.C.)
    4. `efitec-hiringroom` (Efitec Corporation S.A.C.)
  - Ejecutada adquisición controlada en vivo: 27 vacantes evaluadas, 7 descartadas (administrativas/talent pools) y **20 nuevas vacantes técnicas locales incorporadas** a `data/candidates/inbox.local.json`.
  - Todas las 20 vacantes verificadas en territorio peruano (Lima, Miraflores, San Isidro, Surquillo), con relevancia directa en Ingeniería de Sistemas/TI y 100% de conformidad con Candidate Schema 2 (0 errores).
  - Formalización y Adopción de Decisión 8 (27 de noviembre de 2026):
    - Conector `hiringroom-board` consolidado con salvaguardas de gobernanza: `minDelayMs: 1500` obligatorio entre peticiones, tope absoluto de 15 peticiones totales por corrida (1 petición del tablero + hasta 14 de detalle) y manejo de errores fail-closed sin bucles infinitos.
    - Exclusivamente 4 fuentes corporativas privadas aprobadas (`stefanini-hiringroom`, `canvia-hiringroom`, `myapps-hiringroom`, `efitec-hiringroom`). Portales SPA reactivos (Belcorp, BCP, Yape, Interbank) retenidos en `pending_review` (fail-closed).
    - Preservadas las 20 oportunidades corporativas en `data/candidates/inbox.local.json` en `pending_review` (sin autopublicación ni alteración del catálogo canónico).
    - Certificación con pruebas automatizadas dedicadas en `tests/test_pe_connectors.py` (13 pruebas pasando) y regresión global de 345 pruebas.
  - Creados fixtures reproducibles offline en `tests/fixtures/ats/` y pruebas unitarias/de integración pasando al 100% (345 pruebas globales).
  - Catálogo canónico (`data/opportunities.seed.json` y `data/opportunities.json`) 100% intacto con hashes certificados.
  - Revisión y Disposición Editorial Individual Autorizada (28 de noviembre de 2026):
    - Conducida la auditoría técnica y editorial individual de los 20 candidatos en `docs/audits/TASK-R5-03-EDITORIAL-REVIEW.md`.
    - Disposición editorial autorizada por el propietario y formalizada en staging (`docs/audits/TASK-R5-03-DISPOSICION-EDITORIAL.md`):
      1. **6 candidatos aprobados en staging (`approved_for_catalog`):** Canvia (2), MyApps (1) y Efitec (3) re-verificados individualmente, con HTTP 200, formulario operativo, vigencia activa y perfil técnico pertinente. Retenidos en staging a la espera del ciclo formal de release.
      2. **6 candidatos rechazados en staging (`rejected`):** 3 vacantes despublicadas/cerradas detectadas por soft 404 (Canvia 6aea5eb0..., MyApps 6af24fce... y 6afb908d...) y 3 duplicados intra-fuente de Stefanini (#05, #07 y #08) con registro explícito de trazabilidad `duplicate_of`.
      3. **8 candidatos mantenidos en revisión (`pending_review`):** Requisiciones en ATS de alta antigüedad (>140 a >500 días) sin fecha límite de postulación (Stefanini #01, #02, #03, #04, #06, #09, #10 y Efitec #17), conservando observaciones técnicas.
    - Catálogo canónico (`data/opportunities.seed.json` y `data/opportunities.json`) 100% intacto en 112 registros exactos (cero mutaciones).
    - Bandeja local (`data/candidates/inbox.local.json`) con 298 candidatos totales (los 20 de HiringRoom resueltos: 6 `approved_for_catalog`, 6 `rejected` y 8 `pending_review`).
    - Suite de pruebas y validadores de esquema/calidad ejecutados con 100% de aprobación.
    - Cero despliegue y cero publicación remota; cambios confinados al workspace local en espera de release programado.
- **Criterios de Aceptación:**
  1. Incorporación de al menos 20 nuevas vacantes privadas locales en staging: `CUMPLIDO` (20 vacantes técnicas incorporadas).
  2. Validación de elegibilidad y contrato en territorio peruano: `CUMPLIDO` (100% en territorio peruano bajo normativa laboral local).
  3. Integridad canónica y cero PII garantizadas: `CUMPLIDO`.
  4. Revisión editorial y verificación de vigencia individual de candidatos: `CUMPLIDO` (20/20 evaluados).
  5. Ejecución de disposición editorial autorizada por el propietario: `CUMPLIDO` (6 `approved_for_catalog`, 6 `rejected`, 8 `pending_review`).
- **Evidencias Documentales:**
  - `docs/audits/R5-03-CORPORATE-SOURCES-EXPANSION.md`
  - `docs/audits/TASK-R5-03-EDITORIAL-REVIEW.md`
  - `docs/audits/TASK-R5-03-DISPOSICION-EDITORIAL.md`
  - `docs/audits/VELORA-OPEN-DECISIONS.md` (Decisión 8)

#### `TASK-R5-04-01` — Evaluación Técnica de Plataformas Secundarias como Radares de Descubrimiento (Practicas.pe y Convocatorias de Trabajo)
- **Prioridad:** `P1` (Propuesta de investigación de cobertura nacional)
- **Tipo:** `[INVESTIGACIÓN_TÉCNICA]`
- **Estado:** `EVALUATED_PROPOSED` (Investigación técnica, funcional y de gobernanza completada; dictaminada como viable exclusivamente bajo Modelo B de Descubrimiento Asistido; pendiente de decisión del propietario)
- **Dependencias:** `TASK-R5-01` (DONE).
- **Objetivo:** Determinar la viabilidad técnica, operativa y de gobernanza de utilizar Practicas.pe y Convocatorias de Trabajo (operadas por IDEADS) como sensores y radares secundarios para detectar convocatorias estatales y privadas dispersas.
- **Alcance y Hallazgos:**
  - Evaluadas ambas plataformas: pertenecen a la misma entidad matriz (IDEADS), no cuentan con APIs públicas y sus términos de uso eximen responsabilidad derivando expresamente a las fuentes primarias.
  - El 100% de la muestra de convocatorias estatales analizadas contiene enlaces salientes directos a bases oficiales (`smv.gob.pe`, `ugel02.gob.pe`, `sedapal`, `portal.mpfn.gob.pe`, `intranet2.fondepes.gob.pe`, `cdn.www.gob.pe`).
  - Evaluadas 3 alternativas de integración: A (Radar Automatizado), B (Descubrimiento Asistido) y C (Descarte).
  - Recomendado el **Modelo B (Descubrimiento Asistido)**: utilizar los portales secundarios para extraer enlaces salientes a la fuente primaria e identificador de proceso, prohibiendo la copia de resúmenes textuales de IDEADS y condicionando la publicación a la verificación obligatoria en la fuente oficial.
- **Criterios de Aceptación Cumplidos en la Investigación:**
  1. Inspección técnica, de sitemaps y de políticas de acceso completada.
  2. Muestra reproducible de 10 oportunidades analizada y clasificada.
  3. Matriz comparativa de 10 criterios de integración documentada.
  4. Decisión 7 registrada en `VELORA-OPEN-DECISIONS.md`.
- **Evidencias Documentales:**
  - `docs/audits/R5-04-01-SECONDARY-SOURCES-RESEARCH.md`
  - `docs/audits/R5-04-01-DISCOVERY-SAMPLE.md`
  - `docs/audits/R5-04-01-INTEGRATION-DECISION.md`

#### `TASK-R5-04-02` — Conector Piloto de Descubrimiento Asistido para Enlaces Oficiales Secundarios
- **Prioridad:** `P1` (Cobertura nacional asistida)
- **Tipo:** `[DESARROLLO_PROPIO - JUSTIFICADO]` + `[REUTILIZACIÓN_OSS_FIRST]`
- **Estado:** `PILOT_FIELD_VALIDATED_WITH_LIMITATIONS` (Validación operativa de campo completada con 10 oportunidades reales; revisión editorial de candidatos ejecutada; 5 decisiones formalizadas y aprobadas por el propietario el 27 de noviembre de 2026: conservar postulate.pe como radar auxiliar manual, retirar laboral.pe del uso operativo, no ampliar allowedHosts para minam.gob.pe, mantener DEVIDA y HNHU en staging en revisión, y no descartar convocatorias con plazo menor a 24 horas; catálogo canónico intacto con paridad SHA-256; 342 pruebas pasando al 100%)
- **Dependencias:** Decisiones 7 y 9 en `VELORA-OPEN-DECISIONS.md`.
- **Objetivo:** Implementar un piloto técnico-operativo de descubrimiento asistido para registrar convocatorias descubiertas en `postulate.pe` y `laboral.pe`, verificándolas obligatoriamente contra su fuente primaria oficial.
- **Alcance y Componentes Implementados:**
  - Módulo de radar y validación estricta en `collector/assisted_discovery.py`:
    - Registro exclusivo de metadatos permitidos (`processCode`, `entity`, `shortTitle`, `secondaryUrl`, `officialUrl`, `detectedAt`, `verifiedAt`, `verificationStatus`, `officialEvidence`).
    - Prohibición estricta de almacenar descripciones, requisitos o textos secundarios (`PROHIBITED_RADAR_FIELDS`).
    - Conversión a Candidate Schema 2 condicionada a `verificationStatus == 'verified_official'` y evidencia en la fuente primaria.
  - Registro de fuentes de radar en `collector/sources.json` (`postulate-pe-radar` y `laboral-pe-radar`) con `enabled: false`, `autopublish: false`, `connector: 'manual-review'` (*fail-closed*).
  - Integración en `scripts/editorial_cli.py`: comandos `radar-record`, `radar-verify` y `radar-promote` (con soporte para `--dry-run` y `--json-report`), reforzado con validación de `allowedHosts` del registro de fuentes.
  - Validación operativa de campo con 10 oportunidades reales (5 de cada portal):
    - 2 promovidas a staging (`data/candidates/inbox.local.json`) con estado `pending_review` (DEVIDA e Hipólito Unanue).
    - 1 retenida por requerir alta de host oficial ministerial (`minam.gob.pe`).
    - 1 descartada por perfil no perteneciente a TI (`OSIPTEL` - Ciencias de la Comunicación).
    - 1 descartada por URL oficial genérica sin proceso específico (`MINCETUR`).
    - 5 descartadas por URL primaria rota HTTP 404 en Talento Perú / SERVIR (`laboral.pe`).
  - Formalización de Decisiones del Propietario (27 de noviembre de 2026):
    1. Criterio temporal: no descartar por plazo < 24 horas; mostrar fechas y horas oficiales sin inventar horarios.
    2. `postulate.pe`: conservado como radar auxiliar manual (no automatizado).
    3. `laboral.pe`: retirado del uso operativo por ineficiencia de enlaces (100% 404 a SERVIR), conservando su historial técnico.
    4. `minam.gob.pe`: no autorizado para inclusión en `allowedHosts`; se preserva la política *fail-closed*.
    5. Candidatos DEVIDA y HNHU: conservados en staging local bajo recomendación `RECOMMEND_KEEP_IN_REVIEW`, sin publicar en el catálogo activo ni canónico.
  - Suite de 14 pruebas específicas en `tests/test_assisted_discovery.py` y 342 pruebas globales pasando al 100%.
- **Criterios de Aceptación Cumplidos:**
  1. Registro de metadatos permitidos para `postulate.pe` y `laboral.pe`: `CUMPLIDO`.
  2. Rechazo de URLs no HTTPS o hosts no autorizados: `CUMPLIDO`.
  3. Rechazo estricto de campos de contenido no permitidos (descripciones extensas): `CUMPLIDO`.
  4. Separación entre fuente secundaria y fuente oficial: `CUMPLIDO`.
  5. Imposibilidad de certificar verificación sin evidencia oficial primaria: `CUMPLIDO`.
  6. Manejo de estados de descarte sin promover a staging: `CUMPLIDO`.
  7. Deduplicación mediante mecanismos existentes: `CUMPLIDO`.
  8. Ausencia de autopublicación o incorporación directa al catálogo público: `CUMPLIDO`.
  9. Preservación estricta de la integridad canónica (hashes certificados intactos): `CUMPLIDO`.
  10. Trazabilidad de detección y verificación: `CUMPLIDO`.
  11. Compatibilidad total con la suite de pruebas (342 pruebas pasando): `CUMPLIDO`.
  12. Formalización documental de gobernanza completada: `CUMPLIDO`.
- **Evidencias Documentales:**
  - `docs/audits/TASK-R5-04-02-FIELD-VALIDATION.md`
  - `docs/audits/TASK-R5-04-02-EDITORIAL-REVIEW.md`
  - `docs/audits/R5-04-03-ASSISTED-DISCOVERY-PILOT.md`
  - `docs/audits/VELORA-OPEN-DECISIONS.md` (Decisiones 7 y 9)

##### Investigación Complementaria R5.4 — Evaluación de 8 Portales Secundarios y Taxonomía de Búsqueda
- **Prioridad:** `P2` (Evolución de cobertura nacional)
- **Tipo:** `[INVESTIGACIÓN_TÉCNICA]`
- **Estado:** `EVALUATED_PROPOSED` (Investigación técnica complementaria completada; evaluación individual de 8 portales peruanos, ratificación de Modelo B y propuesta de taxonomía desacoplada en 7 dimensiones; pendiente de decisión del propietario)
- **Alcance y Hallazgos:**
  - Inspeccionados 8 portales secundarios: `convocatoriasdetrabajo.pe`, `postulate.pe`, `peruconvoca.com`, `convocatoriasperu.net.pe`, `convocape.online`, `laboral.pe`, `portaltrabajos.pe`, `convocatoriascas.com`.
  - Diferenciación de operadores confirmada: `convocatoriasdetrabajo.pe` (LiteSpeed) es independiente de IDEADS (`convocatoriasdetrabajo.com`).
  - Hallazgo estructural: las plataformas públicas más estructuradas (`postulate.pe`, `laboral.pe`, `peruconvoca.com`) operan como agregadores secundarios del portal oficial **SERVIR – Talento Perú** (`app.servir.gob.pe`).
  - Identificado operador comercial formal de `postulate.pe`: INDEXCOM PERU E.I.R.L. (RUC 20601906792).
  - Ratificado el **Modelo B — Descubrimiento Asistido** sin excepciones; prohibida la copia de textos descriptivos protegidos.

##### Revalidación Técnica de Laboral.pe como Radar RSS (28 de noviembre de 2026):
- **Identificador Propuesto:** `TASK-R5-04-04-EVAL`
- **Prioridad:** `P2` (Gobernanza de fuentes)
- **Tipo:** `[INVESTIGACIÓN_TÉCNICA - READ_ONLY]`
- **Estado:** `EVALUATED_REMAINS_RETIRED` (Inspección técnica read-only completada de `robots.txt`, `sitemap.xml` y feed RSS 2.0; constatado que el feed RSS no contiene enlaces oficiales externos [100% de enlaces son internos hacia `laboral.pe/convocatoria/...`]; las páginas de detalle continúan enlazando hacia `app.servir.gob.pe`, cuyos endpoints directos son inalcanzables [HTTP 503 por WAF Imperva o HTTP 404 por pérdida de sesión JSF]; densidad de vacantes de TI marginal [1 de 100 ítems]; ratificado el dictamen `REMAINS_RETIRED` preservando la Decisión 7 y manteniendo la fuente archivada/retirada; archivos canónicos y staging 100% intactos con paridad estricta de hashes SHA-256).
- **Evidencias Documentales:**
  - `docs/audits/R5-04-04-LABORAL-PE-RSS-REVALIDATION.md`
  - `docs/audits/VELORA-OPEN-DECISIONS.md` (Decisión 7)

##### Investigación Complementaria R5.4 (Segunda Fase) — Evaluación de Fuentes Secundarias Pendientes, Datasets Públicos y Proyectos OSS (28 de noviembre de 2026):
- **Identificador Propuesto:** `TASK-R5-04-05-EVAL`
- **Prioridad:** `P2` (Evolución de cobertura e inteligencia de fuentes)
- **Tipo:** `[INVESTIGACIÓN_TÉCNICA - READ_ONLY]`
- **Estado:** `EVALUATED_PROPOSED` (Completada la evaluación individual de 4 portales secundarios pendientes: `convocatoriasestado.pe` recomendado para descubrimiento asistido [P1], `convocatorias.pe` como radar manual únicamente [P3], `empleasuyo.com` rechazado por nula relevancia TI [REJECT], `convocatoriasperuhoy.com` rechazado por proyecto experimental desactualizado [REJECT]; evaluado proyecto OSS `gov-ai-scout` con licencia MIT [inspiración conceptual en compras SEACE menor cuantía; no aplicable a empleo en R5]; evaluado proyecto OSS `aiesec-opportunities` sin licencia verificable [restricción de no copia; patrón de consulta en `convocatoriasestado.pe` adoptable]; evaluados datasets abiertos del MTPE bajo ODC-By con datos históricos 2023-2025 y empresas anonimizadas [inadmisible para R5; recomendado para analítica histórica de habilidades en R8]; catálogo y staging 100% intactos).
- **Evidencias Documentales:**
  - `docs/audits/R5-04-COMPLEMENTARY-SOURCES-AND-OSS-EVALUATION.md`
  - `docs/audits/R5-04-02-SECONDARY-SOURCES-RESEARCH.md`

#### `TASK-R5-05` — Normalización Geográfica y Segmentación del Ámbito Territorial de las Oportunidades
- **Prioridad:** `P1` (Experiencia de descubrimiento y precisión territorial)
- **Tipo:** `[REFACTOR/FIX]` + `[REUTILIZACIÓN_INTERNA]` + `[MEJORA_UX]`
- **Estado:** `COMPLETED_VERIFIED` (Taxonomía tridimensional implementada en backend `collector/geography.py` y frontend `app.js`; selectores dinámicos integrados en `index.html`; 14 pruebas unitarias Python y suite UI en Node.js pasando; 329 pruebas globales del repositorio pasando)
- **Dependencias:** Ninguna (opera sobre el catálogo canónico Schema 2).
- **Objetivo:** Resolver la confusión entre convocatorias con presencia física local en Perú y vacantes remotas internacionales, proveyendo selectores visuales por ámbito territorial y por departamento peruano sin dependencias externas.
- **Alcance y Componentes Implementados:**
  - **Módulo Backend (`collector/geography.py`):**
    - Clasificación en 3 dimensiones independientes: Ámbito territorial (`PERU_LOCAL`, `PERU_REMOTE`, `INTERNATIONAL_REMOTE_PERU_ELIGIBLE`, `INTERNATIONAL_REMOTE_UNCONFIRMED`, `NOT_ELIGIBLE_PERU`, `UNSPECIFIED`), Modalidad físico-espacial (`ONSITE`, `HYBRID`, `REMOTE`, `UNSPECIFIED`) y Ubicación en Perú (25 departamentos/jurisdicciones).
    - Principio estricto *fail-closed* y *zero hallucination* sin servicios externos de geocodificación.
  - **Interfaz de Usuario (`index.html`):**
    - Incorporación de selectores `<select id="scope-filter">` y `<select id="department-filter">` en la barra de filtros secundarios.
    - Preservación y reorientación del campo `<input id="location">` para búsquedas por texto libre complementarias.
  - **Motor Frontend (`app.js`):**
    - Población dinámica de `#department-filter` con los departamentos efectivamente presentes en el catálogo cargado (eliminando opciones vacías).
    - Filtrado reactivo en `getVisibleJobs()`, soporte en `isFiltered` y limpieza integral en el evento `reset`.
    - Renderizado de etiquetas de ámbito territorial (`geographicScopeTag`) en tarjetas y ficha de detalle.
  - **Pruebas y Verificación:**
    - 14 pruebas unitarias en `tests/test_geography.py`.
    - Pruebas de integración UI en `tests/catalog_ui.test.cjs`.
- **Evidencias Documentales:**
  - `docs/audits/TASK-R5-05-GEOGRAPHIC-NORMALIZATION-AND-FILTERS.md`

#### `TASK-FIX-E2E-R5-05` — Corrección de Pruebas E2E tras la Integración de Normalización Geográfica
- **Prioridad:** `P0` (Bloqueante de CI y paridad Pages)
- **Tipo:** `[REFACTOR/FIX]` + `[REUTILIZACIÓN_INTERNA]`
- **Estado:** `COMPLETED` (Aserciones actualizadas para las 7 tarjetas de resumen, icono SVG y aserción explícita de Ámbito territorial en `tests/e2e/catalog.spec.cjs`; commit `dca999d` integrado en `origin/main`; pipeline GitHub Actions `refresh-catalog.yml` run `46061294460` validado con jobs `validate` y `publish` exitosos; GitHub Pages y Vercel en paridad absoluta al 100%)
- **Dependencias:** `TASK-R5-05` (Satisfecha en código y desplegada en producción).
- **Objetivo:** Resolver el fallo de aserción en el pipeline de GitHub Actions (`refresh-catalog.yml`, Run ID `46055123843`) provocado por la expectativa fija heredada de R7 de 6 tarjetas de resumen frente a las 7 tarjetas reales generadas tras la incorporación de la tarjeta de ámbito territorial por R5-05.
- **Alcance y Ejecución:**
  - Actualizadas las expectativas en `tests/e2e/catalog.spec.cjs:227` para reflejar las 7 tarjetas reales de `OP-005` y los 7 iconos SVG correspondientes.
  - Incorporada aserción funcional semántica explícita para la tarjeta de Ámbito territorial (`scopeCard`), verificando label, icono y valor (`Empleo en Perú (Presencial/Híbrido)`).
  - Verificada la integridad de las 6 tarjetas restantes y ausencia de tarjetas vacías o duplicadas.
  - Actualizados los conteos coherentes para `OP-002` (8 tarjetas, `Ámbito no especificado`) y `OP-001` (10 tarjetas, `Empleo en Perú (Presencial/Híbrido)`).
  - Ejecutada validación exhaustiva en Playwright (Chromium, Mobile, Narrow) y regresión completa.
  - Integrado commit `dca999d` en `origin/main`, verificado workflow CI run `46061294460` (ambos jobs `validate` y `publish` exitosos) y confirmada paridad de catálogo en vivo.
- **Criterios de Aceptación:**
  1. Conteo de tarjetas coherente con las 7 tarjetas del diseño actual: `CUMPLIDO`.
  2. Aserción funcional explícita del Ámbito territorial: `CUMPLIDO`.
  3. Los tres proyectos de Playwright pasando: `CUMPLIDO`.
  4. Suite de regresión pasando al 100%: `CUMPLIDO`.
  5. Despliegue en GitHub Pages restablecido con paridad Vercel: `CUMPLIDO`.
- **Evidencias Documentales:**
  - `docs/audits/TASK-FIX-E2E-R5-05.md`

---

### FASE AUTOMATIZACIÓN OPERATIVA: Publicación Objetiva y Operación Continua (R6)

Estructura evolutiva de la Fase R6:
- **R6.1 / R6.2:** Política y motor determinista de autopublicación basada en reglas (`TASK-R6-01`) — `COMPLETED`.
- **R6.3:** Revalidación programada de oportunidades y automatización del ciclo de vida (`TASK-R6-02`) — `COMPLETED`.
- **R6.4:** Detección de cambios de requisitos y enlaces rotos — `PENDING (PROPUESTA FUTURA)`.
- **R6.5:** Alertas de fallos de fuentes y reportes de calidad ampliados — `PENDING (PROPUESTA FUTURA)`.

#### `TASK-R6-01` (R6.1 / R6.2) — Política y Motor de Auto-Publicación Basada en Reglas Objetivas
- **Prioridad:** `P1` (Escalabilidad de producto)
- **Tipo:** `[DESARROLLO_PROPIO - Justificado]`
- **Estado:** `COMPLETED` (Motor determinista fail-closed implementado en `collector/autopublish.py`, integrado en `scripts/editorial_cli.py autopublish` y certificado con 18 escenarios de prueba)
- **Dependencias:** Aprobación de política en `VELORA-OPEN-DECISIONS.md` (Decisión 2, Opción A aprobada).
- **Objetivo:** Eliminar el cuello de botella de aprobación manual individual para fuentes pre-autorizadas y confiables mediante evaluación determinista de 6 reglas obligatorias concurrentes.
- **Alcance y Ejecución:**
  - Implementado el motor determinista de autopublicación en `collector/autopublish.py` bajo el principio estricto de *fail-closed* y cero dependencias externas.
  - Implementadas y desacopladas las 6 reglas obligatorias:
    1. **Regla 1 (Fuente autorizada):** `decision == "approved"` y `automatedAccessStatus == "approved"` en `sources.json`.
    2. **Regla 2 (URL de postulación segura):** Protocolo HTTPS estricto y validación de host contra lista blanca autorizada (`allowedPostingHosts` y `allowedHosts`), rechazando ataques de subcadena (ej. `evil-encora.com`).
    3. **Regla 3 (Taxonomía técnica directa):** Relevancia estricta `DIRECT` en la taxonomía de Sistemas/Computación/Tecnología; roles adyacentes u operacionales son retenidos.
    4. **Regla 4 (Elegibilidad explícita para Perú):** Condición independiente y obligatoria que exige prueba de `PERU_LOCAL` o `PERU_REMOTE`; términos genéricos (`LATAM`, `GLOBAL_REMOTE` o remoto no calificado) son retenidos.
    5. **Regla 5 (Deduplicación sin colisiones):** Cero colisiones exactas (clave primaria, URL idéntica) ni de identificador o firma secundaria (`employer|title`) contra el catálogo canónico ni contra el lote en proceso.
    6. **Regla 6 (Vigencia y trazabilidad verificables):** Fecha límite futura (`deadline >= as_of`) O confirmación activa en ATS dentro de la ventana de frescura TTL (`<= 7` días), con trazabilidad completa de evidencias y rechazo si hay indicios de proceso cerrado.
  - Integrado el subcomando `autopublish` en `scripts/editorial_cli.py` con soporte para `--dry-run` (activo por defecto), `--apply`, `--as-of`, `--max-promote`, `--output` y `--json-report`.
  - Desarrollada la suite de pruebas `tests/test_autopublish.py` cubriendo exhaustivamente los 18 escenarios de aceptación requeridos.
  - Ejecutada la suite completa del proyecto: **254 pruebas pasando al 100% en 4.5s**, sin regresiones.
  - Ejecutada evaluación en seco (*dry-run*) sobre la bandeja real (`data/candidates/inbox.local.json`): 295 candidatos evaluados, 90 aprobados como aptos para publicación y 108 retenidos en revisión.
  - Salvaguarda canónica verificada: `data/opportunities.seed.json` y `data/opportunities.json` se mantuvieron 100% intactos con sus hashes SHA-256 inalterados.
- **Criterios de Aceptación:**
  1. Motor determinista fail-closed con 6 reglas objetivas: `CUMPLIDO`.
  2. Cobertura completa de los 18 escenarios de aceptación: `CUMPLIDO`.
  3. Integración en CLI editorial y modo dry-run seguro: `CUMPLIDO`.
  4. Protección canónica de archivos seed y snapshot: `CUMPLIDO`.
- **Evidencias Documentales:**
  - `collector/autopublish.py`
  - `scripts/editorial_cli.py` (subcomando `autopublish`)
  - `tests/test_autopublish.py` (18 escenarios pasando)
  - `docs/audits/R6-01-AUTOPUBLICATION-ENGINE.md`
  - `docs/audits/VELORA-OPEN-DECISIONS.md` (Decisión 2)

#### `TASK-R6-02` (R6.3) — Revalidación Programada de Oportunidades en GitHub Actions
- **Prioridad:** `P2` (Frescura desatendida y ciclo de vida)
- **Tipo:** `[DESARROLLO_PROPIO - Justificado]`
- **Correspondencia evolutiva:** `R6.3 — Revalidación programada de oportunidades`
- **Estado:** `COMPLETED` (Motor de revalidación determinista con Regla de Dos Ausencias Consecutivas implementado en `collector/revalidation.py`, integrado en `scripts/editorial_cli.py`, workflow de GitHub Actions actualizado en `.github/workflows/revalidation-audit.yml` y certificado con 23 escenarios de prueba)
- **Dependencias:** `TASK-R6-01` (COMPLETED).
- **Objetivo:** Automatizar la comprobación periódica de vigencia y ciclo de vida de oportunidades en el catálogo canónico y bandeja de staging, garantizando la transición segura a estado histórico sin intervención manual mediante la Regla de Dos Verificaciones Consecutivas.
- **Alcance y Ejecución:**
  - Implementada en `collector/revalidation.py` la **Regla de Dos Verificaciones Consecutivas** (*Two-Absence Rule*):
    - **Caso A (Confirmada abierta):** ATS confirma vacante activa -> `lastVerifiedAt` actualizado, contador de ausencias reiniciado a 0, permanece `active`/`open`.
    - **Caso B (Primera ausencia):** Vacante ausente una vez -> clasificada como `DISAPPEARED_ONCE`, contador = 1; **salvaguarda anti-cierre activa**: la oportunidad permanece `active`/`open` en catálogo.
    - **Caso C (Segunda ausencia consecutiva):** Vacante ausente en 2 verificaciones consecutivas exitosas -> `NOT_FOUND_CONFIRMED`, contador = 2; pasa automáticamente a `opportunityStatus: "closed"`, `publicationStatus: "historical"`, `verificationStatus: "stale"`.
    - **Caso D (Fallo temporal de red):** Error HTTP 403, 429, 500, timeout o fallo de red -> clasificado como `TEMPORARY_ERROR`; **el contador de ausencias NO se incrementa** y la oportunidad se preserva intacta.
    - **Caso E (Cierre explícito en ATS):** Fuente reporta estado cerrado/concluido/cancelado -> `CLOSED_CONFIRMED`; pasa directamente a estado histórico con evidencia sin requerir dos ausencias.
  - Implementada protección de concurrencia mediante `RevalidationLock` (`data/.revalidation.lock`) para prevenir colisiones o sobreescrituras concurrentes durante ejecuciones programadas.
  - Diseñada la separación de almacenamiento de estado persistente en `data/revalidation-state.json`, garantizando que el conteo de ausencias sobreviva entre corridas semanales independientes sin alterar la estructura del catálogo cliente.
  - Actualizado el CLI editorial (`scripts/editorial_cli.py revalidate --catalog`) con argumentos `--catalog`, `--apply`, `--state-file`, `--threshold`, `--as-of` y reportes JSON/estructurados.
  - Actualizado el workflow programado en `.github/workflows/revalidation-audit.yml` con ejecución semanal desatendida (`cron: "0 9 * * 0"`, domingos 04:00 AM Lima), `workflow_dispatch`, `concurrency`, permisos mínimos de solo lectura (`contents: read`) y salvaguardas de inmutabilidad en modo dry-run.
  - Desarrollada la suite de pruebas unitarias y de integración `tests/test_revalidation_r6_02.py` cubriendo exhaustivamente los 22 escenarios de aceptación obligatorios más la prueba de regresión de frescura TTL de R4-11-03 (23 pruebas).
  - Ejecutada la suite completa del proyecto: **277 pruebas pasando al 100%**, sin regresiones.
  - Verificada la inmutabilidad de los catálogos en modo dry-run: `data/opportunities.seed.json` y `data/opportunities.json` preservados con paridad de hash SHA-256 intacta.
- **Criterios de Aceptación:**
  1. Convocatorias cerradas o desaparecidas pasan automáticamente a estado histórico bajo la regla de dos ausencias: `CUMPLIDO`.
  2. Salvaguarda anti-cierre ante fallos transitorios de red o primera ausencia: `CUMPLIDO`.
  3. Workflow programado y concurrencia segura en GitHub Actions: `CUMPLIDO`.
  4. Persistencia de estado entre ejecuciones sin mutar Schema 2 del cliente: `CUMPLIDO`.
  5. 23 pruebas de aceptación y 277 pruebas globales pasando: `CUMPLIDO`.
- **Evidencias Documentales:**
  - `collector/revalidation.py`
  - `scripts/editorial_cli.py`
  - `.github/workflows/revalidation-audit.yml`
  - `tests/test_revalidation_r6_02.py`
  - `docs/audits/R6-02-REVALIDATION-ENGINE.md`

---

### FASE VALOR PROFESIONAL Y UX: Modalidades, Habilidades y Trayectorias (R7)

#### `TASK-R7-01` — Taxonomía de Regímenes Laborales Peruanos (CAS, 728, Formativo)
- **Prioridad:** `P2` (Valor funcional Perú)
- **Tipo:** `[DESARROLLO_PROPIO - Justificado]`
- **Estado:** `COMPLETED`
- **Dependencias:** `TASK-R5-01`, `TASK-R6-01`, `TASK-R6-02`.
- **Objetivo:** Permitir al usuario filtrar y entender la modalidad de contratación en el sector público y privado con rigor normativo y certeza documental.
- **Alcance Implementado:**
  - Módulo normalizador `collector/labor_regime.py` con las 7 categorías canónicas: `PRE_PROFESSIONAL_INTERNSHIP`, `PROFESSIONAL_INTERNSHIP`, `CAS`, `LABOR_REGIME_728`, `CIVIL_SERVICES`, `OTHER`, `UNSPECIFIED`.
  - Clasificador determinista y fail-closed que analiza `contractType`, `opportunityType`, `requisition`, títulos, tareas, requisitos y beneficios.
  - Marco normativo peruano citado explícitamente: Ley 28518, D. Leg. 1057 / Ley 29849 / Ley 31131 (CAS), TUO D. Leg. 728 (D.S. 003-97-TR), Código Civil art. 1764 (locación), y Ley 31396.
  - Integración en `collector/classification.py`, `collector/autopublish.py` y validación en `scripts/catalog_quality.py`.
  - Frontend con selector `<select id="regime-filter">` en `index.html`, badges visuales temáticos en tarjetas (`app.js`), tarjeta de resumen y sección detallada de marco normativo con jornada, derechos y cautelas en el modal y vista de oportunidad.
  - Suite de pruebas unitarias exhaustiva en `tests/test_labor_regime.py` (23 pruebas) y validación en `tests/catalog_ui.test.cjs`.
  - Total global del proyecto: 300 pruebas unitarias y de integración pasando al 100%.
  - Integridad canónica preservada al 100% (paridad SHA-256 intacta en `data/opportunities.seed.json` y `data/opportunities.json`).
- **Criterios de Aceptación:**
  1. Filtro visible en UI que discrimina efectivamente puestos formativos de CAS y régimen privado: `CUMPLIDO`.
  2. Taxonomía de 7 modalidades con citas legales peruanas exactas: `CUMPLIDO`.
  3. Clasificación fail-closed sin presunciones ciegas: `CUMPLIDO`.
  4. Retrocompatibilidad total con Schema 2 del catálogo: `CUMPLIDO`.
- **Evidencias Documentales:**
  - `collector/labor_regime.py`
  - `tests/test_labor_regime.py`
  - `docs/audits/R7-01-LABOR-REGIME-TAXONOMY.md`

#### `TASK-R7-02` — Comparador de Trayectorias y Requisitos Técnicos
- **Prioridad:** `P3` (Evolución de producto)
- **Tipo:** `[REUTILIZACIÓN_INTERNA]` + `[DESARROLLO_PROPIO - Justificado]`
- **Estado:** `COMPLETED`
- **Dependencias:** `TASK-R7-01` (Satisfecha).
- **Objetivo:** Brindar a los estudiantes y egresados de Ingeniería de Sistemas y TI herramientas de análisis de brechas de habilidades y requisitos técnicos frente a las demandas de mercado registradas en el catálogo.
- **Alcance Implementado:**
  - Taxonomía canónica de competencias técnicas normalizadas y alias (lenguajes, frameworks, bases de datos, cloud, DevOps, redes y seguridad) en `collector/skills.py` y `app.js`.
  - Extractor determinista y clasificador de prioridad (`REQUIRED`, `PREFERRED`, `MENTIONED`, `UNSPECIFIED`) con protección estricta contra falsos positivos (C vs palabras comunes, SQL vs SQL Server/SQLite, C++, redes telecomunicaciones vs redes sociales).
  - Jerarquía contextual donde los requisitos textuales explícitos prevalecen sobre etiquetas genéricas de habilidades.
  - Reutilización y extensión del comparador nativo `#compare-dialog` en `app.js`: matriz visual de 3 columnas (Coincidentes, Exclusivas A, Exclusivas B), badges temáticos con tooltips de trazabilidad textual y advertencias explícitas de requerimientos no declarados (fail-closed).
  - Inclusión del régimen contractual laboral (`TASK-R7-01`) en la tabla atributiva del comparador.
  - Suite de pruebas unitarias en `tests/test_skills.py` (13 pruebas) y pruebas de UI en `tests/catalog_ui.test.cjs`.
  - Suite global: 313 pruebas pasando al 100% sin regresiones. Catálogos canónicos 100% íntegros e inalterados.
- **Criterios de Aceptación:**
  1. Vista comparativa resalta competencias coincidentes y diferenciadoras: `CUMPLIDO`.
  2. Clasificación determinista de obligatoriedad sin modelos de caja negra ni sesgos: `CUMPLIDO`.
  3. Manejo transparente de vacíos de información sin hacer suposiciones: `CUMPLIDO`.
  4. Preservación estricta de retrocompatibilidad y paridad de datos: `CUMPLIDO`.
- **Evidencias Documentales:**
  - `collector/skills.py`
  - `tests/test_skills.py`
  - `docs/audits/R7-02-OPPORTUNITY-COMPARATOR.md`

#### `TASK-R7-RELEASE-AUDIT` — Auditoría de Consolidación y Verificación Integral Pre-Release de Fase R7
- **Prioridad:** `P2` (Consolidación operativa)
- **Tipo:** `[AUDITORÍA_TÉCNICA]`
- **Estado:** `COMPLETED`
- **Dictamen de Preparación:** `READY_WITH_LIMITATIONS`
- **Dependencias:** `TASK-R7-01`, `TASK-R7-02` (Satisfechas).
- **Objetivo:** Ejecutar la revisión final cruzada de frontend, tests globales, accesibilidad WCAG 2.1 AA del comparador y del filtro de regímenes, y certificar la preparación para merge/despliegue de las innovaciones de R7 en producción.
- **Alcance Auditado y Verificado:**
  - Verificación de integración frontend (`index.html`, `app.js`) y módulos Python (`collector/labor_regime.py`, `collector/skills.py`).
  - Pruebas reales en navegador Chromium automatizadas con Playwright evaluando interacción de filtros de régimen, modal de detalle, y matriz de competencias en `#compare-dialog`.
  - Auditoría de accesibilidad WCAG 2.1 AA con `@axe-core/playwright` en viewports Desktop (1280x800), Mobile (375x667) y Narrow (320x568): cero violaciones críticas o serias detectadas.
  - Suite global de regresión: 313 pruebas de Python aprobadas al 100% y `catalog_ui.test.cjs` aprobado con exit code 0.
  - Integridad canónica de datos: paridad SHA-256 intacta en `data/opportunities.seed.json` y `data/opportunities.json`.
  - Evidencias: DEF-R7-01 corregido en `tests/e2e/accessibility.spec.cjs` y `tests/e2e/catalog.spec.cjs`.
- **Evidencias Documentales:**
  - `docs/audits/R7-RELEASE-CONSOLIDATION-AUDIT.md`

#### `TASK-R7-RELEASE-EXECUTION` — Consolidación, Etiquetado y Despliegue de Release de Fase R7
- **Prioridad:** `P1` (Despliegue de producción autorizado)
- **Tipo:** `[CONSOLIDACIÓN_Y_RELEASE]`
- **Estado:** `COMPLETED`
- **Dictamen de Despliegue:** `DEPLOYED_AND_VERIFIED`
- **Dependencias:** `TASK-R7-RELEASE-AUDIT` (Satisfecha).
- **Objetivo:** Ejecutar la consolidación definitiva sobre `main`, crear el tag de release `v0.7.0`, realizar push a `origin/main` y verificar en vivo los despliegues automatizados de GitHub Pages y Vercel.
- **Alcance Ejecutado y Certificado:**
  - Creación del commit consolidado `4006413` sobre `main` y tag anotado `v0.7.0`.
  - Push exitoso a `origin/main` y tag remoto `v0.7.0`.
  - Pipeline GitHub Actions `Validate and publish Ruta Sistemas` (Run ID: `45876535680`): jobs `validate` y `publish` aprobados con éxito (`success`).
  - Verificación en vivo sobre GitHub Pages (`https://blueisazul.github.io/WebRutaSistemas/`) y Vercel (`https://velora-six-fawn.vercel.app/`): 0 errores de consola, 0 fallos de red.
  - Paridad criptográfica absoluta (100% bit a bit) del catálogo servido (`417B38...`, 537,807 bytes).
  - Verificación interactiva de funcionalidades R7 en vivo: selector `#regime-filter`, modal normativo, comparador con matriz de 3 columnas de habilidades y soporte fail-closed de oportunidades desactualizadas (`#include-unconfirmed`).
- **Evidencias Documentales:**
  - `docs/audits/TASK-R7-RELEASE-EXECUTION.md`
  - `docs/audits/R7-RELEASE-CONSOLIDATION-AUDIT.md`

---

## 5. Siguiente Acción Única Recomendada

**Cierre de Fase R7 y Planificación Operativa:**
Con la publicación exitosa del release `v0.7.0` en GitHub Pages y Vercel, la **Fase R7 — Valor Profesional y UX** queda formalmente concluida y en producción.

**Consolidación de Calidad de Catálogo y Cobertura Geográfica (TASK-FIX-URL-01 + TASK-R5-05 + TASK-FIX-E2E-R5-05):**
- **Identificadores Consolidados:** TASK-FIX-URL-01 (Corrección de URLs de publicación ATS), TASK-R5-05 (Normalización geográfica y filtros territoriales) y TASK-FIX-E2E-R5-05 (Remediación de aserciones E2E).
- **Tipo:** [CONSOLIDACIÓN_TÉCNICA] + [REUTILIZACIÓN_INTERNA] + [REFACTOR/FIX]
- **Estado:** DEPLOYED_AND_VERIFIED (Commits `f861e06` y `dca999d` integrados en origin/main; pipeline GitHub Actions refresh-catalog.yml run 46061294460 validado con jobs validate y publish exitosos; GitHub Pages y Vercel 100% operativos en producción con paridad criptográfica de catálogo, URLs corregidas y filtros territoriales).
- **Evidencias Documentales:**
  - docs/audits/TASK-FIX-E2E-R5-05.md
  - docs/audits/VELORA-PRE-RELEASE-URL-GEOGRAPHY-CONSOLIDATION.md
  - docs/audits/TASK-FIX-URL-01-ATS-PUBLICATION-URL-REMEDIATION.md
  - docs/audits/TASK-R5-05-GEOGRAPHIC-NORMALIZATION-AND-FILTERS.md

- **Definición de Prioridades para Próximas Fases:**
  - **TASK-FIX-EXP-01 (DEPLOYED_AND_VERIFIED — 27 de noviembre de 2026):**
    - Corrección integral del ciclo de vida de oportunidades vencidas y retirada definitiva de Greenhouse.
    - Estado de implementación: `COMPLETED_VERIFIED` | Integración Git: `COMMITTED_AND_PUSHED` (Commit `d008f31` en `origin/main`) | Producción: `DEPLOYED_AND_VERIFIED` (Pipeline GitHub Actions `refresh-catalog.yml` Run ID `46100985129` con jobs `validate` y `publish` exitosos; GitHub Pages y Vercel 100% operativos en producción con paridad criptográfica total).
    - Decisión A ejecutada: Greenhouse retirado (`enabled: false`, `decision: "withdrawn"` en `collector/sources.json`), 236 propuestas en staging descartadas a `rejected`, 0 candidatos Greenhouse en `pending_review`.
    - Decisión B ejecutada: Expiración determinista en `app.js` (`isDeadlineExpired`), `scripts/catalog_quality.py` (`effective_states`, `parse_date`), `collector/revalidation.py` (`revalidate_canonical_catalog`). Desactivación completa de botones de postulación (`aria-disabled="true"`, enlace nulo) para oportunidades históricas (`expired`, `closed`, `withdrawn`). Segregación estricta de métricas.
    - Suite de regresión integral: 356 pruebas Python aprobadas, suite unitaria dedicada `tests/test_lifecycle_expiration.py` (11/11), `tests/catalog_ui.test.cjs` aprobado al 100%, 45/45 pruebas Playwright E2E aprobadas, 0 mutaciones no autorizadas en datos canónicos.
  - Decisión 8 (DISPOSICIÓN EDITORIAL AUTORIZADA Y FORMALIZADA EN STAGING — 28 de noviembre de 2026): Conector `hiringroom-board` consolidado bajo límites de cortesía (1500 ms, máx 15 peticiones). Disposición editorial autorizada por el propietario ejecutada en el workspace (`TASK-R5-03-DISPOSICION-EDITORIAL.md`): 6 candidatos aprobados en staging (`approved_for_catalog`) re-verificados activos; 6 rechazados por cierre (soft 404) y duplicación intra-fuente (`duplicate_of`); 8 mantenidos en revisión editorial (`pending_review`). Catálogo canónico 100% intacto con 112 registros exactos. Bandeja local de staging con 298 candidatos. 100% de validaciones de esquema, calidad y suite de pruebas aprobadas sin regresiones.
  - Decisión 6 (APROBADA POR EL PROPIETARIO — 28 de noviembre de 2026): Aprobada formalmente la Opción B (Adquisición Asistida Bajo Demanda). Modalidad operativa desacoplada de CI/CD ejecutada localmente vía `scripts/editorial_cli.py acquire --source gobpe-indecopi-convocatorias` bajo alerta de radar manual (Decisión 7), con revisión editorial obligatoria antes de promover al catálogo canónico.
  - Activación de ciclos programados de revalidación periódica de catálogo en background (Fase R6).

---

# INFORME DE INVESTIGACIÓN COMPLEMENTARIA R5.4
## Evaluación de Fuentes Secundarias, Datos Abiertos y Proyectos OSS para Velora

- **Identificador:** `R5-04-COMPLEMENTARY-SOURCES-AND-OSS-EVALUATION`
- **Fase del Roadmap:** R5 — Cobertura nacional de oportunidades (Fuentes secundarias, datos abiertos y OSS)
- **Fecha de Evaluación:** 28 de noviembre de 2026, 22:05 (UTC-5 / America/Lima)
- **Rol:** Senior Software Architect, OSS Integration Specialist, Technical Auditor y responsable de gobernanza de fuentes
- **Clasificación:** `[INVESTIGACIÓN_TÉCNICA]` + `[REUTILIZACIÓN_INTERNA]`
- **Modo:** `READ-ONLY` estricto (cero modificaciones en código, conectores, staging o catálogo canónico)
- **Prioridad:** P2
- **Estado de la Investigación:** `COMPLETED`

---

## 1. RESUMEN EJECUTIVO Y ANTECEDENTES

En cumplimiento de las directrices de gobernanza de Velora y en continuidad con la línea de investigación técnica de la **Fase R5** (`TASK-R5-04-01`, `TASK-R5-04-02` y la revalidación `R5-04-04`), se ha completado una evaluación empírica y documental de cuatro portales secundarios pendientes, dos proyectos de código abierto (OSS) vinculados a convocatorias en Perú y dos conjuntos de datos abiertos publicados por el Ministerio de Trabajo y Promoción del Empleo (MTPE).

### Antecedentes y Decisiones Respetadas:
1. **`TASK-R5-01` (Gob.pe):** Conector completado con limitaciones. Adquisición identificó 21 procesos históricos concluidos y 0 vacantes vigentes de TI a la fecha de corte. Se preserva el principio de no inventar vacantes artificiales para forzar el hito de 5 oportunidades.
2. **`TASK-R5-02` (SERVIR):** Continúa formalmente clasificada como `BLOCKED` para scraping desatendido debido al WAF Imperva Incapsula y arquitectura *stateful* JSF. No se intentó eludir controles perimetrales.
3. **`TASK-R5-03` (HiringRoom):** Disposición editorial formalizada en staging (6 aprobadas en staging, 6 rechazadas, 8 retenidas en revisión). Catálogo canónico preservado en 112 registros.
4. **Decisión 7:** `postulate.pe` opera exclusivamente como radar manual auxiliar; `laboral.pe` permanece retirado del uso operativo (`REMAINS_RETIRED`).
5. **Decisión 9:** Se conservan las fechas y horas oficiales de postulación sin descartar convocatorias por tener plazos reducidos (<24 h).

---

## 2. EVALUACIÓN DE LOS 4 PORTALES SECUNDARIOS PENDIENTES

### 2.1 `https://convocatoriasestado.pe/`
- **Operador / Responsable:** Entidad privada peruana especializada en agregación de empleo estatal (redes activas en LinkedIn, TikTok y WhatsApp; marca registrada "ConvocatoriasEstado").
- **Propósito y Cobertura:** Agregador nacional de convocatorias del sector público peruano (CAS, 728, 276, Locación y Prácticas). Más de **2,857 convocatorias activas indexadas**.
- **Relevancia para Sistemas / TI:** **Muy Alta**. Filtro server-side activo bajo la ruta `/convocatorias/?q=sistemas`, reportando **129 convocatorias tecnológicas activas** (ej. *Analista Programador I - MINJUS*, *Analista de Datos - MINJUS*, *Especialista en Analítica Avanzada de Datos*, *Auxiliar en Servicios Tecnológicos*).
- **Frescura y Actualización:** Diaria y continua. Muestra fichas con cierres programados para noviembre y diciembre de 2026.
- **Mecanismos Técnicos Disponibles:** HTML limpio *server-rendered* (sin SPA reactivo pesado), microdatos estructurados JSON-LD nativos en las fichas, ausencia de CAPTCHA interactivo. No expone API pública gratuita ni RSS oficial.
- **Políticas de Acceso y `robots.txt`:**
  - `User-agent: *`, directiva explícita `Allow: /`.
  - Rutas restringidas: `/batcave/`, `/alerta/`, `/ir/`, `/cuenta/`.
  - El acceso a `/convocatorias/` está explícitamente permitido.
- **Calidad de Enlaces Salientes:** Alta. En las fichas de detalle se identificaron enlaces directos hacia los portales institucionales de postulación y bases oficiales (ej. `cas.migraciones.gob.pe/cas_postulacion/`, `gob.pe/migraciones`).
- **Riesgos:** La ruta `/ir/` es utilizada para redirecciones externas monetizadas; se debe evitar seguirla desatendidamente. Se observó rate limiting ante ráfagas rápidas de peticiones sin delay (requiere `minDelayMs: 2000`).
- **Dictamen:** **`RECOMMEND_FOR_ASSISTED_DISCOVERY`**. Es el mejor candidato de radar secundario para el sector estatal en Perú bajo el Modelo B (captura de identificador oficial y derivación obligatoria a la fuente primaria).

### 2.2 `https://www.convocatorias.pe/`
- **Operador / Responsable:** Portal web privado de avisos de empleo público (dominio `.pe` de larga data en el mercado peruano).
- **Propósito y Cobertura:** Convocatorias del Estado peruano (CAS, 728, 276, Prácticas pre y profesionales).
- **Relevancia para Sistemas / TI:** Media-Alta. Títulos presentes para Soporte, Redes, Sistemas e Informática, pero mezclados en un listado general de más de 340 enlaces por página sin buscador por palabras clave en URL limpia.
- **Frescura y Actualización:** Frecuente (avisos diarios para SAT Lima, hospitales, ministerios).
- **Mecanismos Técnicos:** HTML estático pesado (>1 MB por página), sin RSS público, sin JSON-LD nativo.
- **Políticas de Acceso y `robots.txt`:** `robots.txt` responde HTTP 200 (1,248 bytes), sin directivas restrictivas para indexación estándar.
- **Calidad de Enlaces Salientes:** Media. Los enlaces conducen a páginas intermedias internas (`.html`) antes de derivar a las bases de la entidad convocante.
- **Riesgos:** Alto costo de transferencia HTML (páginas superiores a 1 MB con contenido duplicado y bloques publicitarios densos).
- **Dictamen:** **`MANUAL_RADAR_ONLY`**. Útil como radar de inspección manual visual para el equipo editorial; no recomendable para automatización por sobrecarga de payload.

### 2.3 `https://empleasuyo.com/`
- **Operador / Responsable:** Blog independiente privado desarrollado sobre WordPress.
- **Propósito y Cobertura:** Avisos laborales generales del Estado peruano y convocatorias CAS.
- **Relevancia para Sistemas / TI:** **Nula a Marginal**. En el muestreo de portada y feed RSS se encontraron 0 avisos pertinentes a Sistemas, Software o Computación (100% de la muestra correspondió a salud: médicos, enfermeros, obstetras, y agropecuaria).
- **Frescura:** Actualizaciones esporádicas (última fecha visible: 28 de noviembre de 2026).
- **Mecanismos Técnicos:** WordPress clásico con feed RSS en `/feed/` (solo 1,075 bytes con resúmenes truncados) y `wp-sitemap.xml`.
- **Políticas de Acceso y `robots.txt`:** Bloquea `/wp-admin/`, permite resto.
- **Calidad de Enlaces:** Baja. Redacta notas breves copiadas de otros portales, con enlaces dispersos.
- **Riesgos:** Redundancia absoluta y nula densidad técnica.
- **Dictamen:** **`REJECT`**. No aporta valor a Velora; no justifica inversión técnica ni seguimiento manual.

### 2.4 `https://convocatoriasperuhoy.com/`
- **Operador / Responsable:** Proyecto personal experimental del usuario `kenfsagitario14` alojado en un dominio propio.
- **Propósito y Cobertura:** Frontend estático simple en HTML/JS que consume un archivo JSON alojado en GitHub Pages (`https://kenfsagitario14.github.io/convocatorias-peru/convocatorias.json`).
- **Relevancia para Sistemas / TI:** Baja. Solo contiene 68 convocatorias estáticas en total.
- **Frescura:** **Completamente Desactualizado**. La última ejecución de scraping registrada en su JSON data del **30 de abril de 2026** (`2026-04-30 17:53`).
- **Mecanismos Técnicos:** Frontend monoplataforma que almacena datos en `localStorage` (`dbManual`, `dbEdits`) con panel administrativo sin autenticación de servidor. `robots.txt` responde `HTTP 404 Not Found`.
- **Calidad de la Información:** Pésima. Utiliza plantillas de requisitos genéricas e inventadas (*"Conocimiento en herramientas de gestión pública"*, *"No registrar antecedentes"*).
- **Riesgos:** Falta de gobernanza, abandono, información obsoleta y requisitos no factuales.
- **Dictamen:** **`REJECT`**. Descarte operativo inmediato.

### 2.5 Antecedente Consolidado: `laboral.pe`
- **Estado Técnico:** Revalidado en `docs/audits/R5-04-04-LABORAL-PE-RSS-REVALIDATION.md`.
- **Dictamen Confirmado:** **`REMAINS_RETIRED`**. Feed RSS con 0 enlaces oficiales salientes, 1% de relevancia TI y enlaces a SERVIR bloqueados con HTTP 503 por Imperva. Prohibida su reactivación.

---

## 3. EVALUACIÓN DEL PROYECTO OSS: `gov-ai-scout`

- **Repositorio:** `https://github.com/JavierPachas/gov-ai-scout`
- **Autor:** Javier Pachas
- **Licencia:** **MIT License** (Archivo `LICENSE` confirmado en rama `main`, Copyright 2026). Permite uso, modificación y adaptación respetando el aviso de copyright.
- **Stack Técnico:** Next.js 14 (App Router, TypeScript), Tailwind CSS, Supabase Postgres (Docker local), SDK Anthropic Claude.

### 3.1 Arquitectura y Organización Modular
El proyecto implementa una arquitectura local-first para que consultores independientes descubran procesos de contratación pública:
- `lib/scrapers/`: Scripts de ingesta de datos públicos.
- `app/api/`: Rutas serverless de Next.js para sincronización (`/api/sync`), análisis con IA (`/api/analyze`) y chat de compras públicas (`/api/chat`).
- `supabase/`: Migraciones SQL para esquemas de licitaciones y seguimiento de oportunidades.

### 3.2 Ingesta de Datos: SEACE y OECE vs. Convocatorias de Empleo
- **Fuentes Utilizadas por gov-ai-scout:**
  1. *OECE OCDS:* Paquetes mensuales en formato Open Contracting Data Standard (CSV/JSON) para licitaciones públicas y concursos.
  2. *SEACE Menor Cuantía (<= 8 UIT):* API pública JSON del SEACE para contrataciones directas de servicios.
  3. *Convocatoriasdetrabajo.com:* Scraper de portada para identificar avisos CAS / Locación (máx 2 req/día).
- **Distinción Crítica de Dominio:**
  - **Licitación / Contratación Pública (SEACE/OECE):** Es un contrato comercial de provisión de bienes o locación de servicios regulado por la Ley de Contrataciones del Estado. Requiere RNP (Registro Nacional de Proveedores), emisión de facturas/recibos por honorarios y no constituye relación laboral dependiente ni práctica pre/profesional.
  - **Convocatoria Laboral / Formativa (Velora):** Regulada por regímenes de empleo (CAS D.L. 1057, 728, 276) o formativos (Ley 28518). Es la misión central de Velora.

### 3.3 Evaluación de Reutilización para Velora
- **Incompatibilidad de Stack:** Requiere entorno Node.js, Docker, base de datos Postgres y llamadas de pago a la API de Claude. Introducir este stack rompería la arquitectura estática, reproducible y sin costo de Velora.
- **Patrón Técnico Reutilizable:**
  - El uso de la API pública JSON de SEACE para contrataciones menores a 8 UIT representa una **oportunidad de inspiración técnica** excelente si Velora decide en el futuro (Fase R8/R9) abrir una vertical para consultores independientes o prácticas profesionales bajo locación de servicios en el Estado.
- **Dictamen:** **`RECOMMEND_FOR_FUTURE_INTEGRATION_RESEARCH`** (para una futura línea de consultoría independiente en SEACE / Menor Cuantía; no aplicable para el catálogo actual de empleo dependiente en R5).

---

## 4. EVALUACIÓN DEL PROYECTO OSS: `aiesec-opportunities`

- **Repositorio:** `https://github.com/hfmamh/aiesec-opportunities`
- **Autor:** Mateo Miranda (`hfmamh`)
- **Licencia:** **NO CONTIENE ARCHIVO DE LICENCIA EXPLÍCITA** (Verificado en rama `main`: 404 en `LICENSE`, `LICENSE.md`, `LICENSE.txt`).
  - *Restricción de Gobernanza Obligatoria:* De acuerdo con los principios de propiedad intelectual y los términos de Velora, **el código de este repositorio NO PUEDE SER COPIADO NI REUTILIZADO DIRECTAMENTE**. Solo se autoriza documentar sus patrones conceptuales e ideas generales.
- **Stack Técnico:** Python 3, GitHub Actions (cron cada 4 h), Supabase Postgres + Object Storage, Bot de Telegram.

### 4.1 Arquitectura y Estrategia de Snapshots
- **Mecanismo de Snapshots:** Ejecuta un pipeline append-only cada 4 horas (`scripts/sync.py`). Guarda snapshots JSON crudos por fuente y día (`raw-snapshots/{source}/{date}.json`), y vuelca registros planos a tablas de dimensiones (`dim`) y eventos (`created`, `updated`, `closed`, `reopened`).
- **Aislamiento de Fallos:** Cada cliente (`aiesec_client.py`, `convocatorias_client.py`, `getonboard_client.py`) corre de forma desacoplada; el fallo de una fuente no interrumpe a las demás.

### 4.2 Hallazgo Crucial: `convocatoriasestado.pe`
- El módulo `scripts/convocatorias_client.py` confirma empíricamente la viabilidad de consultar `convocatoriasestado.pe`:
  - No requiere emulación de navegador ni sorteo de CAPTCHAs.
  - Utiliza el parámetro de búsqueda server-side `?q=kw1,kw2` (semántica OR), lo que permite acotar la consulta exclusivamente a palabras clave de interés (`sistemas,informatica,programador,software`) sin scrapear las 190+ páginas del portal completo.
  - El scraper de `aiesec-opportunities` solo extrae datos a nivel de tarjeta (`<article class="card">`).

### 4.3 Evaluación para Velora
- Velora ya dispone de su propio motor de deduplicación (`collector/dedup.py`), revalidación (`collector/revalidation.py`) y gestión de candidatos (`data/candidates/inbox.local.json`).
- No se requiere Supabase Postgres ni notificaciones por Telegram.
- **Dictamen:** **`INSUFFICIENT_EVIDENCE`** para reutilización de código (por carecer de licencia MIT/Apache/BSD). **`RECOMMEND_FOR_ASSISTED_DISCOVERY`** respecto al patrón de consulta temática server-side de `convocatoriasestado.pe`.

---

## 5. EVALUACIÓN DEL DATASET OFICIAL DEL MTPE (DATOS ABIERTOS)

- **Plataforma:** Plataforma Nacional de Datos Abiertos del Perú (`datosabiertos.gob.pe`).
- **Entidad Publicadora:** Ministerio de Trabajo y Promoción del Empleo (MTPE).
- **Licencia:** **Open Data Commons Attribution License (ODC-By)** (`http://opendefinition.org/licenses/odc-by/`). Permite compartir, modificar y utilizar los datos con la condición de atribuir la procedencia al MTPE.

### 5.1 Dataset 1: Vacantes de la Bolsa de Trabajo
- **Identificador CKAN:** `vacantes-de-la-bolsa-de-trabajo-ministerio-de-trabajo-y-promoci%C3%B3n-del-empleo-mtpe`
- **Metadatos Declarados:** Fecha de modificación de ficha: 11 de septiembre de 2026.
- **Realidad Empírica del Archivo Descargable:**
  - Archivo real: `Dataset_Vacantes_07.08.2025.csv` (formato CSV).
  - Fecha efectiva de creación del archivo: **07 de agosto de 2025** (más de 15 meses de antigüedad).
  - Estructura de Columnas:
    `AVISOID, NOMBREAVISO, VACANTES, POSTULANTES, IDEMPRESA, UBIGEO, DEPARTAMENTO, PROVINCIA, DISTRITO, FECHAINICIO, FECHAFIN, SINEXPERIENCIA, TIEMPOEXPERIENCIA, TIPOTIEMPOEXPERIENCIA, SECTOR, ESCO, ESPCD, FECHACREACION, ACTIVO`
  - Hallazgos Críticos:
    1. **Empresas Anonimizadas:** El campo `IDEMPRESA` contiene un hash criptográfico (ej. `B1C264D2DFF493C1BB3222E2B850E324`). **No revela el nombre comercial ni la razón social del empleador**.
    2. **Inexistencia de Enlaces de Postulación:** No dispone de `applyUrl` ni enlaces web a bolsas privadas.
    3. **Datos Históricos Desfasados:** Las fechas registradas (`FECHAINICIO`, `FECHAFIN`) corresponden a 2023-2025.

### 5.2 Dataset 2: Competencias de las Vacantes
- **Identificador CKAN:** `competencias-de-las-vacantes-de-la-bolsa-de-trabajo-ministerio-de-trabajo-y-promoci%C3%B3n-del`
- **Archivo Real:** `DataSet_Datos_Competencia_29.04.2025.csv`.
- **Estructura de Columnas:** `AVISOID, NOMBRECOMPETENCIA`.
- **Vinculación:** Se relaciona 1 a N con el dataset de vacantes mediante el identificador numérico `AVISOID`.

### 5.3 Valoración Comparativa: Cobertura R5 vs. Inteligencia Laboral R8

| Dimensión de Análisis | Utilidad para Fase R5 (Catálogo Activo) | Utilidad para Fase R8 (Inteligencia Laboral y Tendencias) |
| :--- | :--- | :--- |
| **Ingesta a Staging** | **Totalmente Inviable:** Datos con meses de desfase; vacantes ya cerradas y sin enlace oficial vivo. | No aplica a staging operativo. |
| **Identificación de Empleador** | **Imposible:** `IDEMPRESA` es un hash anonimizado; vulnera el principio de procedencia de Velora. | Aceptable para análisis agregado por sector y región. |
| **Canal de Postulación** | **Inexistente:** Cero URLs de postulación. | No requerido para investigación estadística. |
| **Taxonomía de Habilidades** | No aporta a la ficha activa de oportunidad. | **Muy Alta:** Permite mapear competencias lingüísticas y técnicas a la taxonomía internacional ESCO. |
| **Benchmarking Geográfico** | Nulo para vacantes inmediatas. | **Alta:** Provee distribución de vacantes por `UBIGEO` departamental, provincial y distrital. |

- **Dictamen:** **`RECOMMEND_FOR_R8_HISTORICAL_ANALYTICS`**. Inadmisible para alimentar el catálogo activo de R5; excelente activo para análisis retrospectivo, calibración de salarios y enriquecimiento de taxonomías de habilidades en R8.

---

## 6. MATRIZ COMPARATIVA CONSOLIDADA Y DICTAMEN INDIVIDUAL

| Recurso Evaluado | Naturaleza | Licencia / Acceso | Calidad Factual | Relevancia TI | Utilidad Inmediata | Dictamen Oficial de Gobernanza | Prioridad |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- | :---: |
| **ConvocatoriasEstado.pe** | Agregador Secundario | Libre con cortesía | Alta (links a `gob.pe`) | Muy Alta (>120 TI) | Alta (Radar Asistido) | `RECOMMEND_FOR_ASSISTED_DISCOVERY` | **P1 (Inmediata)** |
| **Convocatorias.pe** | Agregador Secundario | Libre con cortesía | Media (HTML >1MB) | Media | Media (Inspección) | `MANUAL_RADAR_ONLY` | P3 |
| **EmpleaSuyo.com** | Agregador Blog | Libre | Baja | Nula (0 TI) | Nula | `REJECT` | Descartado |
| **ConvocatoriasPeruHoy** | Proyecto Personal | 404 en robots | Pésima (desfasado) | Baja | Nula | `REJECT` | Descartado |
| **Laboral.pe** | Agregador RSS | Restringido por WAF | Nula en enlaces | Marginal (1%) | Nula (Links rotos) | `REMAINS_RETIRED` | Descartado |
| **gov-ai-scout** | Proyecto OSS | **MIT License** | Alta en compras | Alta en SEACE | Media (Licitaciones) | `RECOMMEND_FOR_FUTURE_INTEGRATION_RESEARCH` | P3 (Fase R9) |
| **aiesec-opportunities** | Proyecto OSS | **Sin licencia (No copy)**| Media | Media en AIESEC | Baja (Código no usable)| `INSUFFICIENT_EVIDENCE` (Código) | Descartado |
| **Dataset Vacantes MTPE** | Datos Abiertos | **ODC-By** (Atribución) | Alta histórica | Media general | Nula en R5 / Alta en R8 | `RECOMMEND_FOR_R8_HISTORICAL_ANALYTICS` | P2 (Fase R8) |
| **Dataset Competencias MTPE**| Datos Abiertos | **ODC-By** (Atribución) | Alta histórica | Alta taxonomía | Nula en R5 / Alta en R8 | `RECOMMEND_FOR_R8_HISTORICAL_ANALYTICS` | P2 (Fase R8) |

---

## 7. ESTRATEGIA OSS-FIRST Y RECOMENDACIONES TÉCNICAS

En observancia del principio rector **OSS-First** de Velora:

1. **Reutilización Interna Primero:** Velora ya dispone de `collector/assisted_discovery.py`, `collector/dedup.py` y `collector/pe_connectors.py`. No se requiere ningún framework nuevo ni dependencias de terceros.
2. **Adopción Exclusiva del Modelo B:** Para `convocatoriasestado.pe`, se debe aplicar estrictamente el **Modelo B (Descubrimiento Asistido)**:
   - Extraer de la tarjeta o ficha únicamente: Identificador oficial, Entidad Convocante, Título referencial y la URL oficial de la entidad (`gob.pe`, intranets o bases en PDF).
   - Prohibido scrapear textos descriptivos o requisitos copiados por el agregador.
   - La publicación en catálogo continúa requiriendo confirmación obligatoria en la fuente oficial primaria.
3. **Resguardo de Propiedad Intelectual:**
   - Prohibida la copia de código de `hfmamh/aiesec-opportunities` por ausencia de licencia.
   - La arquitectura de `gov-ai-scout` se toma como documento de referencia conceptual para compras públicas, sin importar sus dependencias.
4. **Tratamiento del MTPE:**
   - El dataset no debe descargarse al repositorio ni procesarse en los pipelines de CI/CD de producción. Queda reservado para scripts de análisis offline en el directorio `scratch/` o herramientas de inteligencia en la Fase R8.

---

## 8. IMPACTO EN EL ROADMAP Y DECISIONES PENDIENTES

- **Fase R5 Permanece Abierta:** El hito estatal de capturar al menos 5 oportunidades vigentes de TI continúa como **`MILESTONE_NOT_MET`**. Esta investigación demuestra que `convocatoriasestado.pe` es la vía técnica más viable para desbloquear este hito sin colisionar con el WAF de SERVIR.
- **Propuesta de Identificador de Tarea:**
  - Se propone formalizar la prueba de campo de bajo volumen sobre `convocatoriasestado.pe` bajo el identificador:  
    `TASK-R5-04-05 — Prueba de Campo y Validación de ConvocatoriasEstado.pe como Radar Asistido`.
- **Cero Mutaciones en Catálogo y Código:**
  - `data/opportunities.seed.json`: 112 registros exactos (inmutable).
  - `data/opportunities.json`: 112 registros exactos (inmutable).
  - `data/candidates/inbox.local.json`: 298 registros (inmutable).
  - Cero paquetes instalados (0 pip, 0 npm). Cero operaciones git.

---

## 9. PRÓXIMA ACCIÓN TÉCNICA RECOMENDADA

Se recomienda formalmente al propietario de Velora:

1. **Autorizar la tarea `TASK-R5-04-05`:** Ejecutar una prueba de campo asistida de muy bajo volumen (demora >= 2,5 s, máx 10 peticiones) sobre `convocatoriasestado.pe/convocatorias/?q=sistemas,informatica` para extraer los enlaces salientes a las bases PDF oficiales y capturar las **5 vacantes estatales vigentes de TI** en staging.
2. **Mantener en descarte definitivo:** `empleasuyo.com`, `convocatoriasperuhoy.com` y `laboral.pe`.
3. **Preservar los datasets del MTPE para la Fase R8:** Utilizarlos exclusivamente para el enriquecimiento de la taxonomía de habilidades y comparador de competencias, sin mezclarlos con el catálogo activo de vacantes.
