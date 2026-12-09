import { STORE_URL } from './store.ts';

type StoreCtaOptions = {
  campaign: string;
  content: 'top' | 'tool';
} & ({ destinationPath: '/' | '/precios' } | { productId: string });

export function storeCtaLink(options: StoreCtaOptions): string {
  const { campaign, content } = options;
  const destination =
    'productId' in options
      ? `/checkout?productId=${encodeURIComponent(options.productId)}&`
      : `${options.destinationPath}?`;
  return `${STORE_URL}${destination}utm_source=landing&utm_medium=cta&utm_campaign=${encodeURIComponent(campaign)}&utm_content=${content}`;
}
