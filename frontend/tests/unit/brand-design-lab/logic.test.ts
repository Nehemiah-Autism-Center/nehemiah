import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import {
  BASE_TOKEN_KEYS,
  CANDIDATE_IDS,
  CANDIDATE_PALETTES,
  getCandidate,
} from '@/features/brand-design-lab/data/palettes';
import {
  contrastRatio,
  ensureContrast,
  formatRatio,
  interactiveShade,
  normalizeHex,
  pickForeground,
} from '@/features/brand-design-lab/lib/color';
import { runChecks } from '@/features/brand-design-lab/lib/checks';
import {
  BASELINE_TOKENS,
  PROFILE_IDS,
  TOKEN_NAMES,
  deriveTokens,
  toCssVars,
} from '@/features/brand-design-lab/lib/tokens';
import {
  INITIAL_STATE,
  SCHEMA_VERSION,
  applyImport,
  buildExport,
  effectiveBase,
  isModified,
  parseStored,
  resetAll,
  resetPalette,
  resetToken,
  selectPalette,
  serialize,
  setToken,
  setCollection,
  setProfile,
  stepPalette,
  toggleFavorite,
  tokensFor,
  visibleIds,
  filterCounts,
} from '@/features/brand-design-lab/lib/state';

/** Work order NAC-BRAND-001, section 5, transcribed independently of the registry. */
const SPEC: Record<string, string[]> = {
  'NAC-01': [
    '#006B3C',
    '#005BAA',
    '#F4CF36',
    '#C92530',
    '#FAFAF6',
    '#FFFFFF',
    '#E8F3EC',
    '#142D23',
    '#43534B',
    '#D5E3D9',
  ],
  'NAC-02': [
    '#386A62',
    '#A95043',
    '#E7BC69',
    '#A33D35',
    '#FBF7F0',
    '#FFFFFF',
    '#E5EFE9',
    '#263B35',
    '#505C56',
    '#DADFD5',
  ],
  'NAC-03': [
    '#173D65',
    '#287A70',
    '#D7AC52',
    '#246B56',
    '#F5F7FA',
    '#FFFFFF',
    '#E8EFF6',
    '#14283F',
    '#475569',
    '#D5DEE8',
  ],
  'NAC-04': [
    '#315C3B',
    '#923F37',
    '#D9AE45',
    '#923F37',
    '#FBF6EB',
    '#FFFFFF',
    '#EBEDDE',
    '#283728',
    '#55594B',
    '#DDDCCB',
  ],
  'NAC-05': [
    '#51468A',
    '#246F80',
    '#E9BA55',
    '#51468A',
    '#F8F7FC',
    '#FFFFFF',
    '#EDEAF7',
    '#30294C',
    '#58546A',
    '#DFDBEC',
  ],
  'NAC-06': [
    '#356B4D',
    '#537D83',
    '#D5B56D',
    '#245A3B',
    '#F5F8F2',
    '#FFFFFF',
    '#E3EDE0',
    '#233D2C',
    '#4D5E50',
    '#D3E0D0',
  ],
  'NAC-07': [
    '#803D3B',
    '#326B5C',
    '#E7B967',
    '#A73540',
    '#FCF7F3',
    '#FFFFFF',
    '#F4E8E2',
    '#422C2A',
    '#62514D',
    '#E5D7CF',
  ],
  'NAC-08': [
    '#205A8C',
    '#37785D',
    '#F0C65A',
    '#B53E3E',
    '#F3F8FC',
    '#FFFFFF',
    '#E2EDF7',
    '#19334B',
    '#465C70',
    '#D2DFEA',
  ],
  'NAC-09': [
    '#304B43',
    '#626D82',
    '#C9A66B',
    '#304B43',
    '#F7F5F0',
    '#FFFFFF',
    '#EAEDE7',
    '#252E29',
    '#535B55',
    '#DCDDD5',
  ],
  'NAC-10': [
    '#145C60',
    '#76518A',
    '#E5BC58',
    '#B13E44',
    '#F5F9F8',
    '#FFFFFF',
    '#E1EFEC',
    '#183737',
    '#465D5D',
    '#D0E1DD',
  ],
  // Work order NAC-BRAND-002, section 6 (same token order).
  'NAC-11': '#1647B8 #08746F #FFCB47 #BF431A #F5F8FF #FFFFFF #E5ECFF #10234D #34445E #CCD9F4'.split(
    ' ',
  ),
  'NAC-12': '#172C4D #006B64 #FFCA3A #A64B00 #FFFDF6 #FFFFFF #FFF1CB #14233B #39465A #E8DDBF'.split(
    ' ',
  ),
  'NAC-13': '#A3402C #51468A #F7BB83 #203A88 #FFF8F3 #FFFFFF #FBE5D9 #402922 #5A443C #EAD4C9'.split(
    ' ',
  ),
  'NAC-14': '#653073 #08785B #F6C74E #AD2E5C #FCF7FF #FFFFFF #EFE0F6 #34213E #52445C #E3D3E9'.split(
    ' ',
  ),
  'NAC-15': '#202A35 #006D49 #E9BC52 #B74626 #F9F8F4 #FFFFFF #E5F2EA #19252C #414C50 #D5DDD7'.split(
    ' ',
  ),
  'NAC-16': '#006C82 #1846A3 #F8D44B #B93C59 #F3FCFC #FFFFFF #DDF3F3 #143943 #35535C #C5E3E5'.split(
    ' ',
  ),
  'NAC-17': '#942554 #243D85 #FFB86C #006C5A #FFF7FA #FFFFFF #F8DFEB #412137 #594455 #E8CFDD'.split(
    ' ',
  ),
  'NAC-18': '#176B36 #283E83 #F4CD32 #A92034 #F7FBF4 #FFFFFF #E3F2E2 #183728 #405345 #D0E4D0'.split(
    ' ',
  ),
  'NAC-19': '#42295D #946000 #EBCB87 #006E75 #FFFBF4 #FFFFFF #F2E7D5 #332441 #51485A #E5D9C8'.split(
    ' ',
  ),
  'NAC-20': '#A82431 #1C3972 #70D7C9 #176C48 #FAF8F8 #FFFFFF #E4F4F1 #282A39 #494B58 #D9DDE5'.split(
    ' ',
  ),
};

