# NAC-BRAND-002: performance report

These are laboratory measurements on one development laptop, not field data. No real-user Core
Web Vitals exist for this preview, and INP is **not** reported. The interaction timings in
section 6 are synthetic stand-ins for it.

## 1. Summary

| Question | Answer |
|---|---|
| Does the normal (Lab-off) site change? | **No.** First-load JavaScript is identical (homepage 139 kB, contact 165 kB in the build report). Lighthouse transfers the same 221 KB of JavaScript on the homepage, and the scores are in the same range (desktop 100 versus 97 at baseline; mobile 90 versus 91). No Lab code is in the bundle. |
| Does the palette affect loading? | **No measurable effect.** On the desktop homepage, all ten round 2 palettes (Brand Forward) score 99–100, with LCP 0.70–0.91 s, TBT 0–25 ms and CLS 0.005. The original design in the same build scores 100 (LCP 0.77 s). The three profiles are identical within noise. |
| What does the Lab itself cost when enabled? | The drawer code is a separate chunk loaded after the page. It adds about 3–4 KB of transferred JavaScript over the round 1 Lab (233 → 236–237 KB on the homepage); the build's first-load figure is unchanged at 139 kB. |
| Palette switching | Median **41–42 ms** per switch (a desktop CPU with no throttling), against 39.5 ms for the round 1 Lab measured the same way. With 4× CPU throttling: 218 ms against 223 ms. No reload, no network requests, and no layout shift on the page. |
| Profile switching | Median 32 ms (unthrottled), 93 ms (4× throttling). New feature, so there is no baseline. |
| Targets missed | **Mobile LCP**: 3.2–3.7 s against the 2.5 s target, in every configuration including the round 1 baseline (3.31 s). This is pre-existing, caused by the hero photograph under Lighthouse's mobile throttling, and unrelated to the Lab. Mobile scores 84–92 against a target of 90; same cause. |
| Regressions attributable to this work | **None found.** |

## 2. Method

**Environment**

| Item | Value |
|---|---|
| Machine | 12th Gen Intel Core i7-12700H, 15.7 GB RAM, Windows 11 Home (mains power) |
| Browser | Playwright Chromium 145.0.7632.6, headless (Chrome for Testing build `chromium-1208`) |
| Lighthouse | 12.8.2 via `pnpm dlx` (not a project dependency); performance category only |
| Desktop preset | Lighthouse `--preset=desktop`: simulated throttling, 40 ms RTT, 10 Mbps, CPU ×1, 1350×940 |
| Mobile preset | Lighthouse default: simulated Moto G Power class, 150 ms RTT, 1.6 Mbps, CPU ×4 |
| Benchmark index | varied between sessions, from 1680 to 2930 (power state). Comparisons use runs from the same session where possible. |
| Builds | production `next build` and `next start` on 127.0.0.1, with `NEXT_STANDALONE=0` |
| Server ports | baseline round 1 Lab-on build (worktree of `e02d7b5`) on 3003; final Lab-off build on 3002; final Lab-on build on 3004 |
| External requests | The Contact page's Google Maps embed was **not** stubbed in Lighthouse runs. That is why Contact transfers about 660 KB of third-party JavaScript. |

**Lighthouse harness** (`frontend/scripts/brand-lab-lighthouse.mjs`), for each run:

1. A fresh browser profile is created. If a palette or profile is requested, it is chosen
   through the Lab's own interface, so the app writes its own `localStorage`.
2. Only that profile's `Local Storage` folder is copied into a second, empty profile. No HTTP,
   code or font cache survives from the seeding visit.
3. Chromium starts on the empty profile with a DevTools port, and Lighthouse attaches to it
   (`--port`, `--disable-storage-reset`).
4. After the run, the harness reads `--color-primary` from the same browser and records it as
   `appliedPrimary`.

Every palette run recorded its palette's canonical primary, so the palette was really applied.

**Correction made during the work.** The first version of the harness passed `--user-data-dir`
through `--chrome-flags`. Lighthouse's Chrome launcher replaces that profile with its own, so
palette runs silently measured the original design. One such baseline measurement ("NAC-08",
desktop) was found by viewing its final screenshot, discarded and repeated. A second attempt
reused the seeding profile after deleting its cache folders; it still produced warm-cache runs
(26 KB of JavaScript), so it was replaced by the empty-profile copy described above.

**Run counts.** Critical configurations had three runs, and the **median** is reported:

- the original design, desktop and mobile;
- NAC-12 and NAC-15 desktop, NAC-12 mobile and NAC-08 desktop;
- every baseline configuration.

