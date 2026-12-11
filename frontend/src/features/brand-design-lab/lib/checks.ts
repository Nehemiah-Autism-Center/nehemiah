import { contrastRatio, WHITE } from '@/features/brand-design-lab/lib/color';
import {
  BANNER_WORST_CASE,
  HERO_WORST_CASE,
  type SemanticTokens,
  type TokenName,
} from '@/features/brand-design-lab/lib/tokens';

/** A colour reference: a token name, or a fixed colour the components hard-code (white). */
type Ref = TokenName | { fixed: string };

interface CheckDefinition {
  id: string;
  label: string;
  fg: Ref;
  bg: Ref;
  /** 4.5 normal text, 3 large text or non-text UI (WCAG 2.2 SC 1.4.3 / 1.4.11). */
  min: 3 | 4.5;
  /**
   * Advisory checks measure visual prominence the site does not strictly need for conformance
   * (for example a labelled button's fill against the bar behind it). They never count as a
   * conformance failure, but are shown so reviewers can judge them.
   */
  advisory?: boolean;
}

const white = { fixed: WHITE };

export const CHECKS: readonly CheckDefinition[] = [
  { id: 'body-bg', label: 'Body text on background', fg: 'foreground', bg: 'background', min: 4.5 },
  { id: 'heading-bg', label: 'Heading on background', fg: 'heading', bg: 'background', min: 4.5 },
  {
    id: 'body-card',
    label: 'Body text on surface (cards)',
    fg: 'foreground',
    bg: 'card',
    min: 4.5,
  },
  {
    id: 'body-alt',
    label: 'Body text on alternative surface',
    fg: 'foreground',
    bg: 'secondary-bg',
    min: 4.5,
  },
  {
    id: 'muted-alt',
    label: 'Secondary (muted) text on alternative surface',
    fg: 'muted-foreground',
    bg: 'secondary-bg',
    min: 4.5,
  },
  {
    id: 'ink-bg',
    label: 'Link / brand text on background',
    fg: 'link',
    bg: 'background',
    min: 4.5,
  },
  {
    id: 'ink-alt',
    label: 'Link / brand text on alternative surface',
    fg: 'brand-ink',
    bg: 'secondary-bg',
    min: 4.5,
  },
  {
    id: 'display-bg',
    label: 'Large brand headings on background',
    fg: 'brand-display',
    bg: 'background',
    min: 3,
  },
  {
    id: 'primary-btn',
    label: 'Primary button label on primary',
    fg: 'primary-foreground',
    bg: 'primary',
    min: 4.5,
  },
  {
    id: 'primary-btn-hover',
    label: 'Primary button label on hover state',
    fg: 'primary-foreground',
    bg: 'primary-hover',
    min: 4.5,
  },
  {
    id: 'secondary-btn',
    label: 'Secondary (outline) button label on white',
    fg: 'charcoal',
    bg: white,
    min: 4.5,
  },
  {
    id: 'secondary-btn-hover',
    label: 'Secondary button label on its hover fill',
    fg: white,
    bg: 'charcoal',
    min: 4.5,
  },
  {
    id: 'secondary-fill',
    label: 'Secondary foreground on secondary',
    fg: 'secondary-foreground',
    bg: 'secondary',
    min: 4.5,
  },
  {
    id: 'donation-btn',
    label: 'Donation button label on donation colour',
    fg: 'donation-foreground',
    bg: 'donation',
    min: 4.5,
  },
  {
    id: 'donation-btn-hover',
    label: 'Donation button label on hover state',
    fg: 'donation-foreground',
    bg: 'donation-hover',
    min: 4.5,
  },
  {
    id: 'accent',
    label: 'Accent foreground on accent',
    fg: 'accent-foreground',
    bg: 'accent',
    min: 4.5,
  },
  { id: 'nav', label: 'Navigation text on navigation bar', fg: 'nav-text', bg: 'nav-bg', min: 4.5 },
  {
    id: 'nav-active',
    label: 'Active navigation tab label',
    fg: 'nav-brand-foreground',
    bg: 'nav-brand',
    min: 4.5,
  },
  {
    id: 'nav-brand',
    label: 'Active tab and hover colour on navigation bar',
    fg: 'nav-brand',
    bg: 'nav-bg',
    min: 4.5,
  },
  { id: 'topbar', label: 'Utility bar text (white)', fg: white, bg: 'topbar-bg', min: 4.5 },
  { id: 'footer', label: 'Footer text on footer', fg: 'footer-text', bg: 'footer-bg', min: 4.5 },
  {
    id: 'footer-brand',
    label: 'Footer links and icons (brand on dark)',
    fg: 'primary-on-dark',
    bg: 'footer-bg',
    min: 4.5,
  },
  {
    id: 'dark-section',
    label: 'Text on dark feature sections',
    fg: 'footer-text',
    bg: 'charcoal-dark',
    min: 4.5,
  },
  {
    id: 'dark-brand',
    label: 'Brand text on dark feature sections',
    fg: 'primary-on-dark',
    bg: 'charcoal-dark',
    min: 4.5,
  },
  {
    id: 'ring-bg',
    label: 'Focus indicator against background',
    fg: 'ring',
    bg: 'background',
    min: 3,
  },
  {
    id: 'ring-alt',
    label: 'Focus indicator against alternative surface',
    fg: 'ring',
    bg: 'secondary-bg',
    min: 3,
  },
  {
    id: 'ring-dark',
    label: 'Focus indicator against navigation bar',
    fg: 'nav-ring',
    bg: 'nav-bg',
    min: 3,
  },
  {
    id: 'ring-brand',
    label: 'Focus indicator on primary-coloured panels',
    fg: 'primary-foreground',
    bg: 'primary',
    min: 3,
  },
  { id: 'input-card', label: 'Form control border on surface', fg: 'input', bg: 'card', min: 3 },
  {
    id: 'input-alt',
    label: 'Form control border on alternative surface',
    fg: 'input',
    bg: 'secondary-bg',
    min: 3,
  },
  {
    id: 'error-card',
    label: 'Error message on surface',
    fg: 'destructive',
    bg: 'card',
    min: 4.5,
  },
  {
    id: 'donation-nav-edge',
    label: 'Donation button (fill, or its outline) against navigation bar',
    fg: 'donation-edge-on-nav',
    bg: 'nav-bg',
    min: 3,
    advisory: true,
  },
  {
    id: 'hero-highlight',
    label: 'Hero highlight (large text) on the brightest photo pixel under the overlay',
    fg: 'primary-on-dark',
    bg: { fixed: HERO_WORST_CASE },
    min: 3,
  },
  {
    id: 'stat-label',
    label: 'Statistic label on statistic tile',
    fg: 'stat-foreground',
    bg: 'stat',
    min: 4.5,
  },
  {
    id: 'stat-value',
    label: 'Statistic figure (large text) on statistic tile',
    fg: 'stat-value',
    bg: 'stat',
    min: 3,
  },
  {
    id: 'banner-brand-small',
    label: 'Small brand text (breadcrumb) on the brightest banner photo pixel',
    fg: 'primary-on-dark',
    bg: { fixed: BANNER_WORST_CASE },
    min: 4.5,
    advisory: true,
  },
  {
    id: 'primary-fill-bg',
    label:
      'Primary as a fill or edge on the page background (accent bars, card edges, icon discs, selected gallery filter)',
    fg: 'primary',
    bg: 'background',
    min: 3,
    advisory: true,
  },
];

