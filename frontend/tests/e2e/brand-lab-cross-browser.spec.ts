import { expect, test, type Page } from './fixtures';
import {
  CANDIDATE_PALETTES,
  type CandidateId,
} from '../../src/features/brand-design-lab/data/palettes';
import {
  INITIAL_STATE,
  selectPalette,
  setProfile,
  tokensFor,
} from '../../src/features/brand-design-lab/lib/state';
import type { ProfileId } from '../../src/features/brand-design-lab/lib/tokens';

/**
 * Targeted Chromium / Firefox / WebKit matrix for the Brand Design Lab (NAC-BRAND-002), against
 * a lab-enabled build:
 *   CROSS_BROWSER=1 BRAND_LAB_E2E=enabled PLAYWRIGHT_BASE_URL=http://127.0.0.1:3004 \
 *     pnpm exec playwright test brand-lab-cross-browser
 */
test.skip(process.env.BRAND_LAB_E2E !== 'enabled', 'run with BRAND_LAB_E2E=enabled');

const ROUND_2 = CANDIDATE_PALETTES.filter((p) => p.collection === 'round-2').map((p) => p.id);
const REPRESENTATIVE: CandidateId[] = ['NAC-11', 'NAC-12', 'NAC-14', 'NAC-15', 'NAC-20'];
const tokens = (id: CandidateId, profile: ProfileId = 'brand-forward') =>
  tokensFor(setProfile(selectPalette(INITIAL_STATE, id), profile), id);
const rgb = (hex: string) =>
  `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ')})`;

async function openLab(page: Page) {
  await page.getByRole('button', { name: 'Open Brand Design Lab' }).click();
  const dialog = page.getByRole('dialog', { name: 'Brand Design Lab' });
  await expect(dialog).toBeVisible();
  await dialog.locator('[data-collection-filter="all"]').click();
  return dialog;
}
const option = (page: Page, id: string) =>
  page.locator(`[data-palette-option="${id}"]`).getByRole('radio');
