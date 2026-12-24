---
title: AD-01
category: ada
description: ''
createdAt: 2026-12-24T02:37:00.000Z
updatedAt: 2026-12-24T02:37:00.000Z
---

Ran inspect workspace directories and git repos
Ran inspect all worktrees and locate Evocara · Exited with code 1
Ran inspect ADA 0.4 file tree and git history
Ran inspect Evocara git state and structure
Canceled list docs, maker-research, and ADA 0.2/0.3 files
Killing task Inspect ADA 0.4 file tree and git history
Killing task Inspect Evocara git state and structure
Killed task List docs, maker-research, and ADA 0.2/0.3 files
Ran list ADA 0.4 source, docs, and tests
Ran inspect ADA 0.4 git log and external repos
Ran inspect Evocara git state and source tree
Killing task Inspect Evocara git state and source tree
Ran list ADA 0.4 files and uncommitted diff
Used tool: invoke_subagent
Used tool: invoke_subagent
Analyzed output.txt:L1-450
Analyzed pyproject.toml:L1-27
Ran check Evocara git details and Python env
Canceled run ADA 0.4 pytest suite
Analyzed orchestrator.py:L1-350
Analyzed orchestrator.py:L351-900
Analyzed goal.py:L1-337
Analyzed evaluator.py:L1-350
Analyzed loop.py:L1-250
Analyzed orchestrator.py:L901-1700
Analyzed orchestrator.py:L1701-2030
Analyzed controller.py:L1-400
Analyzed engine.py:L1-400
Analyzed dispatcher.py:L1-400
Analyzed engine.py:L401-462
Analyzed application.py:L1-162
Analyzed router.py:L1-100
Analyzed server.py:L1-250
Ran grep cross-references across ADA 0.4 codebase
Checked task Run ADA 0.4 pytest suite
Analyzed __init__.py:L1
Analyzed cli.py:L1-121
Analyzed planner.py:L1-200
Analyzed policy.py:L1-200
Analyzed package.json:L1-73
Analyzed __main__.py:L1-8
Analyzed bootstrap.py:L1-160
Analyzed policy_engine.py:L1-200
Analyzed process.py:L1-150
Analyzed registry.py:L1-71
Analyzed engine.py:L1-102
Analyzed sqlite.py:L1-150
Analyzed controller.py:L401-572
Analyzed anthropic.py:L1-5
Analyzed gemini.py:L1-5
Analyzed sandbox_manager.py:L1-150
Analyzed manager.py:L1-150
Checked task Run ADA 0.4 pytest suite
Killed task Run ADA 0.4 pytest suite
Found 2 subagents
Canceled run ADA 0.4 unit/E2E pytest suite (no integration)
Analyzed advisor.py:L1-120
Analyzed modes.py:L1-120
Analyzed router.py:L1-120
Analyzed task_tree.py:L1-100
Analyzed extension.ts:L1-120
Analyzed modes.py:L120-144
Checked task Run ADA 0.4 unit/E2E pytest suite (no integration)
Ran run 25 core ADA 0.4 pytest modules
Checked task Run 25 core ADA 0.4 pytest modules
Checked task Run ADA 0.4 unit/E2E pytest suite (no integration)
Killed task Run ADA 0.4 unit/E2E pytest suite (no integration)
Checked task Run 25 core ADA 0.4 pytest modules
Analyzed test_j5_goal_evaluation_integration.py:L1-160
Analyzed reconciliation.py:L1-100
Ran verify git status unchanged after audit checks
Created ADA-CONTINUITY-AUDIT.md

He completado la auditoría técnica integral en modo estrictamente **read-only** sobre **ADA** (`C:\AI-Agent` y todos sus worktrees), **Evocara** (`C:\Evocara`) y los **37 repositorios de referencia locales**, sin modificar código, configuraciones ni dependencias.

---

### 1. Resumen ejecutivo
- **ADA** tiene una base arquitectónica 0.4/0.5-pre sólida en `develop/0.4` (`HostController`, `EventStream`, `ContextEngine`, `CheckpointManager`, `PolicyEngine`, `ToolRegistry` canónico, `SQLiteSessionStore`, `DeterministicGoalEvaluator`, `ADAServer` JSON-RPC y extensión VS Code), pero **el ciclo autónomo completo aún NO está cerrado en el flujo real de ejecución**: varias piezas existen y pasan tests aislados con mocks, pero están desconectadas entre sí en producción, existen 4 regresiones activas en `pytest` y el sandbox físico es exclusivo de Windows.
- **Evocara** está **implementado y liberado como `v1.0.0`** en Git (`881787a`) y **GitHub Releases** (con 7 artefactos firmados SLSA L3 + Cosign y 0 vulnerabilidades en `npm audit`), con los módulos federados/orquestadores ya retirados (`ADR-EVO-14`). Sin embargo, **no está publicado en npm**, **no tiene ninguna integración con ADA** y es estrictamente local-first (MCP STDIO + filesystem).

---

