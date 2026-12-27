import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert';
import { execSync } from 'node:child_process';
import {
  ROOT_DIR,
  createIsolatedWorkspace,
  buildWorkspace,
  cleanupWorkspace,
} from './helpers/fixture-workspace.mjs';

const CONTENT_DIR = path.join(ROOT_DIR, 'src', 'content', 'docs');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const RAW_ENDPOINT_FILE = path.join(ROOT_DIR, 'src', 'pages', 'd', '[id]', 'raw.md.ts');
const FIXTURE_IDS = {
  spanish: '2ab741a6-17d6-4e16-ae0c-88505af6ca13',
  emoji: '31d37a52-3d9b-4610-a311-a07dd4d52a14',
  long: '48e25e17-4b2d-4c64-a281-b1f73000e367',
};

console.log('=== SUITE DE PRUEBAS AUTOMATIZADAS — FASE 2 (DESACOPLADA) ===\n');

console.log('📦 Ejecutando compilación limpia del repositorio...');
execSync('npm run build', { stdio: 'inherit' });
console.log('✓ Compilación completada.\n');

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

function getInternalLinkCandidates(html) {
  return [...html.matchAll(/\b(?:href|src|data-relative|data-url)=["']([^"']*)["']/gi)]
    .map((match) => match[1])
    .filter((url) => !url.startsWith('#') && !url.startsWith('//') && !/^[a-z][a-z\d+.-]*:/i.test(url));
}

const docFiles = fs.existsSync(CONTENT_DIR)
  ? fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith('.md'))
  : [];

const fixtureWorkspace = createIsolatedWorkspace({
  prefix: 'publidoc-phase2-',
  copyDefaultFixtures: true,
});

