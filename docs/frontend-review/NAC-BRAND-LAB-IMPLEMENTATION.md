# NAC-BRAND-001 — Brand Design Lab: implementation report

Branch `feature/nac-generosity-design-review` · local commit only (nothing pushed, merged or
deployed) · companion documents: `NAC-BRAND-PALETTE-REGISTRY.md`, `NAC-BRAND-LAB-TEST-RESULTS.md`,
`NAC-BRAND-LAB-VISUAL-REVIEW.md`, `NAC-BRAND-LAB-FOUNDER-HANDOFF.md`.

## 1. Executive summary

The website can now be shown in any of the ten candidate palettes of the work order, or in the
original Generosity design, from an internal drawer called **Brand Design Lab**. Selecting a
palette recolours the real site immediately (no reload, no rebuild) by overriding the CSS custom
properties that every component already reads. Each palette's ten base colours can be edited,
reset and exported/imported; a built-in inspector measures 33 WCAG contrast combinations live.

The Lab is behind a build-time flag, `NEXT_PUBLIC_ENABLE_BRAND_DESIGN_LAB`, and is **off by
default**: a normal build renders no trigger, no drawer and no boot script, and ignores saved
preview state. With the flag off, the website's computed colours are identical to the original
build on every element of nine sampled pages (section 7).

No dependency was added. No content, photograph, logo, typography, layout or route changed.

## 2. Initial repository state

| Item | Value |
|---|---|
| Worktree | `C:\Users\naods\Documents\nac-generosity-wt` (linked worktree; main checkout untouched) |
| Starting branch | worktree was on `experiment/generosity-visual-redesign`; switched to `feature/nac-generosity-design-review` (same commit, so no files changed) |
| Starting commit | `06358a0be9a9a2679743113b500e90d3b00d4029` |
| Working tree | 110 files modified by line endings only (CRLF/LF, no content change; preserved, not committed) |
| Stack (verified) | Next.js 15.5, React 19, TypeScript 5, Tailwind CSS 4.2.1, Vitest 4.1, Playwright + @axe-core/playwright 4.14, zod 4.3, radix-ui 1.4.3, lucide-react |
| Baseline checks | tsc 0 errors · ESLint 0 problems · Vitest 149/149 · build OK · Playwright 274 passed, 0 failed, 29 skipped (evidence specs) |

### Audit findings

1. **Colour-token architecture.** All colours are Tailwind v4 `@theme` tokens in
   `src/app/globals.css` (`--color-primary`, `--color-nav-bg`, …). Tailwind compiles utilities to
   `var(--color-…)`, so overriding the variables recolours every component. Tailwind 4.2 emits
   only theme variables that something references (verified in the build output), which matters
   for new tokens (section 5).
2. **Hard-coded colours.** Components use tokens almost everywhere. Remaining literals are
   neutral: `text-white`/`bg-white` (27/26 uses: text on dark bars, white cards), black photo
   overlays (`bg-black/30…90`), one neutral card shadow. These are intentionally not palette
   colours; the derivation guarantees white text works on every dark surface.
3. **Role conflict.** In the original design the bright green `#80B53F` is a *light* surface with
   dark text, and `text-primary` appears **only inside dark surfaces** (`.on-dark`: utility bar,
   navigation, footer, hero, banners, dark bands). Every candidate primary is a *dark* colour, so
   it cannot serve both roles. Solved by a scoped mapping (section 5.2), with no component edits.
4. **Theme provider.** `ThemeProvider` toggles a `light`/`dark` class on `<html>`; no dark tokens
   exist in `globals.css`. The Lab does not touch it and works independently of it.
5. **Accessibility guarantees.** Documented ratios in `globals.css`; global visible focus outline
   (`--color-ring`, white on `.on-dark`, near-black on `.on-green`); reduced-motion rule; axe
   tests (WCAG 2.0–2.2 A/AA + best practice) on every page in both languages.