/** NAC-BRAND-002 section 16: minimum white-text ratio over primary, secondary and donation. */
const R2_WHITE_MIN: Record<string, number> = {
  'NAC-11': 5.21,
  'NAC-12': 5.79,
  'NAC-13': 6.31,
  'NAC-14': 5.46,
  'NAC-15': 5.36,
  'NAC-16': 5.45,
  'NAC-17': 6.38,
  'NAC-18': 6.58,
  'NAC-19': 5.34,
  'NAC-20': 6.41,
};

describe('palette registry', () => {
  it('has exactly twenty candidates (21 configurations with the original) in canonical order', () => {
    expect(CANDIDATE_PALETTES).toHaveLength(20);
    expect(new Set(CANDIDATE_PALETTES.map((p) => p.id)).size).toBe(20);
    expect(CANDIDATE_PALETTES.map((p) => p.id)).toEqual([...CANDIDATE_IDS]);
    expect(CANDIDATE_PALETTES.map((p) => p.order)).toEqual(CANDIDATE_IDS.map((_, i) => i + 1));
    expect(Object.keys(SPEC)).toEqual([...CANDIDATE_IDS]);
  });

  it('assigns NAC-01..10 to round 1 and NAC-11..20 to round 2', () => {
    const ids = (c: string) =>
      CANDIDATE_PALETTES.filter((p) => p.collection === c).map((p) => p.id);
    expect(ids('round-1')).toEqual(CANDIDATE_IDS.slice(0, 10));
    expect(ids('round-2')).toEqual(CANDIDATE_IDS.slice(10));
  });

  it('matches every canonical HEX value of both specifications (200 values)', () => {
    for (const p of CANDIDATE_PALETTES) {
      expect(BASE_TOKEN_KEYS.map((k) => p.base[k])).toEqual(SPEC[p.id]);
    }
  });

  it('reproduces the round 2 white-text minimums of the work order', () => {
    for (const p of CANDIDATE_PALETTES.filter((c) => c.collection === 'round-2')) {
      const min = Math.min(
        ...[p.base.primary, p.base.secondary, p.base.donation].map((c) =>
          contrastRatio('#FFFFFF', c),
        ),
      );
      // The work order's figures are rounded to 2 decimals (NAC-11 is 5.2069, i.e. 5.20 truncated).
      expect(Math.round(min * 100) / 100, p.id).toBe(R2_WHITE_MIN[p.id]);
      expect(min, p.id).toBeGreaterThan(4.5);
    }
  });

  it('is immutable', () => {
    const p = getCandidate('NAC-01')!;
    expect(Object.isFrozen(CANDIDATE_PALETTES)).toBe(true);
    expect(Object.isFrozen(p)).toBe(true);
    expect(Object.isFrozen(p.base)).toBe(true);
    expect(() => {
      (p.base as Record<string, string>).primary = '#000000';
    }).toThrow();
  });

  it('keeps the baseline token map identical to the @theme block in globals.css', () => {
    const css = readFileSync(path.resolve(__dirname, '../../../src/app/globals.css'), 'utf8');
    const theme = css.slice(css.indexOf('@theme {'), css.indexOf('\n}', css.indexOf('@theme {')));
    const declared = Object.fromEntries(
      [...theme.matchAll(/--color-([a-z-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]),
    );
    expect(declared).toEqual({ ...BASELINE_TOKENS });
  });
});

describe('colour maths', () => {
  it('normalizes and validates HEX input', () => {
    expect(normalizeHex('#abc')).toBe('#AABBCC');
    expect(normalizeHex(' 006b3c ')).toBe('#006B3C');
    for (const bad of ['', '#12345', '#GGGGGG', 'red', 'url(x)', '#1234567', '#000;color:red']) {
      expect(normalizeHex(bad)).toBeNull();
    }
  });

  it('computes WCAG contrast ratios', () => {
    expect(contrastRatio('#FFFFFF', '#000000')).toBeCloseTo(21, 5);
    expect(contrastRatio('#777777', '#FFFFFF')).toBeCloseTo(4.48, 2);
    expect(contrastRatio('#80B53F', '#1A1A1A')).toBeCloseTo(7.1, 1);
  });

  it('never rounds a failing ratio up', () => {
    expect(formatRatio(4.4999)).toBe('4.49');
    expect(formatRatio(3)).toBe('3.00');
  });

  it('picks the foreground with the higher measured contrast', () => {
    expect(pickForeground('#006B3C')).toBe('#FFFFFF');
    expect(pickForeground('#F4CF36')).toBe('#1A1A1A');
    expect(pickForeground('#80B53F')).toBe('#1A1A1A');
  });

  it('adjusts a colour only as far as needed to reach a ratio', () => {
    expect(ensureContrast('#006B3C', ['#FFFFFF'], 4.5)).toBe('#006B3C');
    const adjusted = ensureContrast('#80B53F', ['#FFFFFF'], 4.5);
    expect(contrastRatio(adjusted, '#FFFFFF')).toBeGreaterThanOrEqual(4.5);
    expect(adjusted).not.toBe('#000000');
  });

  it('shades hover/active states without reducing label contrast', () => {
    const hover = interactiveShade('#006B3C', '#FFFFFF', 0.12);
    expect(contrastRatio('#FFFFFF', hover)).toBeGreaterThan(contrastRatio('#FFFFFF', '#006B3C'));
    const light = interactiveShade('#F4CF36', '#1A1A1A', 0.12);
    expect(contrastRatio('#1A1A1A', light)).toBeGreaterThan(contrastRatio('#1A1A1A', '#F4CF36'));
  });
});

describe('semantic token derivation', () => {
  it('is deterministic and produces a value for every token', () => {
    const p = getCandidate('NAC-08')!;
    expect(deriveTokens(p.base)).toEqual(deriveTokens(p.base));
    expect(Object.keys(deriveTokens(p.base)).sort()).toEqual([...TOKEN_NAMES].sort());
  });

  it('applies the canonical base colours unchanged where they are the colour itself', () => {
    for (const p of CANDIDATE_PALETTES) {
      const t = deriveTokens(p.base);
      expect([t.primary, t.secondary, t.accent, t.donation]).toEqual([
        p.base.primary,
        p.base.secondary,
        p.base.accent,
        p.base.donation,
      ]);
      expect([t.background, t.card, t['secondary-bg'], t.heading, t.foreground, t.border]).toEqual([
        p.base.background,
        p.base.surface,
        p.base.surfaceAlt,
        p.base.heading,
        p.base.body,
        p.base.border,
      ]);
    }
  });

  it('keeps functional status colours identical in every palette', () => {
    for (const p of CANDIDATE_PALETTES) {
      const t = deriveTokens(p.base);
      expect([t.success, t.warning, t.info, t.error, t.destructive]).toEqual([
        BASELINE_TOKENS.success,
        BASELINE_TOKENS.warning,
        BASELINE_TOKENS.info,
        BASELINE_TOKENS.error,
        BASELINE_TOKENS.destructive,
      ]);
    }
  });

  it('passes every required contrast check for all twenty palettes, every profile and the baseline', () => {
    const failures = [
      ['baseline', BASELINE_TOKENS] as const,
      ...PROFILE_IDS.flatMap((profile) =>
        CANDIDATE_PALETTES.map(
          (p) => [`${p.id}/${profile}`, deriveTokens(p.base, profile)] as const,
        ),
      ),
    ].flatMap(([id, tokens]) =>
      runChecks(tokens)
        .filter((r) => r.status === 'fail')
        .map((r) => `${id}: ${r.label} ${formatRatio(r.ratio)}`),
    );
    expect(failures).toEqual([]);
  });

  it('reports a failure when a custom colour breaks a combination', () => {
    const base = { ...getCandidate('NAC-01')!.base, body: '#C8C8C8' };
    const failed = runChecks(deriveTokens(base)).filter((r) => r.status === 'fail');
    expect(failed.map((r) => r.id)).toContain('body-bg');
  });

  it('exposes every token as a --color-* CSS variable', () => {
    const vars = toCssVars(BASELINE_TOKENS);
    expect(vars['--color-primary']).toBe('#80b53f');
    expect(Object.keys(vars)).toHaveLength(TOKEN_NAMES.length);
  });
});

describe('lab state', () => {
  it('starts on the original design', () => {
    expect(INITIAL_STATE.activeId).toBe('baseline');
    expect(tokensFor(INITIAL_STATE, 'baseline')).toBe(BASELINE_TOKENS);
  });

  it('customises one token and recognises a return to the canonical value', () => {
    let s = setToken(selectPalette(INITIAL_STATE, 'NAC-01'), 'NAC-01', 'primary', '#123456');
    expect(effectiveBase(s, 'NAC-01').primary).toBe('#123456');
    expect(isModified(s, 'NAC-01')).toBe(true);
    s = setToken(s, 'NAC-01', 'primary', '#006b3c');
    expect(isModified(s, 'NAC-01')).toBe(false);
  });

  it('ignores invalid input', () => {
    const s = selectPalette(INITIAL_STATE, 'NAC-02');
    expect(setToken(s, 'NAC-02', 'accent', 'not a colour')).toBe(s);
    expect(setToken(s, 'NAC-02', 'accent', '#12;}')).toBe(s);
  });

  it('keeps customisations independently per palette', () => {
    let s = setToken(INITIAL_STATE, 'NAC-01', 'primary', '#111111');
    s = setToken(s, 'NAC-02', 'primary', '#222222');
    s = selectPalette(s, 'NAC-03');
    expect(effectiveBase(s, 'NAC-01').primary).toBe('#111111');
    expect(effectiveBase(s, 'NAC-02').primary).toBe('#222222');
    expect(isModified(s, 'NAC-03')).toBe(false);
  });

  it('resets one token, one palette or everything', () => {
    let s = setToken(INITIAL_STATE, 'NAC-01', 'primary', '#111111');
    s = setToken(s, 'NAC-01', 'accent', '#222222');
    s = setToken(s, 'NAC-05', 'border', '#333333');
    s = resetToken(s, 'NAC-01', 'primary');
    expect(effectiveBase(s, 'NAC-01').primary).toBe('#006B3C');
    expect(effectiveBase(s, 'NAC-01').accent).toBe('#222222');
    s = resetPalette(s, 'NAC-01');
    expect(isModified(s, 'NAC-01')).toBe(false);
    expect(isModified(s, 'NAC-05')).toBe(true);
    expect(resetAll()).toEqual(INITIAL_STATE);
    const prefs = toggleFavorite(setProfile(s, 'classic'), 'NAC-12');
    expect(resetAll(prefs)).toEqual({
      ...INITIAL_STATE,
      profile: 'classic',
      favorites: ['NAC-12'],
    });
  });

  it('steps through the listed collection only, wrapping around', () => {
    // A fresh session lists round 2 but keeps the original design applied.
    expect(INITIAL_STATE.collection).toBe('round-2');
    expect(stepPalette(INITIAL_STATE, 1).activeId).toBe('NAC-11');
    expect(stepPalette(INITIAL_STATE, -1).activeId).toBe('NAC-20');
    expect(stepPalette(selectPalette(INITIAL_STATE, 'NAC-20'), 1).activeId).toBe('NAC-11');
    const r1 = setCollection(INITIAL_STATE, 'round-1');
    expect(stepPalette(selectPalette(r1, 'NAC-10'), 1).activeId).toBe('NAC-01');
    expect(stepPalette(selectPalette(r1, 'NAC-01'), -1).activeId).toBe('NAC-10');
    const all = setCollection(INITIAL_STATE, 'all');
    expect(stepPalette(selectPalette(all, 'NAC-10'), 1).activeId).toBe('NAC-11');
    expect(stepPalette(selectPalette(all, 'NAC-20'), 1).activeId).toBe('NAC-01');
  });

  it('starts at the edge when the active palette is outside the list, and ignores empty lists', () => {
    const s = selectPalette(INITIAL_STATE, 'NAC-03'); // round 1 palette, round 2 listed
    expect(stepPalette(s, 1).activeId).toBe('NAC-11');
    expect(stepPalette(s, -1).activeId).toBe('NAC-20');
    const fav = setCollection(s, 'favorites');
    expect(stepPalette(fav, 1)).toBe(fav);
  });

  it('filters by collection, favourites, customisation and search, with counts', () => {
    let s = toggleFavorite(toggleFavorite(INITIAL_STATE, 'NAC-15'), 'NAC-02');
    s = setToken(s, 'NAC-07', 'accent', '#123456');
    expect(visibleIds(s, 'favorites')).toEqual(['NAC-02', 'NAC-15']); // display order
    expect(visibleIds(s, 'customized')).toEqual(['NAC-07']);
    expect(filterCounts(s)).toEqual({
      'round-2': 10,
      'round-1': 10,
      all: 20,
      favorites: 2,
      customized: 1,
    });
    expect(visibleIds(s, 'all', 'marigold')).toEqual(['NAC-12']);
    expect(visibleIds(s, 'all', 'nac-1')).toHaveLength(10); // NAC-10..NAC-19
    expect(visibleIds(s, 'all', 'humanitarian')).toEqual(['NAC-13', 'NAC-20']);
    expect(visibleIds(s, 'round-1', 'marigold')).toEqual([]);
    expect(toggleFavorite(s, 'NAC-15').favorites).toEqual(['NAC-02']);
  });

  it('derives every profile from the same base colours, and the original ignores profiles', () => {
    const p = getCandidate('NAC-12')!.base;
    const [classic, forward, editorial] = PROFILE_IDS.map((pr) => deriveTokens(p, pr));
    expect(classic['nav-bg']).not.toBe(forward['nav-bg']);
    expect(editorial['nav-bg']).toBe(p.surface);
    expect(editorial['nav-text']).toBe(p.heading);
    for (const t of [classic, forward, editorial]) {
      expect([t.primary, t.secondary, t.donation]).toEqual([p.primary, p.secondary, p.donation]);
    }
    expect(tokensFor(setProfile(INITIAL_STATE, 'classic'), 'baseline')).toBe(BASELINE_TOKENS);
  });

  it('keeps the hero highlight at the canonical accent instead of washing it out', () => {
    for (const p of CANDIDATE_PALETTES.filter((c) => c.collection === 'round-2')) {
      expect(deriveTokens(p.base)['primary-on-dark'], p.id).toBe(p.base.accent);
    }
  });
});

describe('persistence', () => {
  it('round-trips through serialize/parseStored', () => {
    const s = setToken(selectPalette(INITIAL_STATE, 'NAC-04'), 'NAC-04', 'heading', '#101010');
    expect(parseStored(serialize(s))).toEqual(s);
    expect(JSON.parse(serialize(s)).vars['--color-heading']).toBe('#101010');
  });

  it('stores no CSS variables for the original design', () => {
    expect(JSON.parse(serialize(INITIAL_STATE)).vars).toEqual({});
  });

  it('falls back safely on malformed or incompatible stored data', () => {
    for (const raw of [
      null,
      '',
      '{not json',
      '[]',
      'null',
      JSON.stringify({ version: 99, activeId: 'NAC-01', overrides: {} }),
      JSON.stringify({ version: SCHEMA_VERSION }),
    ]) {
      expect(parseStored(raw)).toEqual(INITIAL_STATE);
    }
  });

  it('drops unknown palettes and invalid colours but keeps valid parts', () => {
    const raw = JSON.stringify({
      version: SCHEMA_VERSION,
      activeId: 'NAC-99',
      overrides: {
        'NAC-99': { primary: '#000000' },
        'NAC-02': { primary: 'expression(alert(1))' },
        'NAC-03': { accent: '#ABCDEF', bogus: '#000000' },
      },
    });
    expect(parseStored(raw)).toEqual(INITIAL_STATE);
  });

  it('reads round 1 (NAC-BRAND-001) stored data unchanged, adding default preferences', () => {
    // Exactly the shape the round 1 Lab wrote: no profile, favourites or collection.
    const legacy = JSON.stringify({
      version: 1,
      activeId: 'NAC-03',
      overrides: { 'NAC-03': { accent: '#ABCDEF' } },
      vars: { '--color-accent': '#ABCDEF' },
    });
    expect(parseStored(legacy)).toEqual({
      ...INITIAL_STATE,
      activeId: 'NAC-03',
      overrides: { 'NAC-03': { accent: '#ABCDEF' } },
    });
  });

  it('keeps valid new preferences and drops invalid ones field by field', () => {
    const raw = JSON.stringify({
      version: SCHEMA_VERSION,
      activeId: 'NAC-14',
      overrides: {},
      profile: 'light-editorial',
      favorites: ['NAC-14', 'NAC-99', 'NAC-14', 7, 'NAC-01'],
      collection: 'favorites',
    });
    expect(parseStored(raw)).toEqual({
      activeId: 'NAC-14',
      overrides: {},
      profile: 'light-editorial',
      favorites: ['NAC-14', 'NAC-01'],
      collection: 'favorites',
    });
    const bad = JSON.stringify({
      version: SCHEMA_VERSION,
      activeId: 'NAC-14',
      overrides: {},
      profile: 'neon',
      favorites: 'NAC-14',
      collection: 'everything',
    });
    expect(parseStored(bad)).toEqual({ ...INITIAL_STATE, activeId: 'NAC-14' });
  });
});

describe('export and import', () => {
  it('exports schema version, IDs, canonical, effective and derived tokens', () => {
    const s = setToken(selectPalette(INITIAL_STATE, 'NAC-08'), 'NAC-08', 'accent', '#EEEEEE');
    const out = buildExport(s);
    expect(out).toMatchObject({
      kind: 'nac-brand-palette',
      schemaVersion: SCHEMA_VERSION,
      paletteId: 'NAC-08',
      paletteName: 'Open Horizons',
      modified: true,
    });
    expect(out.canonical?.accent).toBe('#F0C65A');
    expect(out.effective?.accent).toBe('#EEEEEE');
    expect(out.derived.accent).toBe('#EEEEEE');
  });

  it('names the collection and profile of a round 2 export and restores both on import', () => {
    const s = setProfile(selectPalette(INITIAL_STATE, 'NAC-17'), 'light-editorial');
    const out = buildExport(s);
    expect(out).toMatchObject({
      paletteId: 'NAC-17',
      collection: 'round-2',
      profile: 'light-editorial',
    });
    const result = applyImport(INITIAL_STATE, JSON.stringify(out));
    expect(result.ok && result.state.profile).toBe('light-editorial');
    expect(result.ok && result.state.activeId).toBe('NAC-17');
  });

  it('imports a round 1 export (no collection or profile fields), keeping the current profile', () => {
    const legacy = {
      kind: 'nac-brand-palette',
      schemaVersion: 1,
      paletteId: 'NAC-08',
      paletteName: 'Open Horizons',
      modified: true,
      canonical: getCandidate('NAC-08')!.base,
      effective: { ...getCandidate('NAC-08')!.base, accent: '#EEEEEE' },
      derived: {},
      note: 'Experimental colours from the Brand Design Lab; not approved organisational branding.',
    };
    const start = setProfile(INITIAL_STATE, 'classic');
    const result = applyImport(start, JSON.stringify(legacy));
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.state.activeId).toBe('NAC-08');
      expect(result.state.profile).toBe('classic');
      expect(effectiveBase(result.state, 'NAC-08').accent).toBe('#EEEEEE');
    }
  });

  it('imports an export into a fresh state', () => {
    const s = setToken(selectPalette(INITIAL_STATE, 'NAC-08'), 'NAC-08', 'accent', '#EEEEEE');
    const result = applyImport(INITIAL_STATE, JSON.stringify(buildExport(s)));
    expect(result.ok && result.state).toEqual(s);
  });

  it('rejects invalid, unsupported or hostile imports without changing state', () => {
    const valid = buildExport(selectPalette(INITIAL_STATE, 'NAC-01'));
    const cases: [string, RegExp][] = [
      ['nope', /not valid JSON/],
      [JSON.stringify({ ...valid, schemaVersion: 2 }), /Unsupported schema version/],
      [JSON.stringify({ ...valid, paletteId: 'NAC-21' }), /not a compatible/],
      [JSON.stringify({ ...valid, profile: 'neon' }), /not a compatible/],
      [JSON.stringify({ ...valid, kind: 'other' }), /not a compatible/],
      [
        JSON.stringify({ ...valid, effective: { ...valid.effective, primary: 'red;}body{x:y' } }),
        /not a compatible/,
      ],
      [JSON.stringify({ ...valid, effective: { primary: '#000000' } }), /not a compatible/],
    ];
    for (const [text, error] of cases) {
      const result = applyImport(INITIAL_STATE, text);
      expect(result.ok).toBe(false);
      if (!result.ok) expect(result.error).toMatch(error);
    }
  });

  it('never trusts derived values from an import', () => {
    const exported = buildExport(selectPalette(INITIAL_STATE, 'NAC-01'));
    const tampered = { ...exported, derived: { ...exported.derived, primary: '#FF00FF' } };
    const result = applyImport(INITIAL_STATE, JSON.stringify(tampered));
    expect(result.ok && tokensFor(result.state, 'NAC-01').primary).toBe('#006B3C');
  });
});
