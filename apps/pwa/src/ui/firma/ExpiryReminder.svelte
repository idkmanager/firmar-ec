<script lang="ts">
import { buildExpiryIcs } from '../../lib/expiryIcs.ts';
import { getLang } from '../../lib/i18n.svelte.ts';
import Button from '../Button.svelte';

const { expiry }: { expiry: Date } = $props();

function downloadReminder(): void {
  const calendar = buildExpiryIcs(expiry, new Date(), crypto.randomUUID());
  const blob = new Blob([calendar], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.href = url;
  link.download = 'renovar-firma-ec.ics';
  link.hidden = true;

  try {
    document.body.append(link);
    link.click();
  } finally {
    link.remove();
    // Give the browser time to start the download before releasing the URL.
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
</script>

<Button variant="outline" size="sm" class="cursor-pointer touch-manipulation" onclick={downloadReminder}>
  <span class="i-lucide-calendar-plus text-base" aria-hidden="true"></span>
  {getLang() === 'es' ? 'Recordármelo' : 'Remind me'}
</Button>