6. **Tests.** Vitest (jsdom) unit/component tests; Playwright functional, responsive and axe tests.
7. **Risks identified.** Hydration mismatch and first-paint flash from client-only state; drawer
   inheriting the palette; donation buttons disappearing on dark bars (donation ≈ primary in
   several palettes, NAC-05 and NAC-09 identical); the Lab leaking into production; persisting
   or importing unsafe values into CSS.

## 3. Architecture

```
src/features/brand-design-lab/
├── data/palettes.ts          canonical registry (10 candidates, deep-frozen) + baseline entry
├── lib/color.ts              HEX validation, WCAG luminance/contrast, mix, ensureContrast
├── lib/tokens.ts             BASELINE_TOKENS (mirror of globals.css) + deriveTokens()
├── lib/checks.ts             33 contrast checks + manual-inspection list
├── lib/state.ts              pure state transitions, persistence, export/import (zod schemas)
├── components/BrandDesignLab.tsx      state owner, CSS application, trigger + drawer
├── components/BrandLabBootScript.tsx  pre-paint script (applies saved variables)
├── components/PalettePicker.tsx       baseline + ten options (native radios)
├── components/ColorControls.tsx       ten editable base tokens
├── components/ContrastInspector.tsx   live WCAG results
├── components/ComparePreview.tsx      optional side-by-side component preview
├── components/ExportImport.tsx        copy/download/import
├── components/Swatches.tsx, styles.ts
└── index.ts
```

Data → derivation → state → persistence → presentation are separate modules; only
`BrandDesignLab.tsx` touches React state and the DOM.

**Data flow.** `state = { activeId, overrides }` → `tokensFor(state)` (baseline map, or
`deriveTokens(canonical ⊕ overrides)`) → `toCssVars()` → `document.documentElement.style`
(`setProperty` for a candidate; `removeProperty` for all lab variables when the original design
is active, so the stylesheet values apply untouched).

## 4. Implemented functionality

| Requirement | Implementation |
|---|---|
| Floating trigger | `Dialog.Trigger`, fixed bottom-left (Back to Top is bottom-right), 48×48 px, `aria-label="Open Brand Design Lab"`, neutral dark with white edge and a double focus ring visible on any background, `z-40` (below the mobile menu and lightbox at `z-50`). Fixed, so it never shifts layout or causes overflow. |
| Drawer | Radix Dialog (already installed), **non-modal** so reviewers can scroll/navigate the site with the drawer open; outside clicks do not close it; Escape and the close button do; focus moves in on open and returns to the trigger on close. Desktop: right side, 420 px, full height, own scroll. Mobile (<640 px): bottom sheet, 80 dvh, safe-area padding. Neutral colours only (`NEUTRAL_SCOPE` pins `--color-ring`). |
| Header | "Brand Design Lab", "Nehemiah Autism Center · Development Preview", close button, notice "Experimental colours … not officially approved organisational branding". |
| Palette selection | Original design option first (separate), then NAC-01…NAC-10 in canonical order; each shows ID, name, direction, five swatches (primary, secondary, accent, donation, background), "Modified" badge; selection = filled radio + outline + "Selected" text (not colour alone). Native radios give arrow-key navigation. |
| Quick navigation | Previous / Next (cycle the ten candidates only), "n of 10", Reset palette, Restore original. |
| Customisation | Ten rows: label, native colour picker, editable HEX field (validated; invalid input shows an error and is never applied; blur restores the last valid value), per-token reset. Overrides are stored per palette; the registry is never mutated; derived tokens recompute on every change. |
| Active summary | Name, ID, direction, Modified/Unmodified, labelled swatches, pass/fail counts. |
| Inspector | 33 checks with foreground, background, ratio (truncated to two decimals, never rounded up), threshold and Pass/Fail/Advisory text + icon; six manual-inspection items; live on every change. |
| Comparison (optional, done) | Active palette vs any other palette or the original: miniature nav, heading, body, buttons (primary, secondary, donate), card with icon, stat tile, form field, accent chip, footer — rendered with the real token classes inside a wrapper that sets that palette's variables. |
| Export/import | Copy JSON, Copy CSS, Download JSON, paste or choose a file to import. Clipboard failure falls back to a selectable text box. |
| Persistence | `localStorage["nac-brand-design-lab"]`, versioned (section 6). |
| Feature flag | Section 8. |

