import fs from 'node:fs';
import path from 'node:path';
import { expect, test, type Page } from './fixtures';
import {
  CANDIDATE_PALETTES,
  type PaletteId,
} from '../../src/features/brand-design-lab/data/palettes';
import {
  INITIAL_STATE,
  STORAGE_KEY,
  selectPalette,
  serialize,
  setProfile,
} from '../../src/features/brand-design-lab/lib/state';
import { PROFILES, type ProfileId } from '../../src/features/brand-design-lab/lib/tokens';
import { loadEverything } from './helpers';

/**
 * Round 2 review screenshots (NAC-BRAND-002), against a lab-enabled build:
 *   CAPTURE_BRAND_EVIDENCE_R2=1 PLAYWRIGHT_BASE_URL=http://127.0.0.1:3004 \
 *     pnpm exec playwright test brand-lab-evidence-r2 --workers=2
 *
 * File names: <page>-<device>-<palette>-<profile>[-fold|-<part>].jpg, listed by index.html.
 * The photographs may show identifiable children (consent pending), so everything here is
 * git-ignored and stays on this machine (see the folder's README.md).
 */
const OUT = path.resolve(__dirname, '../../../docs/frontend-review/evidence-brand-lab-round-2');
const ROUND_2 = CANDIDATE_PALETTES.filter((p) => p.collection === 'round-2').map((p) => p.id);
const DESKTOP = { width: 1440, height: 900 };
const MOBILE = { width: 390, height: 844 };

test.skip(!process.env.CAPTURE_BRAND_EVIDENCE_R2, 'set CAPTURE_BRAND_EVIDENCE_R2=1 to capture');
test.beforeAll(() => fs.mkdirSync(OUT, { recursive: true }));
test.describe.configure({ timeout: 300_000 });

async function seed(page: Page, id: PaletteId, profile: ProfileId) {
  const state = setProfile(selectPalette(INITIAL_STATE, id), profile);
  await page.addInitScript(([key, value]) => localStorage.setItem(key, value), [
    STORAGE_KEY,
    serialize(state),
  ] as const);
}

const file = (name: string) => path.join(OUT, `${name}.jpg`);
const shot = (page: Page, name: string, fullPage = false) =>
  page.screenshot({ path: file(name), type: 'jpeg', quality: 60, fullPage });
const tag = (id: PaletteId, profile: ProfileId) =>
  id === 'baseline' ? 'baseline-original' : `${id.toLowerCase()}-${profile}`;

async function open(page: Page, url: string, viewport: { width: number; height: number }) {
  await page.setViewportSize(viewport);
  await page.goto(url, { waitUntil: 'networkidle' });
  await loadEverything(page);
}

// Homepage, recommended profile (Brand Forward), plus the original: desktop and mobile.
for (const id of ['baseline', ...ROUND_2] as PaletteId[]) {
  test(`home ${id}: desktop and mobile, fold and full page`, async ({ page }) => {
    await seed(page, id, 'brand-forward');
    const t = tag(id, 'brand-forward');
    await open(page, '/en', DESKTOP);
    await shot(page, `home-desktop-${t}-fold`);
    await shot(page, `home-desktop-${t}`, true);
    for (const [part, selector] of [
      ['header', 'header'],
      ['stats', '#impact'],
      ['footer', 'footer'],
    ] as const) {
      await page
        .locator(selector)
        .first()
        .screenshot({ path: file(`home-desktop-${t}-${part}`), type: 'jpeg', quality: 70 });
    }
    await open(page, '/en', MOBILE);
    await shot(page, `home-mobile-${t}-fold`);
    await shot(page, `home-mobile-${t}`, true);
    // Amharic hero (heading and highlight over the photograph).
    await open(page, '/am', DESKTOP);
    await shot(page, `home-am-desktop-${t}-fold`);
    await open(page, '/am', MOBILE);
    await shot(page, `home-am-mobile-${t}-fold`);
  });
}

// The other two profiles: desktop fold and full page for every round 2 palette.
for (const id of ROUND_2) {
  test(`home ${id}: classic and light editorial`, async ({ page }) => {
    for (const profile of ['classic', 'light-editorial'] as const) {
      await seed(page, id, profile);
      await open(page, '/en', DESKTOP);
      await shot(page, `home-desktop-${tag(id, profile)}-fold`);
      await shot(page, `home-desktop-${tag(id, profile)}`, true);
    }
  });
}

const INTERIOR: [string, PaletteId, ProfileId][] = [
  ['about', 'NAC-12', 'brand-forward'],
  ['about', 'NAC-13', 'brand-forward'],
  ['services', 'NAC-15', 'brand-forward'],
  ['services', 'NAC-16', 'light-editorial'],
  ['donate', 'NAC-11', 'brand-forward'],
  ['donate', 'NAC-18', 'brand-forward'],
  ['contact', 'NAC-20', 'brand-forward'],
  ['contact', 'NAC-17', 'classic'],
  ['gallery', 'NAC-14', 'brand-forward'],
  ['faq', 'NAC-19', 'brand-forward'],
];

for (const [route, id, profile] of INTERIOR) {
  test(`interior ${route} in ${id} (${profile})`, async ({ page }) => {
    await seed(page, id, profile);
    await open(page, `/en/${route}`, DESKTOP);
    await shot(page, `${route}-desktop-${tag(id, profile)}`, true);
  });
}

