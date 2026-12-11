# NAC-BRAND-002 — Test and accessibility results

Work order NAC-BRAND-002. Branch `feature/nac-generosity-design-review`.

**Environment:**
- Windows 11 Home (10.0.26300), Node 22.19.0, pnpm 10.32.1.
- Next.js 15.5, Vitest 4.1, Playwright 1.58.2 with its bundled Chromium, Firefox and WebKit, and @axe-core/playwright.

All browser runs used **production builds** (`next build` + `next start`), not the dev server.

Every count below comes from a run on this machine. "First pass" means the run had no retries (`retries: 0` locally) and no rerun was needed.

## 1. Summary

| Check | Baseline (`e02d7b5`) | Final | Notes |
|---|---|---|---|
| TypeScript `tsc --noEmit` | clean | clean | |
| ESLint `pnpm lint` | 0 problems | 0 problems | |
| Vitest (unit + component) | 194 passed, 12 files | **208 passed, 12 files** | +14 tests |
| Normal build (Lab off) | OK, home 139 kB | OK, **home 139 kB**, contact 165 kB, shared 102 kB | Identical route sizes |
| Lab build (Lab on) | OK, home 139 kB | OK, home 139 kB, contact 166 kB | |
| Playwright, Lab off, all projects | 275 passed, 0 failed, 89 skipped | **275 passed, 0 failed, 140 skipped** | First pass, 4.3 min |
| Playwright, Lab on, Chromium, full suite | not run at baseline (Lab spec only: 22 passed, 1 skipped) | **323 passed, 0 failed, 92 skipped** | First pass after test fixes, 11.6 min |
| Cross-browser (Chromium, Firefox, WebKit) | not run | **33 passed** (11 tests × 3 engines) | First pass, 50.7 s |
| Live Google Maps smoke (optional) | — | **1 passed** (7.5 s) | `EXTERNAL_SMOKE=1` |
| Contrast, 20 palettes × 3 profiles × 37 checks | — | **2,220 / 2,220 pass** | Unit-tested |

**Why the skip counts differ:**
- **Lab off:** the Lab-only specs skip themselves in the disabled build.
- **Lab on:** the disabled-build checks skip.
- **Both:** the evidence and smoke specs are gated by environment variables.

The Lab-off skip count rose from 89 to 140 because the new Lab tests also skip when the Lab is off.

## 2. Unit and component tests (Vitest)

| File | Tests | Covers |
|---|---|---|
| `tests/unit/brand-design-lab/logic.test.ts` | 40 (baseline 30) | Registry and derivation (see below) |
| `tests/unit/brand-design-lab/BrandDesignLab.test.tsx` | 16 (baseline 12) | Component behaviour in jsdom (see below) |
| `tests/unit/brand-design-lab/flag.test.tsx` | 3 (unchanged) | Feature flag off: nothing mounted, stored state ignored |
| Other 9 files (site, i18n, contact, content) | 149 (unchanged) | Existing site |

**`logic.test.ts` covers:**
- **Registry:** exactly 20 candidates; 21 configurations with the baseline; all 200 canonical values (NAC-01..10 unchanged, NAC-11..20 as specified); frozen registry; collections and display order.
- **Contrast:** the white-text minimums; all 37 checks for every palette and profile.
- **Derivation:** the profiles; the hero highlight equals the canonical accent.
- **State:** stepping within filters (including empty lists and a palette outside the filter); filter counts; search; favourites; `resetAll` keeps preferences.
- **Storage and import:** round 1 storage migration; per-field validation of stored preferences; round 2 export/import including the profile; a round 1 export keeps the current profile; hostile imports (`NAC-21`, `profile: "neon"`, bad hex).

**`BrandDesignLab.test.tsx` covers:**
- A fresh session shows Round 2 with the baseline still active.
- All 20 palettes listed; Previous/Next within the filter.
- The favourites toggle and filter; search.
- Profile switching: Light Editorial gives nav `#FFFFFF` and text `#14233B` for NAC-12.
- The Restore-original note.
- The existing editing, reset, import/export and keyboard tests.

## 3. Browser tests

### 3.1 Lab off (`BRAND_LAB_E2E=disabled`, port 3002, all projects)

The result was 275 passed, 0 failed and 140 skipped, in 4.3 minutes on the first pass.

This run includes the whole existing suite (site, links and interactions, responsive, accessibility) and the disabled-build check. That check seeds Lab storage, then confirms that no Lab control is mounted and that the original colours render.

A separate colour fingerprint of 9 pages and 4,178 elements found **0 differences** between this build and the NAC-BRAND-001 disabled build.

### 3.2 Lab on (port 3004, Chromium, full suite)

