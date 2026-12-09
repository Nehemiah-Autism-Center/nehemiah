import type { CSSProperties } from 'react';

/*
 * The lab's own UI uses fixed neutral colours (Tailwind's neutral scale, never the brand tokens),
 * so it stays readable whatever palette the website is showing. The global focus outline reads
 * --color-ring, so the panel pins that variable too.
 */
export const NEUTRAL_SCOPE: CSSProperties = { ['--color-ring' as string]: '#171717' };

export const BUTTON =
  'inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md border border-neutral-400 bg-white px-3 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-50';

export const BUTTON_DARK =
  'inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md border border-neutral-900 bg-neutral-900 px-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700';

export const SECTION_TITLE = 'mb-3 text-xs font-bold tracking-wider text-neutral-700 uppercase';
