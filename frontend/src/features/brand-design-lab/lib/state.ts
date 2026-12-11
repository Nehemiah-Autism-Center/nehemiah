import { z } from 'zod';
import {
  BASE_TOKEN_KEYS,
  BASELINE_ID,
  BASELINE_PALETTE,
  CANDIDATE_IDS,
  CANDIDATE_PALETTES,
  COLLECTIONS,
  getCandidate,
  type BaseTokenKey,
  type BaseTokens,
  type BrandPaletteCollection,
  type CandidateId,
  type PaletteId,
} from '@/features/brand-design-lab/data/palettes';
import { isHex, normalizeHex } from '@/features/brand-design-lab/lib/color';
import {
  BASELINE_TOKENS,
  DEFAULT_PROFILE,
  PROFILE_IDS,
  deriveTokens,
  toCssVars,
  type ProfileId,
  type SemanticTokens,
} from '@/features/brand-design-lab/lib/tokens';

/**
 * localStorage key; the version lives inside the value so old shapes can be rejected.
 * NAC-BRAND-002 only ADDED optional fields (profile, favorites, collection), so version 1 data
 * and exports from round 1 remain valid as they are: no migration step is needed.
 */
export const STORAGE_KEY = 'nac-brand-design-lab';
export const SCHEMA_VERSION = 1;

type Overrides = Partial<Record<BaseTokenKey, string>>;

/** Which palettes the picker lists (and Previous/Next steps through). */
export const FILTERS = ['round-2', 'round-1', 'all', 'favorites', 'customized'] as const;
export type CollectionFilter = (typeof FILTERS)[number];

export interface LabState {
  readonly activeId: PaletteId;
  /** Per-palette customisations, kept independently until reset. Only differing values. */
  readonly overrides: Readonly<Partial<Record<CandidateId, Overrides>>>;
  /** Colour application profile; ignored while the original design is active. */
  readonly profile: ProfileId;
  /** Review favourites (a preference, not an approval), in the order they were added. */
  readonly favorites: readonly CandidateId[];
  readonly collection: CollectionFilter;
}

/** A fresh session shows Round 2 in the picker but keeps the original design applied. */
export const INITIAL_STATE: LabState = {
  activeId: BASELINE_ID,
  overrides: {},
  profile: DEFAULT_PROFILE,
  favorites: [],
  collection: 'round-2',
};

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
  return isCandidateId(id)
    ? deriveTokens(effectiveBase(state, id), state.profile)
    : BASELINE_TOKENS;
}

export function paletteName(id: PaletteId): string {
  return isCandidateId(id) ? getCandidate(id)!.name : BASELINE_PALETTE.name;
}

// ---------------------------------------------------------------------------------------------
// Transitions (pure; the component keeps the result in React state and persists it)

export function selectPalette(state: LabState, id: PaletteId): LabState {
  return { ...state, activeId: id };
}

/**
 * The candidates a filter and a search query show, in display order. The search matches the
 * ID, name and design direction, ignoring case.
 */
export function visibleIds(
  state: LabState,
  filter: CollectionFilter = state.collection,
  query = '',
): CandidateId[] {
  const q = query.trim().toLowerCase();
  return CANDIDATE_PALETTES.filter((p) => {
    if (filter === 'favorites' && !state.favorites.includes(p.id)) return false;
    if (filter === 'customized' && !isModified(state, p.id)) return false;
    if ((filter === 'round-1' || filter === 'round-2') && p.collection !== filter) return false;
    return !q || `${p.id} ${p.name} ${p.direction}`.toLowerCase().includes(q);
  }).map((p) => p.id);
}

/** How many palettes each filter holds (before any search). */
export function filterCounts(state: LabState): Record<CollectionFilter, number> {
  return Object.fromEntries(FILTERS.map((f) => [f, visibleIds(state, f).length])) as Record<
    CollectionFilter,
    number
  >;
}

/**
 * Next/previous within `ids` (the listed palettes), wrapping around. When the active palette is
 * not in the list (the original design, or a palette outside the filter) it starts at the first
 * or last entry. An empty list changes nothing.
 */
export function stepPalette(
  state: LabState,
  delta: 1 | -1,
  ids: readonly CandidateId[] = visibleIds(state),
): LabState {
  if (!ids.length) return state;
  const index = isCandidateId(state.activeId) ? ids.indexOf(state.activeId) : -1;
  const start = index < 0 ? (delta === 1 ? -1 : 0) : index;
  return selectPalette(state, ids[(start + delta + ids.length) % ids.length]);
}

export function setProfile(state: LabState, profile: ProfileId): LabState {
  return { ...state, profile };
}

export function setCollection(state: LabState, collection: CollectionFilter): LabState {
  return { ...state, collection };
}

export function toggleFavorite(state: LabState, id: CandidateId): LabState {
  const favorites = state.favorites.includes(id)
    ? state.favorites.filter((f) => f !== id)
    : [...state.favorites, id];
  return { ...state, favorites };
}

export const COLLECTION_OF: Readonly<Record<CandidateId, BrandPaletteCollection>> =
  Object.fromEntries(CANDIDATE_PALETTES.map((p) => [p.id, p.collection])) as Record<
    CandidateId,
    BrandPaletteCollection
  >;

export const collectionLabel = (id: BrandPaletteCollection) =>
  COLLECTIONS.find((c) => c.id === id)!.label;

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

/**
 * Clears every customisation of every palette and returns to the original website. Review
 * preferences (profile, favourites, the listed collection) are kept.
 */
export function resetAll(state: LabState = INITIAL_STATE): LabState {
  return { ...state, activeId: BASELINE_ID, overrides: {} };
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
  // Added in NAC-BRAND-002; absent in round 1 data. Each is validated on its own below.
  profile: z.unknown().optional(),
  favorites: z.unknown().optional(),
  collection: z.unknown().optional(),
});

const profileSchema = z.enum(PROFILE_IDS as [ProfileId, ...ProfileId[]]);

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
  const { profile, favorites, collection } = parsed.data;
  return {
    activeId,
    overrides,
    profile: profileSchema.safeParse(profile).data ?? DEFAULT_PROFILE,
    favorites: Array.isArray(favorites)
      ? [...new Set(favorites.filter((f): f is CandidateId => isCandidateId(String(f))))]
      : [],
    collection: z.enum(FILTERS).safeParse(collection).data ?? INITIAL_STATE.collection,
  };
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
    collection: isCandidateId(id) ? COLLECTION_OF[id] : null,
    profile: isCandidateId(id) ? state.profile : null,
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
  // NAC-BRAND-002 exports name their profile; round 1 exports have none (state profile kept).
  profile: profileSchema.nullable().optional(),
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
  const { paletteId, effective, profile } = parsed.data;
  if (!isCandidateId(paletteId)) return { ok: true, state: selectPalette(state, BASELINE_ID) };
  if (!effective) return { ok: false, error: 'The export has no colour values.' };

  let next = resetPalette(selectPalette(state, paletteId), paletteId);
  if (profile) next = setProfile(next, profile);
  for (const key of BASE_TOKEN_KEYS) next = setToken(next, paletteId, key, effective[key]);
  return { ok: true, state: next };
}
