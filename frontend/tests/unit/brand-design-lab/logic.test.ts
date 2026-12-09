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
  stepPalette,
  tokensFor,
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
};

describe('palette registry', () => {
  it('has exactly ten candidates with unique IDs in canonical order', () => {
    expect(CANDIDATE_PALETTES).toHaveLength(10);
    expect(new Set(CANDIDATE_PALETTES.map((p) => p.id)).size).toBe(10);
    expect(CANDIDATE_PALETTES.map((p) => p.id)).toEqual([...CANDIDATE_IDS]);
  });

  it('matches every canonical HEX value of the specification', () => {
    for (const p of CANDIDATE_PALETTES) {
      expect(BASE_TOKEN_KEYS.map((k) => p.base[k])).toEqual(SPEC[p.id]);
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

  it('passes every required contrast check for all ten palettes and the baseline', () => {
    const failures = [
      ['baseline', BASELINE_TOKENS] as const,
      ...CANDIDATE_PALETTES.map((p) => [p.id, deriveTokens(p.base)] as const),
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
  });

  it('steps through the ten candidates only, wrapping around', () => {
    expect(stepPalette(INITIAL_STATE, 1).activeId).toBe('NAC-01');
    expect(stepPalette(INITIAL_STATE, -1).activeId).toBe('NAC-10');
    expect(stepPalette(selectPalette(INITIAL_STATE, 'NAC-10'), 1).activeId).toBe('NAC-01');
    expect(stepPalette(selectPalette(INITIAL_STATE, 'NAC-01'), -1).activeId).toBe('NAC-10');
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
    expect(parseStored(raw)).toEqual({ activeId: 'baseline', overrides: {} });
    const ok = JSON.stringify({
      version: SCHEMA_VERSION,
      activeId: 'NAC-03',
      overrides: { 'NAC-03': { accent: '#ABCDEF' } },
    });
    expect(parseStored(ok)).toEqual({
      activeId: 'NAC-03',
      overrides: { 'NAC-03': { accent: '#ABCDEF' } },
    });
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
      [JSON.stringify({ ...valid, paletteId: 'NAC-11' }), /not a compatible/],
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