The ten-palette screen used one run per palette per preset, as the work order allows.
Configurations with several runs were cross-checked against their single screening run.

**Excluded runs.** Lab-on baseline measurements taken while Vitest and `tsc` were running on the
same machine are excluded and were repeated with nothing else running. The interaction harness's
first baseline measured palette switching at 98 ms, and after the repeat 39.5 ms.

## 3. Lab-disabled build: baseline versus final

Medians of three runs.

| Page | Preset | Build | Score | FCP ms | LCP ms | SI ms | TBT ms | CLS | TTFB ms | JS KB | CSS KB | Total KB | Requests | Long tasks |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Home | desktop | baseline `e02d7b5` | 97 | 385 | 960 | 901 | 120 | 0 | 9 | 221 | 14 | 645 | 42 | 2 |
| Home | desktop | final | 100 | 394 | 772 | 694 | 6 | 0.005 | 13 | 221 | 14 | 801 | 42 | 2 |
| Home | mobile | baseline | 91 | 1671 | 3307 | 1807 | 90 | 0 | 9 | 169 | 14 | 404 | 31 | 7 |
| Home | mobile | final | 90 | 1678 | 3384 | 1678 | 131 | 0 | 11 | 169 | 14 | 404 | 31 | 8 |
| About | desktop | baseline | 100 | 442 | 748 | 619 | 1 | 0.002 | 8 | 219 | 14 | 1002 | 40 | 1 |
| About | desktop | final | 98 | 466 | 1026 | 794 | 8 | 0 | 9 | 219 | 14 | 1002 | 40 | 1 |
| Contact | desktop | baseline | 100 | 339 | 618 | 454 | 0 | 0.004 | 7 | 662 | 18 | 1156 | 58 | 2 |
| Contact | desktop | final | 98 | 341 | 829 | 909 | 4 | 0.004 | 8 | 662 | 19 | 1156 | 58 | 2 |
| Donate | desktop | final | 99 | 372 | 859 | 613 | 0 | 0 | 7 | 219 | 14 | 540 | 37 | 1 |

- **Bytes:** JavaScript, CSS and request counts are identical. The build reports the same
  first-load sizes: homepage 139 kB, contact 165 kB, shared 102 kB.
- **Timings:** the differences in score, LCP and TBT go both ways and are within the run-to-run
  spread on this machine. A single desktop smoke run of the same baseline scored 99.
- **Home "Total KB"** varies with how many lazy images Lighthouse's viewport loads (645 versus
  801 KB); it is not a code difference.
- **Rendering:** the disabled build renders identically to round 1. A computed-colour comparison
  of 4,178 elements on 9 pages found 0 differences.

## 4. Lab-enabled build: palette-by-palette (homepage `/en`)

Brand Forward profile. "Original" is the original design in the same Lab-enabled build. Desktop
and mobile are separate columns. Single screening runs unless marked ×3 (median).

| Configuration | Desktop score | FCP | LCP | TBT | CLS | JS KB | Mobile score | Mobile FCP | Mobile LCP | Mobile TBT | Mobile JS KB |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Original (×3) | 100 | 375 | 773 | 2 | 0.005 | 237 | 90 | 1663 | 3473 | 93 | 213 |
| NAC-11 Cobalt & Tangerine | 100 | 373 | 752 | 0 | 0.005 | 237 | 84 | 1668 | 3608 | 258 | 213 |
| NAC-12 Midnight & Marigold | 100 | 375 | 773 | 4 | 0.005 | 236 | 90 | 1662 | 3469 | 85 | 213 |
| NAC-12 (×3) | 100 | 372 | 762 | 0 | 0.005 | 236 | 89 | 1660 | 3597 | 93 | 213 |
| NAC-13 Clay & Indigo | 100 | 372 | 747 | 8 | 0.005 | 237 | 88 | 1665 | 3701 | 111 | 213 |
| NAC-14 Orchid & Jade | 99 | 371 | 910 | 12 | 0.005 | 236 | 90 | 1660 | 3392 | 106 | 213 |
| NAC-15 Ink & Emerald | 100 | 372 | 767 | 0 | 0.005 | 237 | 92 | 1663 | 3228 | 95 | 213 |
| NAC-15 (×3, desktop) | 100 | 372 | 758 | 0 | 0.005 | 236 | | | | | |
| NAC-16 Mediterranean Light | 100 | 375 | 774 | 3 | 0.005 | 236 | 91 | 1661 | 3455 | 59 | 213 |
| NAC-17 Berry & Sapphire | 100 | 383 | 787 | 4 | 0.005 | 236 | 90 | 1665 | 3477 | 77 | 213 |
| NAC-18 Evergreen & Ultramarine | 100 | 376 | 732 | 25 | 0.005 | 236 | 91 | 1663 | 3351 | 66 | 213 |
| NAC-19 Aubergine & Honey | 100 | 400 | 757 | 11 | 0.005 | 235 | 92 | 1663 | 3220 | 95 | 213 |
| NAC-20 Crimson & Atlantic | 100 | 372 | 699 | 0 | 0.005 | 236 | 91 | 1661 | 3344 | 44 | 213 |

