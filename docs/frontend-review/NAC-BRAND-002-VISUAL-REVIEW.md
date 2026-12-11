# NAC-BRAND-002 — Visual review of the round 2 palettes

Work order NAC-BRAND-002. Branch `feature/nac-generosity-design-review`. Evidence
captured 2026-12-11 from the Lab-enabled production build on `127.0.0.1:3004`
(Chromium, Playwright 1.58.2).

**How to read this document.** Section 2 states what the screenshots show.
Sections 3–6 are an **expert assessment**: one reviewer's design judgement, not
user research. No preference data was collected, and no autistic people or
families were consulted. Measured results (contrast, axe, performance) live in
`NAC-BRAND-002-TEST-RESULTS.md` and `NAC-BRAND-002-PERFORMANCE.md`.

## 1. Evidence inventory

The evidence is in `docs/frontend-review/evidence-brand-lab-round-2/`: 163 JPEG files, about 41 MB. Open `index.html` in that folder for a thumbnail index grouped by palette, profile, page and device. The images and `index.html` are git-ignored because the site photographs may show identifiable children. They stay on this machine.

| Set | Files | Viewport |
|---|---|---|
| Homepage fold + full page, baseline and NAC-11..20, Brand Forward | 22 + 22 | 1440 × 900 desktop, 390 × 844 mobile |
| Header, Our Impact, footer element shots, baseline and NAC-11..20 | 33 | 1440 desktop |
| Classic and Light Editorial, fold + full, NAC-11..20 | 40 | 1440 × 900 |
| Amharic homepage fold, baseline and NAC-11..20 | 22 | desktop + mobile |
| Interior pages (About ×2, Services ×2, Donate ×2, Contact ×2, Gallery, FAQ) | 10 | 1440 desktop, full page |
| Mobile menu open (NAC-11, 12, 15, 20) | 4 | 390 × 844 |
| Lab panel (open, profiles, Round 2 list, search, favourites, inspector, comparison, mobile panel) | 8 | desktop + mobile |

Capture settings: reduced motion on, fonts settled, the Lab state seeded through
the real Lab storage.

**Known evidence defects:**
- `lab-desktop-…-round-2-list.jpg` is identical to `…-profiles.jpg`, because the list sits below the drawer's first screen. The list itself appears in the `search` and `favourites` shots.
- `home-desktop-nac-16-light-editorial-fold.jpg` shows the Back to Top button because the page had kept a small scroll offset. Otherwise it matches the others.
- The Contact-page map is a blank panel in every capture because the tests replace the Google Maps embed with a stub (see the test results).

The previous round's photographs and screenshots remain local too
(`evidence-brand-lab/`).

## 2. What the screenshots show (observations)

Reviewed directly: the eleven Brand Forward desktop folds, Classic and Light Editorial folds for NAC-12/16/20, Our Impact for the baseline, NAC-11 and NAC-19, the NAC-15 footer, the NAC-14 full page, the NAC-12 mobile fold, the NAC-20 mobile menu, the NAC-16 Amharic fold, Donate (NAC-11), Contact (NAC-20) and four Lab panel shots.

- **Navigation.**
  - **Brand Forward:** the navigation bar takes each palette's primary colour, and the active tab takes its accent. Palettes are told apart within one second at the top of the page. In round 1 they were not, because every palette shared the same charcoal bar.
  - **Exception:** NAC-12 (`#172C4D`) and NAC-15 (`#202A35`) have near-black primaries, so their Brand Forward bar looks like Classic.
- **Donation button.** It is filled with its own colour everywhere: the header, hero, mobile menu, closing call to action and comparison sample. Where the fill is close to the bar colour, a 2 px accent-coloured edge separates it. The edge is visible in every Brand Forward header. Labels are white and readable in all ten.
- **Hero highlight.** It uses the canonical accent unchanged in all ten palettes. NAC-11, 12, 14, 16 and 18 (gold/yellow) and NAC-20 (aqua) are vivid over the dark overlay. NAC-13 (`#F7BB83`), NAC-17 (`#FFB86C`) and NAC-19 (`#EBCB87`) are softer peach or sand but still clearly distinct from the white words. None is washed out the way NAC-02 was in round 1.
- **Our Impact.**
  - **Brand Forward:** white tiles with primary-coloured figures replace the baseline's large green/accent tiles. The section reads calmer.
  - **Classic:** keeps accent tiles. These are the most saturated large areas on the page in NAC-11/12/16/18.
