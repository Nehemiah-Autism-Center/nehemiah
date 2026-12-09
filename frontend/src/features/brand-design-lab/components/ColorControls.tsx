import { useId, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  BASE_TOKEN_KEYS,
  BASE_TOKEN_LABELS,
  getCandidate,
  type BaseTokenKey,
  type CandidateId,
} from '@/features/brand-design-lab/data/palettes';
import { normalizeHex } from '@/features/brand-design-lab/lib/color';
import { BUTTON, SECTION_TITLE } from './styles';

function ColorRow({
  label,
  value,
  canonical,
  onChange,
  onReset,
}: {
  label: string;
  value: string;
  canonical: string;
  onChange: (hex: string) => void;
  onReset: () => void;
}) {
  const id = useId();
  // The draft belongs to the value it was typed against; when the value changes from outside
  // (reset, import, colour picker) the field simply shows the new value.
  const [draft, setDraft] = useState({ text: value, against: value });
  const text = draft.against === value ? draft.text : value;
  const invalid = normalizeHex(text) === null;
  const modified = value !== canonical;

  const typed = (next: string) => {
    const hex = normalizeHex(next);
    if (hex) onChange(hex);
    setDraft({ text: next, against: hex ?? value });
  };

  return (
    <div className="grid grid-cols-[auto_1fr_auto] items-start gap-x-3 gap-y-1 border-b border-neutral-200 py-3 last:border-0">
      <input
        type="color"
        value={value.toLowerCase()}
        onChange={(e) => typed(e.target.value)}
        aria-label={`${label} colour picker`}
        className="mt-5 h-10 w-12 cursor-pointer rounded border border-neutral-400 bg-white p-0.5"
      />
      <div className="min-w-0">
        <label
          htmlFor={id}
          className="flex items-center gap-2 text-sm font-semibold text-neutral-900"
        >
          {label}
          {modified && (
            <span className="rounded bg-neutral-900 px-1.5 text-[11px] font-bold text-white">
              Modified
            </span>
          )}
        </label>
        <input
          id={id}
          type="text"
          inputMode="text"
          autoComplete="off"
          spellCheck={false}
          value={text}
          onChange={(e) => typed(e.target.value)}
          onBlur={() => invalid && setDraft({ text: value, against: value })}
          aria-invalid={invalid}
          aria-describedby={`${id}-hint`}
          className="mt-1 h-10 w-full rounded border border-neutral-500 bg-white px-2 font-mono text-sm text-neutral-900 uppercase aria-invalid:border-red-700"
        />
        <p id={`${id}-hint`} className="mt-1 text-xs text-neutral-700">
          {invalid ? (
            <span className="font-semibold text-red-800">
              Not applied: enter a HEX colour such as #1A2B3C.
            </span>
          ) : (
            <>Canonical {canonical}</>
          )}
        </p>
      </div>
      <button
        type="button"
        onClick={onReset}
        disabled={!modified}
        aria-label={`Reset ${label} to canonical ${canonical}`}
        title="Reset to canonical value"
        className={`${BUTTON} mt-5 size-10 px-0`}
      >
        <RotateCcw aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}

export function ColorControls({
  id,
  values,
  onChange,
  onReset,
}: {
  id: CandidateId;
  values: Readonly<Record<BaseTokenKey, string>>;
  onChange: (key: BaseTokenKey, hex: string) => void;
  onReset: (key: BaseTokenKey) => void;
}) {
  const canonical = getCandidate(id)!.base;
  return (
    <div>
      <h3 className={SECTION_TITLE}>Customise {id}</h3>
      <p className="mb-2 text-xs text-neutral-700">
        Changes apply immediately and are kept for this palette until you reset them. Derived
        colours (hover states, text on dark bars, borders) are recalculated automatically.
      </p>
      {BASE_TOKEN_KEYS.map((key) => (
        <ColorRow
          key={key}
          label={BASE_TOKEN_LABELS[key]}
          value={values[key]}
          canonical={canonical[key]}
          onChange={(hex) => onChange(key, hex)}
          onReset={() => onReset(key)}
        />
      ))}
    </div>
  );
}
