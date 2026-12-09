import { z } from 'zod';
import {
  BASE_TOKEN_KEYS,
  BASELINE_ID,
  BASELINE_PALETTE,
  CANDIDATE_IDS,
  getCandidate,
  type BaseTokenKey,
  type BaseTokens,
  type CandidateId,
  type PaletteId,
} from '@/features/brand-design-lab/data/palettes';
import { isHex, normalizeHex } from '@/features/brand-design-lab/lib/color';
import {
  BASELINE_TOKENS,
  deriveTokens,
  toCssVars,
  type SemanticTokens,
} from '@/features/brand-design-lab/lib/tokens';

/** localStorage key; the version lives inside the value so old shapes can be rejected. */
export const STORAGE_KEY = 'nac-brand-design-lab';
export const SCHEMA_VERSION = 1;

type Overrides = Partial<Record<BaseTokenKey, string>>;

export interface LabState {
  readonly activeId: PaletteId;
  /** Per-palette customisations, kept independently until reset. Only differing values. */
  readonly overrides: Readonly<Partial<Record<CandidateId, Overrides>>>;
}

export const INITIAL_STATE: LabState = { activeId: BASELINE_ID, overrides: {} };

const PALETTE_IDS = [BASELINE_ID, ...CANDIDATE_IDS] as const;

export function isCandidateId(id: string): id is CandidateId {
  return (CANDIDATE_IDS as readonly string[]).includes(id);
}

export function effectiveBase(state: LabState, id: CandidateId): BaseTokens {
  const canonical = getCandidate(id)!.base;
  return { ...canonical, ...state.overrides[id] };
}

export function isModified(state: LabState, id: PaletteId): boolean {
  return isCandidateId(id) && Object.keys(state.overrides[id] ?? {}).length > 0;
}

export function tokensFor(state: LabState, id: PaletteId): SemanticTokens {
  return isCandidateId(id) ? deriveTokens(effectiveBase(state, id)) : BASELINE_TOKENS;
}

export function paletteName(id: PaletteId): string {
  return isCandidateId(id) ? getCandidate(id)!.name : BASELINE_PALETTE.name;
}

// ---------------------------------------------------------------------------------------------
// Transitions (pure; the component keeps the result in React state and persists it)

export function selectPalette(state: LabState, id: PaletteId): LabState {
  return { ...state, activeId: id };
}

/** Next/previous among the ten candidates only; from the baseline it starts at NAC-01/NAC-10. */
export function stepPalette(state: LabState, delta: 1 | -1): LabState {
  const index = isCandidateId(state.activeId) ? CANDIDATE_IDS.indexOf(state.activeId) : -1;
  const start = index < 0 ? (delta === 1 ? -1 : 0) : index;
  const next = (start + delta + CANDIDATE_IDS.length) % CANDIDATE_IDS.length;
  return selectPalette(state, CANDIDATE_IDS[next]);
}

/**
 * Sets one base token of one candidate. Invalid input returns the state unchanged; a value equal
 * to the canonical one removes the override, so "modified" always means "differs".
 */
export function setToken(
  state: LabState,
  id: CandidateId,
  key: BaseTokenKey,
  input: string,
): LabState {
  const value = normalizeHex(input);
  if (!value) return state;
  const canonical = getCandidate(id)!.base[key];
  const current: Overrides = { ...state.overrides[id] };
  if (value === canonical) delete current[key];
  else current[key] = value;
  return withOverrides(state, id, current);
}

export function resetToken(state: LabState, id: CandidateId, key: BaseTokenKey): LabState {
  const current: Overrides = { ...state.overrides[id] };
  delete current[key];
  return withOverrides(state, id, current);
}

export function resetPalette(state: LabState, id: CandidateId): LabState {
  return withOverrides(state, id, {});
}

/** Clears every customisation of every palette and returns to the original website. */
export function resetAll(): LabState {
  return INITIAL_STATE;
}

function withOverrides(state: LabState, id: CandidateId, next: Overrides): LabState {
  const overrides = { ...state.overrides };
  if (Object.keys(next).length) overrides[id] = next;
  else delete overrides[id];
  return { ...state, overrides };
}