## 5. Token architecture

### 5.1 Inventory

The 35 original tokens are unchanged. 27 semantic tokens were added to `@theme` with values that
reproduce the original rendering (for example the donation button tokens equal the green
button): `primary-active`, `brand-ink`, `brand-display` (semantic names for the colour-specific
`green-ink`/`green-display`, which remain as compatibility aliases), `secondary-hover`,
`donation`, `donation-hover`, `donation-active`, `donation-foreground`, `donation-edge`,
`donation-edge-on-dark`, `primary-on-dark`, `primary-on-dark-hover`,
`primary-on-dark-foreground`, `link`, `link-hover`, `disabled-bg`, `disabled-foreground`,
`hero-overlay`, `overlay`, `nav-text`, `on-dark-text`, `divider`, `card-border`, `success`,
`warning`, `info`, `error`. The full map with values per palette is in the registry document.

Requested roles that already had a token keep it (no duplicate aliases): primary surface → `card`,
alternative surface → `secondary-bg`, muted surface → `muted`, navigation/topbar/footer surfaces →
`nav-bg`/`topbar-bg`/`footer-bg`, dark feature surface → `charcoal-dark`, heading/body/secondary
text → `heading`/`foreground`/`muted-foreground`, footer text → `footer-text`, text on brand →
`primary-foreground`, input border → `input`, focus ring → `ring`.

A unit test parses the `@theme` block and requires it to equal `BASELINE_TOKENS` exactly, so the
stylesheet and the Lab's "original design" can never drift apart.

### 5.2 Scoped mapping for dark surfaces

`globals.css` now contains:

```css
.on-dark {
  --color-primary: var(--color-primary-on-dark);
  --color-primary-hover: var(--color-primary-on-dark-hover);
  --color-primary-foreground: var(--color-primary-on-dark-foreground);
  --color-donation-edge: var(--color-donation-edge-on-dark);
}
```

Inside dark surfaces "primary" therefore means "the brand colour that reads on dark". In the
original design both are `#80B53F`, so nothing changes; a candidate palette supplies a lightened
accent there. This replaced ~20 component edits with one rule.

### 5.3 Component changes (minimal)

| File | Change | Effect on the original design |
|---|---|---|
| `ButtonLink.tsx` | new `donate` variant (`bg-donation … shadow-[inset_0_0_0_2px_var(--color-donation-edge)]`); exported `buttonLinkClass()` for the preview | none: donation tokens = green button; the inset edge is transparent |
| `SiteHeader.tsx` (×2), `HeroSection.tsx`, `ClosingCtaSection.tsx` | the four "Support" donation CTAs use `variant="donate"` | none (identical computed colours) |
| `globals.css` | 27 tokens, `.on-dark` mapping, `.on-green` ring now `var(--color-primary-foreground)` (was literal `#1a1a1a`, its baseline value) | none |
| `(public)/layout.tsx` | loads and mounts boot script + Lab only when the flag is `true` | none when off |
| `next.config.ts` | `env` default `NEXT_PUBLIC_ENABLE_BRAND_DESIGN_LAB='false'` so the import is compiled out | none |
| `.env.example` | documents the flag | — |
| `tests/e2e/links-and-interactions.spec.ts` | FAQ keyboard test counts unexpanded buttons inside `main` only (the Lab trigger is one too) | test only |

The *secondary* colour reaches the site through the existing `charcoal` token (outline "View all"
buttons, light buttons, social squares, light language tab); `charcoal` is `#333333` in the
original design.

### 5.4 Derivation rules (`deriveTokens`)

Deterministic and pure; foregrounds are chosen by measured contrast (`pickForeground` compares
white and `#1A1A1A`); adjustments move a colour toward black or white in 2 % steps only until the
threshold is met (`ensureContrast`).

- Base tokens are applied **unchanged** where they are the colour itself: primary, secondary,
  accent, donation, background, surface, alternative surface, heading, body, border. A custom
  value that fails is reported by the inspector, never silently corrected.