/** Combinations that cannot be measured from tokens alone and need a person to look. */
export const MANUAL_CHECKS: readonly string[] = [
  'Hero heading, highlighted name and buttons over the photograph (70% black overlay)',
  'Page-banner titles and breadcrumbs over photographs',
  'Impact statistics and closing call to action over photographs',
  'Gallery hover label (85% primary over a photograph)',
  'Logo on the white header row (the logo itself never changes)',
  'Overall saturation and sensory comfort across whole pages',
];

export type CheckStatus = 'pass' | 'fail' | 'advisory';

export interface CheckResult {
  id: string;
  label: string;
  fg: string;
  bg: string;
  ratio: number;
  min: number;
  status: CheckStatus;
}

const resolveRef = (tokens: SemanticTokens, ref: Ref) =>
  typeof ref === 'string' ? tokens[ref] : ref.fixed;

/**
 * Runs every check. A check whose foreground is `transparent` (for example the donation
 * outline when none is needed) falls back to the element it outlines: the donation fill.
 */
export function runChecks(tokens: SemanticTokens): CheckResult[] {
  return CHECKS.map((check) => {
    let fg = resolveRef(tokens, check.fg);
    if (fg === 'transparent') fg = tokens.donation;
    const bg = resolveRef(tokens, check.bg);
    const ratio = contrastRatio(fg.slice(0, 7), bg.slice(0, 7));
    const passed = ratio >= check.min;
    return {
      id: check.id,
      label: check.label,
      fg,
      bg,
      ratio,
      min: check.min,
      status: passed ? 'pass' : check.advisory ? 'advisory' : 'fail',
    };
  });
}
