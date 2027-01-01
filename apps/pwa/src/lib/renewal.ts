/** Días que faltan para ofrecer la renovación en la tienda. */
export const RENEW_THRESHOLD_DAYS = 30;
const DAY_MS = 86_400_000;

export type RenewalState =
  | { readonly kind: 'none' }
  | { readonly kind: 'expired' }
  | { readonly kind: 'expiring'; readonly days: number };

/** Decide si toca ofrecer la renovación. Solo lee la fecha de caducidad. */
export function renewalState(validUntil: Date, now: Date): RenewalState {
  const msLeft = validUntil.getTime() - now.getTime();
  if (Number.isNaN(msLeft)) return { kind: 'none' };
  if (msLeft < 0) return { kind: 'expired' };
  const days = Math.floor(msLeft / DAY_MS);
  return days <= RENEW_THRESHOLD_DAYS ? { kind: 'expiring', days } : { kind: 'none' };
}
