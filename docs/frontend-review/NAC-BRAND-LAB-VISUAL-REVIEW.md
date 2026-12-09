# NAC-BRAND-001 — Brand Design Lab: visual review

Branch `feature/nac-generosity-design-review`. The screenshots were taken with Playwright Chromium against
a local production build with the Lab enabled (`next start -p 3003`). They are JPEG at quality 60.

> **The screenshots are local only.** They show the website's existing photographs, which may include
> identifiable children whose consent is still pending (see `NAC-CONTENT-APPROVAL-REGISTER.md`). They are
> stored in `docs/frontend-review/evidence-brand-lab/`, which has a `.gitignore` for image files, so they
> are **not committed** and have not been uploaded anywhere. To regenerate them, see the command in
> `frontend/tests/e2e/brand-lab-evidence.spec.ts`.

**How to read this document.** Statements marked *(measured)* come from computed contrast ratios or
browser assertions. Everything else is a subjective design judgement made by looking at the screenshots.
None of it is an organisational decision.

## 1. Screenshot inventory (60 files, about 19 MB)

| Group | Files | Viewport |
|---|---|---|
| Homepage, above the fold, original design plus all ten palettes | `home-desktop-<id>-fold.jpg` (11) | 1440 × 900 |
| Homepage, full page, original design plus all ten palettes | `home-desktop-<id>.jpg` (11) | 1440 wide |
| Mobile homepage, above the fold, original design plus all ten palettes | `home-mobile-<id>-fold.jpg` (11) | 390 × 844 |
| Mobile homepage, full page, original design plus all ten palettes | `home-mobile-<id>.jpg` (11) | 390 wide |
| Interior pages | `about-desktop-nac-03`, `about-desktop-nac-01`, `services-desktop-nac-02`, `donate-desktop-nac-07`, `donate-desktop-nac-09`, `contact-desktop-nac-08` | 1440 wide, full page |
| Panel | `panel-closed`, `panel-open`, `panel-palette-selector`, `panel-custom-controls`, `panel-modified-palette`, `panel-accessibility-inspector`, `panel-comparison`, `panel-export-controls`, `panel-mobile` | 1440 × 900; mobile 390 × 844 |

`<id>` is `baseline` or `nac-01` … `nac-10`. Every capture uses the same viewport and content state. Each
palette is seeded through localStorage before the page loads, so the boot script applies it before the
first paint.

### What was actually looked at

- **Looked at:**
  - All 11 desktop homepage folds.
  - The full desktop homepage for the original design and NAC-08.
  - The mobile homepage folds for NAC-02 and NAC-07.
  - Contact in NAC-08 and Donate in NAC-07 (full page).
  - All panel states.
- **Generated but not individually opened:**
  - The remaining full-page and mobile captures.
  - About in NAC-01 and NAC-03.
  - Services in NAC-02.
  - Donate in NAC-09.

  The browser tests still cover these pages for all ten palettes: axe and overflow on `/en`,
  `/en/about`, `/en/donate`, `/en/contact` and `/am`, plus mobile.

## 2. Observations common to every palette

- **Logo:** unchanged in every capture. The Lab never targets it, and it sits on the white header row
  in every palette.
- **Photographs, layout, typography and copy:** identical across all eleven configurations. Only
  colours change.
- **Navigation bar:** takes the palette's primary colour. The active tab uses the light "on-dark"
  version of the accent with near-black text. It is clearly distinct in every palette (active-tab
  contrast 8.21–12.86:1, *measured*).
- **Utility bar and footer:** take a deep version of the heading colour. Footer text and links are
  readable in every palette (10.06–11.32:1 for text and 7.91–11.52:1 for links, *measured*).
- **Hero:**
  - The highlighted words "Nehemiah Autism Center" use the light accent over the 70 % dark overlay.
  - They are legible in all palettes, but contrast over the photograph is not measured; it is listed
    under "Needs manual visual inspection".
  - In NAC-02 and NAC-06 the derived light accent is a pale cream (`#F2DBAE`, `#EADAB6`). It reads more
    like soft white than a brand colour, so the hero loses some emphasis.
- **Donation buttons:**
  - A thin light outline (`--color-donation-edge`) keeps them visible wherever their fill is close to a
    dark bar.
  - In **NAC-05, NAC-06 and NAC-09** the canonical donation colour equals or nearly equals the primary
    colour. The header "Support Nehemiah" button therefore shows as an outlined button on the bar
    rather than a contrasting fill. It is still identifiable (outline 4.51–4.53:1, *measured*), but
    less prominent than in NAC-01, 07, 08 and 10. This follows from the supplied canonical values; the
    canonical values were not changed.
- **"Our Impact" statistics band:**
  - Inside the dark photo band the stat tiles use the light accent: gold in NAC-01, 03, 05, 08 and 10,
    and cream in NAC-02 and 06.
  - They read clearly, but three large saturated tiles are the most intense colour block on the page.
  - This is the place to check first for over-saturation and sensory comfort.
- **Map block:** blank in the screenshots for the original design as well. The embedded map does not
  load in the headless capture. This is unrelated to the Lab.
- **Interior page banners:** the title and breadcrumb sit over a darkened photograph. The current
  breadcrumb item uses the light accent, and all were legible in the pages looked at.
- **Forms (Contact, NAC-08):** field borders are clearly visible (3.64:1 on white, *measured*). Labels
  are dark and the "Write my email" button uses the primary colour.

## 3. Individual palette evaluations (subjective)

