---
title: AB-00
category: beatvx
description: ''
createdAt: 2026-12-22T15:25:00.000Z
updatedAt: 2026-12-22T15:25:00.000Z
---

Ran workspace tree and Git status
Ran system specs, tools, and browsers
Used tool: invoke_subagent
Ran subtitleVx-dev tree and Git state
Ran antigravity config and dependencies check
Analyzed package.json:L1-40
Analyzed tsconfig.json:L1-28
Analyzed manifest.json:L1-17
Analyzed PROJECT_STATUS.md:L1-37
Analyzed KNOWN_ISSUES.md:L1-29
Analyzed ARCHITECTURE.md:L1-50
Analyzed BE-02B_RESULTADO.md:L1-31
Analyzed TEST_REPORT.md:L1-68
Ran inspect SubtitleVx-dev scripts, dist, samples, and git · Exited with code 1
Analyzed pcm-worklet.ts:L1-52
Analyzed pcm16.ts:L1-73
Analyzed pcm-decode.ts:L1-30
Analyzed stream-sched.ts:L1-134
Analyzed messages.ts:L1-252
Analyzed translation-scheduler.ts:L1-220
Analyzed chrome-translator-engine.ts:L1-215
Analyzed run.mjs:L1-18
Analyzed service-worker.ts:L1-450
Analyzed moonshine-e2e-offscreen.ts:L1-350
Analyzed surface-content.ts:L1-297
Analyzed prepare.ts:L1-321
Analyzed build.mjs:L1-297
Analyzed test.mjs:L1-20
Analyzed moonshine-e2e-offscreen.ts:L351-850
Analyzed moonshine-e2e-offscreen.ts:L851-1385
Analyzed popup.ts:L1-200
Analyzed latest.json:L1-176
Analyzed ROADMAP.md:L1-42
Analyzed DECISIONS.md:L1-33
Ran verify WASM hashes, samples, and local binaries
Created audit_report_subtitlevx_dev.md

He completado la auditoría técnica de solo lectura sobre **SubtitleVx-dev**, el entorno de ejecución de Antigravity y el Integrated Browser. No se ha modificado, creado ni eliminado ningún archivo del proyecto ni se ha tocado tu navegador personal.

