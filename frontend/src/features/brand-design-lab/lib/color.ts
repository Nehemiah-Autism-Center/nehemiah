/**
 * Colour maths for the Brand Design Lab: HEX validation, WCAG 2.x relative luminance and
 * contrast ratio, and the two deterministic adjustments used to derive accessible tokens.
 */

const HEX6 = /^#[0-9A-F]{6}$/;

/** True for a canonical `#RRGGBB` value (upper case), the only form stored or applied. */
export function isHex(value: unknown): value is string {
  return typeof value === 'string' && HEX6.test(value);
}

/**
 * Turns user input into `#RRGGBB`, or null when it is not a colour. Accepts an optional leading
 * `#`, 3- or 6-digit forms and surrounding spaces; nothing else (no names, no CSS functions).
 */
export function normalizeHex(input: string): string | null {
  const raw = input.trim().replace(/^#/, '').toUpperCase();
  if (/^[0-9A-F]{3}$/.test(raw)) {
    return `#${[...raw].map((c) => c + c).join('')}`;
  }
  return /^[0-9A-F]{6}$/.test(raw) ? `#${raw}` : null;
}

function channels(hex: string): [number, number, number] {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
}

function toHex(rgb: number[]): string {
  return `#${rgb
    .map((c) =>
      Math.round(Math.min(255, Math.max(0, c)))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')
    .toUpperCase()}`;
}

/** WCAG 2.x relative luminance (sRGB, 0.04045 threshold as in the current sRGB standard). */
export function luminance(hex: string): number {
  const [r, g, b] = channels(hex).map((c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio, 1–21, unrounded. */
export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Two decimals, truncated, so a failing ratio such as 4.497 is never shown as 4.50. */
export function formatRatio(ratio: number): string {
  return (Math.floor(ratio * 100) / 100).toFixed(2);
}

/** Linear sRGB-space mix: `amount` 0 returns `a`, 1 returns `b`. */
export function mix(a: string, b: string, amount: number): string {
  const ca = channels(a);
  const cb = channels(b);
  return toHex(ca.map((c, i) => c + (cb[i] - c) * amount));
}

export const WHITE = '#FFFFFF';
export const NEAR_BLACK = '#1A1A1A';

/** Whichever of white or near-black has the higher measured contrast against `background`. */
export function pickForeground(background: string): string {
  return contrastRatio(WHITE, background) >= contrastRatio(NEAR_BLACK, background)
    ? WHITE
    : NEAR_BLACK;
}

/**
 * Returns `color` unchanged when it already reaches `min` against every colour in `against`;
 * otherwise mixes it towards `toward` in 2% steps until it does. Deterministic, and it stops at
 * `toward` itself if no mix is enough (the caller's checks then report the failure).
 */
export function ensureContrast(
  color: string,
  against: readonly string[],
  min: number,
  toward: string = '#000000',
): string {
  for (let step = 0; step <= 50; step++) {
    const candidate = mix(color, toward, step / 50);
    if (against.every((bg) => contrastRatio(candidate, bg) >= min)) return candidate;
  }
  return toward;
}

/**
 * Hover/active shade that keeps or improves the label's contrast: darker under white text,
 * lighter under dark text.
 */
export function interactiveShade(color: string, foreground: string, amount: number): string {
  return mix(color, foreground === WHITE ? '#000000' : WHITE, amount);
}
