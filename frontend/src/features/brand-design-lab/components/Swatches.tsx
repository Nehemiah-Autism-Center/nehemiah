import { BASE_TOKEN_LABELS, type BaseTokenKey } from '@/features/brand-design-lab/data/palettes';

const SUMMARY_KEYS: readonly BaseTokenKey[] = [
  'primary',
  'secondary',
  'accent',
  'donation',
  'background',
];

/** Five colour chips (primary, secondary, accent, donation, background). */
export function Swatches({
  colors,
  labelled = false,
}: {
  colors: Readonly<Record<BaseTokenKey, string>>;
  /** Announce each chip to assistive technology (off inside radio labels, where it is noise). */
  labelled?: boolean;
}) {
  return (
    <span className="mt-2 flex flex-wrap gap-1.5" aria-hidden={labelled ? undefined : true}>
      {SUMMARY_KEYS.map((key) => (
        <span
          key={key}
          role={labelled ? 'img' : undefined}
          aria-label={labelled ? `${BASE_TOKEN_LABELS[key]} ${colors[key]}` : undefined}
          title={`${BASE_TOKEN_LABELS[key]} ${colors[key]}`}
          className="size-6 rounded border border-neutral-400"
          style={{ backgroundColor: colors[key] }}
        />
      ))}
    </span>
  );
}
