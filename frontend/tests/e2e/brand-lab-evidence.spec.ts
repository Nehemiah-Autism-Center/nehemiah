import fs from 'node:fs';
import path from 'node:path';
import { expect, test, type Page } from './fixtures';
import { CANDIDATE_IDS, type PaletteId } from '../../src/features/brand-design-lab/data/palettes';
import {
  INITIAL_STATE,
  STORAGE_KEY,
  selectPalette,
  serialize,
} from '../../src/features/brand-design-lab/lib/state';
import { loadEverything } from './helpers';

/**
 * Review screenshots for the Brand Design Lab, against a lab-enabled build:
 *   CAPTURE_BRAND_EVIDENCE=1 PLAYWRIGHT_BASE_URL=http://localhost:3003 \
 *     pnpm exec playwright test brand-lab-evidence
 *
 * The site's photographs may show identifiable children whose consent is still pending, so the
 * images are written to a git-ignored folder and stay on this machine (see its README.md).
 */
const OUT = path.resolve(__dirname, '../../../docs/frontend-review/evidence-brand-lab');
const IDS: PaletteId[] = ['baseline', ...CANDIDATE_IDS];

test.skip(!process.env.CAPTURE_BRAND_EVIDENCE, 'set CAPTURE_BRAND_EVIDENCE=1 to capture');
test.beforeAll(() => fs.mkdirSync(OUT, { recursive: true }));
test.describe.configure({ timeout: 300_000 });

async function seed(page: Page, id: PaletteId) {
  await page.addInitScript(([key, value]) => localStorage.setItem(key, value), [
    STORAGE_KEY,
    serialize(selectPalette(INITIAL_STATE, id)),
  ] as const);
}

const shot = (page: Page, name: string, fullPage = false) =>
  page.screenshot({ path: path.join(OUT, `${name}.jpg`), type: 'jpeg', quality: 60, fullPage });

const name = (id: PaletteId) => id.toLowerCase();

for (const id of IDS) {
  test(`homepage ${id}: desktop and mobile`, async ({ page }) => {
    await seed(page, id);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/en', { waitUntil: 'networkidle' });
    await loadEverything(page);
    await shot(page, `home-desktop-${name(id)}-fold`);
    await shot(page, `home-desktop-${name(id)}`, true);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/en', { waitUntil: 'networkidle' });
    await loadEverything(page);
    await shot(page, `home-mobile-${name(id)}-fold`);
    await shot(page, `home-mobile-${name(id)}`, true);
  });
}

const INTERIOR: [string, PaletteId][] = [
  ['about', 'NAC-03'],
  ['services', 'NAC-02'],
  ['donate', 'NAC-07'],
  ['contact', 'NAC-08'],
  ['about', 'NAC-01'],
  ['donate', 'NAC-09'],
];

for (const [page_, id] of INTERIOR) {
  test(`interior ${page_} in ${id}`, async ({ page }) => {
    await seed(page, id);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/en/${page_}`, { waitUntil: 'networkidle' });
    await loadEverything(page);
    await shot(page, `${page_}-desktop-${name(id)}`, true);
  });
}

test('panel states', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/en', { waitUntil: 'networkidle' });
  await shot(page, 'panel-closed');

  await page.getByRole('button', { name: 'Open Brand Design Lab' }).click();
  const dialog = page.getByRole('dialog', { name: 'Brand Design Lab' });
  await dialog.locator('[data-collection-filter="all"]').click();
  await dialog.locator('[data-palette-option="NAC-08"] input').check();
  await page.waitForTimeout(500); // let the 150 ms transition-colors on buttons finish
  await shot(page, 'panel-open');

  const scrollTo = async (selector: string) => {
    await dialog.locator(selector).first().scrollIntoViewIfNeeded();
    await page.waitForTimeout(150);
  };
  await scrollTo('[data-palette-option="NAC-01"]');
  await shot(page, 'panel-palette-selector');

  await scrollTo('input[type="color"]');
  await shot(page, 'panel-custom-controls');

  await dialog.getByRole('textbox', { name: 'Accent', exact: true }).fill('#E89F3C');
  await expect(dialog.locator('[data-modified="true"]')).toHaveCount(1);
  await dialog.locator('[data-active-palette]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await shot(page, 'panel-modified-palette');

  await scrollTo('[data-check]');
  await shot(page, 'panel-accessibility-inspector');

  await scrollTo('select');
  await shot(page, 'panel-comparison');

  await scrollTo('button:has-text("Copy JSON")');
  await shot(page, 'panel-export-controls');

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload({ waitUntil: 'networkidle' });
  await page.getByRole('button', { name: 'Open Brand Design Lab' }).click();
  await shot(page, 'panel-mobile');
});
