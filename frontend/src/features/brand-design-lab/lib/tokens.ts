import type { BaseTokens } from '@/features/brand-design-lab/data/palettes';
import {
  WHITE,
  ensureContrast,
  interactiveShade,
  mix,
  pickForeground,
  contrastRatio,
} from '@/features/brand-design-lab/lib/color';

/**
 * Every colour token the website reads, by CSS variable name without the `--color-` prefix,
 * with its ORIGINAL value. This must stay identical to the @theme block in globals.css (a unit
 * test compares them): it is what "Restore original website" and the comparison view show.
 *
 * Names marked "new" were added for the palettes; their baseline values reproduce the original
 * rendering exactly (for example the donation button is the original green button).
 */
export const BASELINE_TOKENS = {
  // Brand
  primary: '#80b53f',
  'primary-hover': '#74a936',
  'primary-active': '#689c2f', // new
  'primary-foreground': '#1a1a1a',
  'primary-dark': '#4a771d',
  'primary-light': '#a6cf72',
  'green-ink': '#4a771d',
  'green-display': '#6e9b36',
  'brand-ink': '#4a771d', // new: semantic alias of green-ink
  'brand-display': '#6e9b36', // new: semantic alias of green-display
  secondary: '#80b53f',
  'secondary-hover': '#74a936', // new
  'secondary-foreground': '#1a1a1a',
  accent: '#80b53f',
  'accent-foreground': '#1a1a1a',
  donation: '#80b53f', // new
  'donation-hover': '#74a936', // new
  'donation-active': '#74a936', // new
  'donation-foreground': '#1a1a1a', // new
  'donation-edge': 'transparent', // new: inset edge of the donation button
  'donation-edge-on-dark': 'transparent', // new: the edge inside .on-dark surfaces
  // Brand colour as used inside .on-dark surfaces (globals.css maps --color-primary to these)
  'primary-on-dark': '#80b53f', // new
  'primary-on-dark-hover': '#74a936', // new
  'primary-on-dark-foreground': '#1a1a1a', // new
  // Brand colour inside the navigation bar (globals.css .on-nav), separate from other dark
  // surfaces so a light navigation bar (Light Editorial profile) is possible. NAC-BRAND-002.
  'nav-brand': '#80b53f', // new
  'nav-brand-hover': '#74a936', // new
  'nav-brand-foreground': '#1a1a1a', // new
  'nav-ring': '#ffffff', // new: focus ring inside the navigation bar
  'donation-edge-on-nav': 'transparent', // new
  // Impact statistic tiles on the dark band (ImpactStats). NAC-BRAND-002.
  stat: '#80b53f', // new
  'stat-foreground': '#1a1a1a', // new
  'stat-value': '#1a1a1a', // new
  // Interaction
  link: '#4a771d', // new
  'link-hover': '#3b5f17', // new
  'disabled-bg': '#eeeeee', // new
  'disabled-foreground': '#8a8a8a', // new
  // Surfaces
  background: '#ffffff',
  'secondary-bg': '#f8f9fa',
  muted: '#fafafa',
  card: '#ffffff',
  popover: '#ffffff',
  charcoal: '#333333',
  'charcoal-dark': '#2c2c2c',
  'topbar-bg': '#333333',
  'nav-bg': '#333333',
  'footer-bg': '#1a1a1a',
  'hero-overlay': '#000000b3', // new: matches the hero's bg-black/70
  overlay: '#00000080', // new: matches the dialog overlay's bg-black/50
  // Text
  foreground: '#555555',
  heading: '#333333',
  'text-dark': '#333333',
  'text-medium': '#6b6b6b',
  'muted-foreground': '#6b6b6b',
  'card-foreground': '#333333',
  'popover-foreground': '#333333',
  'nav-text': '#ffffff', // new
  'on-dark-text': '#ffffff', // new
  'footer-text': '#c2c2c2',
  'footer-accent': '#80b53f',
  // Structure
  border: '#eeeeee',
  divider: '#eeeeee', // new
  'card-border': '#eeeeee', // new
  input: '#8a8a8a',
  ring: '#4a771d',
  // Functional status: identical in every palette, never repurposed as brand colours
  destructive: '#b23434',
  'destructive-foreground': '#ffffff',
  success: '#1e7a38', // new
  warning: '#8a5300', // new
  info: '#1d5fa0', // new
  error: '#b23434', // new
} as const;

export type TokenName = keyof typeof BASELINE_TOKENS;
export type SemanticTokens = Readonly<Record<TokenName, string>>;
export const TOKEN_NAMES = Object.keys(BASELINE_TOKENS) as TokenName[];