- `brand-ink`/`link`/`ring`: primary, ≥ 4.5:1 (ring ≥ 3:1) on all three light surfaces.
  `brand-display`: ≥ 3:1. All ten canonical primaries already pass, so these equal the primary.
- `nav-bg` = primary (≥ 4.5:1 under the components' white text); `topbar-bg`/`charcoal-dark` =
  heading (≥ 7:1 under white); `footer-bg` = heading mixed 30 % with black (≥ 7:1).
- `primary-on-dark` = accent, lightened only until ≥ 4.5:1 against nav, topbar and footer.
- `charcoal` (secondary as button text and outline) = secondary, ≥ 4.5:1 on white and light
  surfaces.
- Hover/active = 12 %/22 % toward black under white labels, toward white under dark labels, so the
  label's contrast only increases.
- `donation-edge-on-dark` = `primary-on-dark` when the donation colour is below 3:1 against any
  dark bar, else transparent. All ten candidates need it (donation vs dark bars measures 1.0–2.65).
- `muted-foreground`, `input`, `footer-text`: mixes ensured to 4.5:1, 3:1, 4.5:1 respectively.
  The decorative `border` token is never used for form controls.
- Functional status tokens (`success`, `warning`, `info`, `error`, `destructive`) are identical in
  every palette.

## 6. Persistence

Stored value: `{ version: 1, activeId, overrides, vars }`. `vars` is the resolved CSS of the
active palette, so the inline boot script can apply it **before first paint** (no flash) without
shipping the derivation code inline. On mount the component re-derives everything from
`activeId` + `overrides` and re-applies, so stale `vars` cannot persist.

- Reading (`parseStored`): JSON errors, other versions, wrong shapes → original design; unknown
  palette IDs and invalid colours are dropped individually; valid parts survive.
- Storage unavailable (private modes, quota): reads return the original design, writes fail
  silently and the drawer shows "This browser is not saving preferences".
- SSR/hydration: state is read in a lazy `useState` initialiser on the client only; nothing
  state-dependent renders until the drawer opens, so there is no hydration mismatch. `<html>`
  already carries `suppressHydrationWarning`; React never manages its `style` attribute.
- The boot script writes only allow-listed `--color-*` names whose values match
  `#RGB|#RRGGBB|#RRGGBBAA|transparent`.

## 7. Baseline preservation

1. Original token values unchanged; new tokens' baseline values reproduce the original look.
2. The Lab writes no CSS while the original design is active and removes its variables when the
   user returns to it.
3. **Measured:** computed `color`, `background-color`, `border-top-color`, `outline-color` and
   `box-shadow` of every element on nine pages (4,178 elements: `/en`, about, services, donate,
   contact, gallery, faq, volunteer, `/am`) were recorded on the original build and on the new
   default build. All colours are identical. The only difference is on the donation buttons
   (15 occurrences): `box-shadow` changed from `none` to a fully transparent 2 px inset shadow —
   invisible.
4. The original Playwright suite passes on the new build with the Lab disabled; with it enabled,
   one FAQ test needed scoping to `main` (section 13; test results document).

## 8. Feature flag

- The public layout mounts the Lab only when `process.env.NEXT_PUBLIC_ENABLE_BRAND_DESIGN_LAB ===
  'true'` (exactly `true`; anything else, or unset, is off). When on, it loads the Lab with a
  dynamic `import()` and renders the boot script and the drawer.
- Next.js **inlines `NEXT_PUBLIC_*` at build time** (and when `next dev` compiles). Changing the
  variable has no effect on an existing build: rebuild (`pnpm build`) or restart `pnpm dev`.
- `next.config.ts` gives the variable a default of `'false'` (`env` block). This keeps it always
  defined, so the compiler sees a constant condition and **removes the dynamic import**. A normal
  build therefore contains no Lab code at all: verified by searching `.next/static` and
  `.next/server` for the Lab's strings (no match), and in a real browser (no loaded script
  contains it). Homepage first-load JS is unchanged at 139 kB.
- A first version imported the Lab statically and only skipped rendering it. It was inert but
  its code still shipped; the browser test caught this and the import was made conditional.
