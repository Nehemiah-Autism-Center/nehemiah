import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from './fixtures';
import {
  CANDIDATE_IDS,
  CANDIDATE_PALETTES,
  type PaletteId,
} from '../../src/features/brand-design-lab/data/palettes';
import { contrastRatio } from '../../src/features/brand-design-lab/lib/color';
import {
  INITIAL_STATE,
  STORAGE_KEY,
  selectPalette,
  serialize,
  setProfile,
  tokensFor,
} from '../../src/features/brand-design-lab/lib/state';
import { PROFILE_IDS, type ProfileId } from '../../src/features/brand-design-lab/lib/tokens';
import { loadEverything, overflowingElements } from './helpers';

/**
 * Brand Design Lab (NAC-BRAND-001, extended by NAC-BRAND-002). NEXT_PUBLIC_ENABLE_BRAND_DESIGN_LAB is fixed at build time,
 * so each build is tested in its own run:
 *   BRAND_LAB_E2E=disabled  against a normal build (the lab must be absent and inert)
 *   BRAND_LAB_E2E=enabled   against a build made with NEXT_PUBLIC_ENABLE_BRAND_DESIGN_LAB=true
 */
const MODE = process.env.BRAND_LAB_E2E;
const TRIGGER = { name: 'Open Brand Design Lab' };
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

const rgb = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return `rgb(${r}, ${g}, ${b})`;
};
const ROUND_2 = CANDIDATE_PALETTES.filter((p) => p.collection === 'round-2').map((p) => p.id);
const stateFor = (id: PaletteId, profile: ProfileId = INITIAL_STATE.profile) =>
  setProfile(selectPalette(INITIAL_STATE, id), profile);
const tokens = (id: PaletteId, profile?: ProfileId) => tokensFor(stateFor(id, profile), id);

async function seed(page: Page, id: PaletteId, profile?: ProfileId) {
  await page.addInitScript(([key, value]) => localStorage.setItem(key, value), [
    STORAGE_KEY,
    serialize(stateFor(id, profile)),
  ] as const);
}

const rootVar = (page: Page, name: string) =>
  page.evaluate((n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim(), name);

/** Computed colours of four elements that carry the four brand roles on the home page. */
function brandSample(page: Page) {
  return page.evaluate(() => {
    const bg = (el: Element | null | undefined) => (el ? getComputedStyle(el).backgroundColor : '');
    const lightPrimary = [...document.querySelectorAll('main .bg-primary')].find(
      (el) => !el.closest('.on-dark'),
    );
    const secondary = document.querySelector('main a.border-charcoal');
    return {
      nav: bg(document.querySelector('header .bg-nav-bg')),
      donation: bg(document.querySelector('header a.bg-donation')),
      primary: bg(lightPrimary),
      secondary: secondary ? getComputedStyle(secondary).borderTopColor : '',
    };
  });
}

async function violations(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  return results.violations.map((v) => ({
    rule: v.id,
    nodes: v.nodes.slice(0, 3).map((n) => n.target.join(' ')),
  }));
}

/** Opens the drawer and, by default, lists all twenty palettes so any option can be checked. */
async function openLab(page: Page, filter: string | null = 'all') {
  await page.getByRole('button', TRIGGER).click();
  const dialog = page.getByRole('dialog', { name: 'Brand Design Lab' });
  await expect(dialog).toBeVisible();
  if (filter) await dialog.locator(`[data-collection-filter="${filter}"]`).click();
  return dialog;
}

const option = (page: Page, id: string) =>
  page.locator(`[data-palette-option="${id}"]`).getByRole('radio');
const profileOption = (page: Page, id: ProfileId) =>
  page.locator(`[data-profile-option="${id}"]`).getByRole('radio');
const listed = (page: Page) =>
  page
    .locator('li [data-palette-option]')
    .evaluateAll((els) => els.map((e) => e.getAttribute('data-palette-option')));

/** The header Support button: fill, label colour, inset edge and the bar behind it. */
function headerDonation(page: Page) {
  return page.evaluate(() => {
    const a = document.querySelector('header nav a.bg-donation, header a.bg-donation')!;
    const cs = getComputedStyle(a);
    const bar = getComputedStyle(a.closest('.bg-nav-bg')!).backgroundColor;
    return { bg: cs.backgroundColor, fg: cs.color, shadow: cs.boxShadow, bar };
  });
}
const hex = (rgbText: string) =>
  '#' +
  rgbText
    .match(/\d+/g)!
    .slice(0, 3)
    .map((n) => Number(n).toString(16).padStart(2, '0'))
    .join('');

// -------------------------------------------------------------------------------------------

test.describe('Brand Design Lab — disabled build', () => {
  test.skip(MODE !== 'disabled', 'run with BRAND_LAB_E2E=disabled against a normal build');

  test('renders no lab and ignores a saved experimental palette', async ({ page }) => {
    await seed(page, 'NAC-07');
    const scripts: string[] = [];
    page.on('response', async (res) => {
      if (res.url().endsWith('.js')) scripts.push(await res.text().catch(() => ''));
    });
    for (const path of ['/en', '/am', '/en/donate', '/en/contact']) {
      await page.goto(path, { waitUntil: 'networkidle' });
      await expect(page.getByRole('button', TRIGGER)).toHaveCount(0);
      await expect(page.getByRole('dialog')).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.getAttribute('style'))).toBeNull();
      expect(await rootVar(page, '--color-primary')).toBe('#80b53f');
      expect((await brandSample(page)).nav).toBe('rgb(51, 51, 51)');
    }
    const html = await (await page.request.get('/en')).text();
    expect(html).not.toContain(STORAGE_KEY);
    expect(scripts.some((s) => s.includes('Open Brand Design Lab'))).toBe(false);
  });
});

