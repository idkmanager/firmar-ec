/**
 * check-store-cta — guarda HERMÉTICA (sin red) sobre el `dist` construido.
 *
 * Cada guía con tráfico de búsqueda debe llevar DOS CTA a la tienda, arriba y
 * junto a la herramienta, con los cuatro UTM que permiten medir qué página y
 * qué posición convierten: utm_source=landing, utm_medium=cta,
 * utm_campaign=<último segmento de la ruta>, utm_content=top|tool.
 *
 * Criterio: se filtra por utm_medium=cta, no por el número total de enlaces a
 * la tienda. Las tablas y las menciones de texto de precios enlazan también a
 * la tienda con otros utm_medium y no cuentan aquí.
 *
 * Corre dentro de `pnpm build` (ver package.json). Se comprueba en CI porque el
 * test de vitest con skipIf nunca corría: CI no construye la landing.
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const STORE_ORIGIN = 'https://tienda.firmar.ec';
const CONTENTS = ['top', 'tool'];
const ROUTES = [
  { route: 'firmar-documentos-en-linea', destination: '/' },
  { route: 'en/sign-documents-online', destination: '/' },
  { route: 'verificar-firma-pdf', destination: '/' },
  { route: 'en/verify-pdf-signature', destination: '/' },
  { route: 'precios', destination: '/precios' },
  { route: 'en/pricing', destination: '/precios' },
];

/** Hrefs de las anclas con utm_medium=cta que apuntan a la tienda. */
function ctaHrefs(html) {
  const hrefs = [...html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/gi)].map(([, href]) =>
    href.replaceAll('&amp;', '&'),
  );
  return hrefs.filter((href) => {
    try {
      const url = new URL(href);
      return url.origin === STORE_ORIGIN && url.searchParams.get('utm_medium') === 'cta';
    } catch {
      return false;
    }
  });
}

/** Errores de una página: debe haber exactamente un CTA por posición, con sus 4 UTM. */
function checkRoute({ route, destination }, html) {
  const campaign = route.split('/').pop();
  const errors = [];
  const hrefs = ctaHrefs(html);
  for (const content of CONTENTS) {
    const expected = new URL(`${STORE_ORIGIN}${destination}`);
    expected.search = new URLSearchParams({
      utm_source: 'landing',
      utm_medium: 'cta',
      utm_campaign: campaign,
      utm_content: content,
    }).toString();
    const matches = hrefs.filter((href) => {
      const url = new URL(href);
      return url.pathname === expected.pathname && url.searchParams.get('utm_content') === content;
    });
    if (matches.length !== 1) {
      errors.push(`${route}: esperaba 1 CTA de posición «${content}», encontré ${matches.length}`);
      continue;
    }
    if (matches[0] !== expected.href) {
      errors.push(`${route}: CTA «${content}» con UTM incorrectos\n      real:     ${matches[0]}\n      esperado: ${expected.href}`);
    }
  }
  return errors;
}

const errors = [];
for (const spec of ROUTES) {
  const html = await readFile(path.join(DIST, spec.route, 'index.html'), 'utf8');
  errors.push(...checkRoute(spec, html));
}

if (errors.length > 0) {
  console.error('check-store-cta FALLÓ:');
  for (const e of errors) console.error(`  • ${e}`);
  process.exit(1);
}
console.log(`check-store-cta OK: ${ROUTES.length} páginas con 2 CTA (top/tool) y UTM completos`);