// ---------------------------------------------------------------------------------------------
// Persistence

const hexString = z.string().refine(isHex);
const overridesSchema = z.partialRecord(z.enum(BASE_TOKEN_KEYS), hexString);

const storedSchema = z.object({
  version: z.literal(SCHEMA_VERSION),
  activeId: z.string(),
  overrides: z.record(z.string(), z.unknown()),
});

/**
 * What localStorage holds. `vars` is the resolved CSS of the active palette so the inline boot
 * script can apply it before first paint without loading the derivation code.
 */
export function serialize(state: LabState): string {
  const vars = isCandidateId(state.activeId) ? toCssVars(tokensFor(state, state.activeId)) : {};
  return JSON.stringify({ version: SCHEMA_VERSION, ...state, vars });
}

/**
 * Reads stored state defensively: malformed JSON, another schema version, unknown palette IDs
 * and invalid colours all fall back (per field where possible) instead of throwing.
 */
export function parseStored(raw: string | null): LabState {
  if (!raw) return INITIAL_STATE;
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return INITIAL_STATE;
  }
  const parsed = storedSchema.safeParse(data);
  if (!parsed.success) return INITIAL_STATE;

  const overrides: Partial<Record<CandidateId, Overrides>> = {};
  for (const [id, value] of Object.entries(parsed.data.overrides)) {
    if (!isCandidateId(id)) continue;
    const result = overridesSchema.safeParse(value);
    if (result.success && Object.keys(result.data).length) overrides[id] = result.data;
  }
  const activeId = (PALETTE_IDS as readonly string[]).includes(parsed.data.activeId)
    ? (parsed.data.activeId as PaletteId)
    : BASELINE_ID;
  return { activeId, overrides };
}

// ---------------------------------------------------------------------------------------------
// Export / import

export const EXPORT_KIND = 'nac-brand-palette';

export function buildExport(state: LabState) {
  const id = state.activeId;
  const base = isCandidateId(id)
    ? { canonical: getCandidate(id)!.base, effective: effectiveBase(state, id) }
    : { canonical: null, effective: null };
  return {
    kind: EXPORT_KIND,
    schemaVersion: SCHEMA_VERSION,
    paletteId: id,
    paletteName: paletteName(id),
    modified: isModified(state, id),
    ...base,
    derived: tokensFor(state, id),
    note: 'Experimental colours from the Brand Design Lab; not approved organisational branding.',
  };
}

const importSchema = z.object({
  kind: z.literal(EXPORT_KIND),
  schemaVersion: z.literal(SCHEMA_VERSION),
  paletteId: z.enum(PALETTE_IDS),
  // Only the ten base tokens are read; derived values are always recomputed, never trusted.
  effective: z.record(z.enum(BASE_TOKEN_KEYS), hexString).nullable(),
});

export type ImportResult = { ok: true; state: LabState } | { ok: false; error: string };

/**
 * Validates a previously exported configuration and applies it as the active palette. Nothing
 * in the file is executed or injected: only a known palette ID and ten validated HEX colours.
 */
export function applyImport(state: LabState, text: string): ImportResult {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return { ok: false, error: 'This is not valid JSON.' };
  }
  const parsed = importSchema.safeParse(data);
  if (!parsed.success) {
    const versionIssue =
      typeof data === 'object' &&
      data !== null &&
      'schemaVersion' in data &&
      data.schemaVersion !== SCHEMA_VERSION;
    return {
      ok: false,
      error: versionIssue
        ? `Unsupported schema version (expected ${SCHEMA_VERSION}).`
        : 'This file is not a compatible Brand Design Lab palette export.',
    };
  }
  const { paletteId, effective } = parsed.data;
  if (!isCandidateId(paletteId)) return { ok: true, state: selectPalette(state, BASELINE_ID) };
  if (!effective) return { ok: false, error: 'The export has no colour values.' };

  let next = resetPalette(selectPalette(state, paletteId), paletteId);
  for (const key of BASE_TOKEN_KEYS) next = setToken(next, paletteId, key, effective[key]);
  return { ok: true, state: next };
}
