# ADR-001: Retiro de Vercel y Consolidación en GitHub Pages

- **Estado:** Aprobada e implementada (PD-10)
- **Fecha:** 2026-12-27
- **Contexto:** Public Document Hub mantenía inicialmente un despliegue dual en Vercel (`https://publidoc-2b3m.vercel.app/`) y GitHub Pages (`https://blueisazul.github.io/publidoc/`). Durante la verificación de producción en PD-09 se constató que `publidoc-2b3m.vercel.app` respondía `404 DEPLOYMENT_NOT_FOUND`, mientras que GitHub Pages operaba al 100 % sirviendo todos los documentos, `raw.md`, descubrimiento (`robots.txt`, `sitemap.xml`, `llms.txt`) y Sveltia CMS autoalojado.

## Decisión

Consolidar **GitHub Pages** (`https://blueisazul.github.io/publidoc/`) como único hosting público oficial del proyecto y retirar del repositorio toda configuración operativa de Vercel:

1. Fijar `SITE_URL=https://blueisazul.github.io` y `BASE_PATH=/publidoc` como valores predeterminados en `astro.config.mjs`, manteniendo sobrescritura por variables de entorno para portabilidad y desarrollo local.
2. Eliminar `vercel.json` del repositorio.
3. Mantener `.github/workflows/deploy.yml` (GitHub Pages) y `.github/workflows/ci.yml` (PRs y `workflow_dispatch`).
4. Conservar sin cambios la arquitectura de contenido (GitHub SSOT), Sveltia CMS autoalojado y el Cloudflare Worker OAuth existente.

## Consecuencias

### Positivas
- **Cero URLs duplicadas:** Un único dominio canónico oficial (`https://blueisazul.github.io/publidoc/`) para humanos, buscadores y agentes de IA.
- **Menor complejidad operativa:** Un solo pipeline de despliegue (`.github/workflows/deploy.yml`) y un proveedor menos que administrar.
- **Coste 0 USD y mayor cohesión:** El almacenamiento SSOT, CI/CD y hosting residen en GitHub.

### Limitaciones aceptadas
- GitHub Pages no permite configurar cabeceras HTTP personalizadas (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, ni `frame-ancestors 'none'` en HTTP CSP).
- Se asume explícitamente que `<meta http-equiv="Content-Security-Policy">` **no** sustituye a cabeceras HTTP como `frame-ancestors` o `X-Frame-Options`. La defensa principal contra XSS sigue garantizada en build-time por el sanitizador HAST sobre Astro 7/Sätteri (`hast-util-sanitize`), cero scripts inline y verificación SHA-384 de Sveltia CMS.
- No se añadirá ningún proxy, CDN ni Worker adicional para inyectar cabeceras, manteniendo simplicidad y presupuesto 0 USD.
