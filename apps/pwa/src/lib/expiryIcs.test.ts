import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { buildExpiryIcs, escapeIcsText, foldIcsLine } from './expiryIcs.ts';

const UID = 'cbf38d51-7256-47aa-8c31-94a878d89a5b';

describe('expiry reminder date', () => {
  it('uses the local calendar date 30 days before expiry', () => {
    const ics = buildExpiryIcs(new Date(2028, 2, 15, 23, 30), new Date(2028, 1, 1), UID);

    expect(ics).toContain('DTSTART;VALUE=DATE:20280214\r\n');
  });

  it('uses tomorrow when the reminder date has passed', () => {
    const ics = buildExpiryIcs(new Date(2027, 0, 15), new Date(2026, 11, 31, 23, 59), UID);

    expect(ics).toContain('DTSTART;VALUE=DATE:20270101\r\n');
  });

  it('keeps today when the reminder date is today, regardless of the hour', () => {
    const ics = buildExpiryIcs(new Date(2027, 0, 30, 0, 1), new Date(2026, 11, 31, 23, 59), UID);

    expect(ics).toContain('DTSTART;VALUE=DATE:20261231\r\n');
  });
});

describe('iCalendar text encoding', () => {
  it('escapes commas, semicolons, backslashes and all newline styles', () => {
    expect(escapeIcsText('uno,dos;tres\\cuatro\r\ncinco\nseis\rsiete/final')).toBe(
      String.raw`uno\,dos\;tres\\cuatro\ncinco\nseis\nsiete/final`,
    );
  });

  it('folds at 75 UTF-8 octets including continuation spaces, keeping code points intact', () => {
    const prefix = `DESCRIPTION:${'a'.repeat(61)}`;
    const line = `${prefix}${'🔔é'.repeat(30)}`;
    const folded = foldIcsLine(line);
    const physicalLines = folded.split('\r\n');

    expect(physicalLines.length).toBeGreaterThan(2);
    expect(physicalLines[0]).toBe(prefix);
    expect(physicalLines[1]).toBe(` ${'🔔é'.repeat(12)}`);
    expect(physicalLines.slice(1).every((part) => part.startsWith(' '))).toBe(true);
    expect(physicalLines.every((part) => Buffer.byteLength(part, 'utf8') <= 75)).toBe(true);
    expect(folded.replace(/\r\n /g, '')).toBe(line);
  });

  it('keeps a line of exactly 75 octets on a single line', () => {
    const line = `${'a'.repeat(73)}é`;

    expect(foldIcsLine(line)).toBe(line);
  });
});

it('serializes only the expiry date from the certificate and includes a display alarm', () => {
  const certificate = {
    notAfter: new Date(2027, 2, 31),
    name: 'Persona de Prueba',
    cedula: '0123456789',
    issuer: 'Emisor de Prueba',
  };
  const now = new Date(2027, 2, 1, 18, 15, 24, 123);
  const ics = buildExpiryIcs(certificate.notAfter, now, UID);

  for (const personalData of [certificate.name, certificate.cedula, certificate.issuer]) {
    expect(ics).not.toContain(personalData);
  }
  expect(ics.replace(/\r\n/g, '')).not.toMatch(/[\r\n]/);
  expect(ics.endsWith('\r\n')).toBe(true);
  expect(ics.replace(/\r\n /g, '').split('\r\n')).toEqual([
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Firmar EC//Recordatorio de renovación//ES',
    'BEGIN:VEVENT',
    `UID:${UID}`,
    `DTSTAMP:${now.toISOString().replace(/[-:]|\.\d{3}/g, '')}`,
    'DTSTART;VALUE=DATE:20270301',
    'SUMMARY:Renovar mi firma electrónica',
    String.raw`DESCRIPTION:Vencimiento: 2027-03-31\nhttps://tienda.firmar.ec/?utm_source=firmar_pwa&utm_medium=ics_reminder`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'TRIGGER:-P1D',
    'DESCRIPTION:Renovar mi firma electrónica',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ]);
});

it('keeps the serializer free of network and storage APIs', () => {
  const source = readFileSync(new URL('./expiryIcs.ts', import.meta.url), 'utf8');

  expect(source).not.toMatch(
    /\b(fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB)\b|document\s*\.\s*cookie/i,
  );
});