- When off: no trigger, no drawer, no boot script, and saved preview state is never read.
  Verified with a seeded NAC-07 state: no `style` on `<html>`, original colours throughout.
- A unit test calls the public layout with the variable unset, `false`, `TRUE`, `1`, `yes`, empty
  and `true`, and checks that only `true` mounts the drawer and the boot script.
- It is **not a security boundary**: public variables and shipped code are visible to anyone. It
  only keeps an internal tool out of normal builds. No admin route, authentication or endpoint
  was added.

## 9. Import/export and security

- Export: `{ kind: "nac-brand-palette", schemaVersion: 1, paletteId, paletteName, modified,
  canonical, effective, derived, note }`.
- Import: strict zod schema — `kind` literal, `schemaVersion` literal 1 (other versions get a
  clear "unsupported schema version" message), `paletteId` from the known list, `effective` with
  exactly the ten base keys, each `#RRGGBB`. Only `paletteId` and `effective` are used; `derived`
  values are always recomputed, never trusted. Files over 100 kB are refused before reading.
- No code execution, no `eval`, no arbitrary CSS: values reach the DOM only through
  `style.setProperty` on allow-listed names after validation. The only `dangerouslySetInnerHTML`
  is the boot script, built solely from compile-time constants.
- Nothing is sent anywhere; no network requests are made by the Lab.

## 10. Accessibility implementation

- Every palette passes all 33 measured checks as supplied (registry document); the baseline has
  one advisory (its bright green as a fill on white is 2.44:1, by design, with dark text on it).
- Drawer: dialog semantics with title and description, labelled controls, fieldset/legend for the
  palette group, native radios, `aria-invalid` + described error on bad HEX input, `role=status`
  for copy/import messages, visible focus, 40–48 px targets, status never conveyed by colour
  alone (text + icon), reduced motion respected (no animations added; the global
  reduced-motion rule applies).
- Sensory: no animation, no flashing; colour changes happen only on explicit user action.

## 11. Design decisions (made without explicit organisational approval)

1. Navigation bar = primary; utility bar and dark bands = heading; footer = darker heading.
2. Brand colour on dark surfaces = the palette's accent (lightened if needed). It colours the
   active menu tab, icons, the highlighted organisation name in the hero and the statistics
   tiles on the dark band.
3. Donation buttons keep the canonical donation colour everywhere and get a 2 px edge in the
   on-dark accent when they sit on a dark bar they would otherwise blend into.
4. Secondary colour = outline buttons and other uses of the former charcoal button colour.
5. The original design cannot be edited in the Lab (it is the reference); only candidates are.
6. Screenshots are git-ignored (children's photographs, public repository).

## 12. Dependencies

None added. Uses existing `radix-ui` (Dialog), `lucide-react`, `zod`, `tailwind-merge` (`cn`).

## 13. Limitations and remaining risks

- The Lab colours the public site only (not the placeholder `/login`, `/register`, `/dashboard`).
- Text over photographs is protected by fixed black overlays; contrast there is a manual check.
- Customised colours can fail checks; the inspector reports it but does not block it (by design).
- The `.on-dark` mapping assumes `text-primary`/`bg-primary` inside dark surfaces mean "brand on
  dark"; future components inside `.on-dark` must follow that convention.
- The derivation is a reviewed heuristic, not a brand guideline; a chosen palette should be
  formalised by a designer (print colours, logo usage).
- Sensory suitability needs evaluation with autistic people and families; no measurement here
  replaces that.
- Before any public deployment the Lab must stay disabled; consider removing it entirely after
  the decision.
- When enabled, the Lab adds one more `aria-expanded` button to each page (its trigger, a Radix
  dialog trigger). One existing test counted every unexpanded button on the FAQ page; it is now
  scoped to `main` (`tests/e2e/links-and-interactions.spec.ts`, one line). The drawer's title
  block is a `<div>`, not a `<header>`, so it does not add a second banner landmark (found by axe).
- Brand colours change with a short `transition-colors` animation on buttons (existing site
  behaviour, 150 ms); browser tests poll until the colour settles.
