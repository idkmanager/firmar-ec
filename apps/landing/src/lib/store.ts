/**
 * URL de la tienda de certificados (tienda.firmar.ec) para los CTA cruzados
 * firma→tienda. Overridable en build con PUBLIC_STORE_URL (p.ej. apuntar a QA);
 * default = tienda pública. Normalizada sin barra final para componer rutas.
 * (Vite tipa `import.meta.env` con índice de string → acceso directo válido,
 * igual que `PUBLIC_CF_BEACON_TOKEN` en Analytics.astro.)
 */
export const STORE_URL = (import.meta.env.PUBLIC_STORE_URL ?? 'https://tienda.firmar.ec').replace(
  /\/+$/,
  '',
);

/**
 * Slug de la página de origen, sin el prefijo de idioma.
 */
export function storeCampaign(pathname: string): string {
  return (
    pathname
      .replace(/^\/en(?=\/|$)/, '')
      .split('/')
      .filter(Boolean)
      .at(-1) ?? 'home'
  );
}

export function storeLink(medium: string, campaign?: string): string {
  const attribution = campaign ? `&utm_campaign=${encodeURIComponent(campaign)}` : '';
  return `${STORE_URL}/?utm_source=landing&utm_medium=${encodeURIComponent(medium)}${attribution}`;
}
