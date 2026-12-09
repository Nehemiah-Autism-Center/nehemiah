/**
 * The ten candidate brand palettes from work order NAC-BRAND-001, section 5. These values are
 * the canonical specification: never edit them to fix a contrast problem — derive a semantic
 * token instead (lib/tokens.ts). The registry is deep-frozen so runtime code cannot mutate it.
 *
 * Experimental: none of these palettes is approved organisational branding.
 */

export const BASE_TOKEN_KEYS = [
  'primary',
  'secondary',
  'accent',
  'donation',
  'background',
  'surface',
  'surfaceAlt',
  'heading',
  'body',
  'border',
] as const;

export type BaseTokenKey = (typeof BASE_TOKEN_KEYS)[number];
export type BaseTokens = Readonly<Record<BaseTokenKey, string>>;

export const BASE_TOKEN_LABELS: Readonly<Record<BaseTokenKey, string>> = {
  primary: 'Primary',
  secondary: 'Secondary',
  accent: 'Accent',
  donation: 'Donation CTA',
  background: 'Background',
  surface: 'Surface',
  surfaceAlt: 'Alternative surface',
  heading: 'Heading',
  body: 'Body text',
  border: 'Border',
};

export const CANDIDATE_IDS = [
  'NAC-01',
  'NAC-02',
  'NAC-03',
  'NAC-04',
  'NAC-05',
  'NAC-06',
  'NAC-07',
  'NAC-08',
  'NAC-09',
  'NAC-10',
] as const;

export type CandidateId = (typeof CANDIDATE_IDS)[number];
export const BASELINE_ID = 'baseline';
export type PaletteId = CandidateId | typeof BASELINE_ID;

export interface CandidatePalette {
  readonly id: CandidateId;
  readonly name: string;
  readonly direction: string;
  readonly base: BaseTokens;
}

function palette(
  id: CandidateId,
  name: string,
  direction: string,
  values: readonly [string, string, string, string, string, string, string, string, string, string],
): CandidatePalette {
  const base = Object.fromEntries(BASE_TOKEN_KEYS.map((key, i) => [key, values[i]])) as BaseTokens;
  return Object.freeze({ id, name, direction, base: Object.freeze(base) });
}

// Column order: primary, secondary, accent, donation, background, surface, alternative surface,
// heading, body text, border.
export const CANDIDATE_PALETTES: readonly CandidatePalette[] = Object.freeze([
  palette(
    'NAC-01',
    'Heritage of Hope',
    'Authentic, recognizable, colorful and institutionally balanced. Closest modern interpretation of the original logo.',
    [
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
  ),
  palette('NAC-02', 'Gentle Compassion', 'Warm, welcoming, calming and family-centered.', [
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
  ]),
  palette(
    'NAC-03',
    'Institutional Trust',
    'Professional, international, structured and credible. Particularly suited to institutional partnerships and donors.',
    [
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
  ),
  palette(
    'NAC-04',
    'Rooted in Ethiopia',
    'Culturally grounded, organic, dignified and optimistic.',
    [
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
  ),
  palette(
    'NAC-05',
    'Spectrum of Possibility',
    'Inclusive, contemporary, expressive and optimistic.',
    [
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
  ),
  palette('NAC-06', 'A Place to Grow', 'Therapeutic, peaceful, natural and reassuring.', [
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
  ]),
  palette(
    'NAC-07',
    'Generosity First',
    'Emotionally engaging, philanthropic and fundraising-oriented.',
    [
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
  ),
  palette(
    'NAC-08',
    'Open Horizons',
    'Clear, contemporary, internationally approachable and balanced.',
    [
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
  ),
  palette(
    'NAC-09',
    'Quiet Dignity',
    'Editorial, understated, mature and institutionally sophisticated.',
    [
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
  ),
  palette('NAC-10', 'Universal Belonging', 'Modern, inclusive, distinctive and sophisticated.', [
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
  ]),
]);

export const BASELINE_PALETTE = Object.freeze({
  id: BASELINE_ID,
  name: 'Original website',
  direction:
    'The current Generosity-inspired design, exactly as defined in globals.css. The default; not one of the ten candidates.',
});

export function getCandidate(id: string): CandidatePalette | undefined {
  return CANDIDATE_PALETTES.find((p) => p.id === id);
}