/** The functional-status tokens; they keep their baseline values in every palette. */
const STATUS_TOKENS = {
  destructive: BASELINE_TOKENS.destructive,
  'destructive-foreground': BASELINE_TOKENS['destructive-foreground'],
  success: BASELINE_TOKENS.success,
  warning: BASELINE_TOKENS.warning,
  info: BASELINE_TOKENS.info,
  error: BASELINE_TOKENS.error,
} as const;

/**
 * Colour application profiles (NAC-BRAND-002, section 11): where a palette's colours are placed,
 * not which colours. Every profile uses the same components and the same ten base colours.
 */
export const PROFILES = [
  {
    id: 'classic',
    label: 'Classic',
    description: 'Dark navigation and footer, accent-coloured statistic tiles.',
  },
  {
    id: 'brand-forward',
    label: 'Brand Forward',
    description: 'Primary-coloured navigation, neutral statistic tiles. Recommended start.',
  },
  {
    id: 'light-editorial',
    label: 'Light Editorial',
    description: 'White navigation with coloured text, restrained use of large colour areas.',
  },
] as const;
export type ProfileId = (typeof PROFILES)[number]['id'];
export const PROFILE_IDS = PROFILES.map((p) => p.id) as ProfileId[];
export const DEFAULT_PROFILE: ProfileId = 'brand-forward';

/**
 * The brightest pixel a photograph can show through the hero's 70 % black overlay (white × 0.3).
 * Text over photographs is measured against this worst case. Page banners use 75 % (#404040).
 */
export const HERO_WORST_CASE = '#4D4D4D';
export const BANNER_WORST_CASE = '#404040';

/**
 * Derives every website token from the ten base tokens of a palette and a profile.
 * Deterministic and pure.
 *
 * Rules (see docs/frontend-review/NAC-BRAND-PALETTE-REGISTRY.md for the reasoning):
 *  - Base tokens are applied unchanged where they are themselves the colour (primary button,
 *    donation button, heading, body text, backgrounds). Their contrast is reported, not "fixed".
 *  - Any colour used in a role the base token cannot satisfy gets a DERIVED token, moved towards
 *    black or white only as far as needed: brand-coloured text (4.5:1 on all light surfaces),
 *    large brand text (3:1), control borders and focus ring (3:1), the secondary colour as
 *    button text, and the dark surfaces under the components' fixed white text.
 *  - The navigation bar has its own brand tokens, so the accent is lightened against the bar only
 *    inside the bar; the hero, footer and dark bands keep a stronger accent (NAC-BRAND-002).
 *  - Foregrounds are chosen by measured contrast, never assumed.
 */
