import { STORE_URL } from './store.ts';

interface StoreCtaOptions {
  destinationPath: '/' | '/precios';
  campaign: string;
  content: 'top' | 'tool';
}

export function storeCtaLink({ destinationPath, campaign, content }: StoreCtaOptions): string {
  return `${STORE_URL}${destinationPath}?utm_source=landing&utm_medium=cta&utm_campaign=${encodeURIComponent(campaign)}&utm_content=${encodeURIComponent(content)}`;
}
