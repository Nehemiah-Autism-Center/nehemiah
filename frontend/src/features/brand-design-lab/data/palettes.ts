/**
 * The candidate brand palettes: round 1 from work order NAC-BRAND-001 (section 5) and round 2
 * from NAC-BRAND-002 (section 6). These values are the canonical specification: never edit them
 * to fix a contrast problem — derive a semantic token instead (lib/tokens.ts). The registry is
 * deep-frozen so runtime code cannot mutate it. A new collection is one more `palette()` block.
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
  'NAC-11',
  'NAC-12',
  'NAC-13',
  'NAC-14',
  'NAC-15',
  'NAC-16',
  'NAC-17',
  'NAC-18',
  'NAC-19',
  'NAC-20',
] as const;

export type CandidateId = (typeof CANDIDATE_IDS)[number];
export const BASELINE_ID = 'baseline';
export type PaletteId = CandidateId | typeof BASELINE_ID;

/** Review rounds, newest first (the order the Lab lists them). */
export const COLLECTIONS = [
  { id: 'round-2', label: 'Round 2', description: 'New palettes (NAC-BRAND-002)' },
  { id: 'round-1', label: 'Round 1', description: 'Original candidates (NAC-BRAND-001)' },
] as const;
export type BrandPaletteCollection = (typeof COLLECTIONS)[number]['id'];

export interface CandidatePalette {
  readonly id: CandidateId;
  readonly name: string;
  readonly collection: BrandPaletteCollection;
  /** 1-based display order across all collections (NAC-01 = 1 … NAC-20 = 20). */
  readonly order: number;
  readonly direction: string;
  readonly base: BaseTokens;
}

type Entry = Omit<CandidatePalette, 'collection' | 'order'>;

function palette(
  id: CandidateId,
  name: string,
  direction: string,
  values: readonly [string, string, string, string, string, string, string, string, string, string],
): Entry {
  const base = Object.fromEntries(BASE_TOKEN_KEYS.map((key, i) => [key, values[i]])) as BaseTokens;
  return { id, name, direction, base: Object.freeze(base) };
}

function collection(id: BrandPaletteCollection, entries: Entry[]): CandidatePalette[] {
  return entries.map((entry) =>
    Object.freeze({ ...entry, collection: id, order: CANDIDATE_IDS.indexOf(entry.id) + 1 }),
  );
}

// Column order: primary, secondary, accent, donation, background, surface, alternative surface,
// heading, body text, border.
export const CANDIDATE_PALETTES: readonly CandidatePalette[] = Object.freeze([
  ...collection('round-1', [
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
  ]),
  // Round 2 (NAC-BRAND-002, section 6).
  ...collection('round-2', [
    palette(
      'NAC-11',
      'Cobalt & Tangerine',
      'Bold, contemporary, energetic and internationally recognizable.',
      [
        '#1647B8',
        '#08746F',
        '#FFCB47',
        '#BF431A',
        '#F5F8FF',
        '#FFFFFF',
        '#E5ECFF',
        '#10234D',
        '#34445E',
        '#CCD9F4',
      ],
    ),
    palette(
      'NAC-12',
      'Midnight & Marigold',
      'Premium, editorial, confident and institutionally credible.',
      [
        '#172C4D',
        '#006B64',
        '#FFCA3A',
        '#A64B00',
        '#FFFDF6',
        '#FFFFFF',
        '#FFF1CB',
        '#14233B',
        '#39465A',
        '#E8DDBF',
      ],
    ),
    palette('NAC-13', 'Clay & Indigo', 'Humanitarian, culturally expressive, artistic and warm.', [
      '#A3402C',
      '#51468A',
      '#F7BB83',
      '#203A88',
      '#FFF8F3',
      '#FFFFFF',
      '#FBE5D9',
      '#402922',
      '#5A443C',
      '#EAD4C9',
    ]),
    palette('NAC-14', 'Orchid & Jade', 'Inclusive, empowering, expressive and unconventional.', [
      '#653073',
      '#08785B',
      '#F6C74E',
      '#AD2E5C',
      '#FCF7FF',
      '#FFFFFF',
      '#EFE0F6',
      '#34213E',
      '#52445C',
      '#E3D3E9',
    ]),
    palette('NAC-15', 'Ink & Emerald', 'Minimalist, architectural, premium and philanthropic.', [
      '#202A35',
      '#006D49',
      '#E9BC52',
      '#B74626',
      '#F9F8F4',
      '#FFFFFF',
      '#E5F2EA',
      '#19252C',
      '#414C50',
      '#D5DDD7',
    ]),
    palette('NAC-16', 'Mediterranean Light', 'Fresh, approachable, optimistic and contemporary.', [
      '#006C82',
      '#1846A3',
      '#F8D44B',
      '#B93C59',
      '#F3FCFC',
      '#FFFFFF',
      '#DDF3F3',
      '#143943',
      '#35535C',
      '#C5E3E5',
    ]),
    palette(
      'NAC-17',
      'Berry & Sapphire',
      'Empowering, editorial, advocacy-oriented and expressive.',
      [
        '#942554',
        '#243D85',
        '#FFB86C',
        '#006C5A',
        '#FFF7FA',
        '#FFFFFF',
        '#F8DFEB',
        '#412137',
        '#594455',
        '#E8CFDD',
      ],
    ),
    palette(
      'NAC-18',
      'Evergreen & Ultramarine',
      'Authentic, confident, heritage-driven and hopeful.',
      [
        '#176B36',
        '#283E83',
        '#F4CD32',
        '#A92034',
        '#F7FBF4',
        '#FFFFFF',
        '#E3F2E2',
        '#183728',
        '#405345',
        '#D0E4D0',
      ],
    ),
    palette('NAC-19', 'Aubergine & Honey', 'Sophisticated, dignified, refined and warm.', [
      '#42295D',
      '#946000',
      '#EBCB87',
      '#006E75',
      '#FFFBF4',
      '#FFFFFF',
      '#F2E7D5',
      '#332441',
      '#51485A',
      '#E5D9C8',
    ]),
    palette(
      'NAC-20',
      'Crimson & Atlantic',
      'Bold, humanitarian, recognizable and action-oriented.',
      [
        '#A82431',
        '#1C3972',
        '#70D7C9',
        '#176C48',
        '#FAF8F8',
        '#FFFFFF',
        '#E4F4F1',
        '#282A39',
        '#494B58',
        '#D9DDE5',
      ],
    ),
  ]),
]);

export const BASELINE_PALETTE = Object.freeze({
  id: BASELINE_ID,
  name: 'Original website',
  direction:
    'The current Generosity-inspired design, exactly as defined in globals.css. The default; not one of the candidates.',
});

export function getCandidate(id: string): CandidatePalette | undefined {
  return CANDIDATE_PALETTES.find((p) => p.id === id);
}