Every row: CSS 14 KB, 42–45 requests on desktop and 32–33 on mobile, TTFB 5–11 ms, 1–7 long
tasks.

Reading:

- **Desktop:** the palettes are indistinguishable. Every one scores 99–100, with LCP under 1 s.
- **Mobile:** single runs vary by several points. NAC-11's 84 (TBT 258 ms) is one screening run,
  and NAC-12's repeated runs show the same spread (89–90). The palette changes no bytes and no
  requests, so no palette-specific cost is plausible.
- **CLS 0.005:** present for the original design too. It is an existing small shift of the home
  page, not caused by palettes.

**Representative round 1 palettes** (desktop, Brand Forward): NAC-01 scored 100, LCP 700 ms, TBT
0 (one run); NAC-08 scored 100, LCP 758 ms, TBT 0 (×3).

**Interior pages** (desktop, one run each):

| Page | Original | NAC-12 (Brand Forward) |
|---|---|---|
| About | 100 · LCP 788 · TBT 0 · JS 234 KB | 100 · LCP 759 · TBT 0 · JS 234 KB |
| Contact | 100 · LCP 669 · TBT 0 · JS 677 KB | 100 · LCP 674 · TBT 0 · JS 677 KB |
| Donate | 100 · LCP 683 · TBT 0 · JS 234 KB | 100 · LCP 682 · TBT 0 · JS 234 KB |

## 5. Profile comparison (desktop homepage, one run each)

| Palette | Classic | Brand Forward | Light Editorial |
|---|---|---|---|
| NAC-12 | 100 · LCP 697 · TBT 0 | 100 · LCP 762 · TBT 0 (×3) | 100 · LCP 695 · TBT 0 |
| NAC-20 | 100 · LCP 700 · TBT 0 | 100 · LCP 699 · TBT 0 | 100 · LCP 701 · TBT 0 |

All profiles transfer 236–237 KB of JavaScript and 14 KB of CSS. A profile only changes token
values, so no cost difference is expected or seen.

**Round 1 Lab compared with final Lab, original design** (both Lab-enabled, measured cleanly,
×3):

| | Score | LCP | TBT | JS KB |
|---|---|---|---|---|
| Round 1 Lab, desktop | 100 | 702 | 0 | 233 |
| Final Lab, desktop | 100 | 773 | 2 | 237 |
| Round 1 Lab, mobile | 86 | 3449 | 290 | 209 |
| Final Lab, mobile | 90 | 3473 | 93 | 213 |
| Round 1 Lab, NAC-08 desktop | 100 | 775 | 0 | 233 |
| Final Lab, NAC-08 desktop | 100 | 758 | 0 | 236 |

The final Lab chunk is about 3–4 KB larger in transfer (twenty palettes, profiles, favourites and
search). It loads after the page and does not delay LCP measurably.

## 6. Interaction measurements (synthetic, Lab-enabled builds)

`frontend/scripts/brand-lab-interactions.mjs`, Chromium headless at 1440×900, on the homepage.

**Method**

- Each interaction is a DOM `click()` on the control, or setting the colour field's value and
  dispatching `input` and `change`.
- The time runs from `performance.now()` before the event to the second
  `requestAnimationFrame` after it, so it includes React's render, the style recalculation and
  the next frame.
- Palette switching runs three full passes over every palette option (63 switches in the final
  build, 33 in round 1).
- Profile switching runs 5 passes over the three profiles.
- Colour edits: 5. Comparison selection changes: 12.
- Network requests, layout shifts and long tasks are recorded during the interactions.
- CPU throttling uses DevTools `Emulation.setCPUThrottlingRate`.

