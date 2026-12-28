import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert';
import {
  ROOT_DIR,
  FIXTURES_DIR,
  createIsolatedWorkspace,
  buildWorkspace,
  cleanupWorkspace,
} from './helpers/fixture-workspace.mjs';

const SECURITY_DOC_ID = '9f1c2e3a-4b5d-4e6f-8a9b-0c1d2e3f4a5b';
const SECURITY_FIXTURE_PATH = path.join(FIXTURES_DIR, 'security', `${SECURITY_DOC_ID}.md`);

console.log('=== SUITE DE SEGURIDAD XSS Y DESCUBRIMIENTO (PD-02-HOTFIX) ===\n');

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

function extractMarkdownBody(html) {
  const match = html.match(/<div class="markdown-body">([\s\S]*?)<\/div>\s*<\/article>/);
  assert(match, 'No se encontró .markdown-body en el HTML renderizado');
  return match[1];
}

function assertCleanMarkdownBody(bodyHtml, label) {
  assert(!/<script\b/i.test(bodyHtml), `[${label}] Se filtró etiqueta <script>`);
  assert(!/<iframe\b/i.test(bodyHtml), `[${label}] Se filtró etiqueta <iframe>`);
  assert(!/<object\b/i.test(bodyHtml), `[${label}] Se filtró etiqueta <object>`);
  assert(!/<embed\b/i.test(bodyHtml), `[${label}] Se filtró etiqueta <embed>`);
  assert(!/<svg\b/i.test(bodyHtml), `[${label}] Se filtró etiqueta <svg>`);
  assert(!/<style\b/i.test(bodyHtml), `[${label}] Se filtró etiqueta <style>`);
  assert(!/<[a-z][^>]*\son[a-z]+\s*=/i.test(bodyHtml), `[${label}] Se filtró atributo de evento inline en una etiqueta HTML`);
  assert(!/<[a-z][^>]*\bhref\s*=\s*["']\s*(?:javascript|vbscript|data):/i.test(bodyHtml), `[${label}] Se filtró protocolo peligroso en href`);
  assert(!/<[a-z][^>]*\bsrc\s*=\s*["']\s*(?:javascript|vbscript|data):/i.test(bodyHtml), `[${label}] Se filtró protocolo peligroso en src`);
}

const securitySourceBuf = fs.readFileSync(SECURITY_FIXTURE_PATH);
const securitySourceText = securitySourceBuf.toString('utf-8');

const workspace = createIsolatedWorkspace({
  prefix: 'publidoc-sec-',
  copyDefaultFixtures: true,
  docs: {
    [SECURITY_DOC_ID]: securitySourceText,
  },
});

try {
  // Build 1: Escenario portable en raíz (/) con dominio genérico
  const distRoot = buildWorkspace(workspace, {
    siteUrl: 'https://docs.example.org',
    basePath: '/',
  });

  const renderedHtml = fs.readFileSync(path.join(distRoot, 'd', SECURITY_DOC_ID, 'index.html'), 'utf-8');
  const rawBuf = fs.readFileSync(path.join(distRoot, 'd', SECURITY_DOC_ID, 'raw.md'));
  const markdownBodyHtml = extractMarkdownBody(renderedHtml);

  runTest('1. HTML renderizado elimina <script>, <iframe>, <object>, <embed>, <svg> y <style>', () => {
    assertCleanMarkdownBody(markdownBodyHtml, 'fixture-root');
    assert(!markdownBodyHtml.includes('evil.example/payload.js'), 'Se filtró URL de script externo');
    assert(!markdownBodyHtml.includes('__xssExecuted'), 'Se filtró payload de script');
  });

  runTest('2. Página HTML incluye meta CSP independiente del hosting y cero scripts inline', () => {
    assert(renderedHtml.includes('http-equiv="Content-Security-Policy"'), 'Falta meta CSP en página de documento');
    assert(renderedHtml.includes("script-src 'self'"), 'Meta CSP no restringe script-src a self');
    const scripts = [...renderedHtml.matchAll(/<script\b[^>]*>/gi)].map((m) => m[0]);
    assert.strictEqual(scripts.length, 1, `Se esperaba solo 1 script externo en la página, encontrados: ${scripts.length}`);
    assert(scripts[0].includes('src="/js/doc-actions.js"'), `Script inesperado: ${scripts[0]}`);
  });

  runTest('3. HTML renderizado conserva Markdown seguro y bloques de código que contienen HTML escapado', () => {
    assert(markdownBodyHtml.includes('<h2') && markdownBodyHtml.includes('Contenido Markdown Seguro'), 'Falta encabezado <h2>');
    assert(markdownBodyHtml.includes('<h3'), 'Falta encabezado <h3>');
    assert(markdownBodyHtml.includes('<ul') && markdownBodyHtml.includes('<li'), 'Faltan listas');
    assert(markdownBodyHtml.includes('<table') && markdownBodyHtml.includes('Columna A'), 'Faltan tablas');
    assert(markdownBodyHtml.includes('<blockquote'), 'Falta cita blockquote');
    assert(markdownBodyHtml.includes('<pre') && markdownBodyHtml.includes('<code'), 'Faltan bloques de código');
    assert(markdownBodyHtml.includes('safe-code-example'), 'Se perdió bloque de código HTML documentado');
    assert(markdownBodyHtml.includes('https://example.com/docs'), 'Se perdió enlace HTTPS seguro');
    assert(markdownBodyHtml.includes('🚀') && markdownBodyHtml.includes('✅'), 'Se perdieron emojis');
    assert(markdownBodyHtml.includes('C:\\Users\\admin\\docs\\archivo.md'), 'Se alteró ruta Windows');
  });

  runTest('4. Endpoint raw.md conserva el archivo fuente original byte a byte sin sanitizar', () => {
    assert.strictEqual(Buffer.compare(securitySourceBuf, rawBuf), 0, 'raw.md fue alterado respecto al archivo original');
    const rawTxt = rawBuf.toString('utf-8');
    assert(rawTxt.includes('<script>window.__xssExecuted'), 'raw.md no conservó el texto fuente íntegro');
  });

  runTest('5. Generación nativa de robots.txt, sitemap.xml y llms.txt en raíz portable (/)', () => {
    const robots = fs.readFileSync(path.join(distRoot, 'robots.txt'), 'utf-8');
    const sitemap = fs.readFileSync(path.join(distRoot, 'sitemap.xml'), 'utf-8');
    const llms = fs.readFileSync(path.join(distRoot, 'llms.txt'), 'utf-8');

    assert(robots.includes('User-agent: *'), 'robots.txt sin User-agent');
    assert(robots.includes('Allow: /'), 'robots.txt sin Allow: /');
    assert(robots.includes('Disallow: /admin/'), 'robots.txt no excluye /admin/');
    assert(robots.includes('Sitemap: https://docs.example.org/sitemap.xml'), 'robots.txt sin Sitemap');

    assert(sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>'), 'sitemap.xml inválido');
    assert(sitemap.includes(`<loc>https://docs.example.org/d/${SECURITY_DOC_ID}/</loc>`), 'sitemap.xml no incluye documento');
    assert(!sitemap.includes('/admin/'), 'sitemap.xml no debe incluir /admin/');

    assert(llms.includes('# Public Document Hub'), 'llms.txt sin título');
    assert(llms.includes(`https://docs.example.org/d/${SECURITY_DOC_ID}/raw.md`), 'llms.txt no enlaza raw.md');
    assert(!llms.includes('/admin/'), 'llms.txt no debe incluir /admin/');
  });

  // Build 2: Escenario predeterminado oficial (GitHub Pages sin variables de entorno)
  runTest('6. Build predeterminado (GitHub Pages /publidoc): canonical, sanitización XSS, meta CSP y descubrimiento sin duplicaciones', () => {
    const distDefault = buildWorkspace(workspace, { useDefaults: true });

    const homeHtml = fs.readFileSync(path.join(distDefault, 'index.html'), 'utf-8');
    const ghHtml = fs.readFileSync(path.join(distDefault, 'd', SECURITY_DOC_ID, 'index.html'), 'utf-8');
    const ghBody = extractMarkdownBody(ghHtml);
    assertCleanMarkdownBody(ghBody, 'fixture-ghpages-default');
    assert(homeHtml.includes('<link rel="canonical" href="https://blueisazul.github.io/publidoc/">'), 'Canonical de portada incorrecto en build predeterminado');
    assert(ghHtml.includes(`<link rel="canonical" href="https://blueisazul.github.io/publidoc/d/${SECURITY_DOC_ID}/">`), 'Canonical de documento incorrecto en build predeterminado');
    assert(ghHtml.includes('http-equiv="Content-Security-Policy"'), 'Falta meta CSP en build GitHub Pages');
    assert(ghHtml.includes('src="/publidoc/js/doc-actions.js"'), 'Script externo no prefija /publidoc/');

    const robots = fs.readFileSync(path.join(distDefault, 'robots.txt'), 'utf-8');
    const sitemap = fs.readFileSync(path.join(distDefault, 'sitemap.xml'), 'utf-8');
    const llms = fs.readFileSync(path.join(distDefault, 'llms.txt'), 'utf-8');

    assert(robots.includes('Allow: /publidoc/'), 'robots.txt no respeta BASE_PATH en Allow');
    assert(robots.includes('Disallow: /publidoc/admin/'), 'robots.txt no respeta BASE_PATH en Disallow');
    assert(robots.includes('Sitemap: https://blueisazul.github.io/publidoc/sitemap.xml'), 'robots.txt no respeta BASE_PATH en Sitemap');
    assert(sitemap.includes(`<loc>https://blueisazul.github.io/publidoc/d/${SECURITY_DOC_ID}/</loc>`), 'sitemap.xml no respeta BASE_PATH');
    assert(llms.includes('Allow') === false);
    assert(llms.includes('# Public Document Hub'), 'llms.txt sin título');
    assert(llms.includes('Catalog JSON: https://blueisazul.github.io/publidoc/index.json'), 'llms.txt no enlaza index.json');
    assert(llms.includes(`https://blueisazul.github.io/publidoc/d/${SECURITY_DOC_ID}/raw.md`), 'llms.txt no respeta BASE_PATH');

    const indexJsonRaw = fs.readFileSync(path.join(distDefault, 'index.json'), 'utf-8');
    const catalog = JSON.parse(indexJsonRaw);
    assert.strictEqual(catalog.schemaVersion, '1.0', 'schemaVersion de index.json debe ser 1.0');
    assert.strictEqual(catalog.siteUrl, 'https://blueisazul.github.io/publidoc/', 'siteUrl de index.json incorrecto');
    assert(!('generatedAt' in catalog), 'index.json debe omitir generatedAt para garantizar reproducibilidad bit a bit');
    assert.strictEqual(catalog.totalDocuments, catalog.documents.length, 'totalDocuments no coincide con documents.length');
    assert(catalog.documents.length >= 1, 'index.json no contiene documentos');

    const ids = new Set();
    for (const doc of catalog.documents) {
      assert(!ids.has(doc.id), `UUID duplicado en index.json: ${doc.id}`);
      ids.add(doc.id);
      assert(doc.htmlUrl === `https://blueisazul.github.io/publidoc/d/${doc.id}/`, `htmlUrl inválido: ${doc.htmlUrl}`);
      assert(doc.rawUrl === `https://blueisazul.github.io/publidoc/d/${doc.id}/raw.md`, `rawUrl inválido: ${doc.rawUrl}`);
      assert(doc.description === null || typeof doc.description === 'string', 'description debe ser string o null');
      assert(!('body' in doc) && !('content' in doc), 'index.json no debe exponer el cuerpo del documento');
    }

    // Verificar orden determinista (updatedAt desc, desempate por id asc)
    for (let i = 1; i < catalog.documents.length; i++) {
      const prev = catalog.documents[i - 1];
      const curr = catalog.documents[i];
      const prevTime = new Date(prev.updatedAt || prev.createdAt).getTime();
      const currTime = new Date(curr.updatedAt || curr.createdAt).getTime();
      assert(
        prevTime > currTime || (prevTime === currTime && prev.id.localeCompare(curr.id, 'en') <= 0),
        `Orden no determinista en index.json entre ${prev.id} y ${curr.id}`
      );
    }

    // Verificar acción Descargar .md en tarjeta de portada y en página individual + paridad binaria
    assert(homeHtml.includes(`href="/publidoc/d/${SECURITY_DOC_ID}/raw.md"`), 'Portada sin enlace raw.md');
    assert(homeHtml.includes(`download="${SECURITY_DOC_ID}.md"`), 'Portada sin atributo download="{uuid}.md"');
    assert(homeHtml.includes('↓ Descargar .md'), 'Portada sin botón Descargar .md');
    assert(homeHtml.includes('Leer documento →') && homeHtml.includes('Ver Markdown (raw)'), 'Se perdieron acciones existentes en portada');
    assert(ghHtml.includes(`id="btn-download-md"`), 'Página de documento sin botón #btn-download-md');
    assert(ghHtml.includes(`download="${SECURITY_DOC_ID}.md"`), 'Página de documento sin atributo download="{uuid}.md"');

    const downloadTargetBuf = fs.readFileSync(path.join(distDefault, 'd', SECURITY_DOC_ID, 'raw.md'));
    assert.strictEqual(Buffer.compare(securitySourceBuf, downloadTargetBuf), 0, 'El archivo destino de descarga no coincide bit a bit con el fuente');

    for (const [label, content] of [['index.html', homeHtml], ['doc.html', ghHtml], ['robots.txt', robots], ['sitemap.xml', sitemap], ['llms.txt', llms], ['index.json', indexJsonRaw]]) {
      assert(!content.includes('/publidoc/publidoc'), `Duplicación /publidoc/publidoc detectada en ${label}`);
      assert(!/vercel\.app/i.test(content), `Referencia residual a vercel.app detectada en ${label}`);
      assert(!content.includes('src/content/'), `Ruta interna expuesta en ${label}`);
    }
  });

  runTest('7. Regresión PD-10: sin vercel.json ni referencias activas a Vercel en configuración y workflows', () => {
    assert(!fs.existsSync(path.join(ROOT_DIR, 'vercel.json')), 'vercel.json fue retirado en PD-10 y no debe existir');
    const activeFiles = [
      'astro.config.mjs',
      'package.json',
      '.github/workflows/ci.yml',
      '.github/workflows/deploy.yml',
      'public/admin/index.html',
      'public/admin/config.yml',
    ];
    for (const relPath of activeFiles) {
      const content = fs.readFileSync(path.join(ROOT_DIR, relPath), 'utf-8');
      assert(!/vercel\.app|VERCEL_ENV|VERCEL_URL|VERCEL_PROJECT/i.test(content), `Referencia activa a Vercel encontrada en ${relPath}`);
    }
  });

  runTest('8. Auditoría de dist/ real (si existe): 0 HTML ejecutable, consistencia de index.json y 0 referencias a Vercel', () => {
    const realDist = path.join(ROOT_DIR, 'dist');
    const realDistDocs = path.join(realDist, 'd');
    if (!fs.existsSync(realDistDocs)) return;

    for (const fileName of ['index.html', 'robots.txt', 'sitemap.xml', 'llms.txt', 'index.json']) {
      const filePath = path.join(realDist, fileName);
      if (!fs.existsSync(filePath)) continue;
      const content = fs.readFileSync(filePath, 'utf-8');
      assert(!/publidoc-2b3m\.vercel\.app/i.test(content), `dist/${fileName} contiene referencia al dominio retirado de Vercel`);
      assert(!content.includes('/publidoc/publidoc'), `dist/${fileName} contiene duplicación /publidoc/publidoc`);
    }

    const realDocsDir = path.join(ROOT_DIR, 'src', 'content', 'docs');
    const realDocIds = fs.readdirSync(realDocsDir).filter((f) => f.endsWith('.md')).map((f) => path.basename(f, '.md'));
    const realIndexJsonPath = path.join(realDist, 'index.json');
    if (fs.existsSync(realIndexJsonPath)) {
      const realCatalog = JSON.parse(fs.readFileSync(realIndexJsonPath, 'utf-8'));
      assert.strictEqual(realCatalog.totalDocuments, realDocIds.length, `dist/index.json (${realCatalog.totalDocuments}) no coincide con src/content/docs (${realDocIds.length})`);
      assert(!realCatalog.documents.some((d) => d.id === SECURITY_DOC_ID), 'dist/index.json contiene un fixture de pruebas');
    }

    const dirs = fs.readdirSync(realDistDocs, { withFileTypes: true }).filter((d) => d.isDirectory());
    for (const dir of dirs) {
      const htmlPath = path.join(realDistDocs, dir.name, 'index.html');
      if (!fs.existsSync(htmlPath)) continue;
      const html = fs.readFileSync(htmlPath, 'utf-8');
      const body = extractMarkdownBody(html);
      assertCleanMarkdownBody(body, `real-doc-${dir.name}`);
    }
    console.log(`   ↳ ${dirs.length} documentos compilados en dist/d/ y dist/index.json verificados con 0 HTML ejecutable y 0 refs a Vercel.`);
  });
} finally {
  cleanupWorkspace(workspace);
}

console.log(`\n======================================================`);
console.log(`RESUMEN SEGURIDAD Y DESCUBRIMIENTO: ${passedTests}/${totalTests} pruebas superadas.`);
console.log(`======================================================\n`);

if (passedTests !== totalTests) {
  process.exit(1);
}
