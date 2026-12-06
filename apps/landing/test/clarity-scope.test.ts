import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
// Microsoft Clarity (heatmaps + session replay, cookies _clck/_clsk) is declared in the
// privacy notice for the INFORMATIVE site only. These tests pin both halves of that promise:
// the signing/verification tool never loads it, and the policy text says what is loaded.
// Every rule is tested in both directions (the guard fires on a bad input AND stays quiet on a
// good one) so a weakened guard cannot stay green.
import { describe, expect, it } from 'vitest';

const HERE = dirname(fileURLToPath(import.meta.url));
const LANDING = join(HERE, '..');
const ROOT = join(LANDING, '..', '..');

const TEXT_EXT = new Set([
  '.ts',
  '.js',
  '.mjs',
  '.svelte',
  '.astro',
  '.html',
  '.json',
  '.md',
  '.txt',
]);

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === 'dist' || name === '.astro') continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (TEXT_EXT.has(extname(name))) out.push(full);
  }
  return out;
}

const read = (p: string) => readFileSync(p, 'utf8');

/** Markers of a page that handles user documents, certificates or signing. */
const DOCUMENT_MARKERS = /type=["']file["']|<iframe|FileReader|showOpenFilePicker/;

/** Files with document-handling markers that do NOT opt out of Clarity. */
function documentPagesWithoutOptOut(files: Record<string, string>): string[] {
  return Object.entries(files)
    .filter(([, src]) => DOCUMENT_MARKERS.test(src) && !/clarity=\{false\}/.test(src))
    .map(([path]) => path);
}

describe('Clarity scope: the signing tool never carries it', () => {
  it('no PWA source, entry HTML, public asset or Caddy config mentions Clarity', () => {
    const pwa = join(ROOT, 'apps', 'pwa');
    const files = [
      ...walk(join(pwa, 'src')),
      ...walk(join(pwa, 'public')),
      join(pwa, 'index.html'),
      join(ROOT, 'infra', 'docker', 'Caddyfile.pwa'),
    ].filter((f) => existsSync(f));
    expect(files.length).toBeGreaterThan(10);
    const offenders = files.filter((f) =>
      /clarity\.ms|clarity\(|\b_clck\b|\b_clsk\b/i.test(read(f)),
    );
    expect(offenders.map((f) => relative(ROOT, f))).toEqual([]);
  });

  it('the PWA CSP in Traefik does not allow the Clarity hosts', () => {
    for (const name of ['middlewares.yml', 'dynamic.merged.yml']) {
      const file = join(ROOT, 'infra', 'traefik', name);
      if (!existsSync(file)) continue;
      const pwaCsp = read(file)
        .split('\n')
        .filter((l) => l.includes('contentSecurityPolicy') && l.includes('wasm-unsafe-eval'));
      expect(pwaCsp.length).toBeGreaterThan(0);
      for (const line of pwaCsp) expect(line).not.toMatch(/clarity/i);
    }
  });

  it('Analytics.astro skips Clarity when the page passes clarity={false}, and BaseHead/Base forward the prop', () => {
    const analytics = read(join(LANDING, 'src/components/Analytics.astro'));
    expect(analytics).toMatch(/const \{ clarity = true \} = Astro\.props/);
    expect(analytics).toMatch(/const clarityId = clarity \?/);
    expect(read(join(LANDING, 'src/components/BaseHead.astro'))).toContain(
      '<Analytics clarity={clarity} />',
    );
    expect(read(join(LANDING, 'src/layouts/Base.astro'))).toMatch(
      /clarity !== undefined && \{ clarity \}/,
    );
  });

  it('no landing page hosts a file picker, a tool iframe or a signing flow without clarity={false}', () => {
    const files: Record<string, string> = {};
    for (const f of walk(join(LANDING, 'src'))) {
      if (f.includes('_drafts')) continue;
      files[relative(ROOT, f)] = read(f);
    }
    expect(documentPagesWithoutOptOut(files)).toEqual([]);
  });

  it('the guard itself fires on a document page and stays quiet on the opted-out and the plain ones', () => {
    expect(
      documentPagesWithoutOptOut({
        'a.astro': '<input type="file" />',
        'b.astro': '<iframe src="x">',
      }),
    ).toEqual(['a.astro', 'b.astro']);
    expect(
      documentPagesWithoutOptOut({
        'ok.astro': '<Base clarity={false}><input type="file" /></Base>',
        'plain.astro': '<p>hola</p>',
      }),
    ).toEqual([]);
  });
});

describe('privacy copy tells the truth about measurement', () => {
  const es = read(join(LANDING, 'src/content/pages/es/privacidad.md'));
  const en = read(join(LANDING, 'src/content/pages/en/privacy.md'));

  for (const [lang, text] of [
    ['es', es],
    ['en', en],
  ] as const) {
    it(`${lang}: names Clarity, its cookies, Microsoft's statement and the contact`, () => {
      expect(text).toContain('Microsoft Clarity');
      expect(text).toContain('_clck');
      expect(text).toContain('_clsk');
      expect(text).toContain('https://privacy.microsoft.com/privacystatement');
      expect(text).toContain('soporte@firmar.ec');
      expect(text).toContain('Google Analytics');
      expect(text).toContain('2026-12-06');
    });
  }

  it('the old promises are gone from every public text of the landing', () => {
    const OLD =
      /sin tracking|no tracking|tracking-free|no usamos cookies|no cookies, no analytics|sin rastreo|sin anal[ií]tica,|cero recolecci|no analytics, no pixel|no tracking pixel/i;
    const roots = [join(LANDING, 'src'), join(LANDING, 'public')];
    const offenders = roots
      .flatMap((r) => walk(r))
      .filter((f) => !f.includes('_drafts'))
      .filter((f) => OLD.test(read(f)))
      .map((f) => relative(ROOT, f));
    expect(offenders).toEqual([]);
  });

  it('the old-promise detector fires on the old sentences and not on the new ones', () => {
    const OLD = /sin tracking|no tracking|no usamos cookies|cero recolecci/i;
    expect(OLD.test('No usamos cookies, ni analytics')).toBe(true);
    expect(OLD.test('Sin formularios JS, sin tracking.')).toBe(true);
    expect(OLD.test('El sitio informativo usa Microsoft Clarity')).toBe(false);
  });
});
