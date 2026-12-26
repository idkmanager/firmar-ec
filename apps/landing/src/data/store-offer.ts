import type { certificatePlans } from './certificate-prices.ts';

/**
 * Oferta temporal de tienda.firmar.ec, con fecha de inicio y de fin.
 *
 * Títulos, tablas, preguntas y JSON-LD llevan SIEMPRE el precio normal. El aviso
 * viaja oculto en el HTML, con su fecha completa, y el navegador solo lo muestra
 * mientras la oferta está vigente (ver StoreOffer.astro). Si nadie vuelve a
 * publicar la web después del 31, el visitante deja de verlo igualmente.
 *
 * Los importes se copian del catálogo de la tienda: cambiarlos aquí no cambia lo
 * que se cobra.
 */
export const storeOffer = {
  name: 'Oferta de fin de año',
  from: '2026-12-25T00:00:00-05:00',
  until: '2027-01-01T00:00:00-05:00',
  untilLabel: 'jueves 31 de diciembre de 2026',
  prices: { oneYear: 19.99, twoYears: 29.99 },
} as const;

export function offerPrice(plan: keyof typeof certificatePlans): number | undefined {
  const prices: Partial<Record<keyof typeof certificatePlans, number>> = storeOffer.prices;
  return prices[plan];
}
