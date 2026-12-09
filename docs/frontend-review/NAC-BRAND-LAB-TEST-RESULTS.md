# NAC-BRAND-001 — Brand Design Lab: test results

Branch `feature/nac-generosity-design-review`, starting from `06358a0`. Every number below comes from a
command run in this checkout on 2026-12-10. Nothing is estimated.

## 1. Environment

| Item | Value |
|---|---|
| OS | Windows 11 Home (10.0.26300), Git Bash / PowerShell |
| Package manager | pnpm (repository scripts) |
| Unit and component tests | Vitest 4.1, jsdom |
| Browser tests | Playwright, Chromium (the repository's only configured project), `@axe-core/playwright` 4.14 |
| Builds under test | **Disabled:** `NEXT_STANDALONE=0 pnpm build`, served by `next start -p 3002` (flag unset, so `'false'`). **Enabled:** the same with `NEXT_PUBLIC_ENABLE_BRAND_DESIGN_LAB=true`, served on `-p 3003`. **Original:** a build of `06358a0` before any change, used for the colour fingerprint. |
| Other browsers | Not executed. Firefox and WebKit are not configured in `playwright.config.ts`, and none were added. |

## 2. Baseline (before any change, at `06358a0`)

| Check | Result |
|---|---|
| `tsc --noEmit` | 0 errors |
| `pnpm lint` (ESLint) | 0 problems |
| `vitest run` | 9 files, **149 passed**, 0 failed |
| `pnpm build` | OK |
| `playwright test` | **274 passed, 0 failed, 29 skipped.** The skipped tests are evidence-capture specs gated by environment variables. |

There were no failures before the change.

## 3. Final static checks

| Check | Result |
|---|---|
| `tsc --noEmit` | 0 errors |
| `pnpm lint` | 0 problems |
| Prettier `--check` on every changed or new code file | clean |
| Prettier on the new Markdown documents | Reports formatting differences. The existing `NAC-GENEROSITY-*.md` documents also differ, and Markdown is not part of the lint gate, so it was left as is. |
| `pnpm build`, flag off | OK. Homepage first-load JS 139 kB, unchanged from the original build. The strings "Open Brand Design Lab" and "nac-brand-design-lab" are absent from `.next/static` and `.next/server`, so the Lab is compiled out. |
| `pnpm build`, flag on | OK |

## 4. Unit and component tests (Vitest)

| File | Tests | Result |
|---|---|---|
| `tests/unit/brand-design-lab/logic.test.ts` | 30 | passed |
| `tests/unit/brand-design-lab/BrandDesignLab.test.tsx` (component) | 12 | passed |
| `tests/unit/brand-design-lab/flag.test.tsx` | 3 | passed |
| Existing suites | 149 | passed |
| **Total** | **194 in 12 files** | **194 passed, 0 failed, 0 skipped** |

**`logic.test.ts` covers:**

- Registry: exactly ten palettes; unique IDs; every canonical HEX checked against an independent copy
  of the specification table; deep immutability.
- Baseline: the baseline tokens equal the `globals.css` `@theme` block.
- Colour maths: HEX validation and normalisation; WCAG luminance and contrast against known reference
  values; truncation instead of rounding.
- Derivation: foreground selection; hover and active shades; deterministic derivation.
- Checks: every palette passes every required check.
- State: select, step, set, reset token, reset palette, reset all; per-palette overrides kept
  independently; invalid input leaves the state unchanged.
- Persistence: serialise and parse; malformed, unsupported-version, unknown-ID and hostile stored
  values are rejected.
- Import/export: the export round-trip, plus rejected imports (not JSON, wrong kind, unsupported
  version, unknown palette, a CSS-injection string as a colour, an incomplete token set). Derived
  values in an import are ignored.

**The component tests cover:** open and close; Escape returning focus; selecting each palette;
selected-state text; Previous and Next; editing HEX; invalid input with its error and `aria-invalid`;
the reset controls; inspector updates; the Modified label; export (clipboard and fallback); import
(success and failure); accessible labels.

**`flag.test.tsx` covers:** the public layout with the flag unset, set to other values (such as
`'false'` or `'1'`), and set to `'true'`. The trigger and boot script render only for exactly
`'true'`.

## 5. Browser tests (Playwright, real Chromium)

### 5.1 Disabled build (the default)

`BRAND_LAB_E2E=disabled PLAYWRIGHT_BASE_URL=http://localhost:3002 pnpm exec playwright test`

**Result: 275 passed, 0 failed, 69 skipped.**

- **Passed:** the 274 original tests, plus "renders no lab and ignores a saved experimental palette".
  That test seeds a valid saved NAC-07 state and asserts there is no trigger, no dialog and no inline
  CSS variables, and that the computed nav colour is the original `#333333`.
- **Skipped:** the evidence specs and the enabled-only Lab tests.

**Colour fingerprint against the original build:**

- Every element on 9 pages (`/en`, `/en/about`, `/en/services`, `/en/donate`, `/en/contact`, `/en/faq`,
  `/en/gallery`, `/en/events`, `/am`) was compared on its computed `color`, `background-color`, border
  colours, `outline-color`, `box-shadow`, `fill` and `stroke`. That is 4,178 elements.
- Every colour is identical.
- The only difference is 15 occurrences of an invisible, fully transparent inset `box-shadow` on the
  donation buttons, which is the unused donation edge.

The FAQ keyboard test was later scoped to `main` (section 6). The FAQ accordion is inside `main`, so
the disabled build is unaffected. That run was not repeated after the one-line change.

### 5.2 Enabled build: Lab spec (`tests/e2e/brand-lab.spec.ts`)

`BRAND_LAB_E2E=enabled PLAYWRIGHT_BASE_URL=http://localhost:3003 pnpm exec playwright test brand-lab.spec.ts`

**Result: 22 passed, 1 skipped** (the disabled-only test), in 5.4 minutes.

| Test | Work-order items |
|---|---|
| Trigger on every public page; the original design is the default | 2 |
| Each palette applies primary, secondary and donation colours without a reload. Computed nav, donation button, primary fill and secondary outline colours are checked separately for all ten palettes. | 3, 4, 5, 6 |
| Drawer readable in every palette (computed title and text colours stay neutral) | 14 |
| Palette survives navigation, refresh and the language switch (`/en` → `/en/about` → reload → `/am` → `/am/contact`) | 7, 8, 9 |
| Custom colours apply at once; invalid input is refused; individual reset, palette reset and restore-original bring back the canonical and original values; root inline style is empty after restore | 10, 11, 12, 13 |
| Keyboard: open with Enter, arrow keys between palettes, Escape closes and focus returns to the trigger | 20, 21 |
| Trigger never overlaps Back to Top at 375 and 1440 px; mobile menu still opens; no horizontal overflow | 15, 16, 22 |
| No console errors while switching through all palettes | 23 |
| Copy JSON and Copy CSS (real clipboard permission), download filename, import of an exported JSON | AC-11, AC-12, AC-13 |
| Responsive: original design, NAC-08, NAC-03 and NAC-07 at 375×812, 390×844, 768×1024, 1024×768, 1440×900 and 1920×1080. The drawer stays inside the viewport and nothing overflows, closed or open. | 14.5 |
| axe on the original design and NAC-01 … NAC-10, each on `/en`, `/en/about`, `/en/donate`, `/en/contact`, `/am` and mobile `/en` | 14.4 |
| axe with the drawer open (NAC-05) at 1440 and 375 px | 14.4 |

### 5.3 Enabled build: the full suite

`BRAND_LAB_E2E=enabled PLAYWRIGHT_BASE_URL=http://localhost:3003 pnpm exec playwright test` runs every
existing test with the Lab mounted.

| Run | Passed | Failed | Skipped | Failures, and what was done |
|---|---|---|---|---|
| 1 | 294 | 2 | 48 | (a) **"FAQ accordion works from the keyboard"** expected 5 unexpanded buttons and found 6. The Lab trigger is a dialog trigger with `aria-expanded="false"`. The test was scoped to `main` with a one-line change; the FAQ itself was unaffected. (b) **"axe: baseline …"** hit its 60 s timeout on `/en/contact` under parallel load; the test budget was raised to 120 s for its six page loads. Both pass on rerun. |
| 2 | 290 | 6 | 48 | All six are `page.goto` timeouts on Contact URLs (`/en/contact`, `/am/contact`, `/contact?topic=volunteer`), even when only waiting for `load`. The Contact page embeds a Google Maps iframe. Measured at the time: the local server answered `/en/contact` in 0.004 s, while `https://www.google.com/maps` took 10.3 s. **All six passed on rerun** (5 + 2 tests). The cause is external network latency and is unrelated to the Lab. |

The Lab-related failure was fixed. The remaining failures were timeouts caused by the third-party map
embed, which can recur on a slow network with or without the Lab.

### 5.4 Earlier failures fixed during development

These are recorded for honesty; all were fixed before the final runs.

| Failure | Cause | Fix |
|---|---|---|
| axe `landmark-no-duplicate-banner` and `landmark-unique` with the drawer open | The drawer title block was a `<header>` | Changed to a `<div>` |
| Drawer-readability assertion | Chromium reports neutral-900 as `oklch(0.205 0 0)` | The expectation uses that format |
| Custom-colour field matched two elements | In Chromium the colour picker has the role `textbox`; the label gains "Modified" | Exact accessible-name pattern |
| Colours after "Restore original" read mid-animation | Buttons use the existing `transition-colors` (150 ms) | `expect.poll` until settled |
| Lab code present in the disabled bundle | Static import | Conditional dynamic `import()` plus an `env` default in `next.config.ts` |

## 6. Accessibility (axe)

- **Result:** 0 violations of WCAG 2.0/2.1/2.2 A and AA rules and axe best-practice rules (tags
  `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`, `best-practice`; the same set as the existing
  accessibility suite) for:
  - the original design and all ten palettes, on five pages plus mobile (66 page scans);
  - the open drawer on desktop and mobile;
  - the existing accessibility suite: every page in both languages at 1440 and 375 px, in both builds.
- **Limits:** axe tests only what can be automated. It does not judge text over photographs or
  gradients, sensory comfort, or meaning conveyed by colour in images. It is not a certification.

## 7. Contrast results (measured, all palettes)

There are 33 checks per palette (WCAG relative luminance; ratios truncated to two decimals and never
rounded up). The full per-check table, with every ratio, is in `NAC-BRAND-PALETTE-REGISTRY.md`. The
summary:

| Palette | Pass | Fail | Advisory | Lowest ratio (check, threshold) |
|---|---|---|---|---|
| Original | 32 | 0 | 1 | 2.44, primary fills against the background (3, advisory) |
| NAC-01 | 33 | 0 | 0 | 3.09, form border on alternative surface (3) |
| NAC-02 | 33 | 0 | 0 | 3.10, form border on alternative surface (3) |
| NAC-03 | 33 | 0 | 0 | 3.10, form border on alternative surface (3) |
| NAC-04 | 33 | 0 | 0 | 3.03, form border on alternative surface (3) |
| NAC-05 | 33 | 0 | 0 | 3.11, form border on alternative surface (3) |
| NAC-06 | 33 | 0 | 0 | 3.04, form border on alternative surface (3) |
| NAC-07 | 33 | 0 | 0 | 3.08, form border on alternative surface (3) |
| NAC-08 | 33 | 0 | 0 | 3.07, form border on alternative surface (3) |
| NAC-09 | 33 | 0 | 0 | 3.00, form border on alternative surface (3) |
| NAC-10 | 33 | 0 | 0 | 3.10, form border on alternative surface (3) |

- **Thin margins:** several checks pass by a narrow margin by design. The derived tokens are adjusted
  only until they reach the threshold, for example muted text at 4.50–4.63 and nav brand text at
  4.50–4.55. Customising colours can make these fail; the inspector then shows Fail.
- **Manual inspection still required:**
  - text over photographs (hero, banners, impact band, closing call to action);
  - the gallery hover label;
  - the logo on its white row;
  - overall saturation.

## 8. Responsive verification

| Viewport | Automated | Looked at |
|---|---|---|
| 375 × 812 | Overflow and drawer bounds (4 palettes); trigger vs Back to Top; mobile menu; axe mobile (11 configurations) | — |
| 390 × 844 | Overflow and drawer bounds (4 palettes); screenshots of all 11 configurations | NAC-02 and NAC-07 folds; mobile panel |
| 768 × 1024 | Overflow and drawer bounds (4 palettes) | — |
| 1024 × 768 | Overflow and drawer bounds (4 palettes) | — |
| 1440 × 900 | Overflow and drawer bounds (4 palettes); axe (11 configurations); screenshots of all 11 configurations | All 11 folds, panel states, Contact (NAC-08), Donate (NAC-07) |
| 1920 × 1080 | Overflow and drawer bounds (4 palettes) | — |

The existing `responsive.spec.ts` (every page, both languages, 320–1440 px) also passes on both builds.

## 9. Pre-existing and newly introduced failures

- **Pre-existing:** none. The baseline was green.
- **Newly introduced:** none unresolved. The single Lab-caused regression (the FAQ test count with the
  Lab enabled) was fixed in the test. It cannot occur in the default disabled build.
- **Environmental:** timeouts from the third-party Google Maps embed on Contact pages (section 5.3).

## 10. Not executed

| Item | Why |
|---|---|
| Firefox, WebKit and real mobile devices | Not configured in the repository; adding them was out of scope. |
| Re-running the full disabled suite after the one-line FAQ test change and the evidence-spec timing change | The disabled server had been stopped. Neither change affects disabled rendering. |
| Measured contrast over photographs | Requires manual inspection (listed in the inspector). |
| Testing with autistic users and families | Out of scope for automated work; recommended before a decision. |
| Screen-reader walkthrough (NVDA, VoiceOver) | Not available in this environment. Roles and names are covered by tests and axe. |
