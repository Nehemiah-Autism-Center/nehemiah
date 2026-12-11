# NAC-BRAND-002: Brand Design Lab round 2, implementation report

Work order NAC-BRAND-002 · branch `feature/nac-generosity-design-review` · local only (not pushed)

Companion documents:

- `NAC-BRAND-PALETTE-REGISTRY.md`, section 9: all values and contrast tables;
- `NAC-BRAND-002-PERFORMANCE.md`;
- `NAC-BRAND-002-TEST-RESULTS.md`;
- `NAC-BRAND-002-VISUAL-REVIEW.md`;
- `NAC-BRAND-002-FOUNDER-HANDOFF.md`.

## 1. Executive summary

The existing Brand Design Lab (NAC-BRAND-001) was extended, not replaced. It now offers:

- **20 candidate palettes** in two collections, plus the original Generosity design: **21
  selectable configurations**. NAC-01 to NAC-10 are unchanged; NAC-11 to NAC-20 are new, with the
  canonical values exactly as specified.
- **Picker tools:** collection filters with counts (Round 2, Round 1, All, Favourites,
  Customised), saved favourites, local search, and Previous/Next within the listed collection.
- **Three colour application profiles:** Classic, Brand Forward (the default) and Light Editorial.
  They change where the colours go, using the same components.
- **Wider comparison:** any two of the 21 configurations can be compared side by side.
- **Visual refinements:**
  - the hero highlight is no longer washed out;
  - statistics tiles are neutral, except under Classic;
  - the menu bar carries the palette, with its own accessible tab colour;
  - donation buttons get a contrasting inset edge wherever their fill is under 3:1 against the bar.
- **Compatibility:** stored data and exports from round 1 remain valid, so no migration step is
  needed.
- **Test changes:** the Contact-page map is stubbed in regression tests, with an optional real-map
  smoke test. There is a new targeted Firefox/WebKit matrix and a Lighthouse/interaction
  measurement harness. No dependency was added.

The Lab remains **off by default** and compiled out of the normal build. The normal build's
rendering was compared element by element with the round 1 build: no colour differs (0
differences in 4,178 elements). Its homepage JavaScript is unchanged at 139 kB first load.

## 2. Starting repository state

| Item | Value |
|---|---|
| Worktree | `C:\Users\naods\Documents\nac-generosity-wt` |
| Branch | `feature/nac-generosity-design-review` |
| Starting commit | `e02d7b5450c1a643de19184425aadf736d96a702`, as expected; contains the NAC-BRAND-001 Lab |
| Remote divergence | 1 commit ahead of `origin`; that commit, `e02d7b5`, was never pushed |
| Working tree | 109 files modified by line endings only (empty diff with `--ignore-cr-at-eol`); nothing staged; no untracked files; evidence images git-ignored |
| Git setting | `core.autocrlf=true` |
| Running servers | none on ports 3002, 3003 or 3004 |
| Tooling | pnpm 10.32.1, Node 22.19.0, Next.js 15.5, React 19, Tailwind 4.2.1, Vitest 4.1, Playwright 1.58.2, zod 4.3.6 |

The 109 line-ending-only files were left untouched. Some of them, such as
`playwright.config.ts` and several e2e specs, needed real edits. Git normalises line endings on
staging, so their staged diffs contain only the intended lines. Each staged diff was inspected
before committing.

A detached worktree of `e02d7b5` (`C:\Users\naods\Documents\nac-brand-baseline-e02d7b5`) was
created for the round 1 Lab-on baseline measurements. Source edits had already started in the
main worktree, so this kept those measurements on the round 1 code. The worktree was removed at
the end (`git worktree remove`); no branch was created or deleted.

## 3. Architectural findings (before changes)

1. **Registry:** a deep-frozen array of ten records (`id`, `name`, `direction`, `base`). `CANDIDATE_IDS`
   drives the zod enums. No code compared against the literal 10, but tests, the e2e loops and the
   UI copy ("ten palettes", "1 of 10") assumed ten.
2. **Derivation:** `deriveTokens(base)` was a single placement strategy. One rule lightened the
   accent until it reached 4.5:1 against the **primary navigation bar**, and the same lightened
   value served the hero highlight, the footer icons and the statistics tiles. This is the main
   reason accents looked washed out in round 1: the hero highlight inherited a constraint that
   belonged to the menu bar.
3. **Storage:** key `nac-brand-design-lab`, `version: 1`, holding `activeId`, `overrides`, and `vars`
   (the resolved CSS for the boot script). Parsing is per-field and tolerant.