- **Footer.** It is dark (the heading colour) under every profile. Heading underlines, icons and social outlines take the accent. The NAC-15 footer is close to black with gold detail.
- **Light Editorial.** A white navigation row with heading-coloured links and a primary-coloured active tab. The donation button sits on white and stands out without needing an edge. Page bodies are visually the same as Brand Forward below the header.
- **Amharic.** Ethiopic headings, navigation and buttons render in the palette colours with unchanged line heights. Long Amharic navigation labels fit the bar. No clipping was seen in the NAC-16 fold.
- **Mobile.**
  - **Fold:** keeps the full-width Support and Learn more buttons.
  - **Menu:** the open menu panel uses the dark surface with an accent active item and a filled donation button.
  - **Lab button:** it sits bottom-left and covers part of the first service card's icon at the fold. This was also true in round 1.
- **No residual green** was seen in the non-green palettes. This matches the automated scan (0 hits across 160 page loads).
- **Secondary colour.** It is visible mainly in outline buttons (Learn more, Volunteer, Events, Contact Us), the Contact-page "Visit" band (the alternative surface) and quote icons. In NAC-11 the teal outline buttons on the Donate page look slightly off-palette next to the cobalt. That is the palette's own secondary.

## 3. Palette-by-palette assessment (expert assessment)

Rated against the work order's framework. "Logo" means how comfortably it sits beside the red/green/blue/yellow umbrella.