const rootVar = (page: Page, name: string) =>
  page.evaluate((n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim(), name);

/** Computed colours of the nav bar, header Support button, a light primary fill and the body. */
const sample = (page: Page) =>
  page.evaluate(() => {
    const bg = (el: Element | null | undefined) => (el ? getComputedStyle(el).backgroundColor : '');
    return {
      nav: bg(document.querySelector('header .bg-nav-bg')),
      donation: bg(document.querySelector('header a.bg-donation')),
      primary: bg(
        [...document.querySelectorAll('main .bg-primary')].find((e) => !e.closest('.on-dark')),
      ),
      page: bg(document.body),
    };
  });

test('all ten round 2 palettes apply computed colours without a reload', async ({ page }) => {
  await page.goto('/en');
  await page.evaluate(() => ((window as unknown as { marker: number }).marker = 7));
  await openLab(page);
  for (const id of ROUND_2) {
    await option(page, id).check();
    const t = tokens(id);
    await expect
      .poll(() => sample(page), { message: id })
      .toEqual({
        nav: rgb(t['nav-bg']),
        donation: rgb(t.donation),
        primary: rgb(t.primary),
        page: rgb(t.background),
      });
  }
  expect(await page.evaluate(() => (window as unknown as { marker?: number }).marker)).toBe(7);
});

test('profiles, persistence, language switch and restore', async ({ page }) => {
  await page.goto('/en');
  const dialog = await openLab(page);
  for (const id of REPRESENTATIVE) {
    await option(page, id).check();
    for (const profile of ['classic', 'light-editorial', 'brand-forward'] as const) {
      await page.locator(`[data-profile-option="${profile}"]`).getByRole('radio').check();
      await expect
        .poll(async () => (await sample(page)).nav, { message: `${id} ${profile}` })
        .toBe(rgb(tokens(id, profile)['nav-bg']));
    }
  }
  await option(page, 'NAC-15').check();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await page.reload();
  expect(await rootVar(page, '--color-primary')).toBe('#202A35');
  await page.getByRole('link', { name: 'አማርኛ' }).first().click();
  await expect(page).toHaveURL(/\/am$/);
  expect(await rootVar(page, '--color-primary')).toBe('#202A35');
  const again = await openLab(page);
  await again.getByRole('button', { name: /Restore original/ }).click();
  expect(await page.evaluate(() => document.documentElement.style.length)).toBe(0);
  expect((await sample(page)).nav).toBe('rgb(51, 51, 51)');
});

test('colour picker and HEX field edit a colour; invalid input is refused', async ({ page }) => {
  await page.goto('/en');
  const dialog = await openLab(page);
  await option(page, 'NAC-12').check();
  const picker = dialog.locator('input[type="color"]').first();
  await picker.fill('#336699'); // native colour input: Playwright sets its value and fires input
  await expect.poll(() => rootVar(page, '--color-primary')).toBe('#336699');
  const field = dialog.getByRole('textbox', { name: /^Primary( Modified)?$/ });
  await field.fill('nope');
  await expect(field).toHaveAttribute('aria-invalid', 'true');
  expect(await rootVar(page, '--color-primary')).toBe('#336699');
  await dialog.getByRole('button', { name: /Reset palette/ }).click();
  expect(await rootVar(page, '--color-primary')).toBe('#172C4D');
});

test('drawer keyboard use: Escape closes and focus returns to the trigger', async ({ page }) => {
  await page.goto('/en');
  const trigger = page.getByRole('button', { name: 'Open Brand Design Lab' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Brand Design Lab' });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('mobile: navigation menu, drawer fit and donation button in round 2 palettes', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en');
  const dialog = await openLab(page);
  const box = (await dialog.boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(391);
  await option(page, 'NAC-20').check();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Open menu' }).click();
  const menu = page.getByRole('dialog', { name: 'Menu' });
  await expect(menu).toBeVisible();
  const support = menu.locator('a.bg-donation').first();
  await expect(support).toBeVisible();
  expect(await support.evaluate((a) => getComputedStyle(a).backgroundColor)).toBe(rgb('#176C48'));
  await menu.getByRole('link', { name: 'Contact' }).click();
  await expect(page).toHaveURL(/\/en\/contact$/);
  expect(await rootVar(page, '--color-primary')).toBe('#A82431');
});

test('export: JSON download and import round trip', async ({ page }) => {
  await page.goto('/en');
  const dialog = await openLab(page);
  await option(page, 'NAC-14').check();
  const download = page.waitForEvent('download');
  await dialog.getByRole('button', { name: /Download/ }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe('nac-brand-palette-NAC-14.json');
  const text = await (await import('node:fs')).promises.readFile((await file.path())!, 'utf8');
  expect(JSON.parse(text)).toMatchObject({
    paletteId: 'NAC-14',
    collection: 'round-2',
    profile: 'brand-forward',
  });
  await dialog.getByRole('button', { name: /Restore original/ }).click();
  await dialog.getByRole('textbox', { name: /Import a palette export/ }).fill(text);
  await dialog.getByRole('button', { name: /^Import$/ }).click();
  await expect(option(page, 'NAC-14')).toBeChecked();
  expect(await rootVar(page, '--color-primary')).toBe('#653073');
});

for (const path of ['/en/about', '/en/services', '/en/donate', '/en/contact', '/en/faq']) {
  test(`interior page ${path} renders NAC-12 colours`, async ({ page }) => {
    await page.goto('/en');
    await openLab(page);
    await option(page, 'NAC-12').check();
    await page.goto(path);
    const t = tokens('NAC-12');
    await expect.poll(async () => (await sample(page)).nav).toBe(rgb(t['nav-bg']));
    expect((await sample(page)).donation).toBe(rgb(t.donation));
  });
}