| Measurement | Round 1 Lab, ×1 CPU | Final, ×1 CPU | Round 1 Lab, ×4 CPU | Final, ×4 CPU |
|---|---|---|---|---|
| Palette switch, median / p95 / max (ms) | 39.5 / 47.6 / 47.8 | 41.1 / 52.6 / 62.1 (repeat: 41.9 / 54.5 / 69.6) | 222.8 / 357.3 / 678.6 | 217.9 / 326.8 / 356.8 |
| Profile switch, median / p95 (ms) | n/a | 31.6 / 33.5 | n/a | 93.3 / 229.2 |
| Colour edit, median / p95 (ms) | 30.1 / 33.2 | 28.2 / 29.5 (repeat: 33.0 / 35.2) | 141.0 / 157.9 | 133.0 / 229.4 |
| Comparison change, median (ms) | 30.9 | 31.5 | 23.6 | 25.4 |
| Network requests during interactions | 0 | 0 | 0 | 0 |
| Navigation colour actually changed | 32 of 32 switches that changed it | 62 of 62 | 32 of 32 | 62 of 62 |
| JS heap before / after all interactions (MB) | 9.5 / 9.5 | 11.3 / 11.3 | 9.5 / 9.5 | 11.3 / 11.3 |

**Where the time goes** (DevTools Performance metrics per palette switch, ×1 CPU, 20 switches):
script 9.0 ms, style recalculation 22.6 ms, layout 2.0 ms, with 2,117 DOM nodes and the drawer
open. Round 1 was 6.8, 17.2 and 1.8 ms with 1,776 nodes. Style recalculation dominates because the
tokens are custom properties on `<html>`, and the root defines about 550 inherited properties, so
every element is restyled. The slight increase over round 1 is the longer palette list in the
drawer, which grew from 11 cards to 21.

**Drawer opening** took between 174 ms and 1,195 ms in single samples (round 1: 441 and 729 ms).
It is one measurement per run and dominated by the first-time download and render of the drawer
chunk, so these numbers are noise rather than a trend.

**Layout shifts.** The harness records shifts during interactions: 42 small shifts in the final
build, 22 in round 1. Their sources were inspected with `PerformanceObserver` attribution.
**All are inside the Lab drawer:** the summary text and controls move when a palette with a
longer name is selected. None are on the website page. All carry `hadRecentInput: true`, so they
are excluded from CLS by definition. Palette switching therefore causes no layout instability on
the site.

**Memory.** The heap was unchanged across 63 switches, so there is no accumulation.

**Rerenders and flashes**

- Each change re-renders the drawer once and writes the variables once. Derived tokens are
  memoised per state.
- An inline boot script in the document head applies the stored variables before first paint.
  The e2e tests confirm that after a reload, or on a first visit with round 1 storage, the
  palette's variables are already set when the page has loaded. A frame-by-frame flash check was
  not run.
- The e2e console test (switching every palette, reloading, opening another page) recorded no
  console errors or page errors.

## 7. Targets

| Target | Result |
|---|---|
| LCP ≤ 2.5 s | Desktop: **met** everywhere (0.70–1.03 s). Mobile: **not met** in any configuration, including the round 1 baseline (3.2–3.7 s); pre-existing. |
| CLS ≤ 0.1 | **Met** (0–0.005). |
| TBT ≤ 200 ms | Desktop: **met**. Mobile: met in every median; single runs reached 258 ms (NAC-11) and the round 1 Lab baseline median was 290 ms. |
| Lighthouse ≥ 90 | Desktop: **met** (98–100). Mobile: **84–92**, in the same range as the baseline. |
| Palette switch ≤ 100 ms (unthrottled desktop) | **Met**: median 41 ms, p95 53–55 ms, max 70 ms. |
| No reload or new requests on palette or profile change | **Met**: e2e marker check, and 0 requests recorded. |
| No layout instability from switching | **Met** for the page; drawer-internal shifts only, all input-attributed. |
| Lab-disabled homepage JS ≈ 139 kB | **Met**: 139 kB, identical. |

## 8. Optimisations

None were implemented. The measurements show no regression to fix. The one sizeable cost,
whole-page style recalculation on each switch, is the same as round 1. Reducing it would mean
scoping the theme variables below `<html>`, which would restructure the token architecture for a
review-only tool.

## 9. Limitations

- One laptop; lab conditions; simulated throttling. Mobile figures are a model, not a phone.
- Most palette and profile runs are single screening runs. Only critical configurations have
  three runs.
- Contact-page figures include Google's map scripts, which vary with Google's servers.
- Interaction timings use synthetic DOM events, not real input, and are not INP.
- No real-user data; INP and field Core Web Vitals are unknown.