| Palette | Strengths seen | Weaknesses seen |
|---|---|---|
| **Original** | Familiar; the green matches the logo's green. | The green fill behind dark text is the one advisory: green fills against the page background measure 2.44:1. |
| **NAC-01 Heritage of Hope** | Closest to the logo: green bar, yellow accents, red donation button. The donation button is the clearest call to action of all the palettes. | The most colourful: green, yellow and red together are loud on the bar and hero. The yellow impact tiles are intense. |
| **NAC-02 Gentle Compassion** | Calm sage-teal bar; the warm terracotta donation button stands out without shouting. | The derived cream accent is weak on the hero and nav tab. It may read as unfinished rather than gentle. |
| **NAC-03 Institutional Trust** | Navy bar with gold reads as formal and international. The highest text contrast (link 10.34:1, *measured*). | The green donation button on navy is the least "donate"-like colour. Formal, with less warmth. |
| **NAC-04 Rooted in Ethiopia** | Forest green with a brick-red donation button and gold. Earthy and grounded. | Green and red are close in darkness, so the donation button relies partly on its outline. |
| **NAC-05 Spectrum of Possibility** | Purple bar with gold is distinctive and contemporary. | The donation colour equals the primary colour, so the header button is an outline only. Purple may feel far from the logo. |
| **NAC-06 A Place to Grow** | The softest overall: muted greens with cream. | The donation colour is nearly the primary colour (outline only). The cream accent is weak. It may feel too quiet for fundraising. |
| **NAC-07 Generosity First** | Warm maroon with gold; a red donation button suited to fundraising. | The maroon bar and red button are similar hues. The Donate page pairs maroon icons with green outline buttons, which can look discordant. |
| **NAC-08 Open Horizons** | Clear mid-blue bar, gold active tab, red donation button. Balanced and easy to scan, with good hierarchy on the Contact page. | Blue plus gold plus red is conventional. The gold impact tiles are bright. |
| **NAC-09 Quiet Dignity** | Dark slate-green with muted tan reads as editorial and mature. | The donation colour equals the primary colour (outline only). Low energy; possibly too sombre for a family audience. |
| **NAC-10 Universal Belonging** | Deep teal with gold and a red donation button is distinctive yet calm. | Secondary purple appears in outline buttons and can feel unrelated to the teal. |

## 4. Mobile observations

- **NAC-02 and NAC-07 folds:**
  - The menu bar, utility bar and stacked hero buttons take the palette correctly.
  - The donate button keeps its outline on the dark hero.
  - Nothing overflows: overflow is *measured* in the browser tests at 375, 390 and 768 px for the
    original design, NAC-03, NAC-07 and NAC-08.
- **Lab trigger:** the round button sits at the bottom left, away from Back to Top at the bottom right.
  A browser test confirms the two never overlap (*measured*).
- **Mobile panel (`panel-mobile.jpg`):**
  - It opens as a bottom sheet covering about 80 % of the height.
  - The menu bar stays visible above it, and the controls are full width with comfortable touch sizes.

## 5. Panel usability

- **Readability in every palette:** the panel uses fixed neutral colours (white, near-black text,
  neutral borders), so it reads the same whatever palette is active. A browser test checks this in all
  ten palettes (*measured*).
- **Selected palette:** marked by a filled radio button, a heavy dark border and the text "✓ Selected",
  so it does not rely on colour alone.
- **Modified palette:** shown as "Modified" in the summary and on each changed colour field.
- **Accessibility inspector:** shows foreground and background colours, the ratio, the threshold and a
  Pass/Fail/Advisory label as text and icon. The six manual-inspection items appear below the table.
- **Comparison:** shows the active palette next to any other palette, or the original design, using
  sample components.
- **Minor cosmetic point:** the panel's section titles inherit the site's serif heading font, while the
  body uses the sans-serif. This is consistent within the panel, so it was left as is.

## 6. Accessibility observations

- **Measured contrast:** all ten palettes pass all 33 checks. The original design passes 32, with one
  advisory. Full tables are in `NAC-BRAND-PALETTE-REGISTRY.md`.
- **axe:** 0 violations of WCAG A/AA rules for every palette on five pages plus mobile, and for the
  open drawer. axe is automated and partial; it is not a certification.
- **Not measured, needing a human eye:**
  - Text over photographs: the hero, page banners, impact band and closing call to action.
  - The gallery hover label.
  - Overall saturation and sensory comfort. This should be checked with autistic people and families;
    the review here cannot judge it.

## 7. Unresolved visual issues

1. **NAC-05, 06 and 09:** the header donation button is outline-only because the canonical donation
   colour matches the primary colour. Leadership may want a distinct donation colour if one of these is
   chosen.
2. **NAC-02 and 06:** the derived on-dark accent is pale cream, which weakens the hero highlight.
   Lightening was required for contrast against the dark bars.
3. **Impact tiles:** a large area of light accent in most palettes, which is a possible sensory concern.
4. **All palettes:** text over photographs has not been measured.

## 8. Preliminary recommendations (from the screenshots; not a decision)

- **NAC-08 Open Horizons** gave the clearest overall hierarchy in the pages inspected, with a
  prominent donation button and calm surfaces. It deserves a close look, as the founders' shortlist
  suggests.
- **NAC-01 Heritage of Hope** is the most faithful to the logo, but also the loudest. Review it with
  the impact band and hero in view.
- **NAC-03 Institutional Trust** suits partner and donor audiences, but its green donation button is
  the weakest call to action.
- **NAC-02 Gentle Compassion** feels warm in its surfaces, but its pale hero accent should be judged on
  screen before it is shortlisted.
- **NAC-05, 06 and 09** need a distinct donation colour before they could work for fundraising pages.

The original Generosity design remains the default. Choosing a palette is a decision for organisational
leadership.
