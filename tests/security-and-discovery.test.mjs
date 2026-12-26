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
  // Build 1: Escenario Vercel (raíz /)
  const distRoot = buildWorkspace(workspace, {
    siteUrl: 'https://publidoc-2b3m.vercel.app',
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

  runTest('5. Generación nativa de robots.txt, sitemap.xml y llms.txt en raíz (/)', () => {
    const robots = fs.readFileSync(path.join(distRoot, 'robots.txt'), 'utf-8');
    const sitemap = fs.readFileSync(path.join(distRoot, 'sitemap.xml'), 'utf-8');
    const llms = fs.readFileSync(path.join(distRoot, 'llms.txt'), 'utf-8');

    assert(robots.includes('User-agent: *'), 'robots.txt sin User-agent');
    assert(robots.includes('Allow: /'), 'robots.txt sin Allow: /');
    assert(robots.includes('Disallow: /admin/'), 'robots.txt no excluye /admin/');
    assert(robots.includes('Sitemap: https://publidoc-2b3m.vercel.app/sitemap.xml'), 'robots.txt sin Sitemap');

    assert(sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>'), 'sitemap.xml inválido');
    assert(sitemap.includes(`<loc>https://publidoc-2b3m.vercel.app/d/${SECURITY_DOC_ID}/</loc>`), 'sitemap.xml no incluye documento');
    assert(!sitemap.includes('/admin/'), 'sitemap.xml no debe incluir /admin/');

    assert(llms.includes('# Public Document Hub'), 'llms.txt sin título');
    assert(llms.includes(`https://publidoc-2b3m.vercel.app/d/${SECURITY_DOC_ID}/raw.md`), 'llms.txt no enlaza raw.md');
    assert(!llms.includes('/admin/'), 'llms.txt no debe incluir /admin/');
  });

  // Build 2: Escenario GitHub Pages (BASE_PATH=/publidoc)
  runTest('6. Escenario GitHub Pages (BASE_PATH=/publidoc): sanitización XSS, meta CSP, script externo y descubrimiento', () => {
    const distSub = buildWorkspace(workspace, {
      siteUrl: 'https://blueisazul.github.io',
      basePath: '/publidoc',
    });

    const ghHtml = fs.readFileSync(path.join(distSub, 'd', SECURITY_DOC_ID, 'index.html'), 'utf-8');
    const ghBody = extractMarkdownBody(ghHtml);
    assertCleanMarkdownBody(ghBody, 'fixture-ghpages');
    assert(ghHtml.includes('http-equiv="Content-Security-Policy"'), 'Falta meta CSP en build GitHub Pages');
    assert(ghHtml.includes('src="/publidoc/js/doc-actions.js"'), 'Script externo no prefija /publidoc/');

    const robots = fs.readFileSync(path.join(distSub, 'robots.txt'), 'utf-8');
    const sitemap = fs.readFileSync(path.join(distSub, 'sitemap.xml'), 'utf-8');
    const llms = fs.readFileSync(path.join(distSub, 'llms.txt'), 'utf-8');

    assert(robots.includes('Allow: /publidoc/'), 'robots.txt no respeta BASE_PATH en Allow');
    assert(robots.includes('Disallow: /publidoc/admin/'), 'robots.txt no respeta BASE_PATH en Disallow');
    assert(robots.includes('Sitemap: https://blueisazul.github.io/publidoc/sitemap.xml'), 'robots.txt no respeta BASE_PATH en Sitemap');
    assert(sitemap.includes(`<loc>https://blueisazul.github.io/publidoc/d/${SECURITY_DOC_ID}/</loc>`), 'sitemap.xml no respeta BASE_PATH');
    assert(llms.includes(`https://blueisazul.github.io/publidoc/d/${SECURITY_DOC_ID}/raw.md`), 'llms.txt no respeta BASE_PATH');
  });

  runTest('7. vercel.json declara cabeceras de seguridad y CSP para /d/(.*)', () => {
    const vercelConfig = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'vercel.json'), 'utf-8'));
    assert(Array.isArray(vercelConfig.headers) && vercelConfig.headers.length >= 2, 'vercel.json debe definir headers');
    const allHeaderKeys = vercelConfig.headers.flatMap((rule) => rule.headers.map((h) => h.key));
    assert(allHeaderKeys.includes('X-Content-Type-Options'), 'Falta X-Content-Type-Options');
    assert(allHeaderKeys.includes('X-Frame-Options'), 'Falta X-Frame-Options');
    assert(allHeaderKeys.includes('Referrer-Policy'), 'Falta Referrer-Policy');
    assert(allHeaderKeys.includes('Content-Security-Policy'), 'Falta Content-Security-Policy');
  });

  runTest('8. Auditoría de dist/ real (si existe): 0 HTML ejecutable en .markdown-body de todos los documentos', () => {
    const realDistDocs = path.join(ROOT_DIR, 'dist', 'd');
    if (!fs.existsSync(realDistDocs)) return;
    const dirs = fs.readdirSync(realDistDocs, { withFileTypes: true }).filter((d) => d.isDirectory());
    for (const dir of dirs) {
      const htmlPath = path.join(realDistDocs, dir.name, 'index.html');
      if (!fs.existsSync(htmlPath)) continue;
      const html = fs.readFileSync(htmlPath, 'utf-8');
      const body = extractMarkdownBody(html);
      assertCleanMarkdownBody(body, `real-doc-${dir.name}`);
    }
    console.log(`   ↳ ${dirs.length} documentos compilados en dist/d/ verificados con 0 HTML ejecutable.`);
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