### 2. Estado actual de ADA `[Verificado]`
- **Ramas y worktrees:**
  - `C:\AI-Agent` (`master`, `c0bef50`): anclado en **ADA 0.2.0** con 12 entradas untracked (`maker-research/`, `agent-native/`, reportes de experimentos).
  - `C:\AI-Agent\worktrees\ada-0.2-hardening` (`hardening/0.2`, `e939b1d`): limpio.
  - `C:\AI-Agent\worktrees\ada-0.3` (`develop/0.3`, `675c077`): hito intermedio limpio.
  - `C:\AI-Agent\worktrees\ada-0.4` (`develop/0.4`, `622a47b`, **ahead 31** de `origin/develop/0.4`): rama activa con cambios sin commit en [orchestrator.py](file:///C:/AI-Agent/worktrees/ada-0.4/ada/orchestrator.py) y [evidence.py](file:///C:/AI-Agent/worktrees/ada-0.4/ada/recovery/evidence.py), más 2 archivos de prueba untracked de la Fase J.5.
- **Pruebas ejecutadas (batch de 25 módulos núcleo de ADA 0.4):** **392 passed, 4 failed, 1 skipped** en `28.86s`.
- **Arquitectura objetivo:** ADA Core (parcial/avanzado), Developer Studio (parcial: servidor stdio + VS Code MVP; CLI 0.4 sombreado; sin Web UI), **Data & Knowledge AI (inexistente)**, Maker Studio AI y Creative AI (inexistentes, solo referencias en `maker-research/`).

---

### 3. Estado actual de Evocara `[Verificado]`
- **Repositorio:** `C:\Evocara`, rama `master` sincronizada con `origin/master` en `881787a`, tag anotado `v1.0.0`.
- **Clasificación de las 5 etapas:**
  1. **Proyecto implementado:** **SÍ** (49 `.ts` en `src/`, `dist/` compilado, 17 suites canónicas, 0 vulnerabilidades, 0 llamadas a red/LLM).
  2. **Versión liberada:** **SÍ en Git/GitHub** (GitHub Release `v1.0.0` publicada el `2026-12-23T20:37:43Z`).
  3. **Paquete publicado:** **PARCIAL** (`evocara-1.0.0.tgz` en GitHub Releases; **NO publicado en npm**, donde `npm view evocara versions` solo muestra `0.0.0-stage` y `0.4.0`).
  4. **Integración funcional con ADA:** **NO** (0 referencias a `evocara`/`openmemory` en todo ADA).
  5. **Servicio desplegado y operativo:** **NO** (MCP solo sobre `StdioServerTransport`, sin servidor HTTP/auth y 0 procesos activos).

---

### 4. Cinco hallazgos más importantes `[Verificado]`
1. **Tres caminos permiten declarar tareas completadas sin evidencia verificada:**
   - [engine.py](file:///C:/AI-Agent/worktrees/ada-0.4/ada/verification/engine.py#L424-L436) auto-aprueba (`passed=True`) cuando `VerificationSpec` está vacío (lo que ocurre en pasos sin `affected_paths`).
   - [orchestrator.py](file:///C:/AI-Agent/worktrees/ada-0.4/ada/orchestrator.py#L867-L871) calcula `GoalEvaluationResult` al final pero **lo ignora** al asignar `success = (current_plan.state == PlanState.COMPLETED)`.
   - [router.py](file:///C:/AI-Agent/worktrees/ada-0.4/ada/core/router.py#L90-L98) (ruta directa `AgentLoop`) marca `completed` sin verificación ni evaluación de objetivo.
2. **Desconexión de gobernanza y persistencia en el flujo real:**
   - [loop.py](file:///C:/AI-Agent/worktrees/ada-0.4/ada/agent/loop.py#L165-L171) no propaga `authorized_scope`, `is_planned_step`, `plan_id` ni `step_id` hacia `ToolDispatcher.dispatch()`.
   - [controller.py](file:///C:/AI-Agent/worktrees/ada-0.4/ada/core/controller.py#L114) crea `SQLiteSessionStore`, pero no lo inyecta a `orchestrator` ni a `dispatcher`, dejando vacías las tablas `execution_attempts`/`execution_trajectory` en ejecuciones reales.
   - `RecoveryAdvisor` (G.3) y `resolve_recovery_proposal()` (G.4) nunca se invocan desde `run_planned_task()`.
3. **Bugs bloqueantes de cableado en ADA 0.4:**
   - `"shell"` (registrada en `bootstrap.py` y pedida por `SYSTEM_PLANNING_PROMPT`) **no existe en `TOOL_CAPABILITY_MAP`** en [modes.py](file:///C:/AI-Agent/worktrees/ada-0.4/ada/security/modes.py#L16-L39), por lo que `PolicyEngine` la deniega siempre fail-closed.
   - El CLI 0.4 ([cli.py](file:///C:/AI-Agent/worktrees/ada-0.4/ada/cli.py)) está **completamente sombreado** por la carpeta legada `ada/cli/` (`ada = "ada.cli:main"` ejecuta el CLI 0.2/0.3).
   - `_resolve_retry` y `_resolve_rollback` usan `active_mode="ACT"` (modo inexistente en `ModeRegistry`) y pasan firma incorrecta a `verification_engine.verify(self.workspace, spec)`.
4. **Bloqueo total para Linux / Cloud:** [sandbox_manager.py](file:///C:/AI-Agent/worktrees/ada-0.4/ada/tools/execution/sandbox_manager.py#L121-L122) lanza `NotImplementedError("SandboxManager OS-level isolation is Windows-specific")` fuera de `win32`, impidiendo ejecutar `shell`, `run_tests`, `git` y `CommandCheck` en servidores Linux.
5. **Cuatro regresiones activas en tests núcleo:** 2 fallos en `tests/test_durable_recovery_pipeline.py` (provocados por el cambio sin commit en `ada/recovery/evidence.py`) y 2 fallos en `tests/test_runtime_scope_enforcement.py` (por validación fail-closed de `step_id` en `ToolDispatcher`).

---

### 5. Bloqueos y riesgos
- **Bloqueos técnicos actuales:** 4 tests rotos en `develop/0.4`, cambios locales sin commit (y 31 commits sin push), `SandboxManager` Windows-only, CLI 0.4 inaccesible, `shell` bloqueado por `PolicyEngine`.
- **Riesgos arquitectónicos y de continuidad:** Duplicación de stacks 0.2/0.3 y 0.4 dentro del mismo paquete `ada/`; `docs/` desactualizados en versión 0.2; `search_web` usando `MockSearchProvider`; riesgo legal si se copiara código de repos no-OSS presentes en `maker-research/` (`claude-code` propietario y `artcraft-services` Fair Source no comercial).
- **Riesgos cloud:** Evocara requiere filesystem local + STDIO (inseguro en NFS/múltiples réplicas); tiers gratuitos con discos efímeros obligan a respaldar `sessions.sqlite3` y `.openmemory/` en volumen persistente + S3/Git.

---

### 6. Próxima fase recomendada
**Fase 1 — Consolidación y Autonomía Confiable de ADA Core (antes de construir Developer Studio Web o Data & Knowledge AI):**
1. **Fase 1.1 (Siguiente paso concreto):** Estabilizar `develop/0.4`: reparar los 4 fallos de `pytest`, habilitar `"shell"` en `TOOL_CAPABILITY_MAP`, des-sombrear el CLI 0.4, inyectar `session_store` y propagar `authorized_scope`/`step_id` a través de `AgentLoop`, eliminar el auto-pass en `VerificationEngine` vacío y convertir `GoalEvaluationResult` en puerta vinculante de finalización/replanificación.
2. **Fase 1.2:** Conectar `RecoveryAdvisor` (G.3/G.4) al bucle real, retirar el stack legado 0.2/0.3 y abstraer `ExecutionSubstrate` con backend Linux (`bubblewrap`/Docker) + API HTTP/WS sobre `HostController`.
3. Luego avanzar en orden: **Fase 2 (Developer Studio)** → **Fase 3 (Integración controlada de Evocara vía MCP curado de 8 tools)** → **Fase 4 (Data & Knowledge AI CPU-first)** → **Fase 5 (Infraestructura Cloud CPU + burst GPU)** → **Fase 6 (Maker/Creative AI)**.

---

### 7. Ubicación exacta del informe completo
El informe completo, estructurado y con trazabilidad por archivo, línea, commit y clasificación epistémica se guardó en:

- [ADA-CONTINUITY-AUDIT.md](file:///C:/AI-Agent/docs/audits/ADA-CONTINUITY-AUDIT.md) (`C:\AI-Agent\docs\audits\ADA-CONTINUITY-AUDIT.md`)

Cuando revises el diagnóstico y confirmes el punto de continuidad, podemos planificar o iniciar la **Fase 1.1** (puedes usar `/plan` si quieres que definamos el plan detallado paso a paso antes de tocar código).

---

# ADA & Evocara — Auditoría Integral de Estado y Continuidad del Proyecto

**Fecha de auditoría:** 2026-12-23  
**Modalidad:** Solo lectura (inspección directa de repositorios, worktrees, código fuente, pruebas automatizadas, Git, GitHub Releases y registro npm, sin mutar código, configuraciones ni dependencias)  
**Alcance:** Ecosistema **ADA** (`C:\AI-Agent` y worktrees `ada-0.2-hardening`, `ada-0.3`, `ada-0.4`), **Evocara** (`C:\Evocara`) y repositorios de referencia locales (`maker-research`, `agent-native`, `.ada/repositorios`).

---

## Convención de Rigor Epistémico

Todo hallazgo de este informe se clasifica explícitamente mediante las siguientes etiquetas:

- **[Verificado]:** Comprobado directamente en código, Git, ejecución de pruebas o consultas en vivo de solo lectura.
- **[Documentado]:** Descrito en documentos, reportes o ADRs del repositorio, pero no re-ejecutado o verificado directamente en runtime durante esta auditoría.
- **[Inferido]:** Conclusión técnica derivada de evidencias directas y análisis arquitectónico.
- **[Pendiente de comprobar]:** No existe evidencia suficiente o su verificación requeriría acciones fuera del alcance read-only (p. ej., compilación que reescriba `dist/`, ejecución contra GPU/Ollama vivo o despliegue cloud).

---

## 1. Resumen Ejecutivo

### Estado real de ADA `[Verificado]`
ADA se encuentra en una **transición avanzada pero inconclusa hacia ADA 0.4 / 0.5-pre** en el worktree `C:\AI-Agent\worktrees\ada-0.4` (rama `develop/0.4`, **31 commits por delante** de `origin/develop/0.4`, más 2 archivos modificados sin commit y 2 archivos de prueba sin seguimiento de la Fase J.5). La rama `master` en `C:\AI-Agent` permanece anclada en **ADA 0.2.0** (`c0bef50`), mientras que `develop/0.3` (`675c077`) representa un hito intermedio ya superado por `develop/0.4`.

En `develop/0.4`, ADA cuenta con una base arquitectónica sustancial y bien disciplinada en sus contratos de dominio (`ada/domain/`), `HostController`, `EventStream`, `ContextEngine` (RepoMap), `CheckpointManager`, `PolicyEngine`, `ToolRegistry` canónico de 9 herramientas, `SQLiteSessionStore` con tablas de trayectoria (`execution_attempts`, `execution_trajectory`), `DeterministicGoalEvaluator` y un servidor JSON-RPC 2.0 sobre stdio (`ada/server.py`) con extensión VS Code (`vscode-extension/`). Sin embargo, **el bucle autónomo de extremo a extremo aún NO está cerrado en el flujo real de ejecución**: varios subsistemas críticos existen y pasan pruebas unitarias aisladas, pero **están desconectados del camino de producción** (`PlanDrivenOrchestrator.run_planned_task` → `AgentLoop.run` → `ToolDispatcher.dispatch`), existen regresiones activas (4 fallos en 25 módulos clave de `pytest`), bugs bloqueantes de cableado (`shell` denegado en todos los modos, `ada/cli.py` sombreado por `ada/cli/`), y el sandbox físico (`SandboxManager`) es **100% exclusivo de Windows** (`NotImplementedError` en Linux).

### Estado real de Evocara `[Verificado]`
Evocara (`C:\Evocara`) es un **sistema de memoria persistente local-first en TypeScript/Node.js implementado, consolidado y liberado como `v1.0.0`** en Git (`881787a`, tag anotado `v1.0.0`) y **GitHub Releases** (publicado el `2026-12-23T20:37:43Z` con 7 artefactos firmados SLSA L3 + Cosign y 0 vulnerabilidades en `npm audit`). Los subsistemas federados/orquestadores experimentales (`G50–G56`) fueron retirados físicamente de `src/` a `archive/federated-domains/` bajo `ADR-EVO-14`, preservando su rol de capa de memoria. Sin embargo:
1. **`evocara@1.0.0` NO está publicada en npm** (en npm solo existen `0.0.0-stage` y `0.4.0`).
2. **NO existe integración funcional con ADA** (0 menciones a `evocara` u `openmemory` en todo el repositorio de ADA).
3. **NO es un servicio cloud desplegado**: su servidor MCP usa exclusivamente `StdioServerTransport` y su almacenamiento depende de filesystem local (`.openmemory/` + locks basados en PID + `node:sqlite` WAL).

---

## 2. Revisión del Estado Real de ADA (Repositorios, Worktrees y Git)

### 2.1 Inventario de repositorios y worktrees `[Verificado]`

| Ubicación | Tipo | Rama activa | Commit `HEAD` | Estado respecto a remoto | Working Tree |
|---|---|---|---|---|---|
| `C:\AI-Agent` | Repo principal ADA | `master` | `c0bef50` (`ADA 0.2.0: document Phase 18 promotion...`) | En `master` (`origin/master`) | Limpio en rastreados; **12 entradas untracked** (`agent-native/`, `e2e_workspace/`, `maker-research/`, `experiments/mini-production-13/`, `storytold.lnk`, reportes `experiments/ada-vnext/docs/*`) |
| `C:\AI-Agent\worktrees\ada-0.2-hardening` | Worktree ADA | `hardening/0.2` | `e939b1d` (`ADA 0.2.0: hardening and UTF-8 BOM...`) | Rama local sin tracking remoto | Limpio |
| `C:\AI-Agent\worktrees\ada-0.3` | Worktree ADA | `develop/0.3` | `675c077` (`ADA 0.3: planning, orchestration and verification`) | Rama `origin/develop/0.3` | Limpio |
| `C:\AI-Agent\worktrees\ada-0.4` | **Worktree activo ADA** | `develop/0.4` | `622a47b` (`feat(goal): integrate goal domain with planner`) | **`origin/develop/0.4` [ahead 31]** | **Dirty:** `M ada/orchestrator.py` (+56/-1), `M ada/recovery/evidence.py` (+7/-1), `?? tests/test_j4_goal_evaluation_spec.py`, `?? tests/test_j5_goal_evaluation_integration.py` |
| `C:\AI-Agent\workspace` | Repo Git auxiliar | `master` (sin commits) | Sin commits | Sin remoto | 11 archivos de prueba/scripts untracked (`script_*.py`, `git_test_repo/`, `junction_test_link/`) |
| `C:\AI-Agent\agent-native` | Clon externo (`BuilderIO/agent-native.git`) | `main` | `c91ba5a0c6` | `origin/main` | Limpio |
| `C:\AI-Agent\maker-research` | Carpeta de investigación | N/A (32 clones independientes) | Varios | Varios | Sin seguimiento en ADA |

- **Remote principal de ADA:** `origin https://github.com/Blueisazul/ADA.git` `[Verificado]`.
- **Etiquetas (tags) existentes en ADA:** Únicamente `ada-0.4-pre-cleanup` `[Verificado]`. No existen tags semánticos (`v0.2.0`, `v0.3.0`, `v0.4.0`).
- **Versión declarada en `pyproject.toml` (tanto en `master` como en `develop/0.4`):** `version = "0.2.0"` `[Verificado]` — desactualizada frente al estado real de `develop/0.4` (mientras `ada/server.py:160` reporta `server_version: "0.4.8.2"` y `vscode-extension/package.json:5` declara `"version": "0.4.0"`).
- **Acceso directo roto:** `C:\AI-Agent\storytold.lnk` apunta a `C:\AI-Agent\research\storytold` (carpeta inexistente; los repos de Storytold fueron reubicados a `C:\AI-Agent\maker-research\`) `[Verificado]`.

### 2.2 Contraste entre documentación y código real `[Verificado]`
- **`docs/` (18 archivos):** Idénticos en contenido entre `C:\AI-Agent\docs` y `C:\AI-Agent\worktrees\ada-0.4\docs`. **Reflejan exclusivamente ADA 0.2 (Fases 9–12.9) y planes de ADA 0.3** (`architecture.md`, `service-contract.md`, `service-runtime.md`, `transport.md`, `cli.md`, `roadmap-0.3.md`). No documentan la arquitectura 0.4 (`HostController`, `EventStream`, `ContextEngine`, `CheckpointManager`, `PolicyEngine`, `Goal`, `Recovery`).
- **`.ada/*.md` en `worktrees/ada-0.4` (11 archivos):** Contienen los diseños reales de ADA 0.4 (`ADA_0.4_MIGRATION_PLAN.md`, Fases 3–8.4.5), pero se detienen en la Fase 8.4.5 (VS Code Host); las fases posteriores implementadas en código (`8.5` ExecutionIntent/PlanScope, `A.2.2/A.2.3` SQLite recovery, `0.5-C` Tool Bootstrap, `0.5-G.2/G.3/G.4` Trajectory & Recovery, `J.1–J.5` Goal Domain & Evaluator) **no cuentan con documentación consolidada en `docs/`** (solo commits y docstrings).
- **Duplicación estructural real en `worktrees/ada-0.4/ada/`:** Coexisten **dos arquitecturas paralelas**:
  1. **Stack 0.4 activo:** `HostController` (`ada/core/controller.py`), `ExecutionRouter` (`ada/core/router.py`), `PlanDrivenOrchestrator` (`ada/orchestrator.py`), `AgentLoop` (`ada/agent/loop.py`), `StructuredPlanner` (`ada/planning/planner.py`), `ToolDispatcher` + `ToolRegistry` (`ada/tools/`), `LocalRuntime` (`ada/runtime/process.py`), `SQLiteSessionStore` (`ada/sessions/sqlite.py`), `EventStream` (`ada/events/`), `ADAServer` (`ada/server.py`).
  2. **Stack 0.2/0.3 heredado:** `ADAServiceRuntime` / `ADAService` / `ProjectOrchestrator` (`ada/service/`), `ada/persistence/` (SQLite para `ServiceRequest`/`ServiceEvent`), `ada/transport/` (HTTP/SSE/Client), `ada/cli/main.py`, `ada/interface/cli.py`, `ada/core/agent_loop.py` (`AgentReasoner`), `ada/core/qwen_reasoner.py`, `ada/memory/` (huérfano), y módulos raíz legados (`ada/planner.py`, `ada/executor.py`, `ada/verification.py`, `ada/project.py`, `ada/task.py`).

### 2.3 Componentes de la arquitectura objetivo vs existencia real `[Verificado]`
- **ADA Core:** Implementado parcialmente (base sólida en `develop/0.4`, con desconexiones críticas en el flujo autónomo).
- **Developer Studio:** Parcial (CLI 0.4 sombreada + servidor JSON-RPC stdio + extensión VS Code MVP sin webview ni terminal integrado; sin interfaz web).
- **Data & Knowledge AI:** **Inexistente** (no hay ingestión de documentos, OCR, SQL/tabular, índice semántico ni dashboards).
- **Maker Studio AI:** **Inexistente** (solo repositorios de referencia clonados en `maker-research/`).
- **Creative AI:** **Inexistente** (solo repositorios de referencia clonados en `maker-research/`).
- **Evocara (integración con ADA):** **Inexistente** (0 referencias en ADA; Evocara existe como proyecto independiente en `C:\Evocara`).

---

## 3. Auditoría Técnica de ADA (Evaluación por Área en `worktrees/ada-0.4`)

> **Nota sobre evidencia de pruebas:** Se ejecutó una batería dirigida de **25 módulos clave de `pytest`** en `C:\AI-Agent\worktrees\ada-0.4` (`-o cache_dir=$env:TEMP\ada04_pytest_core -q --tb=short`), obteniendo **392 passed, 4 failed, 1 skipped en 28.86s** `[Verificado]`. La ejecución completa sin exclusiones se detuvo/bloqueó en pruebas de integración/espera (cancelada tras >90s sin avance).

### 3.1 Agent Loop
1. **Estado real:** **Operativo con brechas de gobernanza** `[Verificado]`.
2. **Archivos/módulos:** `ada/agent/loop.py` (250 LOC, activo), `ada/agent/state.py`, `ada/agent/context.py`, `ada/agent/compaction.py`, `ada/agent/events.py`, `ada/agent/hooks.py`. Legado: `ada/core/agent_loop.py` (`AgentReasoner`), `ada/core/qwen_reasoner.py`.
3. **Dependencias:** `ModelProvider`, `ToolDispatcher`, `RuntimeProtocol` (`LocalRuntime`), `EventStream`, `Verification` (`ada/agent/verification.py`).
4. **Evidencia:** Conectado en `ada/application.py:142`, `ada/core/router.py:92` y `ada/orchestrator.py:708-710`. Maneja iteraciones (`max_iterations`), errores consecutivos (`max_errors`), detección de llamadas repetidas (`_tool_call_signature`), compactación de mensajes (`compact_messages`), marcado de resultados no confiables (`mark_untrusted_result`) y cancelación cooperativa.
5. **Tests:** `tests/test_agent_loop.py` PASS `[Verificado]`.
6. **Problemas / Deuda técnica:**
   - **Brecha crítica:** `AgentLoop.run()` (`ada/agent/loop.py:165-171`) invoca `self.dispatcher.dispatch(...)` **sin propagar `authorized_scope`, `is_planned_step`, `intent_id`, `plan_id`, `plan_revision`, `step_id` ni `step_attempt`**. Por tanto, cuando `PlanDrivenOrchestrator` ejecuta un paso vía `AgentLoop`, el `ToolDispatcher` y `PolicyEngine` lo tratan como ejecución ad-hoc fuera de scope planificado.
   - Coexistencia con `ada/core/agent_loop.py` (legado 0.3).
   - `self.verification` en `AgentLoop` (`ada/agent/verification.py`) es distinto de `ada/verification/engine.py` y no se inyecta en `build_orchestrated_application`.
7. **Qué falta:** Aceptar contexto de paso gobernado (`StepExecutionContext`: `authorized_scope`, `step_id`, `plan_id`, `intent_id`, `allowed_tools`) en `AgentLoop.run()`, restringir `definitions()` a `allowed_tools` del paso y propagar todos los campos a `ToolDispatcher.dispatch()`. Retirar `ada/core/agent_loop.py`.

### 3.2 Planner y Planificación
1. **Estado real:** **Parcial** `[Verificado]`.
2. **Archivos/módulos:** `ada/planning/planner.py` (`StructuredPlanner`, `QwenPlanner`, 372 LOC), `ada/planning/models.py`, `ada/planning/validator.py`, `ada/planning/policy.py` (`should_plan`, `extract_execution_intent`), `ada/planning/adapter.py`. Legado: `ada/planner.py`, `ada/planner/engine.py`.
3. **Dependencias:** `Goal` (`ada/domain/goal.py`), `ExecutionIntent` (`ada/domain/intent.py`), `ModelProvider`, `ContextBuilder` (`ada/core/context.py`).
4. **Evidencia:** `StructuredPlanner.plan()` exige `Goal` (`ada/planning/planner.py:165-166`), soporta `replan()`, `PlanValidator.validate()` y `PlanValidator.authorize()` generan `AuthorizedPlanScope`. `extract_execution_intent()` implementa jerarquía determinista en español/inglés (`NEGACIÓN > PROPUESTA > APROBACIÓN GATED > ACCIÓN DIRECTA > READ-ONLY`).
5. **Tests:** `tests/test_j3b_step2_planner_integration.py` PASS `[Verificado]`.
6. **Problemas / Deuda técnica:**
   - `SYSTEM_PLANNING_PROMPT` (`ada/planning/planner.py:31`) instruye al LLM a usar `"shell"`, herramienta que `PolicyEngine` bloquea permanentemente (ver §3.12).
   - `extract_execution_intent()` depende únicamente de regex fijos en `ada/planning/policy.py:29-152` (frágil ante formulaciones complejas o archivos con extensiones no listadas).
   - Duplicación de módulos `ada/planner.py`, `ada/planner/engine.py` vs `ada/planning/planner.py`.
   - `StructuredPlanner` no deriva ni estructura `AcceptanceCriterion` verificables a partir de un prompt libre del usuario.
7. **Qué falta:** Unificar en `ada/planning/`, alinear lista de herramientas con `ToolRegistry` y `PolicyEngine`, y añadir generación/validación de criterios de aceptación verificables vinculados a cada paso.

### 3.3 Orchestrator
1. **Estado real:** **Parcial** `[Verificado]`.
2. **Archivos/módulos:** `ada/orchestrator.py` (`PlanDrivenOrchestrator`, 2.030 LOC), `ada/core/controller.py` (`HostController`, 572 LOC), `ada/core/router.py` (`ExecutionRouter`, 100 LOC). Legado: `ada/service/runtime.py` (`ProjectOrchestrator`).
3. **Dependencias:** `StructuredPlanner`, `AgentLoop`, `VerificationEngine`, `PlanValidator`, `CheckpointManager`, `PendingApprovalStore`, `ContextEngine`, `PolicyEngine`, `SQLiteSessionStore`, `EvidenceCollector`, `DeterministicGoalEvaluator`, `EventStream`.
4. **Evidencia:** `run_planned_task()` (`ada/orchestrator.py:373-884`) implementa el bucle `PLAN -> APPROVAL -> AUTHORIZE -> EXECUTE -> VERIFY -> REPLAN`, control de scope en replanning (`_handle_replan`), y checkpoints por paso. `resolve_recovery_proposal()` (`ada/orchestrator.py:1202-2030`) implementa `_resolve_retry` y `_resolve_rollback`.
5. **Tests:** `tests/test_orchestrator.py`, `tests/test_g4_recovery_resolution.py`, `tests/test_g4_retry_integration.py`, `tests/test_g4_rollback_integration.py`, `tests/test_j5_goal_evaluation_integration.py` PASS `[Verificado]`.
6. **Problemas / Deuda técnica:**
   - **Monolito de 2.030 LOC** con múltiples responsabilidades mezcladas.
   - **Desconexión de G.3/G.4:** `resolve_recovery_proposal()` y `RecoveryAdvisor` **nunca son invocados** desde `run_planned_task()` ni `HostController` (grep en `ada/`: 0 llamadas).
   - **Desconexión de J.5:** En el diff sin commit (`ada/orchestrator.py:825-883`), `goal_evaluation_result` se calcula **después** de salir del bucle `while` y **se ignora al decidir `success`** (`success = (current_plan.state == PlanState.COMPLETED)` en L871).
   - **Desconexión de `session_store` y `policy_engine`:** `build_orchestrated_application()` (`ada/application.py:148-156`) **no pasa `policy_engine` ni `session_store`** al constructor de `PlanDrivenOrchestrator`, y `HostController.__init__()` (`ada/core/controller.py:114`) crea `self.session_store` pero no lo conecta a `self.orchestrator` ni a `self.loop.dispatcher`.
   - **Bug de modo por defecto:** `_resolve_retry` (L1315) y `_resolve_rollback` (L1743) usan `active_mode: str = "ACT"`, modo inexistente en `ModeRegistry` (`ASK`, `ARCHITECT`, `CODE`).
   - **Stubs Phase 3a:** `_resolve_replan`, `_resolve_reconcile`, `_resolve_wait`, `_resolve_human_intervention` (L1958-2029) solo retornan `status="DISPATCHED"` sin ejecutar lógica real.
7. **Qué falta:** Conectar `AgentLoop` con `active_scope` y `step_id`, cablear `session_store` y `policy_engine` desde `HostController`, integrar `GoalEvaluationResult` como puerta obligatoria de finalización/replanificación, conectar `RecoveryAdvisor` al flujo real y descomponer `ada/orchestrator.py`.

### 3.4 Ejecución de Tareas y Herramientas
1. **Estado real:** **Operativo con fallos de contrato** `[Verificado]`.
2. **Archivos/módulos:** `ada/tools/dispatcher.py` (449 LOC), `ada/tools/bootstrap.py` (228 LOC), `ada/tools/filesystem/{read,write,patch,list}.py`, `ada/tools/execution/{shell,command,tests,git,job,sandbox,sandbox_manager}.py`, `ada/tools/search/text.py`, `ada/tools/web/{fetch,search,policy}.py`. Legado: `ada/executor.py`.
3. **Dependencias:** `ToolRegistry`, `PolicyEngine`, `Policy`, `ApprovalManager`, `AuditLog`, `CheckpointManager`, `LocalRuntime`, `SQLiteSessionStore`.
4. **Evidencia:** 9 herramientas canónicas en producción (`read_files`, `list_files`, `search`, `apply_patch`, `shell`, `run_tests`, `git`, `fetch_web`, `search_web`). `ToolDispatcher.dispatch()` valida esquema, consulta `PolicyEngine`, gestiona aprobaciones, crea snapshots pre-mutación en `CheckpointManager`, persiste `ExecutionAttempt` fail-closed y delega ejecución física a `LocalRuntime.execute_approved()`.
5. **Tests:** `tests/test_tool_bootstrap.py`, `tests/test_tool_dispatcher_canonical.py` PASS; **2 FAIL en `tests/test_runtime_scope_enforcement.py`** (`test_17` y `test_22`) por exigir `step_id` no vacío cuando `is_governed=True` `[Verificado]`.
6. **Problemas / Deuda técnica:**
   - `search_web` en producción (`ada/tools/bootstrap.py:131-137`) usa `MockSearchProvider(entries=[])` por defecto (sin buscador real configurado).
   - `ToolDispatcher.BLOCKED_TOOLS` (`ada/tools/dispatcher.py:41`) bloquea `git_add`, `git_commit`, `git_checkout`, `rename`, `move`, `rmdir`, `chmod` ("blocked in Phase 6 MVP"), limitando flujos Git completos en Developer Studio.
   - `write_file` / `delete_file` existen en `filesystem/` o `MUTATING_TOOLS`, pero **no están registradas** entre las 9 herramientas canónicas de `bootstrap.py` (solo `apply_patch`).
7. **Qué falta:** Corregir la propagación de `step_id`/`session_store`, habilitar un proveedor de búsqueda web OSS real (p. ej. SearXNG/DuckDuckGo), completar operaciones Git gobernadas y alinear los tests de `test_runtime_scope_enforcement.py`.

### 3.5 Verification Engine
1. **Estado real:** **Parcial (con falla de diseño crítica)** `[Verificado]`.
2. **Archivos/módulos:** `ada/verification/engine.py` (462 LOC, activo). Legado/duplicado: `ada/verification.py`, `ada/agent/verification.py`.
3. **Dependencias:** `PathPolicy`, `SandboxManager`, `compute_sha256`.
4. **Evidencia:** Implementa checks deterministas sólidos: `FileExistsCheck`, `DirectoryExistsCheck`, `FileContainsCheck`, `FileModifiedCheck` (con `pre_hash` SHA-256), `PythonSyntaxCheck` (`ast.parse`), y `CommandCheck` (ejecutado vía `SandboxManager` en modo `HOST_CONTAINED`).
5. **Tests:** `tests/test_verification.py` PASS `[Verificado]`.
6. **Problemas / Deuda técnica:**
   - **Auto-aprobación sin evidencia (`ada/verification/engine.py:424-436`):** Cuando `active_spec.checks` está vacío, `VerificationEngine.verify()` retorna **`passed=True`, `VerificationStatus.PASSED`** ("No verification checks defined. Auto-passed default verification."). Combinado con `PlanDrivenOrchestrator._build_step_verification_spec()` (L318-320), **cualquier paso sin `affected_paths` y sin `verification_specs` explícitos pasa verificación automáticamente sin ninguna evidencia**.
   - `CommandCheck` usa `SandboxManager`, por lo que **falla con `NotImplementedError` en Linux**.
   - Solo existe validación sintáctica para Python (`PythonSyntaxCheck`), no para TS/JS/JSON/YAML/SQL.
   - En `_resolve_retry` (`ada/orchestrator.py:1672`) y `_resolve_rollback` (`ada/orchestrator.py:1909`), se llama `self.verification_engine.verify(self.workspace, spec)` pasando `Path` en lugar de `project=..., task=..., spec=...` (desajuste de firma con `VerificationEngine.verify(project, task, spec)`!).
7. **Qué falta:** Eliminar el auto-pass por spec vacío (exigir al menos un check o devolver estado `UNVERIFIED`/`UNKNOWN`), corregir las llamadas con firma incorrecta en `orchestrator.py`, añadir checks de ejecución de tests y soportar multiplataforma en `CommandCheck`.

### 3.6 Goal Evaluation y Criterios de Aceptación
1. **Estado real:** **Experimental / Parcial (sin efecto de control en el bucle)** `[Verificado]`.
2. **Archivos/módulos:** `ada/domain/goal.py` (337 LOC), `ada/evaluation/evaluator.py` (357 LOC), `ada/orchestrator.py:825-883` (diff sin commit).
3. **Dependencias:** `EvidenceBundle` (`ada/recovery/evidence.py`).
4. **Evidencia:** `Goal`, `AcceptanceCriterion` (`EXPLICIT`, `DERIVED`, `TECHNICAL`), `CriterionEvaluation`, `GoalEvaluationResult` y `RecommendedAction` (`COMPLETE`, `REPLAN`, `WAIT_FOR_USER`) están limpios y bien modelados como objetos inmutables. `DeterministicGoalEvaluator` es una función pura determinista con detección de contradicciones entre hechos de verificación y workspace.
5. **Tests:** `tests/test_goal_domain.py`, `tests/test_goal_evaluator.py`, `tests/test_j4_goal_evaluation_spec.py`, `tests/test_j5_goal_evaluation_integration.py` PASS `[Verificado]`.
6. **Problemas / Deuda técnica:**
   - **No gobierna la finalización:** `ada/orchestrator.py:871` ignora `goal_evaluation_result` y marca `success = (current_plan.state == PlanState.COMPLETED)`.
   - **Criterios vacíos en flujo real:** `ExecutionRouter` (`ada/core/router.py:77`) pasa un `prompt: str` a `run_planned_task()`, lo cual llama a `Goal.construct(user_request=objective)` sin `explicit_criteria` -> `criteria = ()` -> `DeterministicGoalEvaluator` siempre retorna `GoalStatus.UNKNOWN` y `WAIT_FOR_USER`.
   - **Evaluación limitada a heurísticas de existencia/regex:** `DeterministicGoalEvaluator` solo evalúa existencia/ausencia de rutas nombradas literalmente, `git clean` y `verification_facts` por ID exacto; cualquier criterio semántico o de modificación (`"refactor"`, `"improve"`, `"do not modify"`) devuelve `UNKNOWN`.
   - **Fuga de estado:** El diff sin commit en `ada/recovery/evidence.py:187-190` rompió 2 tests en `tests/test_durable_recovery_pipeline.py`.
7. **Qué falta:** Cerrar la fase J.5/J.6 haciendo que `GoalEvaluationResult` sea una puerta real del `PlanDrivenOrchestrator` (bloqueando `COMPLETED` cuando `status != FULFILLED`), poblar criterios verificables desde la interpretación del objetivo y enlazar `VerificationCheckResult` con `criterion_id`.

### 3.7 Recovery, Retry, Rollback y Replanning
1. **Estado real:** **Parcial (fragmentado entre flujo activo y pipeline G.3/G.4 desconectado)** `[Verificado]`.
2. **Archivos/módulos:** `ada/recovery/{advisor,classification,errors,evidence,projection,reconciliation}.py`, `ada/checkpoint/{manager,git_backend,file_backend,models,backend}.py`, `ada/orchestrator.py:728-824, 929-2030`.
3. **Dependencias:** `CheckpointManager`, `VerificationEngine`, `SQLiteSessionStore`, `PolicyEngine`, `ToolDispatcher`.
4. **Evidencia:**
   - **Operativo en flujo real:** `CheckpointManager` (Git o FileSnapshot) crea checkpoints pre-paso y ejecuta `rollback()` si `AgentLoop` o `VerificationEngine` fallan (`ada/orchestrator.py:716, 785`), seguido de `_handle_replan()` (con tope `max_plan_revisions=3` y verificación de contención de `AuthorizedPlanScope`).
   - **Implementado pero desconectado:** Pipeline G.3 (`EvidenceCollector` → `StateProjector` → `PhysicalReconciler` → `RecoveryAdvisor`) y Gateway G.4 (`resolve_recovery_proposal`, `_resolve_retry`, `_resolve_rollback`).
5. **Tests:** `tests/test_checkpoint.py`, `tests/test_g4_recovery_resolution.py`, `tests/test_g4_retry_integration.py`, `tests/test_g4_rollback_integration.py` PASS; **2 FAIL en `tests/test_durable_recovery_pipeline.py`** (`test_scenario_4`, `test_scenario_5`: retorna `CONFLICTING_PHYSICAL_STATE` en vez de `KNOWN_SUCCESS`/`INFERRED_SUCCESS` tras el cambio sin commit en `ada/recovery/evidence.py`) `[Verificado]`.
6. **Problemas / Deuda técnica:**
   - Dos mecanismos de recuperación paralelos: el replanning directo de `run_planned_task()` vs el pipeline G.3/G.4 no invocado.
   - Cuatro acciones de G.4 (`REPLAN`, `RECONCILE`, `WAIT`, `HUMAN_INTERVENTION`) son stubs sin ejecución real.
   - `_resolve_retry` y `_resolve_rollback` tienen `active_mode="ACT"` inválido y firma incorrecta al llamar a `verification_engine.verify(self.workspace, spec)`.
7. **Qué falta:** Reparar la regresión de `evidence.py`, corregir firmas/modos en G.4, implementar los 4 handlers pendientes y cablear el pipeline `Evidence -> Reconcile -> RecoveryAdvisor -> Gateway` dentro de `run_planned_task()` y en recuperación tras reinicio.

### 3.8 Persistencia y Recuperación de Sesiones
1. **Estado real:** **Operativo parcialmente (sesiones sí; trayectoria no cableada en HostController)** `[Verificado]`.
2. **Archivos/módulos:** `ada/sessions/{sqlite,store,models,history}.py` (activo), `ada/core/controller.py:350-532` (`_recover_session_authorization`). Legado paralelo: `ada/persistence/{sqlite,base,store}.py`.
3. **Dependencias:** `ExecutionIntent`, `StructuredPlan`, `SessionState`, `PlanValidator`, `PendingApprovalStore`.
4. **Evidencia:** `SQLiteSessionStore` (`ada/sessions/sqlite.py`) persiste `sessions` (mensajes + `metadata_json` con `execution_intent` y `active_plan`, filtrando `FORBIDDEN_SCOPE_KEYS` para no persistir scopes autorizados), además de las tablas `execution_attempts` y `execution_trajectory`. `_recover_session_authorization()` implementa `RESTORE -> AUTHORIZE -> APPROVE -> RESUME` fail-closed.
5. **Tests:** `tests/test_session_recovery.py`, `tests/test_durable_trajectory_foundation.py`, `tests/test_host_controller.py` PASS `[Verificado]`.
6. **Problemas / Deuda técnica:**
   - `HostController` (`ada/core/controller.py:114`) crea `self.session_store` pero **no lo inyecta** en `self.orchestrator.session_store` ni en `self.loop.dispatcher.session_store`, por lo que `execution_attempts` y `execution_trajectory` **quedan vacíos en ejecuciones reales vía `HostController`/`ADAServer`**.
   - Los planes en estado `RUNNING`/`REPLANNING` al reiniciar se marcan directamente `FAILED` (`PROCESS_INTERRUPTED_AT_SHUTDOWN`, L439-445) en lugar de pasar por reconciliación física G.3 para reanudación segura.
   - Coexistencia con `ada/persistence/sqlite.py` (usado solo por el stack legado `ada/service/`).
7. **Qué falta:** Inyectar `session_store` en `orchestrator` y `dispatcher`, persistir `active_plan`/`execution_intent` en `session.state` durante `run_planned_task()`, conectar recuperación de procesos interrumpidos con G.3, y retirar `ada/persistence/` legado.

### 3.9 Memoria y Gestión de Contexto
1. **Estado real:** **Contexto operativo; Memoria persistente inexistente/muerta** `[Verificado]`.
2. **Archivos/módulos:**
   - **Operativo:** `ada/context/{engine,scanner,extractor,cache,ranker,budgeter,models,security}.py` (ContextEngine / RepoMap), `ada/agent/compaction.py`, `ada/agent/context.py`.
   - **Desconectado/Muerto:** `ada/memory/{loader,persistence,retrieval}.py` (0 referencias fuera de `ada/memory/`).
   - **Duplicado:** `ada/core/context.py` (`ContextBuilder`, aún usado dentro de `StructuredPlanner` en `ada/planning/planner.py:79` junto con `ContextEngine` en `ExecutionRouter`/`Orchestrator`).
3. **Dependencias:** `ExecutionRouter`, `PlanDrivenOrchestrator`, `AgentLoop`, `StructuredPlanner`.
4. **Evidencia:** `ContextEngine.build_context()` escanea el workspace, extrae símbolos, cachea metadatos, rankea determinísticamente y presupuesta tokens (`max_tokens=1024/2048`), inyectando `repo_map_text` tanto al planner como a `AgentLoop`.
5. **Tests:** `tests/test_context_engine.py` PASS `[Verificado]`.
6. **Problemas / Deuda técnica:**
   - **Doble proveedor de contexto:** `ExecutionRouter` y `PlanDrivenOrchestrator` construyen `ContextEngine` (`repo_map_text`), y además `StructuredPlanner` vuelve a invocar `ContextBuilder` (`ada/core/context.py`), duplicando tokens de contexto.
   - **Sin memoria entre sesiones/proyectos:** `ada/memory/` está completamente desconectada y Evocara no está integrado.
   - `compact_messages()` (`ada/agent/compaction.py`) realiza recorte/truncado mecánico sin resumen semántico ni preservación estructurada de decisiones/ADRs.
7. **Qué falta:** Eliminar la duplicación entre `ContextEngine` y `ContextBuilder`, retirar `ada/memory/` muerto y definir un puerto `MemoryProvider` (para integrar Evocara en fase posterior sin acoplar el core).

### 3.10 Runtime y Sandbox
1. **Estado real:** **Operativo SOLO en Windows; Bloqueado en Linux/Cloud** `[Verificado]`.
2. **Archivos/módulos:** `ada/runtime/{protocol,action,process}.py` (`LocalRuntime`), `ada/tools/execution/{sandbox_manager,sandbox,job,types,shell,command}.py`.
3. **Dependencias:** Win32 APIs (`AppContainerSandbox`, `Win32JobManager`, ACLs), `sanitize_output`.
4. **Evidencia:** `LocalRuntime.execute_approved()` encapsula ejecución física, captura duración, propaga `CancellationSignal` y redacta secretos en salida (`sanitize_output`). `SandboxManager` combina AppContainer + Win32 Job Objects en Windows.
5. **Tests:** `tests/test_runtime_scope_enforcement.py` (2 fallos por `step_id`, resto PASS); `tests/test_sandbox*.py` no corridos en este batch por requerir privilegios/entorno Windows específico `[Pendiente de comprobar ejecución completa de sandbox]`.
6. **Problemas / Deuda técnica:**
   - **Bloqueo crítico de portabilidad/cloud (`ada/tools/execution/sandbox_manager.py:121-122`):**
     ```python
     if sys.platform != "win32":
         raise NotImplementedError("SandboxManager OS-level isolation is Windows-specific")
     ```
     Esto impide ejecutar `shell`, `run_tests`, `git` y `CommandCheck` en cualquier contenedor Linux o servidor cloud.
   - En modo `HOST_CONTAINED`, `NetworkMode.DENY` es declarativo y no se impone a nivel OS (documentado en `sandbox_manager.py:44-46`).
7. **Qué falta:** Abstraer el backend de `SandboxManager` mediante un contrato `ExecutionSubstrate` con implementaciones por plataforma: Windows (`AppContainer`/`Win32Job`), Linux (`bubblewrap`/`nsjail`/`seccomp` o contenedores efímeros Docker/Podman/gVisor para cloud).

### 3.11 Tool Registry y Gobernanza de Herramientas
1. **Estado real:** **Operativo** `[Verificado]`.
2. **Archivos/módulos:** `ada/tools/{definitions,registry,bootstrap,validation,approvals,audit,schemas,base}.py`.
3. **Dependencias:** `PolicyEngine`, `NetworkPolicy`, `EventStream`.
4. **Evidencia:** `build_canonical_tool_registry()` construye, valida y congela (`freeze`) el registro con 9 definiciones canónicas (`ToolDefinition` con `capabilities`, `effects`, `approval`, `argument_schema`). `PendingApprovalStore` soporta aprobaciones asíncronas correlacionadas por `request_id`/`session_id` con timeout. `AuditLog` registra en `.ada/audit.jsonl` redactando API keys.
5. **Tests:** `tests/test_tool_registry.py`, `tests/test_tool_bootstrap.py`, `tests/test_tool_dispatcher_canonical.py` PASS `[Verificado]`.
6. **Problemas / Deuda técnica:**
   - Sin soporte MCP cliente (el paquete legado `mcp` fue eliminado en commit `d56deda`), necesario para conectar herramientas externas y Evocara.
   - `ToolDispatcher` aún conserva código de compatibilidad con `Policy` legado cuando `policy_engine is None`.
7. **Qué falta:** Añadir un adaptador MCP gobernado que registre herramientas MCP externas como `ToolDefinition` sujetas a `PolicyEngine` y `ApprovalManager`.

### 3.12 Seguridad, Permisos y Políticas
1. **Estado real:** **Parcial (con bug bloqueante en `shell` y brecha de scope en `AgentLoop`)** `[Verificado]`.
2. **Archivos/módulos:** `ada/security/{policy_engine,modes,policy,path_policy,command_policy,git_policy,network_policy,secret_policy,sanitizer,injection,permissions,capabilities,auth,authorization}.py`.
3. **Dependencias:** `ToolDispatcher`, `PlanDrivenOrchestrator`, `LocalRuntime`, `HostController`.
4. **Evidencia:** `PolicyEngine` evalúa fail-closed por modo (`ASK`, `ARCHITECT`, `CODE`), `AuthorizedPlanScope` (rutas contenidas vía `Path.relative_to`, herramientas autorizadas, `intent_id`/`plan_id`/`plan_revision`) y capacidades. Existen `secret_policy.py` y `sanitizer.py` para prevención de fugas de secretos.
5. **Tests:** `tests/test_policy_engine.py` PASS `[Verificado]`.
6. **Problemas / Deuda técnica:**
   - **Bug crítico (`ada/security/modes.py:16-39`):** `"shell"` **no está en `TOOL_CAPABILITY_MAP`** (solo `"execute_command"` y `"run_tests"`), por lo que `PolicyEngine.evaluate()` (`policy_engine.py:191-197`) **deniega fail-closed toda invocación de `"shell"` incluso en modo `CODE`**.
   - **Brecha de runtime scope:** Como se verificó en §3.1, `AgentLoop` no pasa `authorized_scope` ni `is_planned_step=True` a `ToolDispatcher`, dejando inactiva la sección 3 de `PolicyEngine` durante la ejecución normal de planes.
   - Dos enums `Capability` distintos (`ada/security/capabilities.py` legado vs `ada/security/modes.py` 0.4).
7. **Qué falta:** Registrar `"shell": Capability.EXECUTE_COMMAND` en `TOOL_CAPABILITY_MAP`, propagar `authorized_scope` a través de `AgentLoop`, unificar `Capability`, y añadir soporte de autenticación/autorización para despliegues remotos/web (reutilizando o modernizando `ada/security/auth.py` y `authorization.py`).

### 3.13 Model Layer y Proveedores
1. **Estado real:** **Operativo (OpenAI-compatible / Ollama / LMStudio) con huecos** `[Verificado]`.
2. **Archivos/módulos:** `ada/models/{base,capabilities,exceptions,registry,router,openai_compatible,ollama,lmstudio,gemini,openrouter,anthropic}.py`, `ada/config/{loader,providers,schema}.py`. Legado: `ada/core/llm_client.py`.
3. **Dependencias:** `openai>=1.40.0`, `python-dotenv>=1.0.0`.
4. **Evidencia:** `create_provider()` soporta `ollama`, `ollama-local`, `ollama-cloud`, `lmstudio`, `openai`, `openai-compatible`, `openrouter`, `gemini` y `test-mock`. `ModelRouter` implementa modos `local`, `cloud` y `auto` con política de privacidad (`allow_cloud_fallback=False` bloquea llamadas cloud).
5. **Tests:** `tests/test_models.py`, `tests/test_router.py` PASS `[Verificado]`.
6. **Problemas / Deuda técnica:**
   - `ada/models/anthropic.py` es un stub de 5 líneas (`raise NotImplementedError`) y **no está registrado** en `create_provider()`.
   - `ada/models/gemini.py` y `openrouter.py` son wrappers vacíos sobre `OpenAICompatibleProvider`.
   - `ModelRouter.complete()` (`ada/models/router.py:115`) ejecuta `check_connection()` en cada llamada en modo `auto` (latencia extra por turno).
   - No hay streaming de tokens ni telemetría de costos/tokens por sesión.
7. **Qué falta:** Soporte de streaming, cacheo/TTL de health-check en `ModelRouter`, adaptador nativo Anthropic (opcional) y soporte explícito para runtimes OSS cloud (vLLM, llama.cpp server, LiteLLM/OpenRouter, Groq/Cerebras/Ollama).

### 3.14 Gestión de Trabajos y Tareas
1. **Estado real:** **Parcial / Fragmentado** `[Verificado]`.
2. **Archivos/módulos:** `ada/domain/{task,task_tree,plan}.py` (modelos de dominio 0.4), `ada/tools/execution/job.py` (`Win32JobManager`), `ada/service/{runtime,service,registry,contract,events,event_store,cancellation}.py` (stack de servicio 0.2/0.3). Legado: `ada/task.py`.
3. **Dependencias:** `TaskTree` no está conectado a `PlanDrivenOrchestrator` (que usa `StructuredPlan`/`PlanStep`). `ADAServiceRuntime` solo es consumido por `ada/cli/main.py` y `ada/transport/`.
4. **Evidencia:** `TaskTree` (`ada/domain/task_tree.py`) implementa DAG con detección de ciclos y propagación de bloqueos, pero está aislado del orquestador 0.4. No existe cola de trabajos asíncronos persistente ni worker background para tareas largas/suspendibles.
5. **Tests:** Tests unitarios de `domain` y `service` existen (`tests/test_domain.py`, `tests/test_service*.py`) `[Documentado / no ejecutado en el batch de 25]`.
6. **Problemas / Deuda técnica:** Duplicación conceptual entre `StructuredPlan`/`PlanStep` vs `TaskTree`/`Task` vs `ServiceRequest`. Ejecución síncrona en hilos dentro de `ADAServer` sin persistencia de cola ni reanudación tras reinicio.
7. **Qué falta:** Consolidar un único modelo de ejecución/trabajo persistente (Job Runner asíncrono con estados `QUEUED`, `RUNNING`, `PAUSED`, `WAITING_APPROVAL`, `COMPLETED`, `FAILED`) indispensable para ejecución cloud y trabajos largos.

### 3.15 Project Intelligence
1. **Estado real:** **Parcial (base RepoMap operativa)** `[Verificado]`.
2. **Archivos/módulos:** `ada/context/{scanner,extractor,cache,ranker,budgeter,engine}.py`, `ada/domain/project.py`. Legado: `ada/project.py`.
3. **Dependencias:** `ExecutionRouter`, `PlanDrivenOrchestrator`.
4. **Evidencia:** `ContextEngine` genera un `RepoMap` determinista con extracción de símbolos, cache por `mtime_ns`/`size` y presupuesto de tokens, cableado en commit `01acd3a`.
5. **Tests:** `tests/test_context_engine.py` PASS `[Verificado]`.
6. **Problemas / Deuda técnica:**
   - `MetadataCache` es solo en memoria (se pierde al reiniciar proceso).
   - Extracción de símbolos limitada a analizadores locales básicos (sin LSP ni tree-sitter multi-lenguaje completo, sin grafo de dependencias/call-graph persistente ni detección automática de stack/tests/build).
7. **Qué falta:** Persistencia de índice de proyecto, perfilado automático de repositorio (lenguajes, frameworks, comandos de test/lint/build) e invalidación incremental ligada a Git/filesystem.

### 3.16 Integración con VS Code y CLI
1. **Estado real:** **VS Code: Parcial (MVP funcional en protocolo, UX básica); CLI: Roto/Sombreado** `[Verificado]`.
2. **Archivos/módulos:**
   - VS Code: `vscode-extension/src/{extension,client,sessionController,protocol,pythonResolver,lineDecoder,errors}.ts`, `vscode-extension/src/ui/{approvalDialog,conversationFormatter,statusBar}.ts`, `ada/server.py` (505 LOC).
   - CLI: `ada/cli.py` (121 LOC, **0.4 HostController**), `ada/cli/__init__.py` + `ada/cli/main.py` (**legado 0.2/0.3**), `ada/interface/cli.py` (**legado**), `ada/__main__.py` (**apunta a `ada.cli.main`**).
3. **Dependencias:** `HostController`, `PendingApprovalStore`, `EventStream`, Node/TS (`vscode ^1.85.0`).
4. **Evidencia:**
   - `ada/server.py` implementa JSON-RPC 2.0 sobre stdio con `BoundedLineReader` (10 MB), workers separados para evitar deadlocks en aprobaciones y streaming de eventos.
   - `vscode-extension/src/extension.ts` registra 6 comandos (`ada.start`, `ada.stop`, `ada.sendMessage`, `ada.cancel`, `ada.restart`, `ada.setMode`) usando `OutputChannel`, `InputBox`, `QuickPick` y `StatusBarItem` (sin panel Webview ni vista de diffs interactiva).
   - **Bug crítico de CLI:** `pyproject.toml:17` define `ada = "ada.cli:main"`, pero la carpeta `ada/cli/` sombra completamente al archivo `ada/cli.py`. En Python, `import ada.cli` carga `ada/cli/__init__.py` -> `ada/cli/main.py` (el CLI legado de `ADAServiceRuntime`), dejando **inaccesible** el CLI 0.4 (`ada/cli.py`).
5. **Tests:** `tests/test_server_rpc.py` PASS `[Verificado]`. `vscode-extension/test/` tiene 10 suites TS (`mocha`) `[Pendiente de comprobar ejecución en vivo para no mutar out/ con tsc]`.
6. **Problemas / Deuda técnica:** Sombreado de `ada/cli.py`; 3 implementaciones de CLI coexistiendo; UX de VS Code limitada a `OutputChannel` (lejos aún de experiencia Codex/Claude Code/Antigravity); ausencia total de interfaz Web/HTTP para acceso desde navegador.
7. **Qué falta:** Eliminar el conflicto `ada/cli/` vs `ada/cli.py` consolidando un único CLI 0.4, añadir capa API HTTP/WebSocket sobre `HostController` (para Web UI y despliegue cloud) y evolucionar la UX de Developer Studio.

### 3.17 Tests Unitarios, Integración, E2E y Regresión
1. **Estado real:** **Amplia cobertura unitaria, con 4 regresiones activas y fragilidad en suite completa** `[Verificado]`.
2. **Archivos/módulos:** **121 archivos de prueba** en `tests/` (unitarios, E2E con mocks, seguridad, RPC, recuperación, goal) + 2 en `tests/integration/` (`test_ollama.py`, `test_web.py`) + 10 suites TS en `vscode-extension/test/`.
3. **Evidencia (ejecución directa en `worktrees/ada-0.4`):**
   - Batch de 25 módulos núcleo ADA 0.4: **392 passed, 4 failed, 1 skipped (28.86s)** `[Verificado]`.
   - **4 fallos verificados:**
     1. `tests/test_durable_recovery_pipeline.py::test_scenario_4_completed_exit_0_verification_passed` (`CONFLICTING_PHYSICAL_STATE != KNOWN_SUCCESS`).
     2. `tests/test_durable_recovery_pipeline.py::test_scenario_5_started_no_completed_verification_passed` (`CONFLICTING_PHYSICAL_STATE != INFERRED_SUCCESS`).
     3. `tests/test_runtime_scope_enforcement.py::test_17_multiple_scopes_evaluated_independently_per_call` (`ValidationError: Governed/planned execution requires a valid non-empty step_id`).
     4. `tests/test_runtime_scope_enforcement.py::test_22_positive_e2e_approval_flow_preserves_identity` (`ValidationError: Governed/planned execution requires a valid non-empty step_id`).
   - Ejecución completa sin filtros (`pytest -q`): se bloqueó >90s sin progreso (probable espera de timeout/HTTP/proceso en algún test E2E) `[Verificado]`.
4. **Problemas / Deuda técnica:**
   - Existen pruebas que prueban contratos aislados con dummies (`DummyPlanner`, `DummyAgentLoop`, `DummyValidator`), ocultando que el cableado real entre `HostController -> Orchestrator -> AgentLoop -> ToolDispatcher -> PolicyEngine -> SessionStore` tiene huecos.
   - Sin `pytest-timeout` ni separación clara de marcadores (`unit`, `e2e`, `slow`, `windows_only`, `live_model`).
5. **Qué falta:** Corregir los 4 fallos activos, añadir tests E2E de integración real sin mocks del cableado completo (`HostController` + `Orchestrator` + `AgentLoop` + `ToolDispatcher` + `PolicyEngine` + `SQLiteSessionStore` + `GoalEvaluator`), configurar timeouts y CI reproducible.

---

## 4. Revisión de Autonomía del Agente

Ciclo evaluado:
> **Objetivo del usuario → interpretación → planificación → ejecución → verificación → recuperación → replanificación → evaluación del objetivo → finalización**

**Veredicto global `[Verificado]`:** **NO es confiable de extremo a extremo todavía.** ADA tiene piezas individuales bien diseñadas para cada etapa, pero el ciclo se rompe en **4 transiciones clave** (interpretación → criterios, planificación → ejecución gobernada, ejecución/fallo → recuperación inteligente, y evaluación del objetivo → finalización).

| Pregunta de autonomía | Veredicto | Evidencia directa en código (`worktrees/ada-0.4`) |
|---|---|---|
| **¿Distingue correctamente objetivo (`Goal`), plan (`StructuredPlan`), paso (`PlanStep`) e intento (`ExecutionAttempt`)?** | **Parcial (en modelos SÍ; en flujo real NO completamente)** `[Verificado]` | Los 4 modelos existen claramente en `ada/domain/goal.py`, `ada/domain/plan.py` y `ada/core/models.py`. Sin embargo, en el flujo real `HostController -> ExecutionRouter -> Orchestrator -> AgentLoop`, `ExecutionAttempt` **no se persiste** porque `HostController` no conecta `session_store` al `dispatcher` (`controller.py:114`) y `AgentLoop` no envía `step_id` ni `step_attempt` (`loop.py:165-171`). |
| **¿Dispone de criterios de aceptación verificables?** | **Parcial / No en flujo de usuario** `[Verificado]` | `AcceptanceCriterion` existe en `ada/domain/goal.py`, pero `ExecutionRouter` pasa `prompt: str` (`router.py:77`) y `Goal.construct(user_request=objective)` crea `criteria=()` vacío (`orchestrator.py:387`). Además, los criterios de paso (`step.verification_criteria`) son solo texto libre y no se traducen a checks ejecutables. |
| **¿Puede demostrar que el objetivo se cumplió mediante evidencias?** | **NO en general** `[Verificado]` | `DeterministicGoalEvaluator` solo verifica existencia/ausencia de rutas nombradas, `git clean` y `verification_facts` por ID exacto (`evaluator.py:170-213`). Si el criterio es semántico o funcional (ej. "arreglar bug", "refactorizar"), devuelve `UNKNOWN`. |
| **¿Puede detectar que una tarea sigue incompleta?** | **Parcial** `[Verificado]` | A nivel de paso, detecta fallos si hay `FileModifiedCheck` o `PythonSyntaxCheck` (`orchestrator.py:358-370`). A nivel de objetivo global, aunque `GoalEvaluationResult` devuelva `UNFULFILLED`, `PARTIALLY_FULFILLED` o `UNKNOWN`, **no bloquea la finalización** (`orchestrator.py:871`). |
| **¿Sabe cuándo reintentar, corregir o replantear?** | **Parcial (solo replanificación ciega)** `[Verificado]` | `run_planned_task()` ante cualquier fallo de paso hace rollback y salta directo a `_handle_replan()` hasta `max_plan_revisions=3` (`orchestrator.py:729, 792`). `RecoveryAdvisor` (que distingue `CONTINUE`, `RETRY`, `ROLLBACK`, `REPLAN`, `RECONCILE`, `HUMAN_INTERVENTION`) **no está conectado al bucle**. |
| **¿Puede detenerse ante un bloqueo real?** | **Sí (parcialmente)** `[Verificado]` | Se detiene ante `max_iterations`, `max_errors`, `max_repeated_tool_calls`, `max_plan_revisions`, `INTENT_SCOPE_VIOLATION`, rechazo/expiración de aprobación o `CancellationSignal`. No detecta bloqueos semánticos (p. ej. dependencia externa ausente o contradicción de requisitos) de forma diferenciada. |
| **¿Solicita intervención humana únicamente cuando es necesario?** | **Parcial** `[Verificado]` | Solicita aprobación ante `ExecutionIntent.approval_required`, expansión de scope en replanning (`SCOPE_EXPANSION_REQUESTED`), o capacidades que requieren aprobación en modo `CODE` (`WRITE_WORKSPACE`, `EXECUTE_COMMAND`, `GIT_MUTATE`). Sin embargo, `_resolve_human_intervention` y `RecommendedAction.WAIT_FOR_USER` no están cableados para pausar y pedir aclaración ante ambigüedad real. |
| **¿Existen caminos que permitan declarar una tarea completada sin evidencia suficiente?** | **SÍ — 3 caminos críticos verificados** `[Verificado]` | 1) **`VerificationEngine.verify()` (L424-436)** auto-aprueba (`passed=True`) cuando `checks=[]` (p. ej. pasos sin `affected_paths` en `orchestrator.py:318-320`).<br>2) **Ruta directa (`ExecutionRouter` -> `AgentLoop.run`)** (`router.py:90-98`): declara `success=True, status="completed"` en cuanto el modelo responde sin `tool_calls`, sin `VerificationEngine` ni `GoalEvaluator`.<br>3) **Ruta planificada (`orchestrator.py:871`)**: declara `success=True` si `current_plan.state == PlanState.COMPLETED` aunque `goal_evaluation_result.status` sea `UNFULFILLED` o `UNKNOWN`. |

---

## 5. Auditoría Independiente de Evocara (`C:\Evocara`)

### 5.1 Estado de repositorio, versión, implementación y pruebas `[Verificado]`
- **Repositorio:** `C:\Evocara` | Remote: `https://github.com/Blueisazul/Evocara.git`
- **Rama y HEAD:** `master` sincronizada con `origin/master` en `881787a2755580ba09a404b60815819425d4b20c` (`ci(release): capture final tarball filename line from npm pack in release-attestation.yml`).
- **Versión y etiquetas:** `package.json` versión `"1.0.0"`, licencia `MIT`, nombre `"evocara"`. Tags locales y remotos: `v0.3.0`, `v0.3.1`, `v0.4.0`, **`v1.0.0`** (tag anotado `198c0282` apuntando a `881787a`).
- **Working tree:** 0 staged, **18 archivos modificados** (todos en `.openmemory/`, `.work/evidence/` y `docs/G36_*`; 0 en `src/` o `tests/`), **402 entradas untracked** (reportes `INFORME_AE002..AE010`, `EVOCARA_MASTER_PROJECT_STATE.md`, `RELEASE_NOTES_v1.0.0.md`, `openmemory-0.3.15-rc10.tgz` histórico, `archive/`, `.work/`).
- **Código y compilación:** 49 archivos `.ts` en `src/` (incluyendo `src/storage.ts` 5.537 LOC, `src/mcp.ts` 3.847 LOC, `src/cli.ts`, `src/adapters/`, `src/storage/{adapters,core,domains,migrations,retrieval,subsystems}/`). `dist/` compilado presente con 147 archivos. 23 archivos federados/orquestadores retirados a `archive/federated-domains/`.
- **Pruebas:** 17 suites canónicas `.test.ts` en `tests/` cableadas vía `"test": "node scripts/run-canonical-tests.js"`. **17/17 PASS** en local (Node `v24.22.2`) y en GitHub Actions CI Linux + Windows (Node 20/22/24) `[Documentado en INFORME_AE010_AUTONOMIA_Y_RELEASE.md y RELEASE_NOTES_v1.0.0.md; no re-ejecutado en vivo para no mutar dist/ vía lts-clean-packaging.test.ts]`.

### 5.2 Documentación y ADRs clave `[Verificado]`
Registro consolidado `ADR-EVO-01` a `ADR-EVO-20` en `Workflow/03_ARCHITECTURE_DECISIONS.md`:
- `ADR-EVO-01`: Cancelación de orquestación autónoma (`G57`) — Evocara es capa de memoria, no orquestador.
- `ADR-EVO-03`: `MiniSearch` (MIT, puro TS) como motor léxico local.
- `ADR-EVO-05`: Persistencia JSON por defecto + `node:sqlite` opt-in.
- `ADR-EVO-14`: Retiro definitivo de subsistemas federados/consenso a `archive/federated-domains/`.
- `ADR-EVO-15`: Unificación SSOT en `.openmemory/project-state.json`.
- `ADR-EVO-16`: Catálogo MCP curado de **8 herramientas** con guardián fail-closed.
- `ADR-EVO-17`: Congelación de fachada `StorageEngine` (5.537 LOC) para `v1.x` (refactor diferido a `v2.0.0`).

### 5.3 Dependencias, interfaces y persistencia `[Verificado]`
- **Dependencias de producción (solo 3, `npm audit`: 0 vulnerabilidades):** `@modelcontextprotocol/sdk ^1.32.3`, `minisearch ^7.2.0`, `zod ^4.6.7`. **Cero módulos nativos C++** (no usa `better-sqlite3`). Requiere **Node.js `>= 20.0.0`** (`>= 22.5.0` para backend opt-in `node:sqlite` con WAL en Worker Thread). **0 llamadas a LLMs o red** en runtime (100% offline).
- **Interfaces disponibles:**
  1. **MCP Server (`src/mcp.ts`):** Exclusivamente **`StdioServerTransport`**. Perfil por defecto `curated` con 8 herramientas (`status`, `query_knowledge`, `record_knowledge`, `get_adr`, `save_adr`, `get_handoff`, `update_handoff`, `analyze_knowledge_tms`). Sin servidor HTTP/SSE.
  2. **CLI (`src/cli.ts`):** Binarios `evocara` y `openmemory`.
  3. **SDK TypeScript/Node (`src/index.ts`):** 10 subpath exports. **No importable en proceso desde ADA (Python).**
  4. **Adaptadores existentes:** `OpenCodeAdapter`, `ClaudeCodeAdapter`, `ClineAdapter`, `AntigravityAdapter` + `memory-sanitizer.ts`. **No existe `ADAAdapter`.**
- **Persistencia y portabilidad:** `.openmemory/` con escritura atómica (`robustAtomicWriteFileSync` con fsync y reintentos Win32), locks cooperativos por archivo/PID, backups transaccionales SHA-256 y migraciones formales en SQLite.

### 5.4 Limitaciones para entorno cloud `[Verificado / Inferido]`
1. **Solo transporte STDIO** (sin HTTP/Streamable-MCP/REST ni autenticación/RBAC/multitenancy).
2. **Acoplamiento a filesystem local:** locks basados en `process.kill(pid, 0)` y SQLite WAL son inseguros en NFS/EFS/SMB o múltiples réplicas/contenedores.
3. **Índices `MiniSearch` en RAM por proceso:** no compartibles entre réplicas horizontales sin coordinación.
4. **Sin telemetría HTTP/OpenTelemetry** (`ADR-EVO-09` sigue en `PROPOSED`).

### 5.5 Clasificación obligatoria de las 5 etapas de Evocara `[Verificado]`

| Etapa | Estado real | Evidencia |
|---|---|---|
| **1. Proyecto implementado** | **SÍ** | 49 `.ts` en `src/`, `dist/` compilado (147 archivos), 17 suites canónicas, 0 vulnerabilidades en `npm audit`. |
| **2. Versión liberada** | **SÍ (Git/GitHub)** | Commit `881787a`, tag anotado `v1.0.0`, GitHub Release `v1.0.0` publicado `2026-12-23T20:37:43Z` con 7 artefactos firmados (SLSA L3 + Cosign). |
| **3. Paquete publicado** | **PARCIAL (GitHub SÍ; npm NO)** | `evocara-1.0.0.tgz` en GitHub Releases; consulta en vivo `npm view evocara versions` retorna solo `["0.0.0-stage", "0.4.0"]`. |
| **4. Integración funcional con ADA** | **NO** | `grep -i evocara|openmemory` en `C:\AI-Agent` y worktrees: **0 coincidencias**. Sin conector Python MCP/CLI ni tests cruzados. |
| **5. Servicio desplegado y operativo** | **NO** | Sin capa HTTP/daemon, 0 procesos activos locales, sin despliegue cloud. |

### 5.6 Qué falta para integración inicial con ADA `[Inferido]`
1. **Adaptador cliente en ADA (Python):** Implementar un puerto `MemoryProvider` en ADA con adaptador `EvocaraMCPAdapter` que lance `node <evocara>/dist/mcp.js --profile curated --prefix evocara` (nunca `--profile full` ni `StageEngine`/`task-dag`, para que ADA siga siendo el único orquestador).
2. **Distribución fijada:** Consumir `evocara-1.0.0.tgz` desde GitHub Releases (verificando SHA-256) o publicar `evocara@1.0.0` en npm; asegurar Node.js `>= 20` (`>= 22.5` si se usa SQLite) en el entorno de ejecución de ADA.
3. **Higiene de sesiones y seguridad:** Pasar `projectId`/`rootDir` explícito por workspace, reutilizar `sessionId` (evitando proliferación de sesiones sintéticas) y envolver toda memoria recuperada en `<untrusted_memory_data>`.
4. **Prueba E2E cruzada Python <-> Node:** Validar ciclo completo `record_knowledge`/`save_adr` → reinicio → `query_knowledge`/`get_handoff` + aislamiento multi-proyecto.

---

## 6. Evaluación de la Arquitectura Objetivo de ADA

### 6.1 Mapeo de componentes actuales vs arquitectura modular objetivo `[Verificado / Inferido]`

| Capa Objetivo | Qué existe hoy y DEBE reutilizarse (sin reescribir) | Responsabilidades que pertenecen aquí | Qué falta construir / extraer |
|---|---|---|---|
| **1. ADA Core** | `ada/domain/` (`Goal`, `ExecutionIntent`, `StructuredPlan`, `SessionState`), `HostController`, `ExecutionRouter`, `PlanDrivenOrchestrator` (refactorizado), `AgentLoop`, `StructuredPlanner`, `PlanValidator`, `VerificationEngine`, `DeterministicGoalEvaluator`, `PolicyEngine`, `ToolRegistry`/`ToolDispatcher`, `EventStream`, `SQLiteSessionStore`, `CheckpointManager`, `ModelRouter`/Providers, `LocalRuntime`. | Orquestación, bucle de agente, planificación, verificación, evaluación de objetivos, recuperación, políticas/permisos, registro de herramientas (incl. puente MCP), gestión de sesiones/trabajos, enrutamiento de modelos, eventos y contratos de memoria. | Cerrar cableado del bucle autónomo, interfaz `ExecutionSubstrate` multiplataforma (Linux + Windows), Job Runner asíncrono persistente, API HTTP/SSE/WS sobre `HostController`, cliente MCP gobernado, puerto `MemoryProvider`. |
| **2. Developer Studio** | `ada/tools/filesystem/*`, `ada/tools/execution/{shell,tests,git}.py`, `ada/context/` (`ContextEngine`/RepoMap), `ada/tools/web/{fetch,search}.py`, `ada/server.py`, `vscode-extension/`, `ada/cli.py` (des-sombreado). | Agentes de código autónomos, edición/parches, terminal gobernada, ejecución de tests, Git completo, Project Intelligence, investigación web real, UI de desarrollo (Web IDE/Studio + VS Code + CLI), construcción de aplicaciones completas (pudiendo consumir APIs/datos de Data & Knowledge AI). | Des-sombrear CLI 0.4, arreglar `shell` en `PolicyEngine`, buscador web OSS real, Web UI (navegador) sobre API HTTP/WS de ADA Core, sandbox Linux para terminal/tests cloud, operaciones Git completas bajo política. |
| **3. Data & Knowledge AI** | **Nada implementado aún en código** (reutiliza de ADA Core: `ModelRouter`, `PolicyEngine`, `ToolRegistry`, `JobRunner`, `EventStream`, `MemoryProvider`). | Ingestión y parsing de documentos (PDF/DOCX/OCR), consultas y análisis sobre bases de datos (SQL/DuckDB/Postgres) y hojas de cálculo (CSV/XLSX/Parquet), indexación híbrida y búsqueda semántica/RAG, notebooks/consultas analíticas reproducibles, **visualizaciones y dashboards interactivos propios** (estrictamente analítica/BI, **NO constructor general de apps**). | Pipeline de ingestión documental + OCR, motor tabular/SQL (DuckDB/Polars), índice híbrido/vectorial (SQLite-vec/Qdrant/LanceDB), herramientas de consulta/charting, módulo de dashboards declarativos (p. ej. Vega-Lite/ECharts/Apache Superset-lite o widgets propios sobre API de ADA). |
| **4. Evocara (Memoria)** | `C:\Evocara` v1.0.0 (perfil `curated` de 8 herramientas MCP). | Memoria persistente de largo plazo: conocimiento verificado, ADRs, handoffs entre sesiones, continuidad y análisis TMS. **Nunca orquestación ni ejecución de tareas.** | Adaptador `EvocaraMemoryProvider` en ADA Core (MCP STDIO local; en fase cloud, wrapper HTTP/Postgres o sidecar por workspace). |
| **5. Maker Studio AI & Creative AI** | Solo referencias externas en `maker-research/` (`cadcraft`, `pdfcraft`, `vectorcraft`, `artcraft`, `excalidraw`, etc.). | Diferidos a fases posteriores. Se integrarán como módulos/servidores MCP consumidores de ADA Core. | Fuera de alcance prioritario actual. |

### 6.2 Capacidades compartidas, prevención de duplicación y cambios justificados `[Inferido]`
- **Capacidades compartidas (en ADA Core):** `ModelRouter`, `PolicyEngine`, `ApprovalManager`, `AuditLog`, `ToolRegistry` + MCP Client, `JobRunner`, `EventStream`, `SessionStore`, `MemoryProvider` (Evocara), `ArtifactStore` (para compartir datasets, reportes y archivos entre Data & Knowledge AI y Developer Studio).
- **Regla anti-duplicación:** Un solo `AgentLoop`, un solo `PolicyEngine`, un solo `ToolRegistry` y un solo `ModelRouter`. Developer Studio y Data & Knowledge AI se diferencian por **Perfiles/Modos (`ModeRegistry`) + Paquetes de Herramientas + Vistas de UI**, no creando agentes ni orquestadores paralelos.
- **Cambios arquitectónicos JUSTIFICADOS:**
  1. Retirar el stack legado 0.2/0.3 (`ada/service/`, `ada/persistence/`, `ada/cli/main.py`, `ada/interface/`, `ada/core/agent_loop.py`, `ada/memory/`).
  2. Modularizar `ada/orchestrator.py` (2.030 LOC) separando ejecución de plan, recuperación G.3/G.4 y evaluación de objetivos.
  3. Introducir `ExecutionSubstrate` multiplataforma (Linux + Windows) para desbloquear cloud.
  4. Exponer `HostController` mediante API HTTP + SSE/WebSocket (además de stdio JSON-RPC para VS Code).
- **Cambios NO justificados (evitar reescrituras):** No reescribir `ada/domain/`, `PolicyEngine`, `CheckpointManager`, `ContextEngine`, `ToolRegistry`/`ToolDispatcher`, `SQLiteSessionStore` ni `DeterministicGoalEvaluator`; sus diseños base son sólidos y solo requieren cableado y correcciones puntuales.

---

## 7. Infraestructura y Viabilidad Cloud (Sin Depender de Laptop ni GPU Permanente)

### 7.1 Separación CPU vs GPU y requisitos estimados `[Inferido]`

| Componente | Cómputo | RAM estimada | VRAM estimada | Viable sin GPU |
|---|---|---|---|---|
| **ADA Core + API HTTP/WS + Web UI** | CPU (1–2 vCPU) | 512 MB – 1 GB | 0 | **Sí (100%)** |
| **Developer Studio Sandbox (Linux containers / tests / Git)** | CPU (2–4 vCPU) | 2 – 4 GB | 0 | **Sí (100%)** |
| **Data & Knowledge AI (DuckDB, Polars, SQL, Dashboards, BM25)** | CPU (2–4 vCPU) | 2 – 4 GB | 0 | **Sí (100%)** |
| **Evocara (Memoria curada)** | CPU (0.5 vCPU) | 128 – 256 MB | 0 | **Sí (100%)** |
| **Embeddings ligeros / OCR básico (CPU: `bge-small`/`nomic-embed`, Tesseract/PaddleOCR CPU)** | CPU (2–4 vCPU) | 1 – 2 GB | 0 | **Sí (más lento en lotes grandes)** |
| **OCR avanzado / VLM documental (Docling/Marker/Qwen-VL)** | GPU opcional | 4 – 8 GB | 6 – 12 GB | Parcial (CPU lento; ideal burst GPU) |
| **Inferencia LLM local autoalojada (7B–14B Q4, p. ej. Qwen2.5/Qwen3-Coder)** | GPU recomendada | 8 – 16 GB | 6 – 12 GB (7B–14B) / 24 GB (32B) | En CPU es lento (~3–8 tok/s); viable con proveedores remotos |
| **Creative AI (imagen/vídeo difusión)** | **GPU obligatoria** | 16 GB | 12 – 24 GB | No (diferido a fases posteriores) |

### 7.2 Arquitectura cloud viable, portable y útil SIN GPU permanente `[Inferido]`
1. **Plano de control Always-On en CPU económico (o VPS único de 2–4 vCPU / 4–8 GB RAM, p. ej. Hetzner/Oracle Always Free/Fly.io/Railway/Coolify self-hosted):**
   - Ejecuta `ADA Core` (Python FastAPI/Starlette sobre `HostController`), Web UI (navegador), `Evocara` (sidecar local en el mismo host o futuro wrapper HTTP), `DuckDB`/SQLite/Postgres, y sandboxes Linux efímeros (`bubblewrap` o Docker rootless).
   - **Costo/dependencia:** Funciona 24/7 con 0 GPU, accesible desde cualquier navegador con TLS + autenticación (Caddy/Authelia o token JWT).
2. **Capa de modelos desacoplada (cero dependencia obligatoria de APIs de pago):**
   - **Modo Híbrido OSS vía `ModelRouter` (ya existe):**
     - **Sin GPU propia:** Endpoints OpenAI-compatible gratuitos/freemium con límites (OpenRouter free tier, Groq, Cerebras, Google AI Studio free tier, Ollama Cloud) o conexión segura (Tailscale/WireGuard) a un nodo local cuando la laptop esté encendida.
     - **GPU bajo demanda (burst):** Workers efímeros con `vLLM` o `llama.cpp` server en proveedores GPU por segundo (RunPod, Modal, Vast.ai, Lambda, Colab/Kaggle para lotes no sensibles) encendidos solo para tareas pesadas (OCR masivo, indexación grande, refactorizaciones largas) y apagados automáticamente al terminar.
3. **Riesgos de tiers gratuitos y mitigaciones:**
   - **Suspensión por inactividad / límites de cuota / almacenamiento efímero** (Render, Fly free, HF Spaces, Colab): Nunca almacenar estado canónico (`sessions.sqlite3`, `.openmemory/`, workspaces Git, datasets) en disco efímero. Persistir en **volumen persistente + respaldo automático a almacenamiento S3-compatible (Cloudflare R2 / Backblaze B2 / MinIO) + Git remotes**.
   - **Suspensión y reanudación de trabajos:** Aprovechar `SQLiteSessionStore` + tablas `execution_attempts`/`execution_trajectory` + `CheckpointManager` para que un `JobRunner` pueda pausar un plan al agotarse una cuota de modelo o al esperar aprobación humana, y reanudarlo horas después desde el último paso verificado sin perder estado.

---

## 8. Repositorios y Tecnologías Reutilizables

### 8.1 Referencias locales auditadas (37 repositorios verificados) `[Verificado]`
Inventario verificado en `C:\AI-Agent\maker-research` (32), `C:\AI-Agent\worktrees\ada-0.4\.ada\repositorios` (4) y `C:\AI-Agent\agent-native` (1):

| Área de ADA | Referencias locales más valiosas | Qué aportan | Estrategia de integración | Licencia | Riesgos |
|---|---|---|---|---|---|
| **Developer Studio & Orquestación** | **Aider** (`aider`), **Cline** (`cline`), **Roo Code** (`roo-code`), **OpenCode** (`opencode`), **Mini SWE Agent** (`mini-swe-agent`), **Strands Harness SDK** (`strands-harness-sdk`) | RepoMap con tree-sitter, formatos de edición diff/search-replace, modos (`Ask`/`Architect`/`Code`), aprobaciones UX, arquitectura cliente-servidor TUI/IDE, harness minimalista de evaluación SWE-bench. | **Reutilización de patrones** (ya aplicados en ADA 0.4 Fases 5–8) + adopción de **harness de evaluación** (`mini-swe-agent`). | Apache-2.0 / MIT | No embeber como librerías monolíticas (stack TS/VS Code o acople CLI). |
| **Sandboxes & Ejecución Aislada** | **OpenHands** (`openhands`, `software-agent-sdk`), **Codex CLI** (`codex-cli`) | `openhands-workspace` / `EventStream` / sandboxes Docker y remotos; sandboxing OS nativo (Landlock/Seatbelt/Windows restricted tokens) en `codex-cli`. | **Patrón / Librería opcional** (`software-agent-sdk` o patrones Landlock/Docker) para resolver el bloqueo Windows-only de `SandboxManager`. | MIT / Apache-2.0 | Peso operativo de Docker; APIs en rápida evolución. |
| **Web UI / Apps Agénticas / Visualización** | **Agent-Native** (`agent-native`), **xyflow** (`xyflow`), **Excalidraw** (`excalidraw`), **OpenDraw** (`OpenDraw`) | Patrón de acciones compartidas UI <-> Agente (`agent-native`), visualización interactiva de DAGs/planes (`xyflow`), diagramas de arquitectura (`excalidraw`). | **Librería frontend** (`xyflow`, `@excalidraw/excalidraw`) para Web UI; **patrón** de `agent-native`. | ISC / MIT / Apache-2.0 | `agent-native` carece de archivo `LICENSE` raíz (solo `"license": "ISC"` en `package.json`); revisar antes de copiar código. |
| **Documentos y Hojas de Cálculo (Data & Knowledge AI)** | **PdfCraft** (`pdfcraft`), **GridCraft** (`gridcraft`) | Manipulación/división/lectura PDF y motor de hojas de cálculo en Rust/WASM. | **Herramienta externa / CLI / MCP** (cuando maduren). | MIT OR Apache-2.0 | Repos jóvenes pre-1.0; requieren toolchain Rust para compilar. |
| **Maker Studio & Creative AI (futuro)** | **CadCraft**, **VectorCraft**, **PhotoCraft**, **LightCraft**, **SoundCraft**, **DesignCraft**, **FilmCraft**, **EffectCraft**, **ArtCraft**, **Goose** | Herramientas creativas/CAD Rust/WASM (varias con soporte MCP/CLI como `lightcraft`/`soundcraft`); ecosistema MCP en `goose`. | **Servicios/MCP externos** en fases posteriores. | MIT OR Apache-2.0 / Apache-2.0 | Pre-1.0; diferir hasta completar Core, Dev Studio y Data & Knowledge AI. |
| **RESTRINGIDOS — NO REUTILIZAR CÓDIGO** | **Claude Code** (`claude-code`), **ArtCraft Services** (`artcraft-services`) | Solo observación de UX/arquitectura. | **PROHIBIDO copiar código o dependencias.** | **Propietaria / Fair Source No Comercial** | Alto riesgo legal/licenciamiento. |

### 8.2 Brechas tecnológicas para Data & Knowledge AI (no presentes aún en repos locales) `[Verificado / Inferido]`
No existen repositorios locales clonados para OCR, procesamiento analítico de datos, búsqueda vectorial ni dashboards BI. Tecnologías OSS recomendadas (CPU-first, portables, licencias permisivas):
- **Extracción documental y OCR:** **Docling** (MIT, IBM — PDF/DOCX/PPTX/tablas a Markdown/JSON con soporte CPU y GPU opcional) o **PyMuPDF / pdfplumber** (extracción rápida CPU) + **PaddleOCR / Tesseract** (Apache-2.0) para escaneos.
- **Procesamiento de datos y SQL embebido:** **DuckDB** (MIT — SQL analítico ultra-rápido sobre Parquet/CSV/JSON/Postgres en CPU) + **Polars** (MIT) o **pandas**.
- **Bases de datos y búsqueda semántica:** **SQLite + FTS5 + `sqlite-vec`** (MIT/Apache-2.0, cero servicios extra para single-node) o **LanceDB** (Apache-2.0, embebido sobre disco/S3) / **Qdrant** (Apache-2.0, si se escala a servicio dedicado).
- **Dashboards y analítica (sin ser constructor general de apps):** Especificaciones declarativas **Vega-Lite** (BSD-3) o **Apache ECharts** (Apache-2.0) renderizadas en el frontend de ADA Data & Knowledge AI a partir de consultas SQL/DuckDB gobernadas (evitando frameworks pesados como Superset en MVP).
- **Búsqueda web OSS (para Developer Studio y Research):** **SearXNG** (AGPL-3.0, servicio self-hosted vía HTTP JSON) o cliente **DuckDuckGo / Brave API** como fallback.

---

## 9. Diagnóstico y Hoja de Ruta

### A. Estado Ejecutivo
ADA (`develop/0.4`) posee una arquitectura de dominio y gobernanza madura en sus piezas individuales, pero **no completa aún un ciclo autónomo confiable de extremo a extremo** debido a desconexiones de cableado entre `HostController`, `PlanDrivenOrchestrator`, `AgentLoop`, `ToolDispatcher`, `PolicyEngine`, `RecoveryAdvisor` y `DeterministicGoalEvaluator`, sumadas a 4 tests rotos, el CLI 0.4 sombreado y un sandbox exclusivo de Windows. Evocara (`v1.0.0`) está implementado y liberado en GitHub Releases con un contrato MCP curado limpio, pero sin publicar en npm, sin integración con ADA y limitado a operación local (STDIO + filesystem).

### B. Matriz de Funcionalidades `[Verificado]`

| Componente | Estado | Evidencia clave | Limitaciones principales | Trabajo pendiente |
|---|---|---|---|---|
| **Agent Loop** | Operativo (con brecha) | `ada/agent/loop.py`, `test_agent_loop.py` PASS | No propaga `authorized_scope`/`step_id`/`plan_id` a `ToolDispatcher`; legado `ada/core/agent_loop.py` | Propagar `StepExecutionContext` y restringir `allowed_tools` |
| **Planner** | Parcial | `ada/planning/planner.py`, `test_j3b_*` PASS | Pide herramienta `"shell"` bloqueada; `ExecutionIntent` solo regex; sin criterios verificables | Derivar criterios verificables; limpiar `ada/planner.py` legado |
| **Orchestrator** | Parcial | `ada/orchestrator.py` (2.030 LOC), `test_orchestrator.py` PASS | Ignora `GoalEvaluationResult` en `success`; no invoca G.3/G.4; 4 handlers stub; `active_mode="ACT"` inválido | Cerrar puerta de Goal Evaluation, conectar G.3/G.4, modularizar |
| **Tool Execution & Registry** | Operativo (con fallos) | `ada/tools/bootstrap.py` (9 tools), `dispatcher.py` | 2 tests rotos en `test_runtime_scope_enforcement.py`; `search_web` usa Mock; sin `write_file`/`git_commit` | Arreglar tests/cableado `step_id`, buscador real, MCP client |
| **Verification Engine** | Parcial (falla crítica) | `ada/verification/engine.py`, `test_verification.py` PASS | Auto-aprueba `passed=True` con `checks=[]`; `CommandCheck` Windows-only | Prohibir auto-pass vacío; corregir firmas en `orchestrator.py` |
| **Goal Evaluation** | Experimental / Parcial | `ada/domain/goal.py`, `evaluator.py`, `test_j4/j5` PASS | Post-hoc no vinculante; `criteria=()` vacío desde prompt libre; sin evaluación funcional | Hacerlo gate real de finalización/replan; enlazar checks |
| **Recovery / Checkpoint** | Parcial | `ada/checkpoint/manager.py`, `ada/recovery/*` | 2 tests rotos en `test_durable_recovery_pipeline.py` por diff en `evidence.py`; G.3/G.4 desconectados | Arreglar regresión `evidence.py`; conectar pipeline al bucle |
| **Session Persistence** | Operativo parcial | `ada/sessions/sqlite.py`, `controller.py:350-532` | `session_store` no inyectado a `orchestrator`/`dispatcher`; tablas de trayectoria vacías en vivo | Inyectar `session_store`; reanudación vía G.3 |
| **Context & Memory** | Contexto sí / Memoria no | `ada/context/engine.py` PASS; `ada/memory/` muerto | Doble contexto (`ContextEngine` + `ContextBuilder`); sin memoria persistente | Retirar `ada/memory/` y `ContextBuilder`; crear puerto `MemoryProvider` |
| **Runtime & Sandbox** | Solo Windows | `ada/runtime/process.py`, `sandbox_manager.py:121` | `NotImplementedError` en Linux (bloquea cloud) | Implementar `ExecutionSubstrate` Linux (bwrap/Docker) |
| **Security & Policy** | Parcial (bug crítico) | `ada/security/policy_engine.py`, `modes.py` | `"shell"` ausente en `TOOL_CAPABILITY_MAP` (denegado siempre); scope no pasa por `AgentLoop` | Registrar `"shell"`, propagar scope, unificar `Capability` |
| **Model Layer** | Operativo | `ada/models/{registry,router,ollama,lmstudio,openai_compatible}.py` | `anthropic.py` stub; sin streaming; `check_connection()` por turno en `auto` | Streaming, cache de health-check, proveedores OSS cloud |
| **Jobs & Tasks** | Parcial / Fragmentado | `ada/domain/task_tree.py`, `ada/service/*` | Sin cola persistente asíncrona ni pausa/reanudación de trabajos largos | Crear `JobRunner` persistente; retirar `ada/service/` legado |
| **VS Code & CLI** | VS Code parcial / CLI roto | `ada/server.py`, `vscode-extension/`, `ada/cli.py` | `ada/cli/` sombra `ada/cli.py`; sin Web UI ni API HTTP/WS | Des-sombrear CLI 0.4; añadir API HTTP/WS sobre `HostController` |
| **Evocara (externo)** | v1.0.0 liberado en GitHub; no integrado | `C:\Evocara` (`881787a`, GH Release `v1.0.0`) | No en npm; solo STDIO + disco local; 0 integración con ADA | Adaptador MCP Python en ADA + test E2E cruzado |

### C. Problemas Críticos y Riesgos de Continuidad `[Verificado]`
1. **Falsos positivos de finalización (autonomía rota):** `VerificationEngine` auto-pasa specs vacíos, `ExecutionRouter` (ruta directa) completa sin verificación, y `PlanDrivenOrchestrator` ignora `GoalEvaluationResult` al decidir `success`.
2. **Desconexión de gobernanza en runtime:** `AgentLoop` no propaga `authorized_scope`/`step_id`/`plan_id` a `ToolDispatcher`, `HostController` no inyecta `session_store` a `orchestrator`/`dispatcher`, y `"shell"` es denegado siempre por faltar en `TOOL_CAPABILITY_MAP`.
3. **Bloqueo total de portabilidad Linux/Cloud:** `SandboxManager` lanza `NotImplementedError` en cualquier OS distinto de `win32`.
4. **Regresiones y trabajo a medio terminar en `develop/0.4`:** 31 commits locales sin push, 2 archivos modificados sin commit (uno rompiendo `test_durable_recovery_pipeline.py`), 2 tests rotos en `test_runtime_scope_enforcement.py`, y CLI 0.4 inaccesible por sombreado de `ada/cli/`.
5. **Deuda por arquitecturas duplicadas:** Convivencia de stacks 0.2/0.3 (`ada/service`, `ada/persistence`, `ada/cli/main.py`, `ada/memory`, `ada/core/agent_loop.py`) con ADA 0.4, además de `docs/` congelados en 0.2.

### D. Trabajo Ya Completado (Demostrado vs Solo Documentado)
- **Demostrado (`[Verificado]`):**
  - Modelos de dominio canónicos 0.4 (`Goal`, `ExecutionIntent`, `StructuredPlan`, `SessionState`).
  - `HostController`, `EventStream`, `PendingApprovalStore`, `ADAServer` (JSON-RPC 2.0 stdio) y estructura base de `vscode-extension`.
  - `ContextEngine` (RepoMap) con 0 dependencias externas.
  - `CheckpointManager` (Git + FileSnapshot) con rollback seguro.
  - `ToolRegistry` canónico de 9 herramientas + `PolicyEngine` + `SecretPolicy`/`Sanitizer`.
  - `SQLiteSessionStore` con recuperación fail-closed de autorización (`_recover_session_authorization`) y esquema de trayectoria.
  - `ModelRouter` con política de privacidad local/cloud.
  - **Evocara v1.0.0** consolidado, limpio de módulos federados, con 0 vulnerabilidades y publicado en GitHub Releases con SLSA L3 + Cosign.
- **Solo documentado o incompleto:**
  - Autonomía cerrada con Goal Evaluation vinculante y recuperación G.3/G.4 en vivo.
  - Sandbox OS multiplataforma.
  - Integración ADA <-> Evocara.
  - Publicación de `evocara@1.0.0` en npm.
  - Todo el módulo **Data & Knowledge AI**, la interfaz Web/Cloud, Maker Studio AI y Creative AI.

### E. Trabajo Pendiente (Priorizado por Dependencias)
- **P0 (Estabilización y cierre de brechas en ADA Core):** Corregir los 4 fallos de pytest; arreglar `shell` en `TOOL_CAPABILITY_MAP` y `active_mode="CODE"` en `orchestrator.py`; des-sombrear `ada/cli.py`; inyectar `session_store` y `policy_engine` desde `HostController`; propagar `authorized_scope`/`step_id` a través de `AgentLoop`; prohibir auto-pass en `VerificationEngine` vacío; hacer que `GoalEvaluationResult` gobierne `OrchestratorResult.success` y el replanning; consolidar y pushear `develop/0.4`.
- **P1 (Autonomía confiable y portabilidad de Core):** Conectar `RecoveryAdvisor` (G.3) y `resolve_recovery_proposal` (G.4) al flujo real; retirar stack legado 0.2/0.3; abstraer `ExecutionSubstrate` con backend Linux (`bubblewrap`/Docker); añadir `JobRunner` asíncrono persistente y API HTTP/SSE/WS sobre `HostController`; añadir cliente MCP gobernado.
- **P2 (Developer Studio usable en Web/VS Code/CLI):** Proveedor de búsqueda web OSS real (SearXNG/DDG), operaciones Git gobernadas completas, streaming de modelos, Web UI ligera de Developer Studio conectada a la API HTTP/WS.
- **P3 (Data & Knowledge AI — MVP analítico CPU-first):** Ingestión documental (Docling/PyMuPDF + OCR opcional), motor analítico DuckDB/Polars sobre CSV/XLSX/Parquet/SQL, búsqueda híbrida/semántica (`sqlite-vec`/LanceDB), visualizaciones y dashboards declarativos (Vega-Lite/ECharts).
- **P4 (Integración controlada de Evocara):** Implementar puerto `MemoryProvider` en ADA Core + `EvocaraMCPAdapter` (perfil `curated`, 8 tools) + tests E2E Python <-> Node; evaluar publicación npm o consumo desde GitHub Release; planificar wrapper HTTP solo si se requiere multi-host cloud.
- **P5 (Despliegue Cloud y GPU bajo demanda):** Empaquetado Docker/Compose para servidor CPU always-on (Web UI + ADA Core + Evocara sidecar + DuckDB/SQLite con backup S3) + conector de burst GPU para OCR/LLMs pesados.
- **P6 (Posterior):** Maker Studio AI y Creative AI vía servidores MCP externos.

### F. Hoja de Ruta Recomendada (Fases Ordenadas)
El orden sugerido por el usuario es **técnicamente sólido y se ratifica**, con un único ajuste de secuencia justificado por evidencia: **la abstracción del sandbox Linux y la API HTTP/SSE se incorporan al cierre de la Fase 1/inicio de Fase 2**, antes de construir la UI de Developer Studio y Data & Knowledge AI, porque sin backend Linux y sin API HTTP ni Developer Studio ni Data & Knowledge AI podrán ejecutarse en cloud desde navegador.

1. **Fase 1 — Consolidación y Autonomía Confiable de ADA Core (Prioridad inmediata):**
   Cerrar las brechas de cableado, eliminar falsos positivos de finalización, reparar las 4 regresiones, limpiar stack legado 0.2/0.3, conectar G.3/G.4 + J.5 y abstraer `ExecutionSubstrate` (Windows + Linux).
2. **Fase 2 — Developer Studio (CLI + API HTTP/WS + Web UI MVP + VS Code):**
   Exponer `HostController` + `JobRunner` por HTTP/WS, habilitar CLI 0.4 único, buscador web OSS, Git gobernado, streaming y una interfaz web funcional de desarrollo.
3. **Fase 3 — Integración Inicial de Evocara (Contrato `MemoryProvider`):**
   *(Adelantada o en paralelo al inicio de Fase 4)* Conectar Evocara v1.0.0 vía MCP STDIO curado (8 tools) como memoria persistente de ADA antes de poblar conocimiento en Data & Knowledge AI, validando E2E Python <-> Node.
4. **Fase 4 — Data & Knowledge AI (MVP CPU-first):**
   Construir ingestión documental/OCR, analítica tabular/SQL (DuckDB), búsqueda híbrida/semántica y dashboards declarativos (sin convertirlo en constructor de apps).
5. **Fase 5 — Infraestructura Cloud Always-On (CPU) + Burst GPU Bajo Demanda:**
   Contenerización, autenticación, backups S3/Git y perfilado de proveedores OSS remotos/GPU bajo demanda.
6. **Fase 6 — Expansión Posterior:** Maker Studio AI y Creative AI como extensiones MCP desacopladas.

### G. Próximo Paso Concreto Recomendado
- **Tarea técnica inmediata:** **Fase 1.1 — Estabilización de `develop/0.4` y Cierre del Cableado de Gobernanza y Autonomía en ADA Core.**
- **Por qué es necesaria:** Actualmente `develop/0.4` tiene 4 tests rotos, cambios sin commit que introducen una regresión, `shell` bloqueado permanentemente, CLI 0.4 inaccesible, y 3 caminos donde el agente declara éxito sin evidencia verificada. Construir Developer Studio o Data & Knowledge AI sobre esta base propagaría fallos silenciosos.
- **Dependencias:** Ninguna externa (todo dentro de `C:\AI-Agent\worktrees\ada-0.4`).
- **Criterios verificables de terminado (Definition of Done):**
  1. 0 fallos en toda la suite `pytest` unitaria + E2E (incluyendo los 4 tests hoy rotos en `test_durable_recovery_pipeline.py` y `test_runtime_scope_enforcement.py`).
  2. `"shell"` habilitado y gobernado correctamente en `PolicyEngine` (`CODE` pide aprobación; `ASK`/`ARCHITECT` deniegan).
  3. `PlanDrivenOrchestrator -> AgentLoop -> ToolDispatcher -> PolicyEngine` propaga `authorized_scope`, `is_planned_step`, `intent_id`, `plan_id`, `step_id` y persiste `ExecutionAttempt` real vía `HostController.session_store`.
  4. `VerificationEngine` no auto-aprueba specs vacíos y `PlanDrivenOrchestrator` exige `GoalEvaluationResult.status == GoalStatus.FULFILLED` (o dispara replanning/solicitud humana) antes de devolver `success=True`.
  5. `ada` CLI ejecuta la interfaz 0.4 (`HostController`) sin sombreado, y un test E2E integrado sin mocks demuestra el ciclo completo `Objetivo -> Plan -> Ejecución gobernada -> Verificación -> Evaluación de Objetivo -> Finalización`.

---

## 10. Registro de Evidencias y Comandos de Diagnóstico Ejecutados

- **Inspección Git y worktrees (`C:\AI-Agent` y worktrees):**
  - `git -C C:\AI-Agent worktree list`, `status -sb`, `branch -vv`, `tag -l`, `log -n 8 --oneline`
  - `git -C C:\AI-Agent\worktrees\ada-0.4 log -n 40 --oneline`, `diff --stat`, `diff`
- **Inspección de código ADA 0.4:**
  - Lectura directa de `ada/orchestrator.py` (L1–2030), `ada/agent/loop.py`, `ada/core/controller.py`, `ada/core/router.py`, `ada/application.py`, `ada/domain/goal.py`, `ada/evaluation/evaluator.py`, `ada/verification/engine.py`, `ada/tools/dispatcher.py`, `ada/tools/bootstrap.py`, `ada/security/policy_engine.py`, `ada/security/modes.py`, `ada/runtime/process.py`, `ada/tools/execution/sandbox_manager.py`, `ada/sessions/sqlite.py`, `ada/context/engine.py`, `ada/models/{registry,router,anthropic,gemini}.py`, `ada/planning/{planner,policy}.py`, `ada/recovery/{advisor,reconciliation}.py`, `ada/server.py`, `ada/cli.py`, `ada/cli/__init__.py`, `ada/__main__.py`, `vscode-extension/src/extension.ts`, `pyproject.toml`.
- **Ejecución de pruebas ADA 0.4 (read-only con caché en `$env:TEMP`):**
  - `python -m pytest -o cache_dir=$env:TEMP\ada04_pytest_core -q --tb=short <25 módulos núcleo>` → **392 passed, 4 failed, 1 skipped in 28.86s**.
- **Inspección de Evocara (`C:\Evocara`):**
  - `git -C C:\Evocara status -sb`, `remote -v`, `branch -vv`, `tag -l`, `log -n 15 --oneline`, `git ls-remote --tags origin`
  - `npm view evocara versions --json` → `["0.0.0-stage", "0.4.0"]`
  - `gh release view v1.0.0 --repo Blueisazul/Evocara` → Release publicado `2026-12-23T20:37:43Z` con 7 artefactos.
  - `npm audit --omit=dev` y `npm audit` → `found 0 vulnerabilities`.
  - Verificación de integridad post-auditoría (`git status` sin cambios en ADA, `ada-0.4` y Evocara).
