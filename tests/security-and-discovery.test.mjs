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

console.log('=== SUITE DE SEGURIDAD XSS Y DESCUBRIMIENTO (PD-02) ===\n');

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
  const distRoot = buildWorkspace(workspace, {
    siteUrl: 'https://publidoc-2b3m.vercel.app',
    basePath: '/',
  });

  const renderedHtml = fs.readFileSync(path.join(distRoot, 'd', SECURITY_DOC_ID, 'index.html'), 'utf-8');
  const rawBuf = fs.readFileSync(path.join(distRoot, 'd', SECURITY_DOC_ID, 'raw.md'));
  const markdownBodyMatch = renderedHtml.match(/<div class="markdown-body">([\s\S]*?)<\/div>\s*<\/article>/);
  assert(markdownBodyMatch, 'No se encontró .markdown-body en el HTML renderizado');
  const markdownBodyHtml = markdownBodyMatch[1];

  runTest('1. HTML renderizado elimina etiquetas <script>, <iframe>, <object> y <svg>', () => {
    assert(!/<script\b/i.test(markdownBodyHtml), 'Se filtró una etiqueta <script> en .markdown-body');
    assert(!/<iframe\b/i.test(markdownBodyHtml), 'Se filtró una etiqueta <iframe> en .markdown-body');
    assert(!/<object\b/i.test(markdownBodyHtml), 'Se filtró una etiqueta <object> en .markdown-body');
    assert(!/<svg\b/i.test(markdownBodyHtml), 'Se filtró una etiqueta <svg> en .markdown-body');
    assert(!markdownBodyHtml.includes('evil.example/payload.js'), 'Se filtró URL de script externo');
    assert(!markdownBodyHtml.includes('__xssExecuted'), 'Se filtró payload de script');
  });

  runTest('2. HTML renderizado elimina eventos inline (onclick, onerror, onload, onmouseover)', () => {
    assert(!/\bonerror\s*=/i.test(markdownBodyHtml), 'Se filtró atributo onerror=');
    assert(!/\bonclick\s*=/i.test(markdownBodyHtml), 'Se filtró atributo onclick=');
    assert(!/\bonmouseover\s*=/i.test(markdownBodyHtml), 'Se filtró atributo onmouseover=');
    assert(!/\bonload\s*=/i.test(markdownBodyHtml), 'Se filtró atributo onload=');
  });

  runTest('3. HTML renderizado neutraliza protocolos javascript: y vbscript:', () => {
    assert(!/href\s*=\s*["']\s*javascript:/i.test(markdownBodyHtml), 'Se filtró enlace javascript:');
    assert(!/href\s*=\s*["']\s*vbscript:/i.test(markdownBodyHtml), 'Se filtró enlace vbscript:');
  });

  runTest('4. HTML renderizado conserva Markdown seguro (encabezados, listas, tablas, código, citas, Unicode, emojis, Windows)', () => {
    assert(markdownBodyHtml.includes('<h2') && markdownBodyHtml.includes('Contenido Markdown Seguro'), 'Falta encabezado <h2>');
    assert(markdownBodyHtml.includes('<h3'), 'Falta encabezado <h3>');
    assert(markdownBodyHtml.includes('<ul') && markdownBodyHtml.includes('<li'), 'Faltan listas');
    assert(markdownBodyHtml.includes('<table') && markdownBodyHtml.includes('Columna A'), 'Faltan tablas');
    assert(markdownBodyHtml.includes('<blockquote'), 'Falta cita blockquote');
    assert(markdownBodyHtml.includes('<pre') && markdownBodyHtml.includes('<code'), 'Faltan bloques de código');
    assert(markdownBodyHtml.includes('https://example.com/docs'), 'Se perdió enlace HTTPS seguro');
    assert(markdownBodyHtml.includes('🚀') && markdownBodyHtml.includes('✅'), 'Se perdieron emojis');
    assert(markdownBodyHtml.includes('C:\\Users\\admin\\docs\\archivo.md'), 'Se alteró ruta Windows');
  });

  runTest('5. Endpoint raw.md conserva el archivo fuente original byte a byte sin sanitizar', () => {
    assert.strictEqual(Buffer.compare(securitySourceBuf, rawBuf), 0, 'raw.md fue alterado respecto al archivo original');
    const rawTxt = rawBuf.toString('utf-8');
    assert(rawTxt.includes('<script>window.__xssExecuted'), 'raw.md no conservó el texto fuente íntegro');
  });

  runTest('6. Generación nativa de robots.txt, sitemap.xml y llms.txt en raíz (/)', () => {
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

  runTest('7. robots.txt, sitemap.xml y llms.txt respetan BASE_PATH=/publidoc', () => {
    const distSub = buildWorkspace(workspace, {
      siteUrl: 'https://blueisazul.github.io',
      basePath: '/publidoc',
    });

    const robots = fs.readFileSync(path.join(distSub, 'robots.txt'), 'utf-8');
    const sitemap = fs.readFileSync(path.join(distSub, 'sitemap.xml'), 'utf-8');
    const llms = fs.readFileSync(path.join(distSub, 'llms.txt'), 'utf-8');

    assert(robots.includes('Allow: /publidoc/'), 'robots.txt no respeta BASE_PATH en Allow');
    assert(robots.includes('Disallow: /publidoc/admin/'), 'robots.txt no respeta BASE_PATH en Disallow');
    assert(robots.includes('Sitemap: https://blueisazul.github.io/publidoc/sitemap.xml'), 'robots.txt no respeta BASE_PATH en Sitemap');
    assert(sitemap.includes(`<loc>https://blueisazul.github.io/publidoc/d/${SECURITY_DOC_ID}/</loc>`), 'sitemap.xml no respeta BASE_PATH');
    assert(llms.includes(`https://blueisazul.github.io/publidoc/d/${SECURITY_DOC_ID}/raw.md`), 'llms.txt no respeta BASE_PATH');
  });

  runTest('8. vercel.json declara cabeceras de seguridad y CSP para /d/(.*)', () => {
    const vercelConfig = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'vercel.json'), 'utf-8'));
    assert(Array.isArray(vercelConfig.headers) && vercelConfig.headers.length >= 2, 'vercel.json debe definir headers');
    const allHeaderKeys = vercelConfig.headers.flatMap((rule) => rule.headers.map((h) => h.key));
    assert(allHeaderKeys.includes('X-Content-Type-Options'), 'Falta X-Content-Type-Options');
    assert(allHeaderKeys.includes('X-Frame-Options'), 'Falta X-Frame-Options');
    assert(allHeaderKeys.includes('Referrer-Policy'), 'Falta Referrer-Policy');
    assert(allHeaderKeys.includes('Content-Security-Policy'), 'Falta Content-Security-Policy');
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
