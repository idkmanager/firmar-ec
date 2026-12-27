import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';
import UnoCSS from '@unocss/astro';
import { readFileSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, URL } from 'node:url';
import { appVersionDefine } from '../pwa/appVersion.ts';
import {
  certificatePlans,
  certificatePricesDate,
  fillCertificatePrices,
  formatCertificatePricesDate,
  sevenDayRestriction,
} from './src/data/certificate-prices.ts';
import { ROUTE_MAP } from './src/i18n/utils.ts';

// Sitemap hreflang: @astrojs/sitemap's i18n option only pairs URLs with the
// same slug modulo the locale segment (e.g. /faq/ ↔ /en/faq/). Our EN slugs are
// translated (/seguridad/ ↔ /en/security/), so those pairs never auto-link.
// This serialize hook attaches the correct xhtml:link alternates per URL using
// ROUTE_MAP (the single source of ES↔EN route pairs). In-page <link hreflang>
// were already correct; this reinforces them at the sitemap level.
const SITE = 'https://firmar.ec';
const stripSlash = (p) => p.replace(/\/+$/, '') || '/';
const ROUTE_PAIRS = Object.values(ROUTE_MAP);
const pairForPath = (pathname) => {
  const n = stripSlash(pathname);
  return ROUTE_PAIRS.find((m) => stripSlash(m.es) === n || stripSlash(m.en) === n) ?? null;
};

// `lastmod` HONESTO por pagina.
//
// Antes se emitia `lastmod: new Date()`: el sello del BUILD, identico en las 68
// URLs y contradiciendo el `dateModified` de las propias paginas. Un `lastmod`
// uniforme es una senal falsa — Google la detecta, deja de fiarse del sitemap y
// degrada la programacion de rastreo justo de lo que SI cambia. Medido el
// 2026-08-24: 68/68 URLs con la misma marca de tiempo.
//
// Ahora la fecha sale del frontmatter de cada pagina: `dateModified`, o
// `datePublished` si nunca se modifico (que es exactamente lo mismo). Una pagina
// SIN fecha declarada no recibe `lastmod`: omitirlo es honesto, inventarlo no.
const readDate = (file) => {
  try {
    const head = readFileSync(new URL(file, import.meta.url), 'utf8').slice(0, 1200);
    const mod = head.match(/^\s*dateModified\s*:\s*["']?(\d{4}-\d{2}-\d{2})/m);
    if (mod) return mod[1];
    const pub = head.match(/^\s*datePublished\s*:\s*["']?(\d{4}-\d{2}-\d{2})/m);
    return pub ? pub[1] : null;
  } catch {
    return null;
  }
};
const LASTMOD = {};
for (const [key, pair] of Object.entries(ROUTE_MAP)) {
  if (key === 'precios') {
    LASTMOD[stripSlash(pair.es)] = certificatePricesDate;
    LASTMOD[stripSlash(pair.en)] = certificatePricesDate;
    continue;
  }
  const es = readDate(`./src/content/pages/es/${key}.md`);
  if (es) LASTMOD[stripSlash(pair.es)] = es;
  const enStem = stripSlash(pair.en).split('/').pop();
  const en = readDate(`./src/content/pages/en/${enStem}.md`);
  if (en) LASTMOD[stripSlash(pair.en)] = en;
}
// Páginas solo en español: no están en ROUTE_MAP porque no tienen pareja /en/.
for (const slug of ['renovar-licencia-de-conducir-en-linea', 'tramites-con-firma-electronica-ecuador']) {
  const date = readDate(`./src/content/pages/es/${slug}.md`);
  if (date) LASTMOD[`/${slug}`] = date;
}

function remarkCertificatePrices() {
  return (tree, file) => {
    const lang = file.path?.match(
      /[\\/]pages[\\/](es|en)[\\/](?:precios|pricing|comparativa-emisores-ecuador|certificate-issuers-ecuador)\.md$/,
    )?.[1];
    if (!lang) return;

    function fillText(node) {
      if (node.type === 'text') node.value = fillCertificatePrices(node.value, lang);
      for (const child of node.children ?? []) fillText(child);
    }
    fillText(tree);
  };
}

// The discovery index in public/ remains editable by the existing GEO workflow.
// Add the catalogue data to the published copy after Astro copies static assets.
const certificatePricesDiscovery = {
  name: 'certificate-prices-discovery',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const output = new URL('llms.txt', dir);
      const index = await readFile(output, 'utf8');
      const offers = Object.entries(certificatePlans).map(
        ([key, { label, price }]) => `- ${label.es}: $${price.toFixed(2)}${key === 'sevenDays' ? `. ${sevenDayRestriction}` : ''}`,
      );
      const prices = [
        `- Precios con IVA incluido al ${formatCertificatePricesDate('es')}:`,
        ...offers,
      ].join('\n');
      await writeFile(output, index.replace('<!-- certificate-prices -->', prices));
    },
  },
};

export default defineConfig({
  site: 'https://firmar.ec',
  output: 'static',
  compressHTML: true,
  // 'always' to match directory-format output served by Caddy. With 'never',
  // canonical/sitemap/hreflang emit slashless URLs that 308-redirect (SEO fix
  // 2026-05-23): self-referential canonicals + sitemap without redirects.
  trailingSlash: 'always',
  build: {
    inlineStylesheets: 'always',
    assets: '_astro',
    format: 'directory',
  },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
    // No fallback — pages/en/index.astro serves EN home; pages/en/*.astro have explicit EN content
  },
  markdown: { remarkPlugins: [remarkCertificatePrices] },
  integrations: [
    certificatePricesDiscovery,
    UnoCSS({ injectReset: '@styles/reset.css' }),
    svelte({ extensions: ['.svelte'] }),
    sitemap({
      i18n: {
        defaultLocale: 'es',
        locales: { es: 'es-EC', en: 'en-US' },
      },
      changefreq: 'weekly',
      priority: 0.7,
      serialize(item) {
        const path = new URL(item.url).pathname;
        const real = LASTMOD[stripSlash(path)];
        if (real) item.lastmod = real;
        else delete item.lastmod;
        const pair = pairForPath(path);
        if (pair) {
          item.links = [
            { lang: 'es-EC', url: SITE + pair.es },
            { lang: 'en-US', url: SITE + pair.en },
            { lang: 'x-default', url: SITE + pair.es },
          ];
        }
        return item;
      },
    }),
  ],
  vite: {
    // `softwareVersion` del JSON-LD sale de apps/pwa/package.json, la misma
    // fuente que el pie de la app. Estaba escrito a mano y se quedó en 0.9.14
    // mientras la PWA iba por 0.25.x: el dato que leen buscadores e IA decía
    // una versión que no existía desde hacía meses.
    define: appVersionDefine(),
    resolve: {
      alias: {
        '@styles': fileURLToPath(new URL('./src/styles', import.meta.url)),
      },
    },
    build: {
      cssMinify: 'lightningcss',
      minify: 'esbuild',
      target: 'es2022',
    },
  },
});
