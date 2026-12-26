import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert';
import {
  ROOT_DIR,
  createIsolatedWorkspace,
  buildWorkspace,
  cleanupWorkspace,
} from './helpers/fixture-workspace.mjs';

const ADMIN_DIR = path.join(ROOT_DIR, 'public', 'admin');
const VENDOR_BUNDLE = path.join(ADMIN_DIR, 'vendor', 'sveltia-cms.js');
const VENDOR_LICENSE = path.join(ADMIN_DIR, 'vendor', 'LICENSE.sveltia-cms.txt');
const EXPECTED_SVELTIA_SHA384 = 'sha384-MvIc9V6dpnf1+8gMj6610BmYWClYbpAyg810CA5ad7jCJmLlpGsOZTJOpOewp0wn';
const UUID_V4_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

console.log('=== SUITE DE VALIDACIÓN — FASE 3: SVELTIA CMS SELF-HOSTED (AISLADA EN TMPDIR) ===\n');

// 1. Validar archivos estáticos de administración y bundle autoalojado
console.log('1. Comprobando archivos estáticos del panel de Sveltia CMS autoalojado...');
assert(fs.existsSync(path.join(ADMIN_DIR, 'index.html')), 'Falta public/admin/index.html');
assert(fs.existsSync(path.join(ADMIN_DIR, 'config.yml')), 'Falta public/admin/config.yml');
assert(fs.existsSync(VENDOR_BUNDLE), 'Falta bundle local public/admin/vendor/sveltia-cms.js');
assert(fs.existsSync(VENDOR_LICENSE), 'Falta licencia public/admin/vendor/LICENSE.sveltia-cms.txt');

const bundleBuf = fs.readFileSync(VENDOR_BUNDLE);
const actualSha384 = `sha384-${crypto.createHash('sha384').update(bundleBuf).digest('base64')}`;
assert.strictEqual(
  actualSha384,
  EXPECTED_SVELTIA_SHA384,
  `Integridad SHA-384 de sveltia-cms.js no coincide (esperado: ${EXPECTED_SVELTIA_SHA384}, actual: ${actualSha384})`
);

const htmlContent = fs.readFileSync(path.join(ADMIN_DIR, 'index.html'), 'utf-8');
assert(htmlContent.includes('src="./vendor/sveltia-cms.js"'), 'index.html debe cargar ./vendor/sveltia-cms.js localmente');
assert(!/unpkg\.com|jsdelivr\.net|cdnjs\.cloudflare\.com/i.test(htmlContent), 'index.html no debe depender de CDNs externos');
assert(htmlContent.includes('rel="cms-config-url"'), 'index.html no enlaza config.yml de forma relativa');

const yamlContent = fs.readFileSync(path.join(ADMIN_DIR, 'config.yml'), 'utf-8');
assert(yamlContent.includes('backend:'), 'config.yml no define backend');
assert(yamlContent.includes('name: github'), 'config.yml no configura backend de GitHub');
assert(yamlContent.includes('repo: Blueisazul/publidoc'), 'config.yml no apunta a Blueisazul/publidoc');
assert(yamlContent.includes('branch: main'), 'config.yml no apunta a main');
assert(yamlContent.includes('base_url: https://autumn-silence-2cb3.sabinorthr.workers.dev'), 'config.yml sin base_url correcto');
assert(!yamlContent.includes('base_url: https://autumn-silence-2cb3.sabinorthr.workers.dev/'), 'base_url no debe incluir barra final');
assert(!yamlContent.includes('/callback'), 'base_url no debe incluir /callback');
assert(!yamlContent.includes('sant1'), 'No deben existir referencias al usuario sant1');
assert(!yamlContent.includes('client_secret'), 'config.yml no debe incluir secretos OAuth');
assert(!yamlContent.includes('local_backend'), 'config.yml no debe incluir local_backend');
assert(yamlContent.includes('folder: "src/content/docs"'), 'config.yml no apunta a src/content/docs');
assert(yamlContent.includes('template: "{{uuid}}"'), 'config.yml no define plantilla {{uuid}}');
assert(yamlContent.includes('editable: false'), 'config.yml permite editar el slug');
assert(yamlContent.includes('name: "categories"'), 'config.yml no define colección categories');
assert(yamlContent.includes('folder: "src/content/categories"'), 'config.yml no apunta a src/content/categories');
assert(yamlContent.includes('widget: "relation"'), 'config.yml no define widget relation');
console.log('✓ Archivos de administración y configuración validados.\n');