export function deriveTokens(
  base: BaseTokens,
  profile: ProfileId = DEFAULT_PROFILE,
): SemanticTokens {
  const light = [base.background, base.surface, base.surfaceAlt];

  const primaryFg = pickForeground(base.primary);
  const secondaryFg = pickForeground(base.secondary);
  const accentFg = pickForeground(base.accent);
  const donationFg = pickForeground(base.donation);

  const brandInk = ensureContrast(base.primary, light, 4.5);
  const brandDisplay = ensureContrast(base.primary, light, 3);
  const charcoal = ensureContrast(base.secondary, [WHITE, ...light], 4.5);

  // Dark surfaces carry hard-coded white text in the components, so white must pass on them.
  const deep = ensureContrast(base.heading, [WHITE], 7);
  const footerBg = ensureContrast(mix(base.heading, '#000000', 0.3), [WHITE], 7);

  // The accent on dark surfaces (footer icons and links, dark bands: normal text, 4.5:1) and as
  // the hero highlight (large bold text over the photograph, 3:1 against its brightest pixel).
  // Lightened only as far as these need, so the accent keeps its character.
  const onDark = ensureContrast(
    ensureContrast(base.accent, [deep, footerBg], 4.5, WHITE),
    [HERO_WORST_CASE],
    3,
    WHITE,
  );
  const onDarkFg = pickForeground(onDark);

  // Navigation bar per profile. Its brand colour (active tab, hover text) needs 4.5:1 on the bar.
  let navBg: string;
  let navText: string;
  let navBrand: string;
  let navRing: string;
  if (profile === 'light-editorial') {
    navBg = base.surface;
    navText = base.heading;
    navBrand = brandInk;
    navRing = ensureContrast(brandInk, [navBg], 3);
  } else {
    navBg = profile === 'classic' ? deep : ensureContrast(base.primary, [WHITE], 4.5);
    navText = WHITE;
    navBrand = ensureContrast(base.accent, [navBg], 4.5, WHITE);
    navRing = WHITE;
  }
  const navBrandFg = pickForeground(navBrand);

  // A donation button that does not stand out from the surface behind it (under 3:1) gets an
  // inset edge in that surface's brand colour; its fill stays the canonical donation colour.
  const edgeOn = (bgs: string[], edge: string) =>
    bgs.every((bg) => contrastRatio(base.donation, bg) >= 3) ? 'transparent' : edge;

  // Statistic tiles on the dark photo band.
  const stat =
    profile === 'classic'
      ? { bg: onDark, fg: onDarkFg, value: onDarkFg }
      : {
          bg: base.surface,
          fg: base.heading,
          value: profile === 'light-editorial' ? charcoal : brandInk,
        };

  const footerText = ensureContrast(mix(WHITE, footerBg, 0.2), [footerBg, deep], 4.5, WHITE);
  const muted = ensureContrast(mix(base.body, base.background, 0.2), light, 4.5);
  const input = ensureContrast(mix(base.border, base.body, 0.5), light, 3);
  const ring = ensureContrast(brandInk, light, 3);

  return {
    primary: base.primary,
    'primary-hover': interactiveShade(base.primary, primaryFg, 0.12),
    'primary-active': interactiveShade(base.primary, primaryFg, 0.22),
    'primary-foreground': primaryFg,
    'primary-dark': brandInk,
    'primary-light': mix(base.primary, WHITE, 0.45),
    'green-ink': brandInk,
    'green-display': brandDisplay,
    'brand-ink': brandInk,
    'brand-display': brandDisplay,
    secondary: base.secondary,
    'secondary-hover': interactiveShade(base.secondary, secondaryFg, 0.12),
    'secondary-foreground': secondaryFg,
    accent: base.accent,
    'accent-foreground': accentFg,
    donation: base.donation,
    'donation-hover': interactiveShade(base.donation, donationFg, 0.12),
    'donation-active': interactiveShade(base.donation, donationFg, 0.22),
    'donation-foreground': donationFg,
    'donation-edge': 'transparent',
    'donation-edge-on-dark': edgeOn([deep, footerBg, HERO_WORST_CASE], onDark),
    'primary-on-dark': onDark,
    'primary-on-dark-hover': interactiveShade(onDark, onDarkFg, 0.12),
    'primary-on-dark-foreground': onDarkFg,
    'nav-brand': navBrand,
    'nav-brand-hover': interactiveShade(navBrand, navBrandFg, 0.12),
    'nav-brand-foreground': navBrandFg,
    'nav-ring': navRing,
    'donation-edge-on-nav': edgeOn([navBg], navBrand),
    stat: stat.bg,
    'stat-foreground': stat.fg,
    'stat-value': stat.value,
    link: brandInk,
    'link-hover': mix(brandInk, '#000000', 0.2),
    'disabled-bg': base.border,
    'disabled-foreground': mix(base.body, base.background, 0.45),
    background: base.background,
    'secondary-bg': base.surfaceAlt,
    muted: base.background,
    card: base.surface,
    popover: base.surface,
    charcoal,
    'charcoal-dark': deep,
    'topbar-bg': deep,
    'nav-bg': navBg,
    'footer-bg': footerBg,
    'hero-overlay': BASELINE_TOKENS['hero-overlay'],
    overlay: BASELINE_TOKENS.overlay,
    foreground: base.body,
    heading: base.heading,
    'text-dark': base.heading,
    'text-medium': muted,
    'muted-foreground': muted,
    'card-foreground': base.heading,
    'popover-foreground': base.heading,
    'nav-text': navText,
    'on-dark-text': WHITE,
    'footer-text': footerText,
    'footer-accent': onDark,
    border: base.border,
    divider: base.border,
    'card-border': base.border,
    input,
    ring,
    ...STATUS_TOKENS,
  };
}

/** `{ '--color-primary': '#…', … }` for applying a token set as CSS custom properties. */
export function toCssVars(tokens: SemanticTokens): Record<string, string> {
  return Object.fromEntries(TOKEN_NAMES.map((name) => [`--color-${name}`, tokens[name]]));
}

/** The CSS variable names the lab may set; anything else is ignored (persisted state included). */
export const CSS_VAR_NAMES: readonly string[] = TOKEN_NAMES.map((name) => `--color-${name}`);

/** A token value the lab may write: `#RGB`/`#RRGGBB`/`#RRGGBBAA` or `transparent`. */
export const TOKEN_VALUE = /^(#[0-9a-fA-F]{3}|#[0-9a-fA-F]{6}|#[0-9a-fA-F]{8}|transparent)$/;

export function cssText(tokens: SemanticTokens): string {
  const lines = TOKEN_NAMES.map((name) => `  --color-${name}: ${tokens[name]};`);
  return `:root {\n${lines.join('\n')}\n}\n`;
}