The final result was 323 passed, 0 failed and 92 skipped (11.6 min). New or extended Lab tests in `brand-lab.spec.ts` cover:

- **Fresh session:** opens on Round 2 without changing the site.
- **Filters and navigation:** filters, search, favourites (persisting across reload) and Previous/Next within the filter.
- **Every round 2 palette:** applies to real computed styles (nav bar, donation button, hero highlight).
- **Profiles:** switching changes the nav bar without a reload, persists, and is removed by Restore original.
- **Donation buttons:** for every round 2 palette, the fill equals the donation colour, the label is white, and an edge appears when the fill is close to the bar colour.
- **Comparison:** the selector lists 21 options grouped as Round 2 and Round 1.
- **Compatibility:** round 1 storage is migrated on first visit.
- **Keyboard:** ArrowDown in the palette list selects NAC-11; Space toggles the star.
- **Language and errors:** English ↔ Amharic switching keeps the palette; no console errors while switching every palette.

**First-run failures (reported honestly).** The first Lab-spec run had **3 failures, all defects in the new tests, not the site**:
1. A navigation-link selector also matched the language switcher.
2. The box-shadow parser read Tailwind's empty shadow layer instead of the edge.
3. A label locator for "Accent" was ambiguous.

The profile test then sampled a colour mid-transition (150 ms), so it now polls. The selectors were fixed and the same locator fix was applied to the cross-browser spec. The full suite then passed on its first run. No site code changed because of these failures.

### 3.3 Cross-browser (`CROSS_BROWSER=1`)

`brand-lab-cross-browser.spec.ts` has 11 tests, run in Chromium, Firefox and WebKit: **33 / 33 passed**.

**What the 11 tests cover:**
1. **All ten round 2 palettes:** each applies its computed colours (nav bar, donation, hero highlight) without a reload.
2. **Profiles:** switching profiles, persistence across reload, English ↔ Amharic switching, and Restore original.
3. **Colour editing:** the colour picker and hex field edit a colour, and invalid input is refused.
4. **Drawer keyboard use:** Escape closes the drawer and focus returns to the trigger.
5. **Mobile:** the navigation menu, drawer fit and donation button in round 2 palettes.
6. **Export/import:** a JSON download and an import round trip (NAC-14).
7–11. **Interior pages:** `/en/about`, `/en/services`, `/en/donate`, `/en/contact` and `/en/faq` each render the NAC-12 nav and donation colours.

**Clipboard:** no browser test clicks the Copy buttons, because Firefox and WebKit do not grant clipboard permissions under Playwright. A component test covers both the clipboard path and the "Clipboard unavailable" manual fallback.

The rest of the historical suite was **not** multiplied across the three engines, as the work order asked.

## 4. Contact-page stability

**Earlier problem:** NAC-BRAND-001's full Lab-on run reported 6 Contact-page timeouts that passed on rerun.

**Investigation:**
- `page.goto` waits for the `load` event by default. On `/contact` that includes the Google Maps iframe, so the tests' timing depended on Google's response time under parallel load.
- The site's own code did not fail in any of those runs.
- I did not reproduce the 6 timeouts during this work order. The baseline Lab-off run passed all Contact tests, and a baseline Lab-on full-suite run was not repeated.

**Change (tests only):**
- `tests/e2e/fixtures.ts` adds an automatic fixture that answers requests to `https://www.google.com/maps/embed…` with a small local stub page. The stub is skipped when `EXTERNAL_SMOKE` is set.
- All existing specs import `test`/`expect` from it; this was a one-line change per spec.
- Contact coverage (form, validation, mailto, map iframe present with the right title and `src`) is unchanged.
- The production embed is unchanged.

**Real integration:** it is now checked by `external-smoke.spec.ts`, which loads the real embed and asserts an OK response. It ran once against the final build: **1 passed (7.5 s)**.

**Result:** **0 Contact failures** in the final Lab-off run (275) and the final Lab-on run (323). No timeouts were raised to achieve this.

## 5. Accessibility

### 5.1 Contrast (measured)

- **Method:** WCAG 2.x relative luminance. Ratios are **truncated** to two decimals, never rounded up.
- **Thresholds:**
  - 4.5:1 for normal text;
  - 3:1 for large text and UI boundaries.
- **Photographs:** text over photographs is measured against the darkest overlay result for a worst-case light pixel (hero `#4D4D4D`, banner `#404040`).
- **Results:**
  - Every round 2 and round 1 palette passes **37 / 37** checks under Classic, Brand Forward and Light Editorial (60 palette-profile combinations).
  - The original baseline: 35 pass, 2 advisory. See 5.2.

