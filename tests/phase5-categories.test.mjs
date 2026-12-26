import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert';
import {
  ROOT_DIR,
  createIsolatedWorkspace,
  buildWorkspace,
  cleanupWorkspace,
} from './helpers/fixture-workspace.mjs';

const CONFIG_FILE = path.join(ROOT_DIR, 'public', 'admin', 'config.yml');

console.log('=== SUITE DE PRUEBAS — FASE 5 Y 6: CATEGORÍAS Y PORTADA (AISLADA) ===\n');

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
const DOC_ORPHAN = 'bbbbbbbb-2222-4222-8222-222222222222';

const workspace = createIsolatedWorkspace({
  prefix: 'publidoc-phase5-',
  categories: {
    alfa: '---\nname: "Alfa"\ndescription: "Primera categoría"\norder: 1\n---\n',
    vacia: '---\nname: "Categoría Vacía"\ndescription: "Sin documentos"\norder: 2\n---\n',
  },
  docs: {
    [DOC_ALPHA]: [
      '---',
      'title: "Documento con Encabezados Semánticos"',
      'description: "Valida renderizado limpio sin escapes accidentales."',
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
    [DOC_ORPHAN]: [
      '---',
      'title: "Documento con Categoría Inexistente"',
      'description: "Debe agruparse en Otros documentos."',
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

try {
  const distDir = buildWorkspace(workspace, {
    siteUrl: 'https://fixture.example',
    basePath: '/',
  });

  runTest('1. public/admin/config.yml define colección categories, widget relation y modo raw', () => {
    const config = fs.readFileSync(CONFIG_FILE, 'utf8');
    assert(config.includes('name: "categories"'), 'Falta colección categories');
    assert(config.includes('folder: "src/content/categories"'), 'Falta folder categories');
    assert(config.includes('widget: "relation"'), 'Falta widget relation');
    assert(config.includes('collection: "categories"'), 'Widget relation no apunta a categories');
    assert(config.includes('value_field: "{{slug}}"'), 'Widget relation sin value_field: "{{slug}}"');
    assert(config.includes('widget: "markdown"'), 'Falta widget markdown');
    assert(config.includes('- "raw"'), 'Falta raw como modo preferente');
  });

  runTest('2. Portada incluye enlace /admin/, filtros, conteos y orden de categorías', () => {
    const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
    assert(indexHtml.includes('href="/admin/"'), 'Falta enlace a /admin/');
    assert(indexHtml.includes('Administrar'), 'Falta etiqueta Administrar');
    assert(indexHtml.includes('data-category="all"'), 'Falta filtro Todas');
    assert(indexHtml.includes('data-category="alfa"'), 'Falta filtro alfa');
    assert(indexHtml.includes('data-category="vacia"'), 'Falta filtro vacia');
    assert(indexHtml.includes('setupCategoryFilters'), 'Falta script cliente de filtrado');
    assert(indexHtml.indexOf('id="group-alfa"') < indexHtml.indexOf('id="group-vacia"'), 'Orden de categorías incorrecto');
  });

  runTest('3. Categoría vacía muestra estado vacío explícito', () => {
    const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
    assert(indexHtml.includes('No hay documentos publicados en esta categoría actualmente.'), 'Falta mensaje de categoría vacía');
  });

  runTest('4. Documento con categoría inexistente se agrupa en Otros documentos', () => {
    const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
    assert(indexHtml.includes('id="group-uncategorized"'), 'Falta grupo uncategorized para huérfanos');
    assert(indexHtml.includes('Documento con Categoría Inexistente'), 'Documento huérfano omitido en portada');
  });

  runTest('5. Renderizado HTML genera encabezados semánticos <h2> y <h3> y raw.md conserva fuente', () => {
    const docHtml = fs.readFileSync(path.join(distDir, 'd', DOC_ALPHA, 'index.html'), 'utf8');
    const rawMd = fs.readFileSync(path.join(distDir, 'd', DOC_ALPHA, 'raw.md'), 'utf8');
    assert(docHtml.includes('<h2') && docHtml.includes('Sección Principal'), 'No generó <h2>');
    assert(docHtml.includes('<h3') && docHtml.includes('Subsección Verificada'), 'No generó <h3>');
    assert(rawMd.includes('# Informe Técnico'), 'raw.md no conservó el encabezado #');
    assert(rawMd.includes('category: "alfa"'), 'raw.md no conservó la categoría');
  });
} finally {
  cleanupWorkspace(workspace);
}

console.log(`\n======================================================`);
console.log(`RESUMEN FASE 5: ${passedTests}/${totalTests} pruebas superadas.`);
console.log(`======================================================\n`);

if (passedTests !== totalTests) {
  process.exit(1);
}
