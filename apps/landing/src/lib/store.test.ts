import { describe, expect, it } from 'vitest';
import { storeCampaign, storeLink } from './store.ts';

describe('storeLink', () => {
  it('conserva el enlace del hero sin campaña', () => {
    expect(storeLink('hero')).toBe('https://tienda.firmar.ec/?utm_source=landing&utm_medium=hero');
  });

  it.each(['header', 'footer', 'certnotice'])('atribuye la página de origen en %s', (medium) => {
    expect(storeLink(medium, 'precios')).toBe(
      `https://tienda.firmar.ec/?utm_source=landing&utm_medium=${medium}&utm_campaign=precios`,
    );
  });
});

it.each([
  ['/', 'home'],
  ['/en/', 'home'],
  ['/precios/', 'precios'],
  ['/en/pricing/', 'pricing'],
  ['/comparativos/firmaec/', 'firmaec'],
])('usa el slug de %s como campaña', (pathname, campaign) => {
  expect(storeCampaign(pathname)).toBe(campaign);
});
