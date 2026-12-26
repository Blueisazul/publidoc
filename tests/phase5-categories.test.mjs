import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert';
import {
  ROOT_DIR,
  createIsolatedWorkspace,
  buildWorkspace,
  cleanupWorkspace,
} from './helpers/fixture-workspace.mjs';

const CONFIG_FILE = path.join(ROOT_DIR, 'public', 'admin', 'config.yml');
const HOME_FILTERS_JS = path.join(ROOT_DIR, 'public', 'js', 'home-filters.js');

console.log('=== SUITE DE PRUEBAS — FASE 5, 6 Y BÚSQUEDA INSTANTÁNEA (AISLADA) ===\n');

let passedTests = 0;
let totalTests = 0;

function runTest(name, fn) {
  totalTests++;
  try {
    fn();
    console.log(`✅ [TEST ${totalTests}] ${name}: PASSED`);
    passedTests++;
  } catch (err) {
    console.error(`❌ [TEST ${totalTests}] ${name}: FAILED`);
    console.error(err);
    process.exitCode = 1;
  }
}

const DOC_ALPHA = 'aaaaaaaa-1111-4111-8111-111111111111';
const DOC_BETA = 'cccccccc-3333-4333-8333-333333333333';
const DOC_ORPHAN = 'bbbbbbbb-2222-4222-8222-222222222222';

const workspace = createIsolatedWorkspace({
  prefix: 'publidoc-phase5-',
  categories: {
    alfa: '---\nname: "Guías Técnicas"\ndescription: "Primera categoría"\norder: 1\n---\n',
    beta: '---\nname: "Arquitectura"\ndescription: "Segunda categoría"\norder: 2\n---\n',
    vacia: '---\nname: "Categoría Vacía"\ndescription: "Sin documentos"\norder: 3\n---\n',
  },
  docs: {
    [DOC_ALPHA]: [
      '---',
      'title: "Manual de Configuración Rápida"',
      'description: "Valida renderizado limpio y búsqueda sin acentos."',
      'category: "alfa"',
      'createdAt: 2026-12-20T10:00:00.000Z',
      'updatedAt: 2026-12-25T10:00:00.000Z',
      '---',
      '',
      '# Informe Técnico',
      '',
      '## Sección Principal',
      '',
      '### Subsección Verificada',
      '',
      'Contenido limpio con ruta `C:\\Evocara\\docs`.',
      '',
    ].join('\n'),
    [DOC_BETA]: [
      '---',
      'title: "Diseño Estático Portable"',
      'description: "Especificación de arquitectura sin backend."',
      'category: "beta"',
      'createdAt: 2026-12-21T10:00:00.000Z',
      'updatedAt: 2026-12-25T11:00:00.000Z',
      '---',
      '',
      'Contenido de arquitectura.',
      '',
    ].join('\n'),
    [DOC_ORPHAN]: [
      '---',
      'title: "Documento Huérfano Histórico"',
      'description: "Debe agruparse en Otros documentos sin ocultarse."',
      'category: "categoria-inexistente"',
      'createdAt: 2026-12-19T10:00:00.000Z',
      'updatedAt: 2026-12-24T10:00:00.000Z',
      '---',
      '',
      'Contenido de documento huérfano.',
      '',
    ].join('\n'),
  },
});

/**
 * Lightweight zero-dependency DOM harness to test public/js/home-filters.js behaviorally.
 */
