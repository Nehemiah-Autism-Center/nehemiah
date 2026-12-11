import { Check, Search, Star } from 'lucide-react';
import {
  BASELINE_ID,
  BASELINE_PALETTE,
  getCandidate,
  type BaseTokenKey,
  type CandidateId,
  type PaletteId,
} from '@/features/brand-design-lab/data/palettes';
import { BASELINE_TOKENS } from '@/features/brand-design-lab/lib/tokens';
import {
  COLLECTION_OF,
  FILTERS,
  collectionLabel,
  effectiveBase,
  filterCounts,
  isModified,
  type CollectionFilter,
  type LabState,
} from '@/features/brand-design-lab/lib/state';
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

const FILTER_LABELS: Record<CollectionFilter, string> = {
  'round-2': 'Round 2 — New',
  'round-1': 'Round 1 — Original',
  all: 'All palettes',
  favorites: 'Favourites',
  customized: 'Customised',
};

function Option({
  id,
  title,
  meta,
  direction,
  colors,
  selected,
  modified,
  onSelect,
}: {
  id: PaletteId;
  title: string;
  meta?: string;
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
        'flex min-w-0 flex-1 cursor-pointer gap-2.5 rounded-md border bg-white p-2.5 transition-colors hover:bg-neutral-50',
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
        <span className="flex flex-wrap items-center gap-x-2">
          <span className="text-sm font-semibold text-neutral-900">{title}</span>
          {selected && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-neutral-900">
              <Check aria-hidden="true" className="size-3.5" />
              Selected
            </span>
          )}
        </span>
        <span className="block text-[11px] leading-snug text-neutral-700">
          {meta && <span className="font-semibold">{meta} · </span>}
          {direction}
        </span>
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
  ids,
  query,
  onQuery,
  onFilter,
  onSelect,
  onFavorite,
}: {
  state: LabState;
  /** The palettes to list: the active filter and search applied. */
  ids: readonly CandidateId[];
  query: string;
  onQuery: (query: string) => void;
  onFilter: (filter: CollectionFilter) => void;
  onSelect: (id: PaletteId) => void;
  onFavorite: (id: CandidateId) => void;
}) {
  const counts = filterCounts(state);
  return (
    <div>
      <h3 className={SECTION_TITLE}>Choose a palette</h3>

      <div role="group" aria-label="Show palettes" className="flex flex-wrap gap-1.5">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            data-collection-filter={filter}
            aria-pressed={state.collection === filter}
            onClick={() => onFilter(filter)}
            className={cn(
              'min-h-9 rounded-full border px-3 text-xs font-semibold transition-colors',
              state.collection === filter
                ? 'border-neutral-900 bg-neutral-900 text-white'
                : 'border-neutral-400 bg-white text-neutral-900 hover:bg-neutral-100',
            )}
          >
            {FILTER_LABELS[filter]} <span aria-hidden="true">({counts[filter]})</span>
            <span className="sr-only">, {counts[filter]} palettes</span>
          </button>
        ))}
      </div>

      <label className="mt-3 flex items-center gap-2 rounded-md border border-neutral-400 bg-white px-2.5 focus-within:ring-2 focus-within:ring-neutral-900">
        <Search aria-hidden="true" className="size-4 shrink-0 text-neutral-600" />
        <span className="sr-only">Search palettes by name, ID or direction</span>
        <input
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="Search name, ID or direction"
          className="min-h-10 w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-600"
        />
      </label>

      <fieldset className="mt-4">
        <legend className="sr-only">Palette</legend>
        <p className="mb-1.5 text-xs font-semibold text-neutral-700" aria-hidden="true">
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

        <p className="mt-4 mb-1.5 text-xs font-semibold text-neutral-700" aria-live="polite">
          {FILTER_LABELS[state.collection]}: {ids.length} shown
          {query.trim() && ` for “${query.trim()}”`}
        </p>
        {ids.length === 0 ? (
          <p className="rounded-md bg-neutral-100 p-3 text-xs text-neutral-800">
            {state.collection === 'favorites' && !query.trim()
              ? 'No favourites yet. Use the star beside a palette to add it.'
              : state.collection === 'customized' && !query.trim()
                ? 'No palette has been customised yet.'
                : 'No palette matches. Clear the search or choose another list.'}
          </p>
        ) : (
          <ul className="space-y-1.5">
            {ids.map((id) => {
              const p = getCandidate(id)!;
              const favorite = state.favorites.includes(id);
              return (
                <li key={id} className="flex items-stretch gap-1.5">
                  <Option
                    id={id}
                    title={`${id} — ${p.name}`}
                    meta={collectionLabel(COLLECTION_OF[id])}
                    direction={p.direction}
                    colors={effectiveBase(state, id)}
                    selected={state.activeId === id}
                    modified={isModified(state, id)}
                    onSelect={onSelect}
                  />
                  <button
                    type="button"
                    data-favorite-toggle={id}
                    aria-pressed={favorite}
                    aria-label={`Favourite ${id} ${p.name}`}
                    title={favorite ? 'Remove from favourites' : 'Add to favourites'}
                    onClick={() => onFavorite(id)}
                    className="flex w-10 shrink-0 items-center justify-center rounded-md border border-neutral-300 bg-white text-neutral-900 hover:bg-neutral-100"
                  >
                    <Star
                      aria-hidden="true"
                      className={cn('size-5', favorite && 'fill-neutral-900')}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </fieldset>
    </div>
  );
}
