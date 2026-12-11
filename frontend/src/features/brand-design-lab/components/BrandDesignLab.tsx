'use client';

import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Palette, RotateCcw, Undo2, X } from 'lucide-react';
import { Dialog } from 'radix-ui';
import {
  BASELINE_ID,
  BASELINE_PALETTE,
  getCandidate,
} from '@/features/brand-design-lab/data/palettes';
import { runChecks } from '@/features/brand-design-lab/lib/checks';
import {
  COLLECTION_OF,
  INITIAL_STATE,
  STORAGE_KEY,
  collectionLabel,
  effectiveBase,
  isCandidateId,
  isModified,
  parseStored,
  resetAll,
  resetPalette,
  resetToken,
  selectPalette,
  serialize,
  setCollection,
  setProfile,
  setToken,
  stepPalette,
  toggleFavorite,
  tokensFor,
  visibleIds,
  type LabState,
} from '@/features/brand-design-lab/lib/state';
import { CSS_VAR_NAMES, PROFILES, toCssVars } from '@/features/brand-design-lab/lib/tokens';
import { ColorControls } from './ColorControls';
import { ComparePreview } from './ComparePreview';
import { ContrastInspector, summarize } from './ContrastInspector';
import { ExportImport } from './ExportImport';
import { BASELINE_SWATCH, PalettePicker } from './PalettePicker';
import { ProfilePicker } from './ProfilePicker';
import { BUTTON, NEUTRAL_SCOPE, SECTION_TITLE } from './styles';
import { Swatches } from './Swatches';

function readStorage(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeStorage(value: string): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
    return true;
  } catch {
    return false;
  }
}

/** Writes the active palette onto <html> as CSS variables; the original design removes them. */
function applyToDocument(state: LabState) {
  const style = document.documentElement.style;
  if (!isCandidateId(state.activeId)) {
    CSS_VAR_NAMES.forEach((name) => style.removeProperty(name));
    return;
  }
  for (const [name, value] of Object.entries(toCssVars(tokensFor(state, state.activeId)))) {
    style.setProperty(name, value);
  }
}

/**
 * Brand Design Lab: an internal, developer-only drawer for previewing the candidate brand
 * palettes (two review rounds) on the real website. Mounted by the public layout only when NEXT_PUBLIC_ENABLE_BRAND_DESIGN_LAB=true.
 *
 * The drawer is a non-modal dialog so reviewers can keep scrolling and navigating the site while
 * it is open; Escape and the close button dismiss it and focus returns to the trigger.
 */