test('mobile navigation open in four palettes', async ({ page }) => {
  for (const id of ['NAC-11', 'NAC-12', 'NAC-15', 'NAC-20'] as const) {
    await seed(page, id, 'brand-forward');
    await open(page, '/en', MOBILE);
    await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible();
    await page.waitForTimeout(400); // sheet slide-in
    await shot(page, `menu-mobile-${tag(id, 'brand-forward')}`);
  }
});

test('lab panel: filters, favourites, profiles and comparison', async ({ page }) => {
  await open(page, '/en', DESKTOP);
  await page.getByRole('button', { name: 'Open Brand Design Lab' }).click();
  const dialog = page.getByRole('dialog', { name: 'Brand Design Lab' });
  await dialog.locator('[data-palette-option="NAC-12"] input').check();
  for (const id of ['NAC-12', 'NAC-15'])
    await dialog.locator(`[data-favorite-toggle="${id}"]`).click();
  await page.waitForTimeout(400);
  await shot(page, 'lab-desktop-nac-12-brand-forward-panel-open');

  await dialog.locator('[data-profile-option]').first().scrollIntoViewIfNeeded();
  await shot(page, 'lab-desktop-nac-12-brand-forward-profiles');

  await dialog.locator('[data-collection-filter]').first().scrollIntoViewIfNeeded();
  await shot(page, 'lab-desktop-nac-12-brand-forward-round-2-list');

  await dialog.locator('[data-collection-filter="favorites"]').click();
  await shot(page, 'lab-desktop-nac-12-brand-forward-favourites');

  await dialog.locator('[data-collection-filter="all"]').click();
  await dialog.getByRole('searchbox', { name: /Search palettes/ }).fill('humanitarian');
  await shot(page, 'lab-desktop-nac-12-brand-forward-search');
  await dialog.getByRole('searchbox', { name: /Search palettes/ }).fill('');

  const select = dialog.getByLabel('Compare the active palette with');
  await select.selectOption('NAC-15');
  await select.scrollIntoViewIfNeeded();
  await page.waitForTimeout(150);
  await shot(page, 'lab-desktop-nac-12-brand-forward-comparison');

  await dialog.locator('[data-check]').first().scrollIntoViewIfNeeded();
  await shot(page, 'lab-desktop-nac-12-brand-forward-inspector');

  await page.setViewportSize(MOBILE);
  await page.reload({ waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Open Brand Design Lab' }).click();
  await page.waitForTimeout(400);
  await shot(page, 'lab-mobile-nac-12-brand-forward-panel-open');
});

// A standalone index of whatever is in the folder, grouped by palette, then page and device.
test.afterAll(() => {
  const files = fs
    .readdirSync(OUT)
    .filter((f) => f.endsWith('.jpg'))
    .sort();
  const names: Record<string, string> = Object.fromEntries([
    ['baseline', 'Original Generosity design'],
    ...CANDIDATE_PALETTES.map((p) => [p.id.toLowerCase(), `${p.id} — ${p.name}`]),
  ]);
  const profileNames: Record<string, string> = Object.fromEntries([
    ['original', 'its own colour placement'],
    ...PROFILES.map((p) => [p.id, p.label]),
  ]);
  const groups = new Map<string, string[]>();
  for (const f of files) {
    const m = f.match(/(baseline|nac-\d\d)-(original|classic|brand-forward|light-editorial)/);
    const key = m ? `${names[m[1]]} · ${profileNames[m[2]]}` : 'Other';
    groups.set(key, [...(groups.get(key) ?? []), f]);
  }
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const sorted = [...groups].sort(([a], [b]) =>
    a.startsWith('Original') ? -1 : b.startsWith('Original') ? 1 : a.localeCompare(b),
  );
  const sections = sorted
    .map(
      ([title, list], i) =>
        `<section id="g${i}"><h2>${esc(title)}</h2><ul>${list
          .map(
            (f) =>
              `<li><a href="${f}"><img src="${f}" alt="" loading="lazy"><span>${esc(f.replace(/\.jpg$/, ''))}</span></a></li>`,
          )
          .join('')}</ul></section>`,
    )
    .join('\n');
  const toc = sorted.map(([t], i) => `<li><a href="#g${i}">${esc(t)}</a></li>`).join('');
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>NAC Brand Design Lab — round 2 evidence</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
body{font:15px/1.5 system-ui,sans-serif;margin:0 auto;max-width:1400px;padding:1rem 1.5rem;color:#1a1a1a;background:#fff}
h1{font-size:1.5rem}h2{font-size:1.1rem;margin-top:2rem;border-bottom:1px solid #ccc;padding-bottom:.25rem}
ul{list-style:none;padding:0}section ul{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:1rem}
img{display:block;width:100%;height:150px;object-fit:cover;object-position:top;border:1px solid #bbb}
a{color:#0b4f8a}a:focus-visible{outline:3px solid #0b4f8a;outline-offset:2px}span{display:block;font-size:12px;word-break:break-all}
.note{background:#fff3cd;padding:.5rem .75rem;border-radius:4px}
</style></head><body>
<h1>Brand Design Lab — round 2 visual evidence</h1>
<p class="note">Local review only. The photographs may show identifiable children whose consent is pending: do not upload or forward these files.
Colours are experimental, not approved branding. ${files.length} screenshots.</p>
<p>File names read <code>page-device-palette-profile</code>; <code>-fold</code> is the first screen, otherwise the full page or the named part.</p>
<nav aria-label="Groups"><ul>${toc}</ul></nav>
${sections}
</body></html>`;
  // Each worker rewrites it from the folder, so the last one to finish lists everything.
  fs.writeFileSync(path.join(OUT, 'index.html'), html);
});
