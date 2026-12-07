import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { STORE_URL } from '../src/lib/store.ts';

const dist = new URL('../dist/', import.meta.url);
const routes = [
  'firmar-documentos-en-linea',
  'en/sign-documents-online',
  'verificar-firma-pdf',
  'en/verify-pdf-signature',
  'precios',
  'en/pricing',
];

const built = existsSync(dist);
describe.skipIf(!built)(
  built ? 'CTA en HTML generado' : 'CTA omitidas: falta el build de la landing (dist/)',
  () => {
    it.each(routes)('%s tiene los dos enlaces de tienda en el contenido principal', (route) => {
      const html = readFileSync(new URL(`${route}/index.html`, dist), 'utf8');
      const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? '';
      const links = Array.from(main.matchAll(/<a\b[^>]*?\shref="([^"]+)"/gi), ([, href]) =>
        href?.replaceAll('&amp;', '&'),
      );
      const shop = links.filter((href) => href?.startsWith(`${STORE_URL}/`));
      const campaign = route.split('/').pop();
      const path = route === 'precios' || route === 'en/pricing' ? '/precios' : '/';
      expect(shop).toEqual(
        ['top', 'tool'].map(
          (content) =>
            `${STORE_URL}${path}?utm_source=landing&utm_medium=cta&utm_campaign=${campaign}&utm_content=${content}`,
        ),
      );
    });
  },
);
