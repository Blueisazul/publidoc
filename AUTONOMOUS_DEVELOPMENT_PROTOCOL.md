# AUTONOMOUS_DEVELOPMENT_PROTOCOL.md — Protocolo Permanente de Desarrollo Autónomo

**Proyecto:** Public Document Hub (`Blueisazul/publidoc`)  
**Versión:** 2.1 (actualizada en PD-10 — consolidación oficial en GitHub Pages como hosting único)
**Modelo operativo:** Dirección estratégica (OpenAI + Propietario) · Ejecución autónoma (Antigravity App)  
**Filosofía:** OSS First · Bajo coste · Portabilidad · Estático puro · Cero mutaciones de contenido real  

---

## 1. Alcance de Autonomía

Este protocolo regula la ejecución autónoma de bloques de desarrollo, mantenimiento, seguridad, pruebas y documentación en **Public Document Hub**.

El agente autónomo opera bajo el principio de **máxima autonomía técnica dentro de fronteras estrictas de seguridad, datos e infraestructura**: resuelve de extremo a extremo problemas técnicos ordinarios sin interrumpir al usuario, pero se detiene obligatoriamente ante cualquier operación destructiva, sensible, costosa o fuera del alcance aprobado.

---

## 2. Acciones Permitidas Sin Autorización Previa

- Inspeccionar archivos, historial Git, remotos (`git fetch origin`) y comparar contra `origin/main`.
- Consultar documentación oficial y evaluar librerías OSS.
- Crear, editar y refactorizar código en `src/`, `tests/`, `astro.config.mjs`, `public/admin/index.html`, `package.json` y documentación del proyecto.
- Instalar dependencias OSS necesarias, compatibles y sin telemetría obligatoria (previa evaluación de la Sección 4).
- Crear fixtures aislados en `tests/fixtures/` y ejecutar pruebas en entornos temporales (`os.tmpdir()`).
- Ejecutar validaciones secuenciales (`npm ci`, `npm test`, `npm run build`, `npm audit`, `git diff --check`).
- Realizar peticiones HTTP públicas de solo lectura (`GET`/`HEAD`) para verificación de producción o servidores locales.
- Crear commits locales pequeños, coherentes y validados.
- Ejecutar `git push origin main` ordinario (nunca `--force`) y sus despliegues automáticos asociados **cuando se superen al 100% todos los criterios de aceptación, pruebas y validaciones secuenciales** bajo los activadores autorizados (`[EJECUTAR_SIGUIENTE_BLOQUE]`, `[CORREGIR_ERRORES]`, `[CONTINUAR_ROADMAP]`), seguido de verificación obligatoria en ambos dominios públicos y rollback no destructivo mediante `git revert` si se detectara una regresión.

---

## 3. Acciones Restringidas (Requieren Autorización Explícita)

- **Nunca** modificar, crear ni eliminar documentos reales (`src/content/docs/`), categorías reales (`src/content/categories/`) o medios subidos (`public/uploads/`), salvo instrucción explícita y directa sobre un archivo concreto.
- **Nunca** ejecutar `git reset --hard`, `git clean -fd`, `git push --force`, ni reescribir historial remoto.
- **Nunca** ejecutar `git push` sin haber superado las pruebas secuenciales, el build, la auditoría de `src/content/` y sin un procedimiento de rollback documentado; ni ejecutar `wrangler deploy` ni cambios en paneles de Cloudflare/GitHub sin autorización específica.
- **Nunca** leer, exponer, modificar ni versionar secretos, tokens OAuth, claves API ni variables de Cloudflare/GitHub.
- **Nunca** introducir servicios de pago, APIs comerciales obligatorias ni backends tradicionales sin aprobación expresa.
- **Nunca** cambiar la arquitectura base (`output: 'static'`, SSOT en Git, paridad binaria de `/d/[id]/raw.md`) sin decisión estratégica aprobada.

---

## 4. Gestión de Dependencias y Licencias OSS

