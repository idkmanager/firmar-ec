import type { Lang } from '../i18n/ui.ts';

export const certificatePricesDate = '2026-12-09';

export const certificatePlans = {
  oneYear: {
    price: 23.6,
    label: { es: '1 año', en: '1 year' },
    productId: '9d3facf1-1de3-45a5-bb11-e66884d26dc9',
  },
  twoYears: {
    price: 35.9,
    label: { es: '2 años', en: '2 years' },
    productId: 'fe88d029-6401-4ab0-96b4-1cb2d814c45d',
  },
  sevenDays: {
    price: 8,
    label: { es: '7 días', en: '7 days' },
    productId: '04f850af-0189-4bbd-b40a-1779c1651b2d',
  },
} as const;

export const sevenDayRestriction = 'No sirve para facturación electrónica del SRI.';

export function formatCertificatePrice(price: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === 'es' ? 'es-EC' : 'en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

export function formatCertificatePricesDate(lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-EC' : 'en-GB', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(certificatePricesDate));
}

// Keep the pricing paragraphs in their Markdown files and resolve just the
// store values, including in FAQs passed from frontmatter to ArticleSeo.
export function fillCertificatePrices(text: string, lang: Lang): string {
  return text.replace(
    /\{\{(pricesDate|oneYear|twoYears|sevenDays)\}\}/g,
    (_, key: keyof typeof certificatePlans | 'pricesDate') =>
      key === 'pricesDate'
        ? formatCertificatePricesDate(lang)
        : formatCertificatePrice(certificatePlans[key].price, lang),
  );
}