| Palette | Distinctiveness | Warmth | Professionalism | Donation prominence | Sensory restraint | Logo | Summary |
|---|---|---|---|---|---|---|---|
| **NAC-11 Cobalt & Tangerine** | High | Medium | High | High (orange on cobalt, gold edge) | Medium: the cobalt bar is bright | Good (blue + yellow from the logo) | Most energetic; reads international and modern. |
| **NAC-12 Midnight & Marigold** | Medium (near-black navy bar) | Medium | Very high | High | High | Good | Most "institutional"; strong gold hero; donation orange-brown is firm. |
| **NAC-13 Clay & Indigo** | High | Very high | Medium-high | High (indigo on clay is unexpected but clear) | High | Medium (clay competes with the logo's red) | Warm, humanitarian; peach highlight is soft. |
| **NAC-14 Orchid & Jade** | Very high | Medium | Medium | Medium (berry button on plum bar relies on the edge) | Medium | Weak-medium (purple is absent from the logo) | Most unconventional; could feel less "established". |
| **NAC-15 Ink & Emerald** | Low under Brand Forward (looks like Classic) | Low-medium | Very high | High (rust on ink) | Very high | Good (neutral) | Premium and quiet, but barely different from the original layout's dark bars. |
| **NAC-16 Mediterranean Light** | High | High | High | High (raspberry on teal) | Medium-high | Good | Fresh and approachable; strongest in Light Editorial. |
| **NAC-17 Berry & Sapphire** | High | High | Medium-high | High (jade on berry, very distinct) | Medium | Medium | Advocacy feel; the berry bar is a strong colour over a wide area. |
| **NAC-18 Evergreen & Ultramarine** | Medium (green again) | High | High | Very high (crimson on green) | Medium | Very good (closest to the logo's green/red/yellow) | Most faithful to the logo; can look like the original Generosity green. |
| **NAC-19 Aubergine & Honey** | High | Medium-high | High | High (teal on aubergine) | High | Medium | Refined and dignified; sand highlight is the softest of the set. |
| **NAC-20 Crimson & Atlantic** | Very high | Medium | Medium-high | High (green button with edge on crimson) | Low-medium: crimson bar + aqua highlight is the loudest pairing | Good (logo red) | Bold and recognisable; aqua highlight is unusual against crimson. |

## 4. Application profiles (expert assessment)

| Profile | Strengths | Weaknesses |
|---|---|---|
| **Classic** | Familiar charity layout; keeps the original Generosity rhythm; the safest choice for comparing against the current site. | Every palette's header looks alike (dark bar); accent statistic tiles are the most saturated large areas. This is the round 1 problem. |
| **Brand Forward** (recommended start) | Makes each palette recognisable at a glance; calmer statistics section; donation button filled with its own colour plus an edge. | Near-black primaries (NAC-12, NAC-15) gain little; bright primaries (NAC-11, 17, 20) put a strong colour band across every page. |
| **Light Editorial** | Most restrained and modern; the donation button is clearly the strongest colour in the header; good for NAC-12, NAC-16, NAC-19. | Below the header it is close to Brand Forward, so it changes less of the page than its name suggests; less "warmth". |

## 5. Shortlist (expert assessment, not a decision)

Chosen from the screenshots, independently of the preliminary list in the work
order (12, 15, 11, 16, 20). It keeps NAC-12, NAC-11 and NAC-16, drops NAC-15 and NAC-20, and adds NAC-18. The reasons are given below.

1. **NAC-12 Midnight & Marigold, Light Editorial or Brand Forward.**
   - **Strengths:** the most credible for institutional donors and grant makers. The gold hero highlight is the strongest of the set. The orange-brown donation button is unmistakable in both profiles.
   - **Weakness:** under Brand Forward it looks close to the original dark-bar design. Light Editorial gives it more identity.
   - **Contrast:** 37/37 checks pass.
   - **Performance:** desktop 100, mobile around 90 (median).
2. **NAC-16 Mediterranean Light, Light Editorial.**
   - **Strengths:** fresh, warm and approachable without loud surfaces. The teal sits well beside the logo's blue and green, and the raspberry donation button is distinct.
   - **Weakness:** the yellow highlight is close to NAC-11/12/14/18's.
3. **NAC-11 Cobalt & Tangerine, Brand Forward.**
   - **Strengths:** the most distinct and energetic, and it uses two logo colours (blue, yellow). The donation button has both a hue difference and an edge.
   - **Weakness:** the bright cobalt band is the least restful choice for sensory comfort. Review it on a real screen at full size.
   - **Note:** its mobile Lighthouse score of 84 was a single screening run and should be re-measured before reading anything into it (see the performance report).
4. **NAC-18 Evergreen & Ultramarine, Brand Forward.**
   - **Strengths:** the closest to the existing logo and the most recognisable continuity with the current site. The crimson donation button is the clearest call to action of all twenty.
   - **Weakness:** it risks being read as "the old green again".
   - **Why it is here:** it was not on the preliminary list.

**Weaker directions:**
- **NAC-15** is elegant but under every profile it looks like the original charcoal layout. It does not answer the founder's "they all look the same" concern.
- **NAC-14** (purple is absent from the logo; the berry donation button on plum depends on its edge) and **NAC-20** (the crimson bar with an aqua highlight is the loudest pairing) are the most likely to feel off-identity or intense.
- **NAC-13**, **NAC-17** and **NAC-19** are attractive and warm but further from the logo's colours. They are worth a look only if the organisation wants a deliberate departure.

## 6. Is the Generosity design limiting the experiment?

**Observed:**
- Under Classic, palettes differ mainly in small areas: buttons, underlines, icons and the hero highlight. The page's large areas (dark bars, white body, photograph-led hero and Impact band) stay the same. This matches the round 1 complaint.
- Brand Forward changes the largest coloured area (the navigation bar), and the palettes then become clearly different at a glance.
- Even so, about two-thirds of every page is photographs, white cards and the dark footer. These do not change with any palette.

**Hypothesis (not tested):**
- If leadership still feels the options look alike after reviewing Brand Forward and Light Editorial, the limiting factor is the Generosity layout itself, not the colours. Its photo-heavy hero, dark footer and white card grid leave colour only in accents.
- Changing the palette cannot fix that. A separate design-direction exploration would be needed, covering layout, the hero treatment, use of colour blocks and typography. That is beyond this work order.

## 7. Unresolved visual issues

- **Mobile Lab button:** on mobile it covers part of the first service card's icon at the fold. This affects review only, because the button is hidden in normal builds.
- **Hover labels and focus states:** the gallery hover label and keyboard focus states were checked by tests, not by eye on every palette.
- **Text over photographs:** it uses worst-case pixel estimates (`#4D4D4D` hero, `#404040` banner). Bright patches in specific photographs were not measured pixel by pixel.
- **Mobile Amharic folds:** captured but only spot-checked.