Antes de instalar cualquier dependencia npm:
1. Verificar si Astro o Node.js nativo ya resuelve la necesidad.
2. Verificar si ya existe una dependencia adecuada instalada en el proyecto.
3. Revisar documentación oficial, mantenimiento activo y compatibilidad con Astro (`output: 'static'`).
4. Verificar licencia OSS permisiva compatible (MIT, Apache-2.0, BSD-2-Clause, BSD-3-Clause, ISC). **No introducir licencias copyleft incompatibles o comerciales sin escalar al usuario.**
5. Verificar ausencia de servicios externos obligatorios y telemetría forzada.
6. Evaluar impacto en bundle cliente (preferir dependencias build-time con 0 bytes en cliente) y en tiempo de compilación.
7. Ejecutar `npm audit` tras la instalación y documentar la decisión (nombre, versión, licencia, motivo) en el informe del bloque.
8. Conservar siempre los avisos de licencia de terceros cuando corresponda.
9. **Política ante vulnerabilidades transitivas:** Nunca ejecutar `npm audit fix --force` ni forzar `overrides` incompatibles sin verificación completa. Si una vulnerabilidad transitiva no tiene parche upstream compatible, documentar cadena exacta, severidad, exposición real (build-time y runtime), mitigaciones y seguimiento para el siguiente bloque sin minimizar el riesgo.

---

## 5. Gestión de Errores y Tareas Inesperadas

- **Errores ordinarios (compilación, tipos, pruebas, formato, conflictos inequívocos):** Investigar causa raíz, corregir, repetir la prueba afectada y re-ejecutar la validación integral completa antes de continuar.
- **Nunca ocultar fallos** ni declarar éxito con pruebas fallidas o pendientes.
- **Tareas inesperadas descubiertas durante un bloque:**
  - Si bloquean directamente el criterio de aceptación actual y están dentro del alcance seguro: resolver y documentar.
  - Si están fuera del alcance o implican cambios mayores: registrar como hallazgo en el informe del bloque y proponerla para el siguiente bloque sin desviar el objetivo actual.

---

## 6. Gestión de Git

- Antes de cualquier modificación: ejecutar `git status -sb`, `git fetch origin` y revisar divergencias frente a `origin/main` (recordando que `main` recibe commits continuos desde Sveltia CMS en producción).
- Integración segura: preferir `git merge --ff-only origin/main` cuando no haya commits locales adelantados, o crear una rama de respaldo (`backup/pre-<bloque>-<sha>`) antes de un `rebase`/`merge` no trivial.
- En caso de conflicto en `src/content/`: **preservar siempre la versión de `origin/main` (producción CMS)**; si existe ambigüedad con riesgo de pérdida de datos, detenerse inmediatamente.
- Commits locales: atómicos, claros, en formato convencional (`fix:`, `feat:`, `test:`, `docs:`, `chore:`), verificando previamente que `git diff --stat -- src/content/` está vacío.

---

## 7. Gestión de Pruebas y Reversibilidad

- **Regla de ejecución secuencial:** Nunca ejecutar `npm test` y `npm run build` en paralelo.
- **Validación integral obligatoria** antes de cada commit final de bloque:
  ```bash
  npm ci
  npm test
  npm run build
  npm audit
  git diff --check
  ```
- **Aislamiento hermético:** Todas las pruebas deben ejecutarse contra `tests/fixtures/` dentro de `os.tmpdir()` con limpieza garantizada en `finally`, sin escribir jamás en `src/content/`.
- **Reversibilidad:** Cada cambio debe estar encapsulado en commits atómicos locales que permitan revertir limpiamente (`git revert`) cualquier componente sin afectar documentos del CMS.

---

## 8. Gestión de Despliegues, Publicación Controlada y Datos Reales

- Los despliegues a producción ocurren mediante integración con `main` en **GitHub Pages** (`https://blueisazul.github.io/publidoc/`, `BASE_PATH=/publidoc`). Todo cambio de rutas, scripts, CSP o descubrimiento debe validarse en la configuración predeterminada (`/publidoc`) y en modo portable (`/`) antes de publicar.
- **Publicación ordinaria autorizada:** Bajo autorización permanente vigente (PD-07), los activadores `[EJECUTAR_SIGUIENTE_BLOQUE]`, `[EJECUTAR_BLOQUE_DE_DESARROLLO_AUTONOMO]`, `[CORREGIR_ERRORES]` y `[CONTINUAR_ROADMAP]` pueden ejecutar `git push origin main` ordinario una vez superados todos los criterios de aceptación (validación secuencial aprobada, 0 mutaciones en `src/content/`, 0 regresiones XSS). Tras el `push`, es obligatorio verificar el despliegue público en GitHub Pages por HTTP de solo lectura y, ante cualquier regresión significativa, ejecutar rollback seguro mediante `git revert` sin `--force` (sin revertir commits editoriales del CMS).
- Los documentos reales en `src/content/docs/` y `src/content/categories/` son datos del usuario y se tratan como **solo lectura** durante el desarrollo de código.