4. **Import:** a zod schema with `kind`, `schemaVersion`, `paletteId` (enum) and `effective` (ten
   HEX values). Derived values are never trusted.
5. **Previous/Next:** stepped through all candidates, wrapping around.
6. **Comparison:** two `Sample` miniatures, each with the palette's CSS variables set inline.
7. **CSS application:** `style.setProperty` on `<html>` for every token, all removed for the
   original design. The `.on-dark` scope remaps brand tokens inside dark bars.
8. **Production exclusion:** the build-time flag `NEXT_PUBLIC_ENABLE_BRAND_DESIGN_LAB`, a
   conditional dynamic import in the public layout, and a `next.config` default of `'false'`. The
   Lab code is absent from the normal client bundle.
9. **Limits on differentiation:**
   - the navigation bar used the same token as dark sections, so it could not change
     independently;
   - the statistics tiles were tied to the accent;
   - the utility bar, footer and dark bands are always dark, by design.

   These, together with the fixed layout and typography, limit how different palettes can look
   (see the visual review).

## 4. Registry changes

`data/palettes.ts`:

- `CANDIDATE_IDS` now lists NAC-01 to NAC-20.
- `COLLECTIONS` lists `round-2` and `round-1`, each with a label and description.
- The type `BrandPaletteCollection` is derived from `COLLECTIONS`.
- `CandidatePalette` gains `collection` and `order` (1-based display order).
- A `collection(id, entries)` helper stamps both fields. Collection membership is explicit, never
  inferred from an ID range.
- The ten round 2 palettes were added with the exact canonical values. The registry stays
  deep-frozen.

A future collection needs one more `COLLECTIONS` entry, a block of palette records, and one more
filter value in `FILTERS`.

## 5. Brand Design Lab interface changes

| Area | Change |
|---|---|
| Palette picker (`PalettePicker.tsx`, rewritten) | Filter buttons with `aria-pressed` and counts, and spoken counts for screen readers. Search field (`type="search"`, labelled). A live "N shown" line. Empty-state messages for no favourites, no customised palettes and no match. Compact cards: ID, name, collection, direction, five swatches, Selected indicator (icon and text), Modified badge. A separate star button per card (`aria-pressed`, "Favourite NAC-xx Name"). |
| Profile picker (`ProfilePicker.tsx`, new) | Radio group "Colour application profile" with descriptions and an "✓ Active" text marker. A note explains that the original design ignores profiles. |
| Drawer (`BrandDesignLab.tsx`) | Previous/Next step through the **visible** list (filter and search applied) and are disabled when it is empty. The position reads "n of m", "Not in this list" or "Original design". The summary names the collection and profile. "Reset all" keeps favourites, profile and filter. |
| Comparison (`ComparePreview.tsx`) | The select lists the original and all 20 palettes in `<optgroup>`s (Round 2, Round 1). The miniature's nav bar uses the new nav tokens, and a statistic tile sample was added. |

Filtered navigation edge cases:

- When the active palette is outside the list, Next goes to the first entry and Previous to the
  last (unit and browser tested).
- An empty list changes nothing, and Previous/Next are disabled (unit and component tested).
- Removing a favourite while it is active keeps it applied; it simply leaves the list. This
  follows from `toggleFavorite`, which never changes the active palette; it is not separately
  tested.

A fresh session lists Round 2 but keeps the original design applied.

## 6. Colour application profiles

Implemented in `deriveTokens(base, profile)`, plus one CSS scope. No component was restructured.

- **New tokens (8):** `nav-brand`, `nav-brand-hover`, `nav-brand-foreground`, `nav-ring`,
  `donation-edge-on-nav`, `stat`, `stat-foreground` and `stat-value`. In the original design each
  is set to the existing original colour, so the normal build renders identically.
- **`.on-nav` scope** in `globals.css`, placed after `.on-dark`. Inside the navigation bar it
  remaps `--color-primary`, `--color-primary-hover`, `--color-primary-foreground` and
  `--color-donation-edge` to the nav tokens, and sets the focus outline colour to `nav-ring`. The
  same component classes then render correctly on a dark, coloured or white bar.
- **Component edits** (one line each):
  - `SiteHeader.tsx`: the nav bar gets `on-nav` and `text-nav-text`, and inactive links use
    `text-nav-text`.
  - `ImpactStats.tsx`: the on-dark tile uses `bg-stat text-stat-foreground`, and the figure uses
    `text-stat-value`.