El informe técnico completo con los 19 apartados, tablas de evidencia, rutas exactas y nivel de certeza está disponible en el artefacto:
**[audit_report_subtitlevx_dev.md](file:///C:/Users/sant1/.gemini/antigravity/brain/9590c9ae-58d7-431c-bbb3-863ae387819f/audit_report_subtitlevx_dev.md)**

---

### Conclusión y respuestas directas (Sección 11)

1. **¿Puedes desarrollar SubtitleVx-dev de principio a fin?**
   **Sí**, desde análisis, refactorización, build, pruebas unitarias/integración y mejora de audio/ASR/traducción hasta auditoría de release, **usando Playwright + Chrome 159 / Chromium aislado** (ya instalados en tu equipo) en lugar del Integrated Browser, y con intervención puntual solo si el gesto `activeTab` o el aprovisionamiento inicial de `Chrome Translator API` lo exigen.

2. **¿Puedes utilizar el Integrated Browser para cargar y probar extensiones MV3?**
   **No.** Comprobado empíricamente: el Integrated Browser (`webview_browser`, Chromium 152 / `Antigravity/2.37.0`) bloquea `chrome://extensions` con `ERR_DISALLOWED_URL: Disallowed URL scheme "chrome:"`, no admite `--load-extension`, deshabilita `page.evaluate` y no expone Service Workers, Offscreen Documents ni DevTools.

3. **¿Puedes capturar audio real de pestañas?**
   **En el Integrated Browser: no.**
   **En Chrome 159 / Chromium aislado vía Playwright: condicionado.** El pipeline de captura (`tabCapture.getMediaStreamId` + `getUserMedia`) está implementado, pero en BE-02 Chromium lo bloqueó porque abrir el popup por URL no concede `activeTab`. Podemos: (a) probar todo el pipeline de audio→Worklet→PCM→Moonshine→Traducción de forma **100% autónoma** usando el stage `buffer` con WAV reales en `127.0.0.1`; y (b) probar `tabCapture` real verificando si los flags de testing de Chromium (`--allowlisted-extension-id`) desbloquean el permiso o con un clic puntual en la ventana aislada de Chrome.

4. **¿Puedes inspeccionar service workers y documentos offscreen?**
   **No** en el Integrated Browser; **sí de forma autónoma** mediante Playwright + Chrome DevTools Protocol (CDP) contra un perfil temporal de Chromium/Chrome 159 (`context.serviceWorkers()`, `chrome.runtime.getContexts`, `Target.attachToTarget`).

5. **¿Puedes depurar errores de consola?**
   En el Integrated Browser solo se ve un resumen de errores en el HUD (sin `console.log`). En Playwright + CDP tenemos **acceso completo** a todos los logs (`debug`, `log`, `warn`, `error`), excepciones no capturadas, peticiones de red y métricas de memoria de SW, Offscreen, Popup y pestaña.

6. **¿Qué herramientas necesitas instalar?**
   **Ninguna obligatoria para comenzar.** Ya tienes instalados Node `v24.22.2`, npm `11.19.1`, Python `3.13.3`, Git `2.49.0`, TypeScript `5.9.3` local, Playwright `1.57.0`, caché de Chromium + `ffmpeg` en `%LOCALAPPDATA%\ms-playwright`, y Google Chrome Estable `159.0.8154.110`. Solo hace falta copiar el binario `moonshine.wasm` (`dynamic0`, SHA-256 verificado) que ya existe en [`references/SubtitleVx-functional/vendor/moonshine-dynamic0/`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/references/SubtitleVx-functional/vendor/moonshine-dynamic0) hacia [`vendor/moonshine-dynamic0/`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/vendor/moonshine-dynamic0), y añadir fixtures de audio hablado en [`samples/`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/samples). *(Opcional solo si los flags de Chromium no desbloquean `tabCapture`: `pywinauto` o `AutoHotkey` para el clic de toolbar).*

7. **¿Qué permisos necesitas?**
   - Tu autorización para modificar archivos dentro de [`SubtitleVx-dev/`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev) (manteniendo [`SubtitleVx/`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx) intacto).
   - Autorización para sanear/inicializar Git en `SubtitleVx-dev/`.
   - Permiso para ejecutar comandos `node` / `npm` / `git` en terminal (lanzando siempre navegadores con perfiles temporales aislados).

8. **¿Qué debe configurar el usuario una sola vez?**
   1. Liberar memoria RAM antes de sesiones de prueba (en el momento de la auditoría solo había **1.30 GB libres de 15.73 GB**).
   2. Aprobar la política de ejecución de terminal en Antigravity para el workspace.
   3. Si se mantiene `Chrome Translator API`, realizar una única vez la preparación del par EN→ES dentro del perfil dedicado de pruebas (o confirmar si quieres priorizar un motor MT local independiente).

9. **¿Qué limitaciones impedirían la autonomía total?**
   - Restricción de arquitectura del Integrated Browser (no admite extensiones MV3).
   - Requisito de gesto humano de Chromium para `activeTab`/`tabCapture` (si los flags de testing no lo conceden en Chrome 159 sin alterar `manifest.json`).
   - Provisión gestual única del pack de idioma de `Chrome Translator API`.
   - RAM física total de 15.73 GB (limita correr simultáneamente modelos ASR + MT grandes).

10. **¿Cuál es la configuración más adecuada para comenzar?**
    - **Codebase aislado:** `SubtitleVx-dev/` con `.git` saneado y `moonshine.wasm` (`dynamic0`) restaurado.
    - **Entorno de pruebas MV3:** Playwright `1.57.0` + Chrome `159.0.8154.110` (`channel: "chrome"`) / Chromium en perfil temporal dedicado (`userDataDir` aislado) + inspección CDP de Service Worker y Offscreen.
    - **Banco reproducible:** Servidor HTTP local en `127.0.0.1` con clips WAV de voz inglesa (dominio público) + transcripción gold (WER) + referencia EN→ES.

---

### Plan de preparación por etapas (ordenado por dependencias)

1. **Etapa 0 (Usuario):** Revisar y aprobar el informe, liberar RAM (>4 GB libres) y confirmar si deseas usar `Chrome Translator API` o evaluar también un motor MT local desde el inicio.
2. **Etapa 1 (Agente — Higiene y artefacto MV3):** Sanear `.git` en `SubtitleVx-dev/`, copiar `moonshine.wasm` (`dynamic0`, SHA-256 verificado) a `vendor/moonshine-dynamic0/`, ejecutar `npm run build`, `npm run verify` y `npm test` (15 suites) como línea base.
3. **Etapa 2 (Agente — Harness Playwright + CDP aislado):** Construir el runner aislado sobre Chrome 159 / Chromium que inspeccione Service Worker + Offscreen (consola, errores, memoria) y verificar empíricamente el desbloqueo de `tabCapture` sin tocar `manifest.json`.
4. **Etapa 3 (Agente — Fixtures de voz y métricas):** Poblar `samples/` con audios hablados en inglés reproducibles + referencias EN/ES y establecer la línea base real de captura de audio, WER y traducción EN→ES antes de tocar la lógica de producto.

Quedo a la espera de tu revisión y aprobación para iniciar la **Etapa 1**.

---

# INFORME TÉCNICO DE AUDITORÍA INICIAL — SUBTITLEVX-DEV Y ENTORNO ANTIGRAVITY

> [!IMPORTANT]
> **Modo de ejecución:** Auditoría estrictamente de solo lectura. No se modificó, creó ni eliminó ningún archivo del proyecto, no se instalaron dependencias, no se ejecutaron builds/commits/push y no se alteró el navegador personal ni sus perfiles. Todas las afirmaciones están respaldadas por comprobaciones empíricas ejecutadas el 2026-12-22.

---

## 1. Resumen ejecutivo

- **Estado de `SubtitleVx-dev`:** Existe como copia de desarrollo aislada en [`C:\Users\sant1\Downloads\bk\SubtitleVx\SubtitleVx-dev`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev), con arquitectura MV3 funcional a nivel de código y 159 assertions unitarias/simuladas previamente aprobadas ([`TEST_REPORT.md`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/TEST_REPORT.md#L1-L25)). Sin embargo, **la captura real de audio (`tabCapture`), el pipeline PCM/Worklet en navegador real, la inferencia real de Moonshine en MV3 y la calidad de traducción EN→ES siguen sin validación E2E en `SubtitleVx-dev`**.
- **Hallazgo crítico de artefacto (`moonshine.wasm`):** El `dist/` actual contiene el binario **stock** de `@moonshine-ai/moonshine-wasm` (SHA-256 `d0e783f6...`) y **no** el overlay `dynamic0` compatible con CSP de MV3 (SHA-256 `5975a22e...`), porque falta [`vendor/moonshine-dynamic0/moonshine.wasm`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/vendor/moonshine-dynamic0) en la copia de dev (aunque el archivo exacto con SHA-256 válido sí existe en [`references/SubtitleVx-functional/vendor/moonshine-dynamic0/moonshine.wasm`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/references/SubtitleVx-functional/vendor/moonshine-dynamic0)).
- **Hallazgo crítico de Git:** [`SubtitleVx-dev/.git`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/.git) está incompleto/corrupto (sin `HEAD`). Los comandos `git` dentro de `SubtitleVx-dev` escalan al `.git` vacío del directorio padre [`C:\Users\sant1\Downloads\bk\SubtitleVx`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx) (`No commits yet on master`).
- **Hallazgo crítico del Integrated Browser de Antigravity:** Comprobado empíricamente que el navegador integrado (`webview_browser`, Chromium 152 / `Antigravity/2.37.0`) **NO sirve para cargar, probar ni depurar extensiones Chrome MV3**: bloquea `chrome://extensions` (`ERR_DISALLOWED_URL`), no admite `--load-extension`, deshabilita `page.evaluate` y no expone DevTools, Service Workers ni Offscreen Documents.
- **Solución ya disponible en el entorno local:** El equipo ya dispone de **Playwright 1.57.0** instalado en `SubtitleVx-dev/node_modules`, caché local de Chromium (`chromium-1200`, `1234`, `1254`), **Google Chrome Estable 159.0.8154.110** y el arnés aislado [`tools/be02/run.mjs`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/tools/be02/run.mjs). Con Playwright + CDP sobre un perfil temporal aislado, el agente puede cargar `dist/`, inspeccionar Service Worker, Offscreen, consola, red y memoria sin tocar tu navegador personal. El único bloqueo técnico abierto para `tabCapture` 100% desatendido es el gesto de usuario requerido por `activeTab` en Chromium.

---

## 2. Estado real de SubtitleVx-dev

### 2.1. Identificación y estructura del directorio de trabajo
- **Ruta del workspace activo:** `C:\Users\sant1\Downloads\bk\SubtitleVx`
- **Ruta absoluta de SubtitleVx-dev:** `C:\Users\sant1\Downloads\bk\SubtitleVx\SubtitleVx-dev`
- **Proyecto original preservado:** `C:\Users\sant1\Downloads\bk\SubtitleVx\SubtitleVx` (rama `experiment/stt-whisper-poc`, `HEAD` `9cadff8`, con cambios locales staged/unstaged intactos).

**Estructura principal de `SubtitleVx-dev/`:**
- `src/` — Código fuente TypeScript/HTML/CSS de la extensión MV3 y páginas de laboratorio.
  - `src/manifest.json` — Manifest MV3.
  - `src/service-worker.ts` (749 líneas) — Coordinador de sesiones, lifecycle Offscreen, `tabCapture`, inyección de overlay.
  - `src/moonshine-e2e-offscreen.ts` (1385 líneas) — Documento Offscreen monolítico: `getUserMedia`, loopback, AudioContext 16 kHz, AudioWorklet, Moonshine WASM, scheduler y engine de traducción.
  - `src/audio/` — `pcm-worklet.ts`, `pcm16.ts`, `pcm-decode.ts`, `stream-sched.ts`.
  - `src/shared/` — `messages.ts`, `translation-scheduler.ts`, `translation-ux.ts`, `translation-recheck.ts`, `audio-protocol.ts`, `types.ts`.
  - `src/translation/` — `chrome-translator-engine.ts`.
  - `src/surface/` — `surface-content.ts` (overlay Shadow DOM cerrado).
  - `src/popup.ts` (797 líneas), `popup.html`, `popup.css`, `prepare.ts` (321 líneas), `prepare.html`, `prepare.css`.
  - Páginas de laboratorio en `src/`: `*-test.html` / `*-test.ts` (excluidas del `dist/` de producto).
- `dist/` — Artefacto unpacked compilado (con `manifest.json`, JS compilado y `vendor/moonshine/` stock).
- `scripts/` — Build (`build.mjs`), verificación (`verify-dist.mjs`), 15 suites de prueba (`test.mjs`), CI (`ci.mjs`), auditoría de release (`release-audit.mjs`), harnesses STT (`stt-headed.mjs`, `stt-headless.mjs`, `stt-matrix.mjs`).
- `tools/` — `be02/run.mjs` (arnés Playwright/Chromium aislado), `typescript/` (copia offline TS 5.9.3), `empty-types/`.
- `vendor/moonshine-dynamic0/` — Contiene `moonshine.mjs`, `NOTICE`, licencias MIT, pero **falta `moonshine.wasm`**.
- `samples/` — **Vacío** (0 archivos de audio presentes).
- `references/` — Copias de referencia (`SubtitleVx-functional`, `SubtitleVxLab-evidence`, `InterpreterLab-reference`).
- `server/` — `echo_server.py` (legado PoC-0).
- `.venv/`, `forensics/`, `node_modules/` — Carpetas heredadas presentes en la copia ([`KNOWN_ISSUES.md`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/KNOWN_ISSUES.md#L3)).

### 2.2. Estado de Git
| Ubicación | Estado observado | Evidencia / Método | Certeza |
|---|---|---|---|
| `C:\Users\sant1\Downloads\bk\SubtitleVx` (raíz) | Repo inicializado sin commits (`master`), `SubtitleVx/` y `SubtitleVx-dev/` untracked | `git status -sb`, `git log` | Alta |
| `SubtitleVx-dev/.git` | **Corrupto/incompleto**: faltan `HEAD`, `config`, `index`; `git --git-dir=SubtitleVx-dev\.git status` falla (`fatal: not a git repository`) | `Get-ChildItem`, `git --git-dir` | Alta |
| `SubtitleVx/` (original) | Válido, rama `experiment/stt-whisper-poc`, `HEAD 9cadff8`, múltiples archivos modificados/staged/untracked | `git -C SubtitleVx status -sb` | Alta |

**Acción recomendada:** Inicializar o sanear un repositorio Git limpio exclusivamente para `SubtitleVx-dev` (previa aprobación) antes de empezar cambios de código, para tener trazabilidad real y rollback seguro.

### 2.3. Lenguajes, configuración TypeScript y Manifest MV3
- **Lenguajes:** TypeScript (strict, ES2020), JavaScript ESM (`.mjs` en scripts y tooling), HTML/CSS puro sin frameworks (sin React/Vue/bundler).
- **TypeScript ([`tsconfig.json`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/tsconfig.json)):** `target: ES2020`, `module: ES2020`, `strict: true`, `outDir: dist`, `rootDir: src`, `typeRoots: ["./tools/empty-types"]`. Excluye 3 tests de laboratorio que importan `@huggingface/transformers`.
- **Scripts clásicos vs. ESM:** `service-worker.js`, `popup.js`, `prepare.js`, `surface-content.js` y `pcm16.js` se compilan como **scripts clásicos** sin `import`/`export` (verificado por `assertClassic()` en [`scripts/build.mjs`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/scripts/build.mjs#L267-L278)). `moonshine-e2e-offscreen.js` es módulo ESM y reescribe bare specifiers a `./vendor/moonshine/index.js`.
- **Chrome Manifest V3 ([`src/manifest.json`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/src/manifest.json)):**
  - `manifest_version: 3`, `version: "1.0.0"`, `background.service_worker: "service-worker.js"` (clásico).
  - `permissions: ["tabCapture", "offscreen", "activeTab", "scripting"]`. Sin `host_permissions` en producto (`build:lab` inyecta `127.0.0.1` opcionalmente).
  - `content_security_policy.extension_pages: "script-src 'self' 'wasm-unsafe-eval'; object-src 'none'; base-uri 'none';"`.

---

## 3. Arquitectura identificada

```mermaid
flowchart LR
  Popup["popup.html / popup.ts"] -->|"chrome.runtime.sendMessage (e2e-start/stop/destroy, get-status)"| SW["service-worker.ts (MV3 SW)"]
  Prepare["prepare.html / prepare.ts"] -->|"Translator.create() + tr-recheck"| Off["moonshine-e2e-offscreen.ts"]
  SW -->|"chrome.tabCapture.getMediaStreamId + chrome.offscreen.createDocument"| Off
  SW -->|"chrome.scripting.executeScript"| Overlay["surface/surface-content.ts (Shadow DOM)"]
  Off -->|"getUserMedia(chromeMediaSource:tab)"| Loopback["lbCtx (AudioContext loopback)"]
  Off -->|"AudioContext(16kHz)"| Worklet["audio/pcm-worklet.ts (svx-pcm-capture)"]
  Worklet -->|"Float32 mono frames"| Batcher["audio/pcm16.ts (PcmBatcher 1600 samples / 100ms)"]
  Batcher -->|"pcm16BytesToFloat32"| ASR["Moonshine WASM (TinyStreaming)"]
  ASR -->|"SttEvent v1"| Sched["shared/translation-scheduler.ts (latest-wins / frozen)"]
  Sched -->|"TranslationRequest"| MT["translation/chrome-translator-engine.ts (globalThis.Translator)"]
  MT -->|"TranslationEvent v1"| SW
  SW -->|"surface-push / surface-source-push"| Overlay
  Off -->|"tr-latest / tr-stats / e2e-status"| Popup
```

**Contratos de comunicación ([`src/shared/messages.ts`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/src/shared/messages.ts)):**
- `SttEvent` v1 (`sessionId`, `seq`, `tSendMs`, `tWallMs`, `audioMsFed`, `kind: started|updated|changed|completed`, `id` opaco string, `text <= 200` chars) con validador runtime `validateSttEvent`.
- `TranslationEvent` v1 (`sessionId`, `sourceSeq`, `sourceId`, `sourceText`, `targetLanguage`, `translatedText <= 512` chars, `status: updated|completed|error`) con `validateTranslationEvent`.
- Mensajes de control (`target: "service-worker" | "e2e-offscreen" | "e2e-control" | "tr-control" | "surface"`).

---

## 4. Funcionalidades implementadas (Evaluación funcional)

| # | Funcionalidad | Clasificación | Evidencia y detalle técnico |
|---|---|---|---|
| 1 | Captura de audio mediante `tabCapture` | **Implementada pero no comprobada** | [`service-worker.ts:195`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/src/service-worker.ts#L195) invoca `chrome.tabCapture.getMediaStreamId({targetTabId})`. En BE-02 (Playwright) quedó `BLOCKED` por falta de gesto `activeTab` ([`latest.json:46`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/tools/be02/results/latest.json#L46)). |
| 2 | Obtención del stream de audio (`getUserMedia`) | **Implementada pero no comprobada** | [`moonshine-e2e-offscreen.ts:395-456`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/src/moonshine-e2e-offscreen.ts#L395-L456) con `chromeMediaSource: "tab"`, timeout 15 s y loopback `lbCtx`. No ejecutado con stream real en dev. |
| 3 | Comunicación SW ↔ Offscreen Document | **Implementada y comprobada** | Validado en mocks (`sw-session-test.mjs`, 56 checks) y en Chromium real (BE-02 stage `tr-only`: creación de 1 Offscreen en START y cierre a 0 en STOP, [`latest.json:21-30`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/tools/be02/results/latest.json#L21-L30)). |
| 4 | Procesamiento PCM (`AudioWorklet` + `PcmBatcher`) | **Parcialmente implementada / Comprobada solo en Node** | [`pcm-worklet.ts`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/src/audio/pcm-worklet.ts) y [`pcm16.ts`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/src/audio/pcm16.ts) (28 checks Node). **Ojo:** el pipeline convierte Float32 → Int16 (`PcmBatcher`) y luego vuelve a decodificar Int16 → Float32 (`pcm16BytesToFloat32`) antes de alimentar Moonshine ([`moonshine-e2e-offscreen.ts:627`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/src/moonshine-e2e-offscreen.ts#L627)), añadiendo cuantización innecesaria. No probado en navegador real. |
| 5 | Conversión de frecuencia de muestreo (resampling) | **Parcialmente implementada / Necesita investigación** | En captura real confía implícitamente en `new AudioContext({ sampleRate: 16000 })` ([`moonshine-e2e-offscreen.ts:482`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/src/moonshine-e2e-offscreen.ts#L482)). No hay resampler explícito si el navegador ignora `16000` o si `pcm.workletRate !== 16000` (solo en `startBufferSource` usa `OfflineAudioContext`). Además, `stream.addAudio(f32, 16000)` hardcodea `16000` aunque `workletRate` difiera. |
| 6 | Reconocimiento de voz streaming (Moonshine WASM) | **Presenta errores potenciales / No comprobada en dev** | [`moonshine-e2e-offscreen.ts:795-836`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/src/moonshine-e2e-offscreen.ts#L795-L836) usa `ModelArch.TinyStreaming`. **Riesgo crítico:** `dist/` lleva el WASM stock (no `dynamic0`), que puede fallar bajo CSP MV3. Tampoco hay medición WER/CER actual. |
| 7 | Gestión de resultados parciales y finales | **Implementada y comprobada (simulado)** | Callbacks `onLineStarted/Updated/TextChanged/Completed` + scheduler `latest-wins`/`FROZEN`/`anti-stale` ([`translation-scheduler.ts`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/src/shared/translation-scheduler.ts), 38 checks). No comprobada con voz real en dev. |
| 8 | Segmentación de frases | **Parcialmente implementada / Necesita investigación** | Delegada por completo a los eventos `line` de Moonshine (`TinyStreaming`) con truncado duro a 200 caracteres ([`moonshine-e2e-offscreen.ts:818`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/src/moonshine-e2e-offscreen.ts#L818)). Sin estabilizador de prefijo, sin VAD configurable ni reconstrucción de puntuación/oraciones para mejorar coherencia EN→ES. |
| 9 | Traducción EN→ES | **Implementada (simulado) / Calidad sin validar** | Depende únicamente de `ChromeTranslatorEngine` (`globalThis.Translator`, [`chrome-translator-engine.ts`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/src/translation/chrome-translator-engine.ts)). Traduce frase a frase aislada (sin contexto de ventana previa) y trunca fuente a 200 chars. Sin alternativa local (Bergamot/OPUS-MT) integrada aún. |
| 10 | Presentación de subtítulos (Popup + Overlay) | **Implementada (simulado) / Overlay bloqueado sin `activeTab`** | Shadow DOM cerrado en [`surface-content.ts`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/src/surface/surface-content.ts) con fallback a texto EN en frío. En BE-02 falló la inyección por falta de gesto `activeTab`. |
| 11 | Gestión START/STOP | **Implementada y comprobada (parcial real)** | Serializada en SW y Offscreen (`lifecycleChain`, `stopIntent`, `pendingStop`). Validada en Node (56 checks) y en Chromium real para `tr-only`, pendiente para captura real + inferencia. |
| 12 | Aislamiento de sesiones | **Implementada y comprobada (simulado)** | `sessionId`, `trEpoch`, documento Offscreen fresco por sesión, filtros por `sessionId` en popup y overlay. Pendiente validar sesiones consecutivas tras inferencia real. |
| 13 | Liberación de recursos | **Implementada pero no comprobada con audio real** | `cleanup(true)` cierra `workletNode`, `pcmCtx`, `lbCtx`, detiene tracks y destruye `trEngine`/`stream`/`tr` ([`moonshine-e2e-offscreen.ts:907-946`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/src/moonshine-e2e-offscreen.ts#L907-L946)). Incluye gracia fija de 1500 ms. No verificado contra fugas de memoria WASM en navegador real. |
| 14 | Gestión de errores y recuperación | **Implementada (parcial real)** | Timeouts acotados en gUM (15 s) y Translator (5/15/10 s), recuperación de documento huérfano (`recoverOrphanDocument`), `track.onended` auto-stop. `track.onended` no probado en Chrome real. |

---

## 5. Problemas y riesgos detectados

1. **[CRÍTICO] `moonshine.wasm` en `dist/` es stock y no `dynamic0`:**
   - **Evidencia:** SHA-256 de `dist/vendor/moonshine/moonshine.wasm` = `d0e783f6...`; esperado por [`scripts/build.mjs:82`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/scripts/build.mjs#L82) = `5975a22e...`. El archivo bueno está en `references/SubtitleVx-functional/vendor/moonshine-dynamic0/moonshine.wasm`.
   - **Riesgo:** Bloqueo por CSP en MV3 al instanciar WASM.
2. **[CRÍTICO] Causas probables de imprecisión de audio y traducción EN→ES:**
   - **Audio:** (a) Falta verificación/resampling cuando `pcmCtx.sampleRate !== 16000`; (b) doble conversión Float32→PCM16→Float32; (c) `stream.transcribe()` síncrono dentro de `onFrame` en el hilo principal del Offscreen ([`moonshine-e2e-offscreen.ts:641`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/src/moonshine-e2e-offscreen.ts#L641)) puede generar backlog/pérdida de frames en audio continuo; (d) `ModelArch.TinyStreaming` prioriza ligereza sobre precisión ASR.
   - **Traducción:** (a) Traducción de fragmentos parciales/cortados de máximo 200 caracteres sin contexto de oración anterior; (b) dependencia exclusiva de `Chrome Translator API` (disponibilidad sujeta a perfil/descarga del modelo en Chrome y comportamiento opaco); (c) ausencia de re-segmentación semántica antes de traducir.
3. **[ALTO] Repositorio Git de `SubtitleVx-dev` roto (`HEAD` ausente):** Impide `git diff`/`git status` fiable dentro de `SubtitleVx-dev`.
4. **[ALTO] Memoria RAM libre muy baja (1.30 GB de 15.73 GB):** Riesgo de OOM o throttling de Chrome/WASM al correr pruebas con modelos ASR + MT.
5. **[MEDIO] Acoplamiento monolítico en `src/moonshine-e2e-offscreen.ts` (1385 líneas):** Mezcla captura, PCM, Moonshine, traducción, telemetría y etapas de laboratorio.
6. **[MEDIO] Carpeta `samples/` vacía:** No hay fixtures de voz inglesa con transcripción y traducción de referencia en `SubtitleVx-dev/samples/`.

---

## 6. Estado de las dependencias

Archivo analizado: [`SubtitleVx-dev/package.json`](file:///c:/Users/sant1/Downloads/bk/SubtitleVx/SubtitleVx-dev/package.json) y `SubtitleVx-dev/node_modules/`.

| Dependencia | Tipo | Declarada | Estado en `node_modules` | Observación |
|---|---|---|---|---|
| `@moonshine-ai/moonshine-wasm` | `dependencies` | `0.1.5` | **Instalada** | Stock instalado; falta copiar overlay `dynamic0/moonshine.wasm` a `vendor/moonshine-dynamic0/`. |
| `typescript` | `devDependencies` | `^5.6.3` | **Instalada** (`node_modules/.bin/tsc` + `tools/typescript/` 5.9.3) | `build.mjs` invoca `tools/typescript/bin/tsc`. |
| `playwright` | `devDependencies` | `1.57.0` | **Instalada** (`node_modules/.bin/playwright`) | Binarios Chromium ya cacheados en `%LOCALAPPDATA%\ms-playwright`. |
| `@huggingface/transformers` | `devDependencies` | `4.3.1` | **Instalada** (`@huggingface`, `onnxruntime-web`, `onnxruntime-node`) | Solo usada en páginas lab excluidas de `dist/`. |
| `ffmpeg` | Sistema / testing | No declarada | **No en PATH**, pero **presente en caché Playwright** (`ffmpeg-1011`, `ffmpeg-1013`) | Útil para generar/normalizar fixtures WAV 16 kHz. |

---

## 7. Estado del entorno Antigravity

### 7.1. Sistema operativo, hardware y herramientas
Comprobado mediante PowerShell CIM/Get-Command:
- **SO:** Microsoft Windows 11 Home Single Language, Versión `10.0.26300` (Build 26300), 64 bits.
- **CPU:** Intel Core i9-14900HX (24 núcleos físicos / 32 hilos lógicos).
- **RAM:** 15.73 GB totales | **1.30 GB libres** al momento de la auditoría.
- **Disco `C:`:** 951.65 GB totales | 310.74 GB libres.
- **Herramientas instaladas:**
  - `node` v24.22.2 (`C:\Program Files\nodejs\node.exe`)
  - `npm` 11.19.1 / `npx` 11.19.1
  - `python` 3.13.3 (`C:\Python313\python.exe`), `py` 3.13.3, `pip` 25.0.1
  - `git` 2.49.0.windows.1
  - `code` (VS Code) 1.151.0
  - `Google Chrome` **159.0.8154.110** (`C:\Program Files\Google\Chrome\Application\chrome.exe`)
  - `Microsoft Edge` **159.0.4402.55**
  - Caché Playwright (`%LOCALAPPDATA%\ms-playwright`): `chromium-1200`, `chromium-1234`, `chromium-1254`, `chromium_headless_shell-*`, `ffmpeg-1011`, `ffmpeg-1013`.
- **Herramientas ausentes en PATH:** `pnpm`, `yarn`, `ffmpeg` (en PATH global), `tsc` (global), `playwright` (global), `gcc`/`g++`/`cl`, `rustc`/`cargo`, `docker`, `agy`, `AutoHotkey`.

### 7.2. Permisos reales del agente y configuración de Antigravity
| Capacidad | Estado real | Detalle / Evidencia |
|---|---|---|
| Leer archivos del workspace y sistema | **Disponible** | Comprobado con `read_file` y PowerShell. |
| Crear y modificar archivos en workspace | **Disponible (en pausa por regla de auditoría)** | Herramientas `write_file` / `edit_file` presentes. |
| Ejecutar terminal PowerShell y scripts Node/Python | **Disponible** | Comprobado con `run_command`; cada comando corre en sesión nueva. |
| Instalar dependencias (`npm`/`pip`) | **Condicionada a autorización** | Técnicamente posible vía terminal, sujeto a tu aprobación. |
| Acceso a Internet y documentación | **Disponible** | Comprobado (`search_web` disponible; navegador alcanzó `https://example.com` HTTP 200). |
| Iniciar servidores locales y acceder a `localhost` | **Disponible** | Node `http.createServer` en `127.0.0.1` + `IsDaemon` en `run_command`. |
| Lanzar navegadores aislados vía Playwright/Chrome CLI | **Disponible** | `run_command` puede ejecutar `node` con `playwright` y perfil temporal en disco sin tocar perfil personal. |
| Controlar aplicaciones gráficas / escritorio (clics OS en toolbar) | **No disponible de serie** | No hay herramienta nativa de GUI/OS automation activa en este agente (ni AutoHotkey en sistema). |
| Configuración de Antigravity (`C:\Users\sant1\.gemini\antigravity`) | **Solo lectura por política** | Existe carpeta `mcp\chrome_devtools` (sin inspeccionar secretos). Política de aprobaciones de terminal, modo agente y orígenes del Integrated Browser se gestionan desde la UI de Antigravity por el usuario. |

---

## 8. Capacidades reales del Integrated Browser

Comprobación empírica ejecutada mediante el subagente `browser` (`webview_browser`) y contrastada con `BROWSER_HOST_FACTS`:

- **Motor y versión:** Chromium **152.0.7977.167** embebido en host `Antigravity/2.37.0` (Windows x64, `sec-ch-ua: "Chromium";v="152"`).
- **Aislamiento de perfil:** **NO es un perfil aislado de pruebas por ejecución**; comparte la sesión del navegador integrado con las pestañas del usuario, mientras el script del agente corre en un Web Worker aislado sin acceso a `window`, `document`, `cookies` ni `localStorage`.
- **Pestañas múltiples:** **Sí** (verificado: `pagesBefore: 1 → pagesDuring: 2 → pagesAfter: 1`).
- **Apps web locales / `localhost`:** **Permitido por esquema** (`http://127.0.0.1` / `localhost`), sujeto a aprobación de origen por el usuario.
- **Evaluación JS en página (`page.evaluate`):** **NO soportada / deshabilitada** por diseño de seguridad de `webview_browser`.
- **Inspección de red:** **Solo lectura** (`page.networkRequests()`), verificada sobre `https://example.com/` (HTTP 200, headers y status). Sin `page.route()`.
- **Consola JS:** **Solo resumen de errores en HUD**; no existe stream completo de `console.log`/`debug`/`warn`.
- **DevTools / Service Workers / Offscreen / Storage / Memoria:** **NO disponibles**.

---

## 9. Compatibilidad con Chrome Manifest V3 (Matriz A/B/C/D)

| Capacidad | A. Motor Chromium | B. Integrated Browser (`webview_browser`) | C. Accesible al agente en Integrated Browser | D. Requiere Chrome/Chromium externo (Playwright + CDP) |
|---|---|---|---|---|
| Abrir `chrome://extensions` / Developer Mode / Load unpacked | Sí | **Bloqueado** (`ERR_DISALLOWED_URL: Disallowed URL scheme "chrome:"`) | **No** | **Sí** (`--load-extension=dist` en perfil temporal) |
| Ejecutar extensiones MV3 y registrar Service Worker | Sí | No configurable/cargable | **No** | **Sí** (`context.serviceWorkers()`) |
| Documentos Offscreen (`chrome.offscreen`) | Sí | No accesible sin extensión | **No** | **Sí** (`chrome.runtime.getContexts`) |
| `chrome.runtime`, `chrome.tabCapture`, `chrome.scripting`, `chrome.storage` | Sí | No accesibles desde páginas web | **No** | **Sí** (dentro de la extensión cargada en Playwright) |
| AudioWorklet y WebAssembly | Sí | Sí (en motor Chromium 152, no sondeable vía `evaluate`) | No inspeccionable por JS | **Sí** (inspeccionable vía CDP/Playwright) |
| Chrome Translator API (`globalThis.Translator`) | Solo Chrome estable/Canary con componente descargado | No comprobable (y suele requerir Chrome oficial, no Chromium puro) | **No** | **Sí** (Chrome 159 oficial en `channel: "chrome"` con perfil temporal dedicado) |
| Inspección de SW, Offscreen, Consola completa, Heap/Memoria | Sí (vía DevTools/CDP) | **No** | **No** | **Sí** (Playwright + `newCDPSession`) |

---

## 10. Capacidad real de captura y depuración de audio

### 10.1. En el Integrated Browser de Antigravity
- **Captura real de pestañas vía extensión (`chrome.tabCapture`):** **Imposible**, porque no puede cargar la extensión MV3.
- **Depuración de `MediaStream`, `AudioContext`, `AudioWorklet`, permisos de audio/micrófono:** **No inspeccionable**, al estar bloqueado `page.evaluate` y DevTools.

### 10.2. En Chromium/Chrome aislado controlado por el agente vía Playwright (ya instalado)
- **Reproducción de audio local sin restricciones de autoplay:** **Sí**, usando flags `--autoplay-policy=no-user-gesture-required` en servidor HTTP `127.0.0.1` local.
- **Inspección de `AudioContext`, `AudioWorklet`, `MediaStream`, consola SW/Offscreen, red y memoria:** **Sí**, mediante Playwright (`sw.evaluate`, CDP `Target.attachToTarget` sobre el Offscreen Document, `Runtime.consoleAPICalled`, `HeapProfiler`).
- **Captura real mediante `chrome.tabCapture.getMediaStreamId`:**
  - **Restricción comprobada en BE-02:** Abrir `popup.html` por URL no otorga `activeTab`, provocando `Extension has not been invoked for the current page`.
  - **Vías técnicas para pruebas autónomas (pendientes de verificación empírica tras aprobación):**
    1. **Modo `buffer` (ya implementado en `moonshine-e2e-offscreen.ts`):** Inyecta archivos WAV/OGG reales de voz inglesa desde `127.0.0.1` directamente a `AudioContext → MediaStreamDestination → AudioWorklet → PCM16 → Moonshine → Translator → Overlay`. Valida el 95% del pipeline (incluyendo WER y calidad EN→ES) **100% autónomo**.
    2. **Captura real `tabCapture` en Chromium/Chrome aislado:** Requiere probar si los flags de testing de Chromium (`--allowlisted-extension-id=<id>` + `--auto-accept-this-tab-capture` / política de testing en perfil temporal) o un atajo de teclado/clic real en ventana headed desbloquean `activeTab` sin modificar `manifest.json`. **Nota honesta:** No ha sido probado empíricamente todavía; debe verificarse en el paso 1 de preparación.

---

## 11. Herramientas que faltan

- **Imprescindibles (0 instalaciones externas obligatorias para empezar):**
  - El binario `vendor/moonshine-dynamic0/moonshine.wasm` falta en `SubtitleVx-dev/vendor/moonshine-dynamic0/`, pero **ya está en disco** en `references/SubtitleVx-functional/vendor/moonshine-dynamic0/moonshine.wasm` (solo copiar tras aprobación).
  - **Fixtures de audio hablado en inglés** con transcripción de referencia (WER) y traducción de referencia EN→ES en `SubtitleVx-dev/samples/` (actualmente vacía).
- **Recomendables (no instaladas):**
  - `ffmpeg` en PATH (o reutilizar `ffmpeg-1013` de `%LOCALAPPDATA%\ms-playwright` para normalizar WAV 16 kHz / 48 kHz).
  - Script/harness CDP dedicado para adjuntarse automáticamente al **Offscreen Document** y capturar logs, errores y uso de memoria WASM/JS.
  - Opcional para gesto de toolbar 100% automático en Windows: `pywinauto` o `AutoHotkey` (solo si el flag de testing de Chromium no basta para `tabCapture` desatendido).

---

## 12. Permisos que deben habilitarse

1. **Autorización explícita del usuario para pasar de auditoría a ejecución:**
   - Permiso para modificar archivos dentro de `SubtitleVx-dev/` (manteniendo `SubtitleVx/` intacto).
   - Permiso para sanear/inicializar Git en `SubtitleVx-dev/`.
   - Permiso para ejecutar scripts de build (`npm run build`), tests (`npm test`) y arneses Playwright con perfil temporal aislado.
2. **En Antigravity (configuración de usuario):**
   - Permitir ejecución de comandos de terminal (auto-run o aprobación ágil para `node`, `npm`, `git` dentro del workspace).
   - No es necesario habilitar orígenes en el Integrated Browser para MV3 (usaremos Playwright/Chrome aislado).
3. **Permisos de Chrome (en perfil temporal de pruebas, NUNCA en tu perfil personal):**
   - Descarga única del pack EN→ES de `Chrome Translator API` dentro de un perfil dedicado de pruebas (`tools/profiles/chrome-dev-profile`) si se valida `ChromeTranslatorEngine` en Chrome 159.

---

## 13. Configuraciones necesarias

- **Manuales por el usuario (una sola vez):**
  1. Cerrar aplicaciones pesadas cuando se ejecuten pruebas con WASM/Chrome (actualmente solo hay **1.30 GB de RAM libre**).
  2. Si se usa `Chrome Translator API` en el perfil de pruebas dedicado, aprobar/completar una única vez el clic de "Preparar traducción ES" (o confirmar si se prioriza un motor MT local independiente de Chrome).
  3. Confirmar política de aprobación de terminal en Antigravity.
- **Configurables autónomamente por el agente (tras tu aprobación):**
  1. Copiar `moonshine.wasm` (`dynamic0`, SHA-256 verificado) a `SubtitleVx-dev/vendor/moonshine-dynamic0/`.
  2. Sanear el repositorio Git de `SubtitleVx-dev/`.
  3. Crear scripts de testing Playwright + CDP contra Chrome 159 / Chromium en perfil temporal aislado.
  4. Crear servidor local de fixtures HTML + audio hablado + evaluador automático de WER y métricas EN→ES.

---

## 14. Estrategia de pruebas

| Nivel | Qué valida | Entorno | Autonomía |
|---|---|---|---|
| **1. Unitarias (Node)** | `pcm16`, `pcm-decode`, `stream-sched`, `translation-scheduler`, `messages`, `sw-session` (15 suites existentes) | Node 24 offline | **100% Autónoma** |
| **2. Integración en navegador (Stage `buffer` + WAV reales)** | `AudioContext` (16 kHz y 48 kHz), `AudioWorklet`, `PcmBatcher`, Moonshine WASM `dynamic0` bajo CSP MV3, parciales/finales, WER/CER, traducción EN→ES, fugas de memoria | Playwright + Chrome 159 / Chromium aislado + servidor `127.0.0.1` | **100% Autónoma** |
| **3. E2E `tabCapture` real (sin tocar perfil personal)** | `tabCapture.getMediaStreamId`, `getUserMedia`, loopback, `track.onended`, cierre de pestaña, START/STOP consecutivos, overlay Shadow DOM en pestaña HTTP | Playwright headed con Chrome 159 en perfil temporal aislado | **Condicionada** (100% autónoma si `--allowlisted-extension-id` o automatización UI funciona; si no, 1 clic manual en toolbar por sesión de verificación) |
| **4. Calidad ASR (WER) y Traducción (EN→ES)** | Dataset reproducible de 5–10 clips en inglés (voz clara, rápida, acentos, pausas largas) con transcripción gold + traducción gold EN→ES | Script Node + runner Playwright | **100% Autónoma** |
| **5. Estabilidad prolongada y regresión** | 10–30 minutos continuos + 10 ciclos START/STOP + métricas de heap JS/WASM, `lateBlocks`, `maxBacklogMs`, `postStop` | Playwright + CDP `Performance.getMetrics` | **100% Autónoma** (en modo `buffer` y, si se desbloquea gesto, en `tabCapture`) |

---

## 15. Nivel de autonomía alcanzable

| Actividad | Clasificación | Justificación basada en pruebas |
|---|---|---|
| Análisis de código | **AUTÓNOMA** | Verificado en esta auditoría. |
| Planificación técnica | **AUTÓNOMA** | Verificado. |
| Desarrollo (edición TS/HTML/CSS) | **AUTÓNOMA** | Herramientas de edición activas tras aprobación. |
| Instalación de dependencias | **CONDICIONADA** | Requiere tu autorización previa por seguridad. |
| Construcción (`build`, `verify-dist`) | **AUTÓNOMA** | Node 24 + TS local ya disponibles. |
| Ejecución de pruebas unitarias e integración | **AUTÓNOMA** | Node 24 + Playwright 1.57.0 ya instalados. |
| Depuración (SW, Offscreen, Consola, Red, Memoria) | **EXTERNA (automatizable)** | No en Integrated Browser, pero **100% automatizable** vía Playwright + CDP en Chromium/Chrome aislado. |
| Navegación web estándar | **AUTÓNOMA** | Integrated Browser o Playwright. |
| Inspección de extensión MV3 | **EXTERNA (automatizable)** | Vía Playwright + CDP en perfil temporal. |
| Captura de audio real (`tabCapture`) | **CONDICIONADA / EXTERNA** | Requiere Chrome/Chromium aislado + desbloquear gesto `activeTab` (flag de testing a verificar, o clic manual puntual en ventana aislada). |
| Validación de traducción EN→ES | **CONDICIONADA** | Automática con `ChromeTranslatorEngine` en Chrome 159 una vez preparado el idioma en el perfil de pruebas, o 100% autónoma si se integra un motor MT local (Bergamot/OPUS-MT/WASM). |
| Pruebas de regresión y estrés | **AUTÓNOMA** | Totalmente automatizable en Playwright + Node. |
| Documentación e informes | **AUTÓNOMA** | Verificado. |
| Gestión de Git | **CONDICIONADA** | Requiere sanear `.git` de `SubtitleVx-dev` y tu autorización para commits/push. |

---

## 16. Limitaciones que requieren intervención humana

1. **Aprobación de fase de implementación** y autorización para sanear `.git` / copiar `moonshine.wasm` (`dynamic0`).
2. **Gestión de RAM del equipo:** Liberar memoria física (>4–6 GB libres recomendados) antes de ejecutar sesiones largas de Chrome + WASM.
3. **Gesto humano inicial de `activeTab` (si Chromium bloquea flags de testing):** Un clic real en el icono de la extensión en la ventana de Chrome aislada (o autorizar instalación de un controlador UI como `pywinauto`).
4. **Provisión única del modelo `Chrome Translator API` (si se mantiene como motor MT):** Requiere un gesto de usuario en `prepare.html` dentro del perfil dedicado de pruebas.
5. **Validación subjetiva final en plataformas reales (YouTube, Meet, Teams)** con cuentas/sesiones reales del usuario.

---

## 17. Configuración óptima recomendada

### 1. Requisitos imprescindibles
- **Entorno de ejecución:** Node.js `v24.22.2` (ya instalado), TypeScript `5.9.3` (ya local), Playwright `1.57.0` (ya instalado).
- **Navegador de pruebas MV3:** **Google Chrome 159.0.8154.110** (`channel: "chrome"` en Playwright) y Chromium de Playwright, siempre con **`userDataDir` temporal/dedicado** dentro de `SubtitleVx-dev/.test-profiles/` (nunca tu perfil personal).
- **WASM MV3-safe:** Restaurar `vendor/moonshine-dynamic0/moonshine.wasm` desde `references/SubtitleVx-functional/vendor/moonshine-dynamic0/moonshine.wasm` (SHA-256 `5975a22e...`).
- **Repositorio Git limpio** en `SubtitleVx-dev/` (sin alterar `SubtitleVx/`).
- **Sistema de evidencias:** JSON estructurado + logs CDP (SW + Offscreen + página) + métricas de audio/WER/traducción/memoria en `tools/e2e/results/`.

### 2. Mejoras recomendables
- **Harness Playwright + CDP unificado (`tools/e2e/`):** Que adjunte CDP al Offscreen Document para capturar `console`, `exceptionThrown`, `Performance.getMetrics` y `HeapProfiler`.
- **Banco reproducible de audio hablado:** 5–10 clips WAV/OGG en inglés con licencia libre (p. ej. LibriSpeech / dominio público) en `samples/` + manifiesto JSON con transcripción gold y traducción gold EN→ES.
- **Resampling robusto y desacoplamiento de hilo:** Verificar `sampleRate` real del `AudioContext`, eliminar la doble cuantización innecesaria Float32→PCM16→Float32 en ruta local, y mover la inferencia Moonshine a un Dedicated Worker si causa backlog en `onFrame`.
- **Mejora de traducción EN→ES:** Añadir segmentación/estabilización de oraciones con contexto deslizante y evaluar un motor MT local alternativo (p. ej. Bergamot/OPUS-MT) detrás de la interfaz `TranslationEngine`.

### 3. Elementos opcionales
- Plugin de Marketplace `chrome-devtools-plugin` (MCP) si se desea inspección interactiva adicional sobre Chrome externo.
- `ffmpeg` en PATH global (alternativa: usar el binario de `ms-playwright\ffmpeg-1013`).
- `pywinauto` para automatizar el clic en la barra de herramientas si los flags de Chromium no conceden `activeTab`.

### 4. Limitaciones que no pueden resolverse desde Antigravity
- El **Integrated Browser (`webview_browser`)** no puede cargar ni inspeccionar extensiones Chrome MV3 por arquitectura propia del host.
- La **RAM física total de 15.73 GB** limita el tamaño máximo de modelos locales simultáneos (ASR + MT) en el equipo.

---

## 18. Plan de preparación del entorno (ordenado por dependencias)

1. **Etapa 0 — Decisión y limpieza de recursos (Usuario):** Revisar este informe, liberar RAM (>4 GB libres) y aprobar el inicio de la fase de preparación.
2. **Etapa 1 — Higiene de Git y artefacto MV3 (Agente):**
   - Sanear `.git` de `SubtitleVx-dev/` y crear commit base limpio.
   - Copiar `moonshine.wasm` (`dynamic0`, SHA-256 verificado) a `vendor/moonshine-dynamic0/`.
   - Ejecutar `npm run build`, `npm run verify` y `npm test` (15 suites) como línea base verde.
3. **Etapa 2 — Infraestructura de pruebas aislada en Chrome 159 / Chromium (Agente):**
   - Crear harness Playwright + CDP con perfil aislado que capture consola/errores/memoria del Service Worker y del Offscreen Document.
   - Comprobar empíricamente si `--allowlisted-extension-id` / modo headed desbloquea `tabCapture` sin tocar `manifest.json`; si no, habilitar flujo híbrido (`buffer` 100% autónomo + verificación `tabCapture` en ventana aislada).
4. **Etapa 3 — Fixtures de voz EN y métricas de calidad (Agente):**
   - Poblar `samples/` con audios hablados en inglés reproducibles (dominio público) + referencias de texto EN y traducción ES.
   - Implementar cálculo automático de WER, latencia y coherencia EN→ES.

---

## 19. Plan de desarrollo posterior (tras completar la preparación)

1. **Fase A — Diagnóstico real de captura de audio y ASR:** Medir `sampleRate` real, `lateBlocks`, `maxBacklogMs`, WER y estabilidad de Moonshine `dynamic0` en Chrome 159 real; corregir resampling, eliminar cuantización redundante y aislar inferencia si bloquea `onFrame`.
2. **Fase B — Calidad y coherencia de traducción EN→ES:** Mejorar segmentación de frases, eliminar el truncado prematuro a 200 chars donde rompa contexto, añadir ventana contextual y evaluar motor MT local vs. Chrome Translator API con benchmark reproducible.
3. **Fase C — Modularización de `moonshine-e2e-offscreen.ts`:** Separar captura, procesamiento PCM, adapter ASR y adapter MT manteniendo 100% de regresiones en verde.
4. **Fase D — Pruebas de estrés, memoria y release candidate:** Sesiones prolongadas, 10+ ciclos START/STOP, cierre abrupto de pestañas y `npm run audit:release`.