// -------------------------------------------------------------------------------------------

test.describe('Brand Design Lab — enabled build', () => {
  test.skip(MODE !== 'enabled', 'run with BRAND_LAB_E2E=enabled against a lab-enabled build');

  test('the trigger is on every public page and the original design is the default', async ({
    page,
  }) => {
    for (const path of [
      '/en',
      '/en/about',
      '/en/services',
      '/en/gallery',
      '/en/faq',
      '/am/donate',
    ]) {
      await page.goto(path);
      await expect(page.getByRole('button', TRIGGER)).toBeVisible();
    }
    expect(await page.evaluate(() => document.documentElement.getAttribute('style'))).toBeNull();
    expect((await brandSample(page)).nav).toBe('rgb(51, 51, 51)');
  });

  test('each palette applies primary, secondary and donation colours without a reload', async ({
    page,
  }) => {
    await page.goto('/en');
    await page.evaluate(() => ((window as unknown as { marker: number }).marker = 42));
    await openLab(page);
    for (const id of CANDIDATE_IDS) {
      await option(page, id).check();
      const t = tokens(id);
      await expect
        .poll(() => brandSample(page))
        .toEqual({
          nav: rgb(t['nav-bg']),
          donation: rgb(t.donation),
          primary: rgb(t.primary),
          secondary: rgb(t.charcoal),
        });
    }
    expect(await page.evaluate(() => (window as unknown as { marker?: number }).marker)).toBe(42);
  });

  test('the drawer stays readable in every palette', async ({ page }) => {
    await page.goto('/en');
    const dialog = await openLab(page);
    for (const id of ['baseline', ...CANDIDATE_IDS]) {
      await option(page, id).check();
      const look = await dialog.evaluate((el) => ({
        bg: getComputedStyle(el).backgroundColor,
        title: getComputedStyle(el.querySelector('h2')!).color,
      }));
      // Fixed neutral colours (Tailwind neutral-900 title on white), whatever the palette.
      expect(look).toEqual({ bg: 'rgb(255, 255, 255)', title: 'oklch(0.205 0 0)' });
    }
  });

  test('the palette survives navigation, refresh and switching language', async ({ page }) => {
    await page.goto('/en');
    await openLab(page);
    await option(page, 'NAC-03').check();
    await page.keyboard.press('Escape');
    const expected = tokens('NAC-03').primary;

    await page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'About' })
      .click();
    await expect(page).toHaveURL(/\/en\/about$/);
    expect(await rootVar(page, '--color-primary')).toBe(expected);

    await page.reload();
    expect(await rootVar(page, '--color-primary')).toBe(expected);

    await page.getByRole('link', { name: 'አማርኛ' }).first().click();
    await expect(page).toHaveURL(/\/am\/about$/);
    expect(await rootVar(page, '--color-primary')).toBe(expected);
    await page.reload();
    expect(await rootVar(page, '--color-primary')).toBe(expected);

    await page.getByRole('link', { name: 'English' }).first().click();
    await expect(page).toHaveURL(/\/en\/about$/);
    expect(await rootVar(page, '--color-primary')).toBe(expected);
  });

  test('custom colours apply at once, invalid input is refused, resets restore', async ({
    page,
  }) => {
    await page.goto('/en');
    const dialog = await openLab(page);
    await option(page, 'NAC-08').check();
    const field = dialog.getByRole('textbox', { name: /^Primary( Modified)?$/ });

    await field.fill('#7A1F5C');
    expect(await rootVar(page, '--color-primary')).toBe('#7A1F5C');
    await expect(dialog.locator('[data-modified="true"]')).toBeVisible();

    await field.fill('#12');
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    expect(await rootVar(page, '--color-primary')).toBe('#7A1F5C');
    await field.fill('red; background: url(x)');
    expect(await rootVar(page, '--color-primary')).toBe('#7A1F5C');

    await dialog.getByRole('button', { name: /Reset Primary to canonical/ }).click();
    expect(await rootVar(page, '--color-primary')).toBe('#205A8C');

    await field.fill('#7A1F5C');
    await dialog.getByRole('button', { name: /Reset palette/ }).click();
    expect(await rootVar(page, '--color-primary')).toBe('#205A8C');

    await dialog.getByRole('button', { name: /Restore original/ }).click();
    expect(await page.evaluate(() => document.documentElement.style.length)).toBe(0);
    // Buttons animate their colour (transition-colors), so wait for it to settle.
    await expect
      .poll(() => brandSample(page))
      .toEqual({
        nav: 'rgb(51, 51, 51)',
        donation: rgb('#80b53f'),
        primary: rgb('#80b53f'),
        secondary: 'rgb(51, 51, 51)',
      });
  });

  test('keyboard: open, move between palettes with arrows, Escape returns focus', async ({
    page,
  }) => {
    await page.goto('/en');
    const trigger = page.getByRole('button', TRIGGER);
    await trigger.focus();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog', { name: 'Brand Design Lab' });
    await expect(dialog).toBeVisible();
    expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);

    // A fresh session lists round 2: the arrow moves from the original design to NAC-11.
    await option(page, 'baseline').focus();
    await page.keyboard.press('ArrowDown');
    await expect(option(page, 'NAC-11')).toBeChecked();
    await expect(option(page, 'NAC-11')).toBeFocused();
    expect(await rootVar(page, '--color-primary')).toBe('#1647B8');

    // Filter buttons and favourite stars are ordinary buttons: Tab reaches them, Space toggles.
    const star = dialog.getByRole('button', { name: 'Favourite NAC-12 Midnight & Marigold' });
    await star.focus();
    await page.keyboard.press('Space');
    await expect(star).toHaveAttribute('aria-pressed', 'true');

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test('does not overlap Back to Top, mobile navigation still works, no overflow', async ({
    page,
  }) => {
    for (const viewport of [
      { width: 375, height: 812 },
      { width: 1440, height: 900 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto('/en');
      await page.evaluate(() => window.scrollTo(0, 2000));
      const backToTop = page.getByRole('button', { name: 'Back to top' });
      await expect(backToTop).toBeVisible();
      const a = (await page.getByRole('button', TRIGGER).boundingBox())!;
      const b = (await backToTop.boundingBox())!;
      const overlap =
        a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
      expect(overlap).toBe(false);
      expect(await overflowingElements(page)).toEqual([]);
    }

    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/en');
    await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible();
    await page.getByRole('dialog', { name: 'Menu' }).getByRole('link', { name: 'Contact' }).click();
    await expect(page).toHaveURL(/\/en\/contact$/);
  });

  test('switching palettes logs no console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('/en');
    await openLab(page);
    for (const id of [...CANDIDATE_IDS, 'baseline']) await option(page, id).check();
    await page.reload();
    await page.goto('/am/gallery');
    expect(errors).toEqual([]);
  });

  test('export and import controls work in a real browser', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/en');
    const dialog = await openLab(page);
    await option(page, 'NAC-02').check();
    await dialog.getByRole('button', { name: /Copy JSON/ }).click();
    await expect(dialog.getByText('palette JSON copied to the clipboard.')).toBeVisible();
    const json = await page.evaluate(() => navigator.clipboard.readText());
    expect(JSON.parse(json)).toMatchObject({ paletteId: 'NAC-02', schemaVersion: 1 });

    const download = page.waitForEvent('download');
    await dialog.getByRole('button', { name: /Download/ }).click();
    expect((await download).suggestedFilename()).toBe('nac-brand-palette-NAC-02.json');

    await dialog.getByRole('button', { name: /Restore original/ }).click();
    await dialog.getByRole('textbox', { name: /Import a palette export/ }).fill(json);
    await dialog.getByRole('button', { name: /^Import$/ }).click();
    await expect(option(page, 'NAC-02')).toBeChecked();
    expect(await rootVar(page, '--color-primary')).toBe('#386A62');
  });

  test('responsive: drawer fits and the page does not overflow (closed and open)', async ({
    page,
  }) => {
    const viewports = [
      [375, 812],
      [390, 844],
      [768, 1024],
      [1024, 768],
      [1440, 900],
      [1920, 1080],
    ];
    for (const id of ['baseline', 'NAC-08', 'NAC-03', 'NAC-07'] as const) {
      for (const [width, height] of viewports) {
        await page.setViewportSize({ width, height });
        await page.goto('/en');
        await openLab(page);
        await option(page, id).check();
        const box = (await page.getByRole('dialog', { name: 'Brand Design Lab' }).boundingBox())!;
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(width + 1);
        expect(box.y + box.height).toBeLessThanOrEqual(height + 1);
        expect(await overflowingElements(page), `${id} ${width} open`).toEqual([]);
        await page.keyboard.press('Escape');
        expect(await overflowingElements(page), `${id} ${width} closed`).toEqual([]);
      }
    }
  });

  // Axe matrix: the original and every round 2 palette (Brand Forward) on the full route set;
  // representative round 1 palettes and the other two profiles on a shorter set.
  const AXE_FULL = [
    '/en',
    '/en/about',
    '/en/services',
    '/en/donate',
    '/en/contact',
    '/en/faq',
    '/am',
  ];
  const AXE_SHORT = ['/en', '/en/gallery', '/am/donate'];
  const axeCases: [PaletteId, ProfileId | undefined, string[]][] = [
    ['baseline', undefined, AXE_FULL],
    ...ROUND_2.map((id) => [id, 'brand-forward', AXE_FULL] as [PaletteId, ProfileId, string[]]),
    ...(['NAC-01', 'NAC-03', 'NAC-08'] as const).map(
      (id) => [id, 'brand-forward', AXE_SHORT] as [PaletteId, ProfileId, string[]],
    ),
    ...(['classic', 'light-editorial'] as const).flatMap((profile) =>
      (['NAC-12', 'NAC-15', 'NAC-20'] as const).map(
        (id) => [id, profile, AXE_SHORT] as [PaletteId, ProfileId, string[]],
      ),
    ),
  ];
  for (const [id, profile, paths] of axeCases) {
    test(`axe: ${id}${profile ? ` (${profile})` : ''} has no WCAG A/AA violations`, async ({
      page,
    }) => {
      test.setTimeout(180_000); // several full page loads plus axe
      await seed(page, id, profile);
      for (const path of paths) {
        await page.goto(path, { waitUntil: 'networkidle' });
        await loadEverything(page);
        expect(await violations(page), `${id} ${path}`).toEqual([]);
      }
      // Mobile: the page and the open navigation menu.
      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto('/en', { waitUntil: 'networkidle' });
      expect(await violations(page), `${id} mobile`).toEqual([]);
      await page.getByRole('button', { name: 'Open menu' }).click();
      await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible();
      expect(await violations(page), `${id} mobile menu`).toEqual([]);
    });
  }

  test('axe: the open drawer has no violations (desktop and mobile)', async ({ page }) => {
    for (const [width, height] of [
      [1440, 900],
      [375, 812],
    ]) {
      await page.setViewportSize({ width, height });
      await page.goto('/en');
      await openLab(page);
      await option(page, 'NAC-05').check();
      expect(await violations(page), `${width}`).toEqual([]);
    }
  });

  test('axe: comparison, filters and favourites in the open drawer have no violations', async ({
    page,
  }) => {
    await page.goto('/en');
    const dialog = await openLab(page, null);
    await option(page, 'NAC-14').check();
    await dialog.getByRole('button', { name: 'Favourite NAC-14 Orchid & Jade' }).click();
    await dialog.locator('[data-collection-filter="favorites"]').click();
    await dialog.getByLabel('Compare the active palette with').selectOption('NAC-03');
    await dialog.getByLabel('Compare the active palette with').scrollIntoViewIfNeeded();
    expect(await violations(page)).toEqual([]);
  });

  // ---------------------------------------------------------------------------------------------
  // NAC-BRAND-002: collections, favourites, search, profiles, comparison, compatibility

  test('a fresh session lists round 2 and keeps the original design applied', async ({ page }) => {
    await page.goto('/en');
    const dialog = await openLab(page, null);
    await expect(dialog.locator('[data-collection-filter="round-2"]')).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(await listed(page)).toEqual(ROUND_2);
    await expect(option(page, 'baseline')).toBeChecked();
    expect(await page.evaluate(() => document.documentElement.getAttribute('style'))).toBeNull();
    for (const [filter, count] of [
      ['round-2', 10],
      ['round-1', 10],
      ['all', 20],
      ['favorites', 0],
      ['customized', 0],
    ] as const) {
      await expect(dialog.locator(`[data-collection-filter="${filter}"]`)).toContainText(
        `(${count})`,
      );
    }
  });

  test('Previous/Next follow the listed collection; filters, search and favourites persist', async ({
    page,
  }) => {
    await page.goto('/en');
    const dialog = await openLab(page, null);
    const position = dialog.locator('[data-palette-position]');
    await dialog.getByRole('button', { name: /Next/ }).click();
    await expect(position).toHaveText('1 of 10');
    expect(await rootVar(page, '--color-primary')).toBe('#1647B8');
    await dialog.getByRole('button', { name: /Previous/ }).click();
    await expect(position).toHaveText('10 of 10');
    expect(await rootVar(page, '--color-primary')).toBe('#A82431');

    await dialog.locator('[data-collection-filter="round-1"]').click();
    await expect(position).toHaveText('Not in this list');
    await dialog.getByRole('button', { name: /Next/ }).click();
    await expect(position).toHaveText('1 of 10');
    expect(await rootVar(page, '--color-primary')).toBe('#006B3C');

    await dialog.getByRole('searchbox', { name: /Search palettes/ }).fill('emerald');
    expect(await listed(page)).toEqual([]); // round 1 has no "emerald"
    await dialog.locator('[data-collection-filter="all"]').click();
    expect(await listed(page)).toEqual(['NAC-15']);
    await dialog.getByRole('searchbox', { name: /Search palettes/ }).fill('');

    for (const id of ['NAC-12', 'NAC-04']) {
      await dialog.locator(`[data-favorite-toggle="${id}"]`).click();
    }
    await dialog.locator('[data-collection-filter="favorites"]').click();
    expect(await listed(page)).toEqual(['NAC-04', 'NAC-12']);
    await dialog.getByRole('button', { name: /Next/ }).click();
    expect(await rootVar(page, '--color-primary')).toBe('#315C3B'); // NAC-04

    await page.reload();
    const again = await openLab(page, null);
    await expect(again.locator('[data-collection-filter="favorites"]')).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(await listed(page)).toEqual(['NAC-04', 'NAC-12']);
    await expect(option(page, 'NAC-04')).toBeChecked();
  });

  test('profiles change where colours go, persist, and Restore original removes them', async ({
    page,
  }) => {
    await page.goto('/en');
    await openLab(page);
    await option(page, 'NAC-11').check();
    await expect(profileOption(page, 'brand-forward')).toBeChecked();
    for (const profile of PROFILE_IDS) {
      await profileOption(page, profile).check();
      const t = tokens('NAC-11', profile);
      await expect.poll(async () => (await brandSample(page)).nav).toBe(rgb(t['nav-bg']));
      // An inactive main-menu link (Home is the active tab on /en); links fade over 150 ms.
      const navLink = page.locator('header .on-nav a', { hasText: 'About Us' });
      await expect
        .poll(() => navLink.evaluate((a) => getComputedStyle(a).color), { message: profile })
        .toBe(rgb(t['nav-text']));
    }
    await page.reload();
    expect(await rootVar(page, '--color-nav-bg')).toBe(
      tokens('NAC-11', 'light-editorial')['nav-bg'],
    );
    const again = await openLab(page);
    await again.getByRole('button', { name: /Restore original/ }).click();
    expect(await page.evaluate(() => document.documentElement.style.length)).toBe(0);
    expect((await brandSample(page)).nav).toBe('rgb(51, 51, 51)');
  });

  test('round 2 donation buttons use the donation fill, a readable label and a visible edge', async ({
    page,
  }) => {
    test.setTimeout(120_000);
    await page.goto('/en');
    const dialog = await openLab(page, null);
    for (const id of ROUND_2) {
      await option(page, id).check();
      for (const profile of PROFILE_IDS) {
        await profileOption(page, profile).check();
        const t = tokens(id, profile);
        await expect.poll(async () => (await headerDonation(page)).bg).toBe(rgb(t.donation));
        const d = await headerDonation(page);
        const label = `${id} ${profile}`;
        expect(contrastRatio(hex(d.fg), hex(d.bg)), label).toBeGreaterThanOrEqual(4.5);
        // When the fill alone is under 3:1 against the bar, an inset edge in a contrasting
        // colour must be drawn (it is transparent otherwise).
        if (contrastRatio(hex(d.bg), hex(d.bar)) < 3) {
          // Tailwind lists empty ring/shadow layers first; the inset edge is the last layer.
          const edge = d.shadow.match(/rgba?\([^)]*\)/g)?.at(-1) ?? '';
          expect(edge, label).not.toMatch(/rgba\(0, 0, 0, 0\)/);
          expect(contrastRatio(hex(edge), hex(d.bar)), label).toBeGreaterThanOrEqual(3);
        }
      }
    }
    await expect(dialog).toBeVisible();
  });

  test('comparison lists the original and all twenty palettes, grouped by round', async ({
    page,
  }) => {
    await page.goto('/en');
    const dialog = await openLab(page);
    await option(page, 'NAC-19').check();
    const select = dialog.getByLabel('Compare the active palette with');
    expect(await select.locator('option').count()).toBe(21);
    expect(
      await select.locator('optgroup').evaluateAll((g) => g.map((e) => e.getAttribute('label'))),
    ).toEqual(['Round 2', 'Round 1']);
    await select.selectOption('NAC-07');
    await expect(dialog.locator('figure figcaption').nth(1)).toHaveText(
      'NAC-07 — Generosity First',
    );
    await expect(dialog.locator('figure figcaption').nth(0)).toHaveText(
      'NAC-19 — Aubergine & Honey',
    );
  });

  test('round 1 saved preferences (NAC-BRAND-001 format) still apply before first paint', async ({
    page,
  }) => {
    const legacy = {
      version: 1,
      activeId: 'NAC-06',
      overrides: { 'NAC-06': { accent: '#ABCDEF' } },
      vars: { '--color-primary': '#356B4D', '--color-accent': '#ABCDEF' },
    };
    await page.addInitScript(([key, value]) => localStorage.setItem(key, value), [
      STORAGE_KEY,
      JSON.stringify(legacy),
    ] as const);
    await page.goto('/en');
    expect(await rootVar(page, '--color-primary')).toBe('#356B4D');
    const dialog = await openLab(page);
    await expect(option(page, 'NAC-06')).toBeChecked();
    await expect(dialog.getByRole('textbox', { name: /^Accent( Modified)?$/ })).toHaveValue(
      '#ABCDEF',
    );
    await expect(profileOption(page, 'brand-forward')).toBeChecked();
  });
});
