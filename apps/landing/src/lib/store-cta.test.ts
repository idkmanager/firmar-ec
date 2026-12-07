import { describe, expect, it } from 'vitest';
import { storeCtaLink } from './store-cta.ts';
import { STORE_URL } from './store.ts';

const campaigns = [
  'firmar-documentos-en-linea',
  'sign-documents-online',
  'verificar-firma-pdf',
  'verify-pdf-signature',
  'precios',
  'pricing',
];

describe.each(campaigns)('storeCtaLink para %s', (campaign) => {
  it.each(['top', 'tool'] as const)('atribuye la posición %s', (content) => {
    const destinationPath = ['precios', 'pricing'].includes(campaign) ? '/precios' : '/';
    expect(storeCtaLink({ destinationPath, campaign, content })).toBe(
      `${STORE_URL}${destinationPath}?utm_source=landing&utm_medium=cta&utm_campaign=${campaign}&utm_content=${content}`,
    );
  });
});

it('codifica el valor completo de la campaña', () => {
  const url = storeCtaLink({ destinationPath: '/', campaign: 'firma & emisión', content: 'top' });
  expect(url).toContain('utm_campaign=firma%20%26%20emisi%C3%B3n&utm_content=top');
});