function createSearchHarness() {
  function makeEl(id, attrs = {}, tagName = 'DIV') {
    const listeners = {};
    const classes = new Set((attrs.class || '').split(/\s+/).filter(Boolean));
    const el = {
      id,
      tagName,
      value: '',
      hidden: Boolean(attrs.hidden),
      textContent: '',
      focused: false,
      attrs: { ...attrs },
      children: [],
      classList: {
        toggle(cls, force) {
          if (force) classes.add(cls);
          else classes.delete(cls);
        },
        contains(cls) {
          return classes.has(cls);
        },
      },
      getAttribute(k) {
        return k in this.attrs ? this.attrs[k] : null;
      },
      setAttribute(k, v) {
        this.attrs[k] = String(v);
      },
      addEventListener(type, fn) {
        (listeners[type] ||= []).push(fn);
      },
      dispatch(type, event = {}) {
        for (const fn of listeners[type] || []) {
          fn({ preventDefault() {}, ...event });
        }
      },
      focus() {
        this.focused = true;
      },
      querySelector(sel) {
        return this.children.find((c) => c.matchesSelector === sel) || null;
      },
    };
    return el;
  }

  const searchInput = makeEl('doc-search', {}, 'INPUT');
  const clearBtn = makeEl('btn-clear-search', { hidden: true }, 'BUTTON');
  const resetBtn = makeEl('btn-reset-search', {}, 'BUTTON');
  const emptyState = makeEl('search-empty-state', { hidden: true });
  const searchStatus = makeEl('search-status');
  const headerCount = makeEl('header-doc-count');

  const btnAll = makeEl('btn-all', { 'data-category': 'all', class: 'filter-btn active' }, 'BUTTON');
  btnAll.children.push({ matchesSelector: '.badge', textContent: '3' });
  const btnAlfa = makeEl('btn-alfa', { 'data-category': 'alfa', class: 'filter-btn' }, 'BUTTON');
  btnAlfa.children.push({ matchesSelector: '.badge', textContent: '1' });
  const btnBeta = makeEl('btn-beta', { 'data-category': 'beta', class: 'filter-btn' }, 'BUTTON');
  btnBeta.children.push({ matchesSelector: '.badge', textContent: '1' });
  const btnUncat = makeEl('btn-uncat', { 'data-category': 'uncategorized', class: 'filter-btn' }, 'BUTTON');
  btnUncat.children.push({ matchesSelector: '.badge', textContent: '1' });

  const groupAlfa = makeEl('group-alfa', { 'data-category-id': 'alfa', class: 'category-group' });
  groupAlfa.children.push({ matchesSelector: '.group-count-badge', textContent: '1' });
  const groupBeta = makeEl('group-beta', { 'data-category-id': 'beta', class: 'category-group' });
  groupBeta.children.push({ matchesSelector: '.group-count-badge', textContent: '1' });
  const groupUncat = makeEl('group-uncategorized', { 'data-category-id': 'uncategorized', class: 'category-group' });
  groupUncat.children.push({ matchesSelector: '.group-count-badge', textContent: '1' });

  const cardAlpha = makeEl('c1', {
    class: 'doc-card',
    'data-title': 'Manual de Configuración Rápida',
    'data-description': 'Valida renderizado limpio y búsqueda sin acentos.',
    'data-category-name': 'Guías Técnicas',
    'data-category-id': 'alfa',
  });
  const cardBeta = makeEl('c2', {
    class: 'doc-card',
    'data-title': 'Diseño Estático Portable',
    'data-description': 'Especificación de arquitectura sin backend.',
    'data-category-name': 'Arquitectura',
    'data-category-id': 'beta',
  });
  const cardOrphan = makeEl('c3', {
    class: 'doc-card',
    'data-title': 'Documento Huérfano Histórico',
    'data-description': 'Debe agruparse en Otros documentos sin ocultarse.',
    'data-category-name': 'Otros documentos categoria-inexistente',
    'data-category-id': 'uncategorized',
  });

  const byId = {
    'doc-search': searchInput,
    'btn-clear-search': clearBtn,
    'btn-reset-search': resetBtn,
    'search-empty-state': emptyState,
    'search-status': searchStatus,
    'header-doc-count': headerCount,
  };
  const docListeners = {};
  const documentMock = {
    activeElement: null,
    getElementById: (id) => byId[id] || null,
    querySelectorAll: (sel) => {
      if (sel === '.filter-btn') return [btnAll, btnAlfa, btnBeta, btnUncat];
      if (sel === '.category-group') return [groupAlfa, groupBeta, groupUncat];
      if (sel === '.doc-card') return [cardAlpha, cardBeta, cardOrphan];
      return [];
    },
    addEventListener(type, fn) {
      (docListeners[type] ||= []).push(fn);
    },
  };

  const scriptCode = fs.readFileSync(HOME_FILTERS_JS, 'utf-8');
  vm.runInNewContext(scriptCode, { document: documentMock });

  return {
    searchInput,
    clearBtn,
    resetBtn,
    emptyState,
    searchStatus,
    headerCount,
    btnAll,
    btnAlfa,
    btnBeta,
    btnUncat,
    groupAlfa,
    groupBeta,
    groupUncat,
    cardAlpha,
    cardBeta,
    cardOrphan,
  };
}

