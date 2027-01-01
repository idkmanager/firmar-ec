<script lang="ts">
import { getLang } from '../../lib/i18n.svelte.ts';
import { renewalState } from '../../lib/renewal.ts';
import { storeLink } from '../../lib/storeLink.ts';

interface Props {
  /** Caducidad (notAfter) del certificado. Nunca sale de esta pantalla. */
  validUntil: Date;
  /** Superficie que muestra el aviso, para la atribución de la tienda. */
  medium: string;
  /** Solo el botón, para avisos que ya explican que la firma venció. */
  linkOnly?: boolean;
  class?: string;
}

const { validUntil, medium, linkOnly = false, class: className = '' }: Props = $props();

const headingId = $props.id();
const es = $derived(getLang() === 'es');
const state = $derived(renewalState(validUntil, new Date()));
const dateLabel = $derived(validUntil.toLocaleDateString());

const heading = $derived.by((): string => {
  if (state.kind === 'expired') return es ? 'Tu firma ya venció' : 'Your certificate has expired';
  if (state.kind === 'none') return '';
  if (state.days === 0) return es ? 'Tu firma vence hoy' : 'Your certificate expires today';
  if (state.days === 1) return es ? 'A tu firma le queda 1 día' : 'Your certificate has 1 day left';
  return es
    ? `A tu firma le quedan ${state.days} días`
    : `Your certificate has ${state.days} days left`;
});

const detail = $derived.by((): string => {
  if (state.kind === 'expired') {
    return es
      ? `Venció el ${dateLabel}. Compra una nueva en línea y vuelve a firmar.`
      : `It expired on ${dateLabel}. Buy a new one online to sign again.`;
  }
  return es
    ? `Vence el ${dateLabel}. Compra la nueva con tiempo para no dejar de firmar.`
    : `It expires on ${dateLabel}. Buy the new one in time to keep signing.`;
});
</script>

{#snippet buyLink()}
  <a
    href={storeLink(medium)}
    target="_blank"
    rel="noopener noreferrer"
    class="inline-flex items-center justify-center gap-2 h-11 px-5 whitespace-nowrap rounded-md bg-brand-500 hover:bg-brand-600 text-white font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
  >
    {state.kind === 'expired'
      ? es ? 'Comprar una nueva' : 'Buy a new one'
      : es ? 'Renovar mi firma' : 'Renew my certificate'}
    <span class="i-lucide-arrow-up-right text-base" aria-hidden="true"></span>
  </a>
{/snippet}

{#if state.kind !== 'none' && linkOnly}
  {@render buyLink()}
{:else if state.kind !== 'none'}
  <section
    class="rounded-2xl border border-warn-500/40 bg-warn-500/10 p-5 md:p-6 text-left {className}"
    aria-labelledby={headingId}
    data-testid="renew-cross-sell"
  >
    <h2 id={headingId} class="font-display font-semibold text-base mb-1 flex items-center gap-2">
      <span class="i-lucide-alert-triangle text-base text-warn-500 shrink-0" aria-hidden="true"></span>
      {heading}
    </h2>
    <p class="text-sm text-ink-600 dark:text-ink-300 mb-4">{detail}</p>
    {@render buyLink()}
  </section>
{/if}
