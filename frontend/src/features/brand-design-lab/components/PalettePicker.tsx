import { Check } from 'lucide-react';
import {
  BASELINE_ID,
  BASELINE_PALETTE,
  CANDIDATE_PALETTES,
  type BaseTokenKey,
  type PaletteId,
} from '@/features/brand-design-lab/data/palettes';
import { BASELINE_TOKENS } from '@/features/brand-design-lab/lib/tokens';
import { effectiveBase, isModified, type LabState } from '@/features/brand-design-lab/lib/state';
import { cn } from '@/shared/lib/utils';
import { SECTION_TITLE } from './styles';
import { Swatches } from './Swatches';

/** The original design's colours in the ten-token shape, for its swatches. */
export const BASELINE_SWATCH: Readonly<Record<BaseTokenKey, string>> = {
  primary: BASELINE_TOKENS.primary,
  secondary: BASELINE_TOKENS.secondary,
  accent: BASELINE_TOKENS.accent,
  donation: BASELINE_TOKENS.donation,
  background: BASELINE_TOKENS.background,
  surface: BASELINE_TOKENS.card,
  surfaceAlt: BASELINE_TOKENS['secondary-bg'],
  heading: BASELINE_TOKENS.heading,
  body: BASELINE_TOKENS.foreground,
  border: BASELINE_TOKENS.border,
};

function Option({
  id,
  title,
  direction,
  colors,
  selected,
  modified,
  onSelect,
}: {
  id: PaletteId;
  title: string;
  direction: string;
  colors: Readonly<Record<BaseTokenKey, string>>;
  selected: boolean;
  modified: boolean;
  onSelect: (id: PaletteId) => void;
}) {
  return (
    <label
      data-palette-option={id}
      className={cn(
        'flex cursor-pointer gap-3 rounded-md border bg-white p-3 transition-colors hover:bg-neutral-50',
        selected ? 'border-neutral-900 ring-2 ring-neutral-900' : 'border-neutral-300',
      )}
    >
      <input
        type="radio"
        name="brand-lab-palette"
        value={id}
        checked={selected}
        onChange={() => onSelect(id)}
        className="mt-1 size-4 shrink-0 accent-neutral-900"
      />
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center justify-between gap-x-2">
          <span className="font-semibold text-neutral-900">{title}</span>
          {selected && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-neutral-900">
              <Check aria-hidden="true" className="size-3.5" />
              Selected
            </span>
          )}
        </span>
        <span className="mt-0.5 block text-xs leading-snug text-neutral-700">{direction}</span>
        {modified && (
          <span className="mt-1 inline-block rounded bg-neutral-900 px-1.5 py-0.5 text-[11px] font-bold text-white">
            Modified
          </span>
        )}
        <Swatches colors={colors} />
      </span>
    </label>
  );
}

export function PalettePicker({
  state,
  onSelect,
}: {
  state: LabState;
  onSelect: (id: PaletteId) => void;
}) {
  return (
    <fieldset>
      <legend className={SECTION_TITLE}>Choose a palette</legend>
      <p className="mb-2 text-xs font-semibold text-neutral-700" aria-hidden="true">
        Original design (restore / compare)
      </p>
      <Option
        id={BASELINE_ID}
        title={BASELINE_PALETTE.name}
        direction={BASELINE_PALETTE.direction}
        colors={BASELINE_SWATCH}
        selected={state.activeId === BASELINE_ID}
        modified={false}
        onSelect={onSelect}
      />
      <p className="mt-5 mb-2 text-xs font-semibold text-neutral-700" aria-hidden="true">
        Ten candidate palettes
      </p>
      <ul className="space-y-2" aria-label="Ten candidate palettes">
        {CANDIDATE_PALETTES.map((p) => (
          <li key={p.id}>
            <Option
              id={p.id}
              title={`${p.id} — ${p.name}`}
              direction={p.direction}
              colors={effectiveBase(state, p.id)}
              selected={state.activeId === p.id}
              modified={isModified(state, p.id)}
              onSelect={onSelect}
            />
          </li>
        ))}
      </ul>
    </fieldset>
  );
}