try {
  const fixtureDistRoot = buildWorkspace(fixtureWorkspace, {
    siteUrl: 'https://fixture.example',
    basePath: '/',
  });

  // TEST 1: Verificación de codificación (UTF-8 sin BOM, LF) en fixtures y en documentos reales si existen
  runTest('1. Verificación de codificación (UTF-8 válido, sin BOM, saltos LF)', () => {
    const targets = [
      ...Object.values(FIXTURE_IDS).map((id) => path.join(fixtureWorkspace, 'src', 'content', 'docs', `${id}.md`)),
      ...docFiles.map((file) => path.join(CONTENT_DIR, file)),
    ];

    for (const srcPath of targets) {
      const buf = fs.readFileSync(srcPath);
      const hasBOM = buf[0] === 0xEF && buf[1] === 0xBB && buf[2] === 0xBF;
      assert(!hasBOM, `El archivo ${srcPath} contiene BOM`);

      const decoder = new TextDecoder('utf-8', { fatal: true });
      const text = decoder.decode(buf);
      assert(!text.includes('\uFFFD'), `El archivo ${srcPath} contiene caracteres corruptos (U+FFFD)`);

      const hasCR = buf.includes(0x0D);
      assert(!hasCR, `El archivo ${srcPath} contiene CRLF/CR; debe ser estrictamente LF`);
    }
  });

  // TEST 2: Validación UUID v4 en raw.md.ts
  runTest('2. Consistencia e implementación real de UUID v4 en raw.md.ts', () => {
    const EXPECTED_REGEX_STR = '/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i';
    const endpointSource = fs.readFileSync(RAW_ENDPOINT_FILE, 'utf-8');
    assert(endpointSource.includes(EXPECTED_REGEX_STR), 'raw.md.ts no define UUID_V4_REGEX esperada');
    assert(endpointSource.includes('UUID_V4_REGEX.test(docId)'), 'raw.md.ts no valida docId con UUID_V4_REGEX');

    const uuidV4Regex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    for (const id of [...Object.values(FIXTURE_IDS), ...docFiles.map((f) => path.basename(f, '.md'))]) {
      assert(uuidV4Regex.test(id), `El ID ${id} no es UUID v4 válido`);
    }

    const invalidCases = [
      '../../etc/passwd',
      '3f5a2b10-7e4d-1c3a-9b1f-6a8e5d2c9b4a',
      '3f5a2b10-7e4d-5c3a-9b1f-6a8e5d2c9b4a',
      '3f5a2b10-7e4d-4c3a-3b1f-6a8e5d2c9b4a',
      'slug-arbitrario',
      '12345',
      '',
    ];
    for (const invalid of invalidCases) {
      assert(!uuidV4Regex.test(invalid), `No se rechazó identificador inválido: "${invalid}"`);
    }
  });

  // TEST 3: Existencia de HTML y raw.md en fixtures y paridad binaria exacta
  runTest('3. Paridad binaria exacta (Buffer.compare === 0) de archivo completo en fixtures y build real', () => {
    for (const id of Object.values(FIXTURE_IDS)) {
      const htmlPath = path.join(fixtureDistRoot, 'd', id, 'index.html');
      const rawPath = path.join(fixtureDistRoot, 'd', id, 'raw.md');
      assert(fs.existsSync(htmlPath) && fs.statSync(htmlPath).size > 500, `HTML faltante o vacío para fixture ${id}`);
      assert(fs.existsSync(rawPath), `raw.md faltante para fixture ${id}`);

      const srcBuf = fs.readFileSync(path.join(fixtureWorkspace, 'src', 'content', 'docs', `${id}.md`));
      const distBuf = fs.readFileSync(rawPath);
      assert.strictEqual(Buffer.compare(srcBuf, distBuf), 0, `Paridad binaria rota en fixture ${id}`);
    }

    for (const file of docFiles) {
      const id = path.basename(file, '.md');
      const srcBuf = fs.readFileSync(path.join(CONTENT_DIR, file));
      const distBuf = fs.readFileSync(path.join(DIST_DIR, 'd', id, 'raw.md'));
      assert.strictEqual(Buffer.compare(srcBuf, distBuf), 0, `Paridad binaria rota en documento real ${id}`);
    }
  });

  // TEST 4: Conservación íntegra de frontmatter YAML en raw.md
  runTest('4. Conservación íntegra del frontmatter YAML en raw.md', () => {
    for (const id of Object.values(FIXTURE_IDS)) {
      const distContent = fs.readFileSync(path.join(fixtureDistRoot, 'd', id, 'raw.md'), 'utf-8');
      assert(distContent.startsWith('---\n'), `Fixture ${id} no inicia con ---`);
      const secondDelim = distContent.indexOf('\n---\n', 4);
      assert(secondDelim !== -1, `Fixture ${id} no cierra frontmatter`);
      const frontmatter = distContent.substring(4, secondDelim);
      assert(frontmatter.includes('title:'), `Sin title en ${id}`);
      assert(frontmatter.includes('createdAt:'), `Sin createdAt en ${id}`);
      assert(frontmatter.includes('updatedAt:'), `Sin updatedAt en ${id}`);
    }
  });

  // TEST 5: Español (acentos, ñ, ¿, ¡)
  runTest('5. Funcionamiento correcto con acentos, eñes y signos de apertura en español', () => {
    const rawContent = fs.readFileSync(path.join(fixtureDistRoot, 'd', FIXTURE_IDS.spanish, 'raw.md'), 'utf-8');
    const htmlContent = fs.readFileSync(path.join(fixtureDistRoot, 'd', FIXTURE_IDS.spanish, 'index.html'), 'utf-8');
    assert(rawContent.includes('Guía de Inicio Rápido'), 'Falta título con acento en raw.md');
    assert(rawContent.includes('¿Qué ventajas ofrece este sistema?'), 'Faltan signos de apertura en raw.md');
    assert(htmlContent.includes('Guía de Inicio Rápido'), 'Falta título en HTML');
  });

  // TEST 6: Emojis y símbolos especiales
  runTest('6. Preservación íntegra de emojis y símbolos especiales', () => {
    const rawContent = fs.readFileSync(path.join(fixtureDistRoot, 'd', FIXTURE_IDS.emoji, 'raw.md'), 'utf-8');
    const htmlContent = fs.readFileSync(path.join(fixtureDistRoot, 'd', FIXTURE_IDS.emoji, 'index.html'), 'utf-8');
    for (const char of ['🚀', '✨', '🔥', '🤖', '🧠', '✅', '€150', '© 2026', '«Texto entre comillas españolas»']) {
      assert(rawContent.includes(char), `raw.md perdió: ${char}`);
      assert(htmlContent.includes(char), `HTML perdió: ${char}`);
    }
  });

  // TEST 7: Documentos extensos (>2 KB), tablas, bloques de código y rutas Windows
  runTest('7. Documentos extensos (>2 KB), tablas, código y rutas Windows con barras invertidas', () => {
    const rawContent = fs.readFileSync(path.join(fixtureDistRoot, 'd', FIXTURE_IDS.long, 'raw.md'), 'utf-8');
    const htmlContent = fs.readFileSync(path.join(fixtureDistRoot, 'd', FIXTURE_IDS.long, 'index.html'), 'utf-8');
    assert(rawContent.length > 2000, `raw.md debe superar 2KB (actual: ${rawContent.length})`);
    assert(rawContent.includes('| `/d/[id]/` | `GET` | 200 OK |'), 'Falta tabla en raw.md');
    assert(rawContent.includes('interface DocumentMetadata'), 'Falta bloque de código en raw.md');
    assert(htmlContent.includes('<table>'), 'HTML no renderizó tabla');
    assert(htmlContent.includes('DocumentMetadata'), 'HTML no renderizó código');
  });

  // TEST 8: Compilación limpia con colección vacía (0 documentos)
  runTest('8. Compilación limpia con colección vacía (0 documentos)', () => {
    const emptyWs = createIsolatedWorkspace({
      prefix: 'publidoc-empty-',
      categories: {
        general: '---\nname: "General"\ndescription: "Vacía"\norder: 1\n---\n',
      },
      docs: {},
    });
    try {
      const distEmpty = buildWorkspace(emptyWs);
      const indexHtml = fs.readFileSync(path.join(distEmpty, 'index.html'), 'utf-8');
      assert(indexHtml.includes('No hay documentos publicados en este momento.'), 'Falta mensaje de estado vacío');
    } finally {
      cleanupWorkspace(emptyWs);
    }
  });

  // TEST 9: Compilación limpia con exactamente 1 documento y 1 categoría + rutas Windows
  runTest('9. Compilación con 1 documento, 1 categoría y rutas Windows', () => {
    const singleId = '11111111-2222-4333-8444-555555555555';
    const singleContent = [
      '---',
      'title: "Documento Único Windows"',
      'category: "unica"',
      'createdAt: 2026-12-25T10:00:00.000Z',
      'updatedAt: 2026-12-25T10:00:00.000Z',
      '---',
      '',
      'Ruta: `C:\\Proyectos\\publidoc\\README.md`',
      '',
    ].join('\n');

    const singleWs = createIsolatedWorkspace({
      prefix: 'publidoc-single-',
      categories: {
        unica: '---\nname: "Única"\norder: 1\n---\n',
      },
      docs: {
        [singleId]: singleContent,
      },
    });
    try {
      const distSingle = buildWorkspace(singleWs);
      const indexHtml = fs.readFileSync(path.join(distSingle, 'index.html'), 'utf-8');
      const rawBuf = fs.readFileSync(path.join(distSingle, 'd', singleId, 'raw.md'));
      assert(indexHtml.includes('1 documento disponible'), 'Conteo singular incorrecto en portada');
      assert.strictEqual(Buffer.compare(Buffer.from(singleContent, 'utf-8'), rawBuf), 0, 'Paridad rota en doc único');
    } finally {
      cleanupWorkspace(singleWs);
    }
  });

  // TEST 10: Respeto de BASE_PATH=/publidoc en todos los enlaces internos
  runTest('10. Respeto de BASE_PATH=/publidoc en todos los enlaces internos', () => {
    const distSub = buildWorkspace(fixtureWorkspace, {
      siteUrl: 'https://fixture.example',
      basePath: '/publidoc',
    });
    const indexHtml = fs.readFileSync(path.join(distSub, 'index.html'), 'utf-8');
    const docHtml = fs.readFileSync(path.join(distSub, 'd', FIXTURE_IDS.spanish, 'index.html'), 'utf-8');

    assert(indexHtml.includes(`/publidoc/d/${FIXTURE_IDS.spanish}/`), 'Índice sin BASE_PATH en doc');
    assert(indexHtml.includes(`/publidoc/d/${FIXTURE_IDS.spanish}/raw.md`), 'Índice sin BASE_PATH en raw.md');
    assert(docHtml.includes('href="/publidoc/favicon.svg"'), 'Doc sin BASE_PATH en favicon');

    for (const [pageName, html] of [['portada', indexHtml], ['documento', docHtml]]) {
      const invalidLinks = getInternalLinkCandidates(html).filter((url) => !url.startsWith('/publidoc/'));
      assert.deepStrictEqual(invalidLinks, [], `Página ${pageName} con enlaces sin BASE_PATH: ${invalidLinks.join(', ')}`);
    }
  });

  // TEST 11: Tabla de contenidos estática (TOC) y navegación de documentos extensos
  runTest('11. Tabla de contenidos estática (TOC), anclas de encabezados y navegación superior', () => {
    const mediumId = 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeee0';
    const shortId = 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeee1';
    const hugeId = 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeee2';

    const mediumContent = [
      '---',
      'title: "Documento Estructurado"',
      'category: "general"',
      'createdAt: 2026-12-27T10:00:00.000Z',
      'updatedAt: 2026-12-27T10:00:00.000Z',
      '---',
      '',
      '## Introducción general',
      '',
      'Texto introductorio.',
      '',
      '### Detalles técnicos',
      '',
      'Detalle de implementación.',
      '',
      '## Arquitectura y seguridad',
      '',
      'Explicación de arquitectura.',
      '',
      '### Política CSP',
      '',
      'Sin scripts inline.',
      '',
      '## Conclusión',
      '',
      'Cierre del documento.',
      '',
    ].join('\n');

    const shortContent = [
      '---',
      'title: "Documento Corto"',
      'category: "general"',
      'createdAt: 2026-12-27T10:00:00.000Z',
      'updatedAt: 2026-12-27T10:00:00.000Z',
      '---',
      '',
      '## Única sección',
      '',
      'Contenido breve.',
      '',
    ].join('\n');

    const hugeSections = Array.from({ length: 28 }, (_, i) => `## Sección ${i + 1}\n\nTexto de prueba ${i + 1}.`).join('\n\n');
    const hugeContent = [
      '---',
      'title: "Documento Muy Extenso"',
      'category: "general"',
      'createdAt: 2026-12-27T10:00:00.000Z',
      'updatedAt: 2026-12-27T10:00:00.000Z',
      '---',
      '',
      hugeSections,
      '',
    ].join('\n');

    const tocWs = createIsolatedWorkspace({
      prefix: 'publidoc-toc-',
      categories: {
        general: '---\nname: "General"\norder: 1\n---\n',
      },
      docs: {
        [mediumId]: mediumContent,
        [shortId]: shortContent,
        [hugeId]: hugeContent,
      },
    });

    try {
      const distToc = buildWorkspace(tocWs, {
        siteUrl: 'https://fixture.example',
        basePath: '/publidoc',
      });
      const mediumHtml = fs.readFileSync(path.join(distToc, 'd', mediumId, 'index.html'), 'utf-8');
      const shortHtml = fs.readFileSync(path.join(distToc, 'd', shortId, 'index.html'), 'utf-8');
      const hugeHtml = fs.readFileSync(path.join(distToc, 'd', hugeId, 'index.html'), 'utf-8');

      // Caso 1: Documento estructurado (5 secciones h2/h3 -> TOC abierta por defecto y slugs exactos)
      assert(mediumHtml.includes('<header id="top">'), 'Falta ancla id="top" en el encabezado');
      assert(mediumHtml.includes('aria-label="Tabla de contenidos"'), 'Falta nav de Tabla de contenidos en documento estructurado');
      assert(mediumHtml.includes('<details class="toc-box" open>'), 'TOC debe estar abierta por defecto cuando hay <= 25 secciones');
      assert(mediumHtml.includes('(5 secciones)'), 'Conteo de secciones en TOC incorrecto');
      assert(mediumHtml.includes('href="#top"'), 'Falta enlace Volver arriba (#top)');
      assert(mediumHtml.includes('href="/publidoc/"'), 'Navegación inferior debe respetar BASE_PATH=/publidoc');

      const tocSlugs = [...mediumHtml.matchAll(/class="toc-link"[^>]*href="#([^"]+)"|href="#([^"]+)"[^>]*class="toc-link"/g)]
        .map((m) => m[1] || m[2]);
      assert.strictEqual(tocSlugs.length, 5, `Se esperaban 5 enlaces TOC, encontrados: ${tocSlugs.length}`);
      for (const slug of tocSlugs) {
        assert(
          mediumHtml.includes(`id="${slug}"`),
          `El enlace TOC #${slug} no corresponde a ningún encabezado con id="${slug}" en el HTML renderizado`
        );
      }

      // Caso 2: Documento corto (< 2 secciones -> sin TOC)
      assert(!shortHtml.includes('aria-label="Tabla de contenidos"'), 'Documento con < 2 secciones no debe renderizar TOC');
      assert(shortHtml.includes('href="#top"'), 'Documento corto debe mantener enlace Volver arriba');
      assert(shortHtml.includes('href="/publidoc/"'), 'Navegación inferior debe respetar BASE_PATH=/publidoc');

      // Caso 3: Documento muy extenso (> 25 secciones -> TOC colapsada por defecto)
      assert(hugeHtml.includes('aria-label="Tabla de contenidos"'), 'Documento muy extenso debe renderizar TOC');
      assert(hugeHtml.includes('<details class="toc-box">'), 'TOC con > 25 secciones debe iniciar colapsada (sin atributo open)');
      assert(hugeHtml.includes('(28 secciones)'), 'Conteo de secciones en TOC incorrecto');
    } finally {
      cleanupWorkspace(tocWs);
    }
  });
} finally {
  cleanupWorkspace(fixtureWorkspace);
}

// Verificación final de integridad de documentos productivos
const postFiles = fs.existsSync(CONTENT_DIR)
  ? fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith('.md'))
  : [];
assert.strictEqual(postFiles.length, docFiles.length, 'Los documentos productivos fueron alterados');
console.log(`\n✓ Integridad verificada: ${postFiles.length} documentos productivos intactos.`);
console.log(`======================================================`);
console.log(`RESUMEN FASE 2: ${passedTests}/${totalTests} pruebas superadas.`);
console.log(`======================================================\n`);

if (passedTests !== totalTests) {
  process.exit(1);
}