---

## 9. Criterios de Aceptación y Condiciones de Detención

### Criterios mínimos de aceptación de cualquier bloque
- 100% de pruebas automatizadas en verde (`npm test` exit `0`).
- Compilación limpia (`npm run build` exit `0`).
- `git diff --check` sin errores y `git diff --stat -- src/content/` vacío.
- Paridad binaria exacta (`Buffer.compare === 0`) preservada en `/d/[id]/raw.md`.
- Seguridad XSS y sanitización HTML verificadas en pruebas automatizadas.
- Informe del bloque generado con evidencias verificables y sin secretos.

### Condiciones de detención obligatoria (escalado al usuario)
El agente debe detenerse y reportar **(Problema · Evidencia · Riesgo · Alternativas · Recomendación · Decisión exacta requerida)** únicamente cuando:
1. Sea necesario eliminar o modificar datos reales del usuario.
2. Exista riesgo de sobrescribir cambios legítimos o conflicto Git ambiguo.
3. Se requiera `force push`, credenciales, secretos o cambios en infraestructura sensible (Cloudflare/GitHub Settings).
4. Una solución implique costes económicos, servicios de pago o nuevas dependencias operativas externas obligatorias.
5. Exista una decisión arquitectónica mayor fuera del alcance o una vulnerabilidad cuya mitigación requiera decisión estratégica.
6. Un bloqueo externo no pueda resolverse con las herramientas disponibles.

---

## 10. Control de Costes y Dependencias Externas

- Presupuesto operativo objetivo: **$0 adicional**.
- No incorporar SaaS, APIs comerciales ni servicios externos obligatorios.
- Toda funcionalidad nueva (sanitización, `robots.txt`, `sitemap.xml`, `llms.txt`, búsqueda, pruebas) debe ejecutarse 100% en local/build-time con herramientas OSS portables.

---

## 11. Registro de Decisiones, Informes y Continuidad entre Bloques

Cada bloque genera un informe consolidado versionable (p. ej. `PD-02.md`, `PD-03.md`), apto para publicarse en Public Document Hub y consumirse por `raw.md`, sin secretos, que incluye:
- Estado inicial y final, evidencias de comandos, decisiones técnicas y licencias OSS.
- Riesgos residuales, limitaciones y definición del siguiente bloque recomendado.
- Clasificación honesta de evidencias (distinguiendo siempre lo verificado por ejecución/HTTP de lo inferido o pendiente).

---

## 12. Activadores Estandarizados para Futuras Sesiones

Los siguientes activadores permiten iniciar sesiones autónomas de forma predecible. **Ningún activador autoriza acciones restringidas de la Sección 3 ni anula las condiciones de detención de la Sección 9.**

| Activador | Propósito | Alcance autorizado |
|---|---|---|
| `[EJECUTAR_SIGUIENTE_BLOQUE]` | Ejecutar el siguiente bloque recomendado en el último informe `PD-XX.md` | Sincronización segura, implementación, pruebas, validación integral, commits, `git push origin main` ordinario validado, verificación en producción e informe `PD-(XX+1).md` |
| `[AUDITAR_ESTADO_ACTUAL]` | Realizar diagnóstico no destructivo de código, Git, seguridad, pruebas y producción | Solo lectura, validaciones secuenciales, peticiones HTTP públicas e informe de auditoría (0 cambios en código, sin push) |
| `[CORREGIR_ERRORES]` | Resolver fallos concretos de compilación, pruebas, seguridad o enlaces | Diagnóstico de causa raíz, corrección mínima reversible, pruebas de regresión, validación integral, `git push origin main` ordinario validado y verificación en producción |
| `[CONTINUAR_ROADMAP]` | Avanzar secuencialmente en los hitos priorizados y aprobados del roadmap | Ejecución bloque por bloque con publicación ordinaria validada respetando criterios de aceptación y condiciones de detención |
| `[CONSOLIDAR_DOCUMENTACIÓN]` | Actualizar `README.md`, protocolos, arquitectura e informes técnicos | Edición de documentación y verificación de enlaces/ejemplos sin modificar lógica de negocio ni `src/content/` |
