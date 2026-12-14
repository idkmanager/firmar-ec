const SUMMARY = 'Renovar mi firma electrónica';
const RENEW_URL = 'https://tienda.firmar.ec/?utm_source=firmar_pwa&utm_medium=ics_reminder';
const CRLF = '\r\n';

export function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/[,;]/g, '\\$&')
    .replace(/\r\n|\r|\n/g, '\\n');
}

export function foldIcsLine(line: string): string {
  const encoder = new TextEncoder();
  let folded = '';
  let lineBytes = 0;

  for (const character of line) {
    const characterBytes = encoder.encode(character).length;
    if (lineBytes + characterBytes > 75) {
      folded += `${CRLF} `;
      lineBytes = 1;
    }
    folded += character;
    lineBytes += characterBytes;
  }
  return folded;
}

function localDate(date: Date, separator = ''): string {
  return [
    String(date.getFullYear()).padStart(4, '0'),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join(separator);
}

function addLocalDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function buildExpiryIcs(expiry: Date, now: Date, uid: string): string {
  const renewalDate = localDate(addLocalDays(expiry, -30));
  const start = renewalDate < localDate(now) ? localDate(addLocalDays(now, 1)) : renewalDate;
  const timestamp = now.toISOString().replace(/[-:]|\.\d{3}/g, '');
  const summary = escapeIcsText(SUMMARY);
  const description = escapeIcsText(`Vencimiento: ${localDate(expiry, '-')}\n${RENEW_URL}`);

  return (
    [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Firmar EC//Recordatorio de renovación//ES',
      'BEGIN:VEVENT',
      `UID:${escapeIcsText(uid)}`,
      `DTSTAMP:${timestamp}`,
      `DTSTART;VALUE=DATE:${start}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${description}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      'TRIGGER:-P1D',
      `DESCRIPTION:${summary}`,
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
    ]
      .map(foldIcsLine)
      .join(CRLF) + CRLF
  );
}