try {
  const distDir = buildWorkspace(workspace, {
    siteUrl: 'https://fixture.example',
    basePath: '/',
  });

  runTest('1. public/admin/config.yml define colección categories, widget relation y modo raw (sin tags libres)', () => {
    const config = fs.readFileSync(CONFIG_FILE, 'utf8');
    assert(config.includes('name: "categories"'), 'Falta colección categories');
    assert(config.includes('folder: "src/content/categories"'), 'Falta folder categories');
    assert(config.includes('widget: "relation"'), 'Falta widget relation');
    assert(config.includes('collection: "categories"'), 'Widget relation no apunta a categories');
    assert(config.includes('value_field: "{{slug}}"'), 'Widget relation sin value_field: "{{slug}}"');
    assert(config.includes('widget: "markdown"'), 'Falta widget markdown');
    assert(config.includes('- "raw"'), 'Falta raw como modo preferente');
    assert(!config.includes('name: "tags"'), 'No deben existir tags libres en config.yml');
  });

  runTest('2. Portada incluye buscador accesible, CSP sin scripts inline, /admin/ y orden de categorías', () => {
    const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
    assert(indexHtml.includes('http-equiv="Content-Security-Policy"'), 'Falta meta CSP en portada');
    assert(indexHtml.includes('id="doc-search"'), 'Falta input de búsqueda');
    assert(indexHtml.includes('id="btn-clear-search"'), 'Falta botón limpiar búsqueda');
    assert(indexHtml.includes('id="search-empty-state"'), 'Falta estado vacío de búsqueda');
    assert(indexHtml.includes('href="/admin/"'), 'Falta enlace a /admin/');
    assert(indexHtml.includes('data-category="all"'), 'Falta filtro Todas');
    assert(indexHtml.includes('data-category="alfa"'), 'Falta filtro alfa');
    assert(indexHtml.includes('data-category="vacia"'), 'Falta filtro vacia');
    assert(indexHtml.includes('data-category="uncategorized"'), 'Falta botón de filtro para huérfanos');
    assert(indexHtml.indexOf('id="group-alfa"') < indexHtml.indexOf('id="group-beta"'), 'Orden de categorías incorrecto');

    const scripts = [...indexHtml.matchAll(/<script\b[^>]*>/gi)].map((m) => m[0]);
    assert.strictEqual(scripts.length, 1, `Se esperaba 1 script externo en portada, encontrados: ${scripts.length}`);
    assert(scripts[0].includes('src="/js/home-filters.js"'), `Script inesperado en portada: ${scripts[0]}`);
  });

  runTest('3. Categoría vacía y documentos huérfanos renderizan estados claros y completos', () => {
    const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
    assert(indexHtml.includes('No hay documentos publicados en esta categoría actualmente.'), 'Falta mensaje de categoría vacía');
    assert(indexHtml.includes('id="group-uncategorized"'), 'Falta grupo uncategorized');
    assert(indexHtml.includes('Documento Huérfano Histórico'), 'Documento huérfano omitido');
    assert(indexHtml.includes('Categoría sin asignar en catálogo: categoria-inexistente'), 'Falta badge informativo de huérfano');
  });

  runTest('4. Renderizado HTML genera encabezados semánticos <h2> y <h3> y raw.md conserva fuente', () => {
    const docHtml = fs.readFileSync(path.join(distDir, 'd', DOC_ALPHA, 'index.html'), 'utf8');
    const rawMd = fs.readFileSync(path.join(distDir, 'd', DOC_ALPHA, 'raw.md'), 'utf8');
    assert(docHtml.includes('<h2') && docHtml.includes('Sección Principal'), 'No generó <h2>');
    assert(docHtml.includes('<h3') && docHtml.includes('Subsección Verificada'), 'No generó <h3>');
    assert(rawMd.includes('# Informe Técnico'), 'raw.md no conservó el encabezado #');
    assert(rawMd.includes('category: "alfa"'), 'raw.md no conservó la categoría');
  });

  runTest('5. Búsqueda instantánea vanilla JS: acentos, mayúsculas, combinación con categorías, contadores y limpiar', () => {
    const h = createSearchHarness();

    // Estado inicial: 3 documentos visibles
    assert.strictEqual(h.headerCount.textContent, '3 documentos disponibles');
    assert.strictEqual(h.clearBtn.hidden, true);
    assert.strictEqual(h.emptyState.hidden, true);

    // Búsqueda insensible a acentos y mayúsculas por título ("CONFIGURACION rapida")
    h.searchInput.value = 'CONFIGURACION rapida';
    h.searchInput.dispatch('input');
    assert.strictEqual(h.cardAlpha.hidden, false);
    assert.strictEqual(h.cardBeta.hidden, true);
    assert.strictEqual(h.cardOrphan.hidden, true);
    assert.strictEqual(h.groupAlfa.hidden, false);
    assert.strictEqual(h.groupBeta.hidden, true);
    assert.strictEqual(h.headerCount.textContent, '1 documento disponible');
    assert.strictEqual(h.clearBtn.hidden, false);
    assert.strictEqual(h.btnAll.querySelector('.badge').textContent, '1');

    // Búsqueda por nombre de categoría sin acentos ("guias tecnicas")
    h.searchInput.value = 'guias tecnicas';
    h.searchInput.dispatch('input');
    assert.strictEqual(h.cardAlpha.hidden, false);
    assert.strictEqual(h.cardBeta.hidden, true);

    // Combinación simultánea de búsqueda + categoría sin coincidencia ("guias tecnicas" + categoría "beta")
    h.btnBeta.dispatch('click');
    assert.strictEqual(h.cardAlpha.hidden, true);
    assert.strictEqual(h.cardBeta.hidden, true);
    assert.strictEqual(h.emptyState.hidden, false);
    assert.strictEqual(h.headerCount.textContent, '0 documentos disponibles');

    // Restablecer búsqueda y filtros
    h.resetBtn.dispatch('click');
    assert.strictEqual(h.searchInput.value, '');
    assert.strictEqual(h.emptyState.hidden, true);
    assert.strictEqual(h.cardAlpha.hidden, false);
    assert.strictEqual(h.cardBeta.hidden, false);
    assert.strictEqual(h.cardOrphan.hidden, false);
    assert.strictEqual(h.headerCount.textContent, '3 documentos disponibles');

    // Búsqueda de huérfano sin acentos ("huerfano")
    h.searchInput.value = 'huerfano';
    h.searchInput.dispatch('input');
    assert.strictEqual(h.cardOrphan.hidden, false);
    assert.strictEqual(h.groupUncat.hidden, false);
    assert.strictEqual(h.cardAlpha.hidden, true);

    // Tecla Escape limpia búsqueda
    h.searchInput.dispatch('keydown', { key: 'Escape' });
    assert.strictEqual(h.searchInput.value, '');
    assert.strictEqual(h.headerCount.textContent, '3 documentos disponibles');
  });

  runTest('6. Portada bajo BASE_PATH=/publidoc carga /publidoc/js/home-filters.js', () => {
    const distSub = buildWorkspace(workspace, {
      siteUrl: 'https://blueisazul.github.io',
      basePath: '/publidoc',
    });
    const indexSub = fs.readFileSync(path.join(distSub, 'index.html'), 'utf8');
    assert(indexSub.includes('src="/publidoc/js/home-filters.js"'), 'Falta prefijo /publidoc/ en home-filters.js');
  });
} finally {
  cleanupWorkspace(workspace);
}

console.log(`\n======================================================`);
console.log(`RESUMEN FASE 5 Y BÚSQUEDA: ${passedTests}/${totalTests} pruebas superadas.`);
console.log(`======================================================\n`);

if (passedTests !== totalTests) {
  process.exit(1);
}