Profile behaviour is tabulated in the registry, section 9.3:

- **Classic:** dark bar (the heading colour) and accent statistics tiles.
- **Brand Forward:** primary bar, white tiles and brand-ink figures.
- **Light Editorial:** white bar, heading-colour links, brand-ink active tab and secondary-colour
  figures.

The utility bar, footer, dark bands and hero are the same in all profiles. Profiles are stored in
the Lab state, written into `vars` (so the boot script applies them before first paint), included
in exports, and restored on import.

**Status: implemented** (AC-17 PASS). All three profiles use the same layouts and pass all 37
checks for all 20 palettes.

## 7. Visual refinements

| Issue | Change | Scope |
|---|---|---|
| Washed-out hero highlight (round 1) | `primary-on-dark` no longer has to pass against the menu bar. It must reach 4.5:1 on the dark bands and footer and 3:1 (large text) on the hero's brightest overlay pixel `#4D4D4D`. All 20 accents pass unchanged, so the hero highlight is now the canonical accent. | Lab tokens only; affects round 1 too (registry 9.6) |
| Menu tab colour | New `nav-brand`: the accent, lightened only if below 4.5:1 on that profile's bar. Under Light Editorial it is brand ink on white. | Lab tokens plus `.on-nav` |
| Intense statistics tiles | `stat*` tokens: white tiles with coloured figures under Brand Forward and Light Editorial; Classic keeps the accent tiles. Statistics content untouched. | Lab tokens plus `ImpactStats` class |
| Donation buttons on coloured bars | `donation-edge-on-nav`: a 2 px inset edge in the bar's tab colour (at least 4.5:1 on the bar), drawn when the donation fill is below 3:1 against the bar; transparent otherwise. The canonical donation colour is unchanged and the fill stays the dedicated colour. | Lab tokens plus `.on-nav` |
| Residual green | All green-named tokens (`green-ink`, `green-display`) render the palette's brand ink. A computed-colour scan on the final Lab-enabled build looked for the original design's seven greens (`#80B53F`, its hover and active shades, green-ink, green-display, primary-light and link-hover). It checked the text, background, border, outline, fill and stroke of every element outside the drawer. It covered all 20 palettes × 3 profiles: six pages each (`/en`, `/en/about`, `/en/gallery`, `/en/contact`, `/en/donate`, `/am/faq`) under Brand Forward, and the home page under the other two. That is 160 page loads, with **0 matches**. Hover and focus states were not scanned. | n/a |

No layout, spacing, typography, photograph, overlay strength or content was changed. The hero
overlay stays at 70 %; it was measured, not altered.

## 8. Persistence and backward compatibility

- **Schema:** `SCHEMA_VERSION` stays **1**. The new fields `profile`, `favorites` and `collection`
  are optional and validated one by one, with fallbacks: an unknown profile falls back to Brand
  Forward; favourites are filtered to known IDs and de-duplicated; an unknown filter falls back to
  Round 2.
  - Round 1 stored data parses to the same palette and overrides, with default preferences.
  - Round 1 exports (no `collection` or `profile`) import unchanged and keep the current profile.
  - Unit tests cover these cases, plus invalid JSON, unknown IDs, unsupported versions, invalid
    colours and hostile values.
  - A browser test seeds the exact round 1 storage format and confirms the boot script applies it
    before first paint.
- **Exports:** they now include `collection` and `profile` (both `null` for the original design).
  The import schema accepts an optional, nullable `profile` from the fixed enum; anything else is
  rejected.
- **Unavailable storage** is still handled: choices last for the visit, and an alert is shown.
- **The search query is not persisted.** It is a per-visit narrowing.

## 9. Production protection

Unchanged mechanism, re-verified on the final normal build:

- The flag is off unless it is exactly `"true"` (unit test over `undefined`, `false`, `TRUE`, `1`,
  `yes` and an empty string).
- With the flag off, no Lab strings appear anywhere in `.next/static` or `.next/server/app`.
- No trigger, drawer, boot script, profile override or favourites are mounted.
- A stored round 2 state (NAC-07) is ignored: the disabled-build e2e test passed.
- Homepage first-load JavaScript is 139 kB, identical to the baseline.

`NEXT_PUBLIC_*` values are inlined at build time; changing the flag needs a rebuild. A public
variable is not a security boundary, and the Lab must never be built into the public site.

## 10. Test infrastructure changes