export function BrandDesignLab() {
  const [open, setOpen] = useState(false);
  // Saved state is read on the client only. The server renders INITIAL_STATE; that cannot cause a
  // hydration mismatch because nothing state-dependent is rendered until the drawer is opened.
  const [state, setState] = useState<LabState>(() =>
    typeof window === 'undefined' ? INITIAL_STATE : parseStored(readStorage()),
  );
  const [storageOk, setStorageOk] = useState(true);
  // The search narrows the list for this visit only; it is not saved.
  const [query, setQuery] = useState('');

  // Every change goes through here: keep it in React state and save it.
  const update = (next: LabState) => {
    setState(next);
    setStorageOk(writeStorage(serialize(next)));
  };

  // Keep the website's CSS variables in step with the active palette.
  useEffect(() => applyToDocument(state), [state]);

  const active = state.activeId;
  const candidate = isCandidateId(active) ? getCandidate(active)! : null;
  const tokens = useMemo(() => tokensFor(state, active), [state, active]);
  const results = useMemo(() => runChecks(tokens), [tokens]);
  const summary = summarize(results);
  const ids = useMemo(() => visibleIds(state, state.collection, query), [state, query]);
  const position = candidate ? ids.indexOf(candidate.id) + 1 : 0;
  const profileLabel = PROFILES.find((p) => p.id === state.profile)!.label;

  return (
    <div data-brand-lab style={NEUTRAL_SCOPE}>
      <Dialog.Root open={open} onOpenChange={setOpen} modal={false}>
        <Dialog.Trigger
          aria-label="Open Brand Design Lab"
          title="Brand Design Lab"
          className="fixed bottom-4 left-4 z-40 flex size-12 items-center justify-center rounded-full border-2 border-white bg-neutral-900 text-white shadow-lg hover:bg-neutral-700 focus-visible:shadow-[0_0_0_3px_#fff] sm:bottom-6 sm:left-6"
        >
          <Palette aria-hidden="true" className="size-6" />
        </Dialog.Trigger>

        <Dialog.Portal>
          <Dialog.Content
            data-brand-lab
            style={NEUTRAL_SCOPE}
            onInteractOutside={(e) => e.preventDefault()}
            className="fixed inset-x-0 bottom-0 z-50 flex h-[80dvh] flex-col rounded-t-xl border-t border-neutral-300 bg-white text-neutral-900 shadow-2xl sm:inset-y-0 sm:right-0 sm:left-auto sm:h-full sm:w-[420px] sm:rounded-none sm:border-t-0 sm:border-l"
          >
            <div className="border-b border-neutral-300 px-4 pt-3 pb-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Dialog.Title className="font-sans text-lg font-bold text-neutral-900">
                    Brand Design Lab
                  </Dialog.Title>
                  <p className="text-xs font-semibold text-neutral-700">
                    Nehemiah Autism Center · Development Preview
                  </p>
                </div>
                <Dialog.Close
                  aria-label="Close Brand Design Lab"
                  className={`${BUTTON} size-10 shrink-0 px-0`}
                >
                  <X aria-hidden="true" className="size-5" />
                </Dialog.Close>
              </div>
              <Dialog.Description className="mt-2 rounded bg-amber-100 px-2 py-1.5 text-xs text-amber-950">
                Experimental colours for review only — not officially approved organisational
                branding. The logo, photographs and content never change.
              </Dialog.Description>
            </div>

            <div className="flex-1 space-y-7 overflow-y-auto overscroll-contain px-4 pt-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
              {/* Active palette summary */}
              <section aria-labelledby="brand-lab-active">
                <h3 id="brand-lab-active" className={SECTION_TITLE}>
                  Active palette
                </h3>
                <div
                  className="rounded-md border border-neutral-300 p-3"
                  data-active-palette={active}
                >
                  <p className="font-semibold">
                    {candidate ? `${candidate.id} — ${candidate.name}` : BASELINE_PALETTE.name}
                  </p>
                  <p className="text-xs text-neutral-700">
                    ID: {candidate?.id ?? BASELINE_ID} ·{' '}
                    {candidate &&
                      `${collectionLabel(COLLECTION_OF[candidate.id])} · ${profileLabel} · `}
                    <span data-modified={isModified(state, active)}>
                      {isModified(state, active) ? 'Modified' : 'Unmodified'}
                    </span>
                  </p>
                  <p className="mt-1 text-xs leading-snug text-neutral-700">
                    {candidate?.direction ?? BASELINE_PALETTE.direction}
                  </p>
                  <Swatches
                    colors={candidate ? effectiveBase(state, candidate.id) : BASELINE_SWATCH}
                    labelled
                  />
                  <p className="mt-2 text-xs font-semibold">
                    Accessibility: {summary.passed} passed, {summary.failed} failed
                    {summary.advisory ? `, ${summary.advisory} advisory` : ''}
                  </p>
                </div>

                <div className="mt-3 grid grid-cols-[auto_1fr_auto] items-center gap-2">
                  <button
                    type="button"
                    className={BUTTON}
                    disabled={!ids.length}
                    onClick={() => update(stepPalette(state, -1, ids))}
                  >
                    <ChevronLeft aria-hidden="true" className="size-4" /> Previous
                  </button>
                  <p
                    className="text-center text-sm font-semibold"
                    aria-live="polite"
                    data-palette-position
                  >
                    {position
                      ? `${position} of ${ids.length}`
                      : candidate
                        ? 'Not in this list'
                        : 'Original design'}
                  </p>
                  <button
                    type="button"
                    className={BUTTON}
                    disabled={!ids.length}
                    onClick={() => update(stepPalette(state, 1, ids))}
                  >
                    Next <ChevronRight aria-hidden="true" className="size-4" />
                  </button>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    className={BUTTON}
                    disabled={!candidate || !isModified(state, active)}
                    onClick={() => candidate && update(resetPalette(state, candidate.id))}
                  >
                    <RotateCcw aria-hidden="true" className="size-4" /> Reset palette
                  </button>
                  <button
                    type="button"
                    className={BUTTON}
                    disabled={!candidate}
                    onClick={() => update(selectPalette(state, BASELINE_ID))}
                  >
                    <Undo2 aria-hidden="true" className="size-4" /> Restore original
                  </button>
                </div>
              </section>

              <section aria-label="Colour application profile">
                <ProfilePicker
                  value={state.profile}
                  disabled={!candidate}
                  onChange={(profile) => update(setProfile(state, profile))}
                />
              </section>

              <section aria-label="Palettes">
                <PalettePicker
                  state={state}
                  ids={ids}
                  query={query}
                  onQuery={setQuery}
                  onFilter={(filter) => update(setCollection(state, filter))}
                  onSelect={(id) => update(selectPalette(state, id))}
                  onFavorite={(id) => update(toggleFavorite(state, id))}
                />
              </section>

              <section aria-label="Colour customisation">
                {candidate ? (
                  <ColorControls
                    id={candidate.id}
                    values={effectiveBase(state, candidate.id)}
                    onChange={(key, hex) => update(setToken(state, candidate.id, key, hex))}
                    onReset={(key) => update(resetToken(state, candidate.id, key))}
                  />
                ) : (
                  <p className="rounded-md bg-neutral-100 p-3 text-xs text-neutral-800">
                    The original design cannot be edited here. Choose a candidate palette to
                    customise its colours.
                  </p>
                )}
                <button
                  type="button"
                  className={`${BUTTON} mt-3 w-full`}
                  disabled={Object.keys(state.overrides).length === 0 && !candidate}
                  onClick={() => update(resetAll(state))}
                >
                  Reset all palettes and restore the original website
                </button>
              </section>

              <section aria-label="Accessibility">
                <ContrastInspector results={results} />
              </section>

              <section aria-label="Comparison">
                <ComparePreview state={state} />
              </section>

              <section aria-label="Export and import">
                <ExportImport state={state} tokens={tokens} onImport={update} />
              </section>

              {!storageOk && (
                <p role="alert" className="rounded bg-red-100 p-2 text-xs text-red-900">
                  This browser is not saving preferences (storage unavailable). Choices last until
                  the page is closed.
                </p>
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
