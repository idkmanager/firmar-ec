import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const dist = new URL('../dist/', import.meta.url);
const readOutput = (path) => readFile(new URL(path, dist), 'utf8');
const store = 'https://tienda.firmar.ec';
const priceDescription =
  'Certificado .p12 con IVA: 1 año $23.60, 2 años $35.90 o 7 días $8.00. Mira cuál sirve para facturar, para trámites o para tu empresa, y compra en línea.';

function links(html, origin) {
  return [...html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/gi)]
    .map(([, href]) => new URL(href.replaceAll('&amp;', '&'), 'https://firmar.ec'))
    .filter((url) => url.origin === origin);
}

function storeLinks(html, medium) {
  return links(html, store).filter((url) => url.searchParams.get('utm_medium') === medium);
}

function assertStoreAttribution(url, campaign) {
  assert.equal(url.searchParams.get('utm_source'), 'landing');
  assert.equal(url.searchParams.get('utm_campaign'), campaign);
}

test('/precios/ publishes the purchase title and description', async () => {
  const html = await readOutput('precios/index.html');
  assert.equal(
    html.match(/<title>([^<]+)<\/title>/)?.[1],
    'Precio de firma electrónica en Ecuador y cuál te sirve — firmar.ec',
  );
  assert.equal(
    html.match(/<meta name="description" content="([^"]+)"/)?.[1],
    priceDescription,
  );
});

test('/precios/ publishes the effective date, table and structured data', async () => {
  const html = await readOutput('precios/index.html');
  assert.match(html, /Fecha de consulta: 1 de enero de 2027/);
  assert.match(html, /<time datetime="2027-01-01">1 de enero de 2027<\/time>/);
  assert.doesNotMatch(html, /16 de septiembre|\{\{(?:pricesDate|oneYear|twoYears|sevenDays)\}\}/i);
  const table = html.match(/<table\b[^>]*>[\s\S]*?<\/table>/)?.[0] ?? '';
  for (const [validity, price] of [['1 año', '23,60'], ['2 años', '35,90'], ['7 días', '8,00']]) {
    assert.match(table, new RegExp(`<td>${validity}</td>\\s*<td><strong>USD ${price}</strong>`));
  }

  const structured = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)]
    .map(([, data]) => JSON.parse(data));
  const article = structured.find((item) => item['@type'] === 'TechArticle');
  assert.equal(article?.description, priceDescription);
  assert.equal(article?.dateModified, '2027-01-01');
  const faq = structured.find((item) => item['@type'] === 'FAQPage');
  assert.match(faq?.mainEntity[0].acceptedAnswer.text ?? '', /USD 23,60 por un año/);
});

test('/precios/ offers three distinct checkouts below the heading and a catalogue link', async () => {
  const html = await readOutput('precios/index.html');
  const header = html.match(/<\/h1>([\s\S]*?)<\/header>/)?.[1] ?? '';
  const top = storeLinks(header, 'cta');
  assert.equal(top.length, 3);
  assert.equal(new Set(top.map((url) => url.searchParams.get('productId'))).size, 3);
  for (const url of top) {
    assert.equal(url.pathname, '/checkout');
    assert.match(url.searchParams.get('productId') ?? '', /^[a-f0-9-]{36}$/);
    assertStoreAttribution(url, 'precios');
    assert.equal(url.searchParams.get('utm_content'), 'top');
  }
  assert.match(header, /Comprar 1 año · \$23\.60[\s\S]+Comprar 2 años · \$35\.90[\s\S]+Comprar 7 días · \$8\.00/);
  assert.match(header, /aria-describedby="seven-day-restriction"/);
  assert.match(header, /No sirve para facturación electrónica del SRI/);
  const tool = storeLinks(html, 'cta').filter((url) => url.searchParams.get('utm_content') === 'tool');
  assert.equal(tool.length, 1);
  assert.equal(tool[0].pathname, '/precios');
  assertStoreAttribution(tool[0], 'precios');
});

test('no expired offer is left in the published HTML', async () => {
  for (const file of ['index.html', 'precios/index.html', 'renovar-licencia-de-conducir-en-linea/index.html', 'tramites-con-firma-electronica-ecuador/index.html']) {
    const html = await readOutput(file);
    assert.doesNotMatch(html, /store-offer|data-offer-label|19[.,]99|29[.,]99|31 de diciembre de 2026/, file);
  }
});

test('llms.txt publishes the dated store prices and landing URL', async () => {
  const llms = await readOutput('llms.txt');
  const section = llms.split('## Dónde comprar el certificado\n')[1]?.split('\n## ')[0] ?? '';
  assert.match(section, /\]\(https:\/\/tienda\.firmar\.ec\)/);
  assert.match(section, /IVA incluido al 1 de enero de 2027/);
  assert.match(section, /1 año: \$23\.60/);
  assert.match(section, /2 años: \$35\.90/);
  assert.match(section, /7 días: \$8\.00/);
  assert.match(section, /\]\(https:\/\/firmar\.ec\/precios\/\)/);
});

test('header, footer and certificate notices carry the current page campaign', async () => {
  const routes = [
    ['index.html', 'home', false],
    ['en/index.html', 'home', false],
    ['precios/index.html', 'precios', false],
    ['en/pricing/index.html', 'pricing', false],
    ['como-firmar-pdf/index.html', 'como-firmar-pdf', true],
    ['comparativos/firmaec/index.html', 'firmaec', false],
  ];
  for (const [file, campaign, hasNotice] of routes) {
    const html = await readOutput(file);
    for (const [medium, count] of [['header', 2], ['footer', 1], ['certnotice', Number(hasNotice)]]) {
      const matches = storeLinks(html, medium);
      assert.equal(matches.length, count, `${file}: ${medium}`);
      for (const url of matches) assertStoreAttribution(url, campaign);
    }
    const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0] ?? '';
    const [operator] = links(footer, 'https://idkmanager.com');
    assert.equal(
      operator?.href,
      `https://idkmanager.com/?utm_source=firmar.ec&utm_medium=footer&utm_campaign=cross_sell&utm_content=${campaign}`,
    );
  }
});

test('renewal links appear at the top of the guide and in the three contextual routes', async () => {
  const renewal = 'renovar-certificado-firma-electronica';
  const html = await readOutput(`${renewal}/index.html`);
  assert.match(html, /<title>Renovar firma electrónica en Ecuador: en línea, desde \$23\.60 — firmar\.ec<\/title>/);
  const renewalHeader = html.match(/<\/h1>([\s\S]*?)<\/header>/)?.[1] ?? '';
  assert.match(renewalHeader, /Renovar mi certificado en línea/);
  const [top] = storeLinks(renewalHeader, 'cta');
  assert.equal(top?.pathname, '/precios');
  assertStoreAttribution(top, renewal);

  for (const route of ['como-firmar-con-certificado-uanataca', 'validar-certificado', 'alternativa-firmaec']) {
    const guide = await readOutput(`${route}/index.html`);
    assert.match(guide, /¿Tu certificado vence pronto\?[\s\S]*?Renuévalo en línea/);
    const [cta] = storeLinks(guide, 'cta');
    assert.equal(cta?.pathname, '/precios');
    assertStoreAttribution(cta, route);
    if (route === 'validar-certificado') {
      assert.match(guide, /fechas de vigencia[\s\S]*?<\/blockquote>\s*<aside\b/);
    }
  }
});