- **Map stub:** `tests/e2e/fixtures.ts` adds an automatic fixture that answers the Contact page's
  Google Maps embed request (`https://www.google.com/maps/embed…`) with a local stub page. Seven
  regression specs now import `test` and `expect` from it; the change in each is one import line.
  The site's iframe element and attributes are unchanged and still asserted.
  `tests/e2e/external-smoke.spec.ts` (run with `EXTERNAL_SMOKE=1`) loads the real map. See the
  test results, section 6.
- **Cross-browser:** `playwright.config.ts` adds Firefox and WebKit projects **only when
  `CROSS_BROWSER=1`**, matched to `brand-lab-cross-browser.spec.ts`. CI and the default run are
  unchanged.
- **New specs:**
  - `brand-lab-cross-browser.spec.ts`;
  - `brand-lab-evidence-r2.spec.ts` (screenshots and the HTML index, run with
    `CAPTURE_BRAND_EVIDENCE_R2=1`);
  - additions to `brand-lab.spec.ts` (collections, favourites, search, profiles, donation edges,
    comparison, round 1 compatibility, and the axe matrix).
- **Measurement scripts** (not part of the app; Lighthouse runs through `pnpm dlx`):
  - `scripts/brand-lab-lighthouse.mjs`;
  - `scripts/brand-lab-interactions.mjs`.

## 11. File inventory

**Created**

- `frontend/src/features/brand-design-lab/components/ProfilePicker.tsx`
- `frontend/tests/e2e/fixtures.ts`
- `frontend/tests/e2e/external-smoke.spec.ts`
- `frontend/tests/e2e/brand-lab-cross-browser.spec.ts`
- `frontend/tests/e2e/brand-lab-evidence-r2.spec.ts`
- `frontend/scripts/brand-lab-lighthouse.mjs`
- `frontend/scripts/brand-lab-interactions.mjs`
- `docs/frontend-review/evidence-brand-lab-round-2/README.md` and `.gitignore` (the screenshots and
  `index.html` are ignored)
- `docs/frontend-review/NAC-BRAND-002-*.md` (five reports)

**Modified**

- **Lab:** `data/palettes.ts`, `lib/tokens.ts`, `lib/state.ts`, `lib/checks.ts`,
  `components/BrandDesignLab.tsx`, `components/PalettePicker.tsx`,
  `components/ComparePreview.tsx`
- **Site:** `src/app/globals.css` (8 tokens and the `.on-nav` scope),
  `src/shared/components/layout/SiteHeader.tsx` (2 class strings),
  `src/features/home/components/ImpactStats.tsx` (1 class string and a comment)
- **Tests:** `tests/unit/brand-design-lab/logic.test.ts`, `BrandDesignLab.test.tsx`,
  `tests/e2e/brand-lab.spec.ts`, `brand-lab-evidence.spec.ts` (clicks "All" first), plus the
  one-line import change in `accessibility`, `links-and-interactions`, `responsive`, `site` and
  `evidence` specs
- **Config:** `frontend/playwright.config.ts` (opt-in projects)
- **Docs:** `docs/frontend-review/NAC-BRAND-PALETTE-REGISTRY.md` (section 9 added; sections 1–8
  kept as the round 1 record)

**Deleted:** none. **Dependencies added or removed:** none.

## 12. Known limitations

- Palette switching restyles the whole page because the variables are set on `<html>`. It takes
  about 40 ms per switch on this laptop (median) and about 220 ms with 4× CPU throttling; most of
  that is the browser's style recalculation. That is the same as round 1, measured cleanly; see
  the performance report. It affects only the review tool, and it was not optimised because
  nothing showed a regression to fix.
- Profiles change only the navigation bar and statistics tiles. The utility bar, footer and dark
  bands stay dark in every profile. That keeps the page structure, but limits how "light" Light
  Editorial can look.
- No profile exactly reproduces the round 1 rendering (registry 9.6).
- Contrast over photographs is bounded by worst-case arithmetic, not measured per pixel.
- Firefox and WebKit run a targeted spec only, not the whole historical suite.
- The decisions in section 13 were made without organisational approval.

## 13. Decisions made without explicit organisational approval

1. The profile definitions: which elements each profile recolours.
2. Brand Forward as the default profile, as the work order recommended.
3. The new derivation rule for the hero highlight, which also changes round 1 rendering.
4. The donation edge: its colour, its 2 px width and its 3:1 trigger.
5. Statistics tiles defaulting to white.
6. Keeping the original design's two advisories unchanged; a narrow fix is proposed in registry
   9.9.