// 2. Simulación de ciclo de vida 100% aislada en os.tmpdir()
console.log('2. Simulando ciclo de vida (Creación, Edición y Eliminación) en workspace aislado...');
const workspace = createIsolatedWorkspace({
  prefix: 'publidoc-phase3-',
  categories: {
    pruebas: '---\nname: "Pruebas"\ndescription: "Categoría de pruebas aisladas"\norder: 1\n---\n',
  },
  docs: {},
});

try {
  const testDocId = crypto.randomUUID();
  assert(UUID_V4_REGEX.test(testDocId), 'crypto.randomUUID() no generó UUID v4 válido');
  const testDocPath = path.join(workspace, 'src', 'content', 'docs', `${testDocId}.md`);

  // PASO A: CREACIÓN
  const createdContent = [
    '---',
    'title: "Documento Creado desde Sveltia CMS"',
    'description: "Documento de prueba aislada para ciclo de vida."',
    'category: "pruebas"',
    'tags:',
    '  - "sveltia"',
    '  - "cms"',
    'createdAt: 2026-11-15T21:30:00.000Z',
    'updatedAt: 2026-11-15T21:30:00.000Z',
    '---',
    '',
    '# Documento Generado por Sveltia CMS',
    '',
    'Contenido inicial validado en entorno aislado.',
    '',
  ].join('\n');

  fs.writeFileSync(testDocPath, createdContent, 'utf-8');
  let distDir = buildWorkspace(workspace);
  const createdHtmlPath = path.join(distDir, 'd', testDocId, 'index.html');
  const createdRawPath = path.join(distDir, 'd', testDocId, 'raw.md');

  assert(fs.existsSync(createdHtmlPath), 'No se generó HTML tras creación');
  assert(fs.existsSync(createdRawPath), 'No se generó raw.md tras creación');
  assert(fs.existsSync(path.join(distDir, 'admin', 'vendor', 'sveltia-cms.js')), 'Falta dist/admin/vendor/sveltia-cms.js');
  assert(fs.existsSync(path.join(distDir, 'admin', 'config.yml')), 'Falta dist/admin/config.yml');
  assert.strictEqual(Buffer.compare(fs.readFileSync(testDocPath), fs.readFileSync(createdRawPath)), 0, 'raw.md creado no es bit-exacto');
  console.log('✓ Paso A (Creación y artefactos CMS locales) validado.');

  // PASO B: EDICIÓN (Inmutabilidad UUID)
  const updatedContent = createdContent.replace(
    'title: "Documento Creado desde Sveltia CMS"',
    'title: "Título Modificado Tras Edición Editorial"'
  );
  fs.writeFileSync(testDocPath, updatedContent, 'utf-8');
  distDir = buildWorkspace(workspace);

  assert(fs.existsSync(createdHtmlPath), 'La URL HTML cambió tras edición');
  assert(fs.existsSync(createdRawPath), 'La URL raw.md cambió tras edición');
  assert(fs.readFileSync(createdHtmlPath, 'utf-8').includes('Título Modificado Tras Edición Editorial'), 'HTML no refleja nuevo título');
  assert.strictEqual(Buffer.compare(fs.readFileSync(testDocPath), fs.readFileSync(createdRawPath)), 0, 'raw.md editado no es bit-exacto');
  console.log('✓ Paso B (Edición con UUID inmutable) validado.');

  // PASO C: ELIMINACIÓN
  fs.unlinkSync(testDocPath);
  distDir = buildWorkspace(workspace);
  assert(!fs.existsSync(createdHtmlPath), 'HTML del documento eliminado aún existe');
  assert(!fs.existsSync(createdRawPath), 'raw.md del documento eliminado aún existe');
  console.log('✓ Paso C (Eliminación y depuración de artefactos) validado.');
} finally {
  cleanupWorkspace(workspace);
}

console.log('\n======================================================');
console.log('CICLO DE VIDA DE SVELTIA CMS VALIDADO AL 100% (AISLADO)');
console.log('======================================================\n');
