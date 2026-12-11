import { useId, useState, type CSSProperties } from 'react';
import { Heart } from 'lucide-react';
import {
  BASELINE_ID,
  CANDIDATE_PALETTES,
  COLLECTIONS,
  type PaletteId,
} from '@/features/brand-design-lab/data/palettes';
import { paletteName, tokensFor, type LabState } from '@/features/brand-design-lab/lib/state';
import { toCssVars } from '@/features/brand-design-lab/lib/tokens';
import { buttonLinkClass } from '@/shared/components/common/ButtonLink';
import { cn } from '@/shared/lib/utils';
import { SECTION_TITLE } from './styles';

/**
 * A miniature of the website's recurring parts, coloured by one palette. The palette's CSS
 * variables are set on the wrapper, so the same token classes the real site uses render here.
 * Neutral sample text only: no organisational content is invented.
 */
function Sample({ state, id }: { state: LabState; id: PaletteId }) {
  const vars = toCssVars(tokensFor(state, id)) as CSSProperties;
  return (
    <figure className="min-w-0 overflow-hidden rounded-md border border-neutral-400">
      <figcaption className="bg-neutral-100 px-2 py-1 text-xs font-semibold text-neutral-900">
        {id === BASELINE_ID ? paletteName(id) : `${id} — ${paletteName(id)}`}
      </figcaption>
      <div style={vars} className="bg-background text-foreground" aria-hidden="true">
        <div className="on-dark on-nav bg-nav-bg text-nav-text flex items-center gap-2 px-2 py-1.5 text-[11px] font-semibold uppercase">
          <span className="bg-primary text-primary-foreground px-1.5 py-0.5">Active</span>
          <span className="hover:text-primary">Link</span>
          <span
            className={cn(buttonLinkClass('donate'), 'ms-auto min-h-0 px-2 py-0.5 text-[10px]')}
          >
            Donate
          </span>
        </div>
        <div className="space-y-2 p-2.5">
          <p className="text-green-ink text-[10px] font-bold tracking-wider uppercase">Eyebrow</p>
          <p className="text-heading font-serif text-base leading-tight font-semibold">
            Sample heading
          </p>
          <p className="text-xs">Body text sample for comparison.</p>
          <div className="flex flex-wrap gap-1.5">
            <span className={cn(buttonLinkClass('primary'), 'min-h-0 px-2 py-1 text-[10px]')}>
              Primary
            </span>
            <span className={cn(buttonLinkClass('secondary'), 'min-h-0 px-2 py-1 text-[10px]')}>
              Secondary
            </span>
          </div>
          <div className="bg-secondary-bg flex gap-2 p-2">
            <div className="bg-card flex flex-1 items-center gap-2 rounded border p-2">
              <span className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-full">
                <Heart className="size-3.5" />
              </span>
              <span className="text-heading text-xs font-semibold">Card</span>
            </div>
            <div className="bg-stat text-stat-foreground flex flex-col items-center justify-center rounded border px-2">
              <span className="text-stat-value font-serif text-sm font-bold">12</span>
              <span className="text-[9px]">Stat</span>
            </div>
          </div>
          <div className="border-input bg-card text-muted-foreground rounded border px-2 py-1 text-[11px]">
            Form field
          </div>
          <span className="bg-accent text-accent-foreground inline-block rounded px-1.5 text-[10px] font-semibold">
            Accent
          </span>
        </div>
        <div className="on-dark bg-footer-bg text-footer-text flex gap-2 px-2 py-1.5 text-[11px]">
          Footer text <span className="text-primary">Footer link</span>
        </div>
      </div>
    </figure>
  );
}

export function ComparePreview({ state }: { state: LabState }) {
  const id = useId();
  const [other, setOther] = useState<PaletteId>(
    state.activeId === BASELINE_ID ? CANDIDATE_PALETTES[0].id : BASELINE_ID,
  );
  return (
    <div>
      <h3 className={SECTION_TITLE}>Compare</h3>
      <label htmlFor={id} className="text-sm font-semibold text-neutral-900">
        Compare the active palette with
      </label>
      <select
        id={id}
        value={other}
        onChange={(e) => setOther(e.target.value as PaletteId)}
        className="mt-1 mb-3 h-10 w-full rounded border border-neutral-500 bg-white px-2 text-sm text-neutral-900"
      >
        <option value={BASELINE_ID}>{paletteName(BASELINE_ID)}</option>
        {COLLECTIONS.map((col) => (
          <optgroup key={col.id} label={col.label}>
            {CANDIDATE_PALETTES.filter((p) => p.collection === col.id).map((p) => (
              <option key={p.id} value={p.id}>
                {p.id} — {p.name}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
      <div className="grid grid-cols-2 gap-2">
        <Sample state={state} id={state.activeId} />
        <Sample state={state} id={other} />
      </div>
    </div>
  );
}