Full tables are in `NAC-BRAND-PALETTE-REGISTRY.md` sections 9.4–9.8.

**White text on primary, secondary and donation colours.** These are the minimum per palette, recomputed and truncated.

| Palette | Measured minimum | Work order figure |
|---|---|---|
| NAC-11 | 5.20 (5.2070) | 5.21 |
| NAC-12 | 5.78 | 5.79 |
| NAC-13 | 6.31 | 6.31 |
| NAC-14 | 5.45 | 5.46 |
| NAC-15 | 5.36 | 5.36 |
| NAC-16 | 5.44 | 5.45 |
| NAC-17 | 6.37 | 6.38 |
| NAC-18 | 6.57 | 6.58 |
| NAC-19 | 5.34 | 5.34 |
| NAC-20 | 6.41 | 6.41 |

The six one-hundredth differences come from the work order rounding where this report truncates. All ten exceed 4.5:1.

**Donation button against the Brand Forward bar.** The fill-to-bar ratio is only **1.08–2.71** for every round 2 palette. A hue difference alone would therefore not meet 3:1, so the Lab draws a 2 px edge in the bar's light brand colour (the on-dark accent, or the navigation brand colour). The edge is drawn only where the fill is below 3:1 against a surrounding surface. The e2e test confirms the edge is rendered.

### 5.2 The 2.44:1 baseline advisory (investigated, not changed)

**What it is:** the original green `#80B53F` on white `#FFFFFF` (2.44:1), or on `#F8F9FA` (2.30:1). The second baseline advisory (4.24:1) is the same green used as an edge on a tinted card.

**Where it is rendered:**
- decorative section bars;
- card top edges;
- quote borders;
- icon discs;
- badges (these carry dark text at 7.13:1, which passes);
- the selected gallery filter.

**Does WCAG apply?**
- Decorative bars and edges carry no information, so 1.4.11 does not apply to them.
- The only place it matters is the **selected gallery filter**, where the green fill against the page is what tells you which filter is active. That is a possible 1.4.11 / 1.4.1 concern. The label text itself passes.

**Was the previous report accurate?** Partly. It called the combination "green behind dark text", which is accurate for badges. It missed the gallery filter case.

**Proposed fix (not applied):** a darker edge on the active filter, or a check icon with `aria-pressed` styling. Not applied because the original design is out of scope to change without approval.

### 5.3 Automated axe checks (WCAG 2.0/2.1/2.2 A and AA rule tags)

All of the following ran in the final Lab-on run and reported **0 violations**:

| Configuration | Pages |
|---|---|
| Original baseline | `/en`, `/en/about`, `/en/services`, `/en/donate`, `/en/contact`, `/en/faq`, `/am`, plus mobile home and open mobile menu (375 × 812) |
| Each of NAC-11..20, Brand Forward | same list |
| NAC-01, NAC-03, NAC-08 (round 1), Brand Forward | `/en`, `/en/gallery`, `/am/donate`, plus mobile home and open mobile menu |
| NAC-12, NAC-15, NAC-20 × Classic and Light Editorial | `/en`, `/en/gallery`, `/am/donate`, plus mobile home and open mobile menu |
| Open Lab drawer | desktop and mobile |
| Drawer with comparison, filters and favourites visible | desktop |
| Existing site suite (Lab off and on) | 13 English + 13 Amharic routes, FAQ expanded, contact form with validation errors |

axe cannot judge text over photographs, colour meaning, or anything a person has to look at. It is not certification.

### 5.4 Manual inspection

**Done (see `NAC-BRAND-002-VISUAL-REVIEW.md`):**
- the hero highlight over photographs (10 palettes, desktop and mobile, plus an Amharic sample);
- donation-button differentiation in the header, hero and mobile menu;
- the Our Impact tiles;
- navigation and footer;
- the Lab drawer, desktop and mobile.

**Not done by eye on every palette:**
- the gallery hover label;
- keyboard focus rings (these are covered by e2e focus tests);
- every Amharic mobile fold.

**Reduced motion:** the Lab's colour transition is disabled under `prefers-reduced-motion`, and the evidence was captured with reduced motion on.

## 6. Not executed

- Screen-reader walkthrough (NVDA, VoiceOver).
- Real phones and tablets; only Playwright device emulation was used.
- Testing with autistic people, families or the organisation's staff.
- Field performance data (real-user Core Web Vitals or INP). The performance report has laboratory measurements only.
- Firefox and WebKit for the full historical suite. Only the targeted 11-test matrix ran there.
- A hover-state residual-colour scan. The residual-green scan covered resting states on 160 page loads (0 hits).
- Reproduction of NAC-BRAND-001's 6 Contact timeouts (section 4).
