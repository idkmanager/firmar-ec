import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
/**
 * E2E — quien tiene la firma vencida o por vencer ve dónde comprar la nueva, en
 * «Validar certificado» y en el error que impide firmar con un .p12 vencido.
 * Con la firma al día no aparece nada.
 */
import { type Page, expect, test } from '@playwright/test';
import forge from 'node-forge';

const HERE = dirname(fileURLToPath(import.meta.url));
const SIGNER_FIXTURES = resolve(HERE, '../../../../packages/signer/tests/fixtures');
const P12_EXPIRED = resolve(SIGNER_FIXTURES, 'cert-expired.p12');
const P12_VALID = resolve(HERE, 'fixtures/generated/test-signer.p12');
const PIN = 'test1234';
const DAY_MS = 86_400_000;

test.use({ locale: 'es-EC' });

function notAfter(path: string): Date {
  const asn1 = forge.asn1.fromDer(readFileSync(path).toString('binary'));
  const bags = forge.pkcs12.pkcs12FromAsn1(asn1, PIN).getBags({
    bagType: forge.pki.oids['certBag'] as string,
  });
  const cert = Object.values(bags).flat()[0]?.cert;
  if (!cert) throw new Error(`sin certificado en ${path}`);
  return cert.validity.notAfter;
}

async function validar(page: Page, path: string): Promise<void> {
  await page.goto('/#/validar-certificado');
  await page.locator('input[type="file"]').first().setInputFiles(path);
  await page.locator('input[type="password"]').first().fill(PIN);
  await page.getByRole('button', { name: /^Validar certificado$/ }).click();
  await expect(page.locator('dt').filter({ hasText: /^Titular$/ })).toBeVisible({
    timeout: 30_000,
  });
}

test('validar: una firma vencida lleva a comprar otra', async ({ page }) => {
  await validar(page, P12_EXPIRED);
  const notice = page.getByTestId('renew-cross-sell');
  await expect(notice).toContainText('Tu firma ya venció');
  await expect(notice.getByRole('link', { name: 'Comprar una nueva' })).toHaveAttribute(
    'href',
    /tienda\.firmar\.ec\/\?utm_source=firmar_pwa&utm_medium=validar_cert$/,
  );
});

test('validar: a diez días de vencer dice cuántos quedan y ofrece renovar', async ({ page }) => {
  await page.clock.setFixedTime(new Date(notAfter(P12_VALID).getTime() - 10 * DAY_MS));
  await validar(page, P12_VALID);
  const notice = page.getByTestId('renew-cross-sell');
  await expect(notice).toContainText('A tu firma le quedan 10 días');
  await expect(notice.getByRole('link', { name: 'Renovar mi firma' })).toBeVisible();
});

test('validar: con la firma al día no se ofrece nada', async ({ page }) => {
  await page.clock.setFixedTime(new Date(notAfter(P12_VALID).getTime() - 31.5 * DAY_MS));
  await validar(page, P12_VALID);
  await expect(page.getByTestId('renew-cross-sell')).toHaveCount(0);
});

test('firmar: el error de firma vencida ofrece comprar otra, no un recordatorio', async ({
  page,
}) => {
  await page.goto('/#/firmar');
  await page
    .locator('input[type="file"]')
    .first()
    .setInputFiles(resolve(HERE, 'fixtures/sample.pdf'));
  await page.locator('.sig-box').waitFor({ state: 'visible', timeout: 15_000 });
  await page
    .getByRole('button', { name: /^continuar$/i })
    .last()
    .click();
  await expect(page.getByRole('heading', { name: /tu certificado/i })).toBeVisible();
  await page.locator('input[type="file"]').first().setInputFiles(P12_EXPIRED);
  const pin = page.locator('input[type="password"]').first();
  await pin.fill(PIN);
  await pin.press('Enter');

  const alert = page.getByRole('alert').first();
  await expect(alert).toContainText('Necesitas uno nuevo para firmar');
  await expect(alert.getByRole('link', { name: 'Comprar una nueva' })).toHaveAttribute(
    'href',
    /utm_medium=firmar_cert_expired$/,
  );
  await expect(alert.getByRole('button', { name: 'Recordármelo' })).toHaveCount(0);
});
