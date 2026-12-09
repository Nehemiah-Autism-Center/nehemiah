# NAC brand palette registry (NAC-BRAND-001)

Experimental candidate palettes for review in the Brand Design Lab. **None is approved
organisational branding.** The original Generosity design remains the website default.

Source of truth in code: `frontend/src/features/brand-design-lab/data/palettes.ts` (canonical
values, deep-frozen) and `lib/tokens.ts` (baseline map and derivation). All numbers below were
generated from that code; ratios are WCAG 2.x contrast ratios truncated to two decimals.

## 1. Logo reference (not modified)

The logo (puzzle-piece umbrella, English and Amharic lettering) is shown unchanged in every
palette: no recolouring, filters, replacement or resizing. Approximate source colours, for
reference only (not an approved specification): red `#ED1C24`, green `#00743B`, blue `#005BAA`,
yellow `#F9ED19`, black `#090B0C`, white `#FFFFFF`. The logo sits on the white header row in all
palettes (the header row is `bg-white`, a neutral surface), so its own contrast never changes.

## 2. Design intentions

| ID | Name | Direction |
|---|---|---|
| NAC-01 | Heritage of Hope | Authentic, recognizable, colorful and institutionally balanced. Closest modern interpretation of the original logo. |
| NAC-02 | Gentle Compassion | Warm, welcoming, calming and family-centered. |
| NAC-03 | Institutional Trust | Professional, international, structured and credible. Particularly suited to institutional partnerships and donors. |
| NAC-04 | Rooted in Ethiopia | Culturally grounded, organic, dignified and optimistic. |
| NAC-05 | Spectrum of Possibility | Inclusive, contemporary, expressive and optimistic. |
| NAC-06 | A Place to Grow | Therapeutic, peaceful, natural and reassuring. |
| NAC-07 | Generosity First | Emotionally engaging, philanthropic and fundraising-oriented. |
| NAC-08 | Open Horizons | Clear, contemporary, internationally approachable and balanced. |
| NAC-09 | Quiet Dignity | Editorial, understated, mature and institutionally sophisticated. |
| NAC-10 | Universal Belonging | Modern, inclusive, distinctive and sophisticated. |

## 3. Canonical base values (unchanged from the work order)

A unit test compares these against an independent transcription of the work order table.

| Token | NAC-01 | NAC-02 | NAC-03 | NAC-04 | NAC-05 | NAC-06 | NAC-07 | NAC-08 | NAC-09 | NAC-10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Primary | `#006B3C` | `#386A62` | `#173D65` | `#315C3B` | `#51468A` | `#356B4D` | `#803D3B` | `#205A8C` | `#304B43` | `#145C60` |
| Secondary | `#005BAA` | `#A95043` | `#287A70` | `#923F37` | `#246F80` | `#537D83` | `#326B5C` | `#37785D` | `#626D82` | `#76518A` |
| Accent | `#F4CF36` | `#E7BC69` | `#D7AC52` | `#D9AE45` | `#E9BA55` | `#D5B56D` | `#E7B967` | `#F0C65A` | `#C9A66B` | `#E5BC58` |
| Donation CTA | `#C92530` | `#A33D35` | `#246B56` | `#923F37` | `#51468A` | `#245A3B` | `#A73540` | `#B53E3E` | `#304B43` | `#B13E44` |
| Background | `#FAFAF6` | `#FBF7F0` | `#F5F7FA` | `#FBF6EB` | `#F8F7FC` | `#F5F8F2` | `#FCF7F3` | `#F3F8FC` | `#F7F5F0` | `#F5F9F8` |
| Surface | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| Alternative surface | `#E8F3EC` | `#E5EFE9` | `#E8EFF6` | `#EBEDDE` | `#EDEAF7` | `#E3EDE0` | `#F4E8E2` | `#E2EDF7` | `#EAEDE7` | `#E1EFEC` |
| Heading | `#142D23` | `#263B35` | `#14283F` | `#283728` | `#30294C` | `#233D2C` | `#422C2A` | `#19334B` | `#252E29` | `#183737` |
| Body text | `#43534B` | `#505C56` | `#475569` | `#55594B` | `#58546A` | `#4D5E50` | `#62514D` | `#465C70` | `#535B55` | `#465D5D` |
| Border | `#D5E3D9` | `#DADFD5` | `#D5DEE8` | `#DDDCCB` | `#DFDBEC` | `#D3E0D0` | `#E5D7CF` | `#D2DFEA` | `#DCDDD5` | `#D0E1DD` |


## 4. Baseline configuration (original design)

The original values in `globals.css` `@theme` (mirrored exactly by `BASELINE_TOKENS`, enforced by
a unit test). Key colours: primary/secondary/accent/donation `#80b53f` with `#1a1a1a` labels;
background and cards `#ffffff`; alternating sections `#f8f9fa`; utility bar and navigation
`#333333`; dark bands `#2c2c2c`; footer `#1a1a1a`; body `#555555`; headings `#333333`; muted text
`#6b6b6b`; borders `#eeeeee`; form-control edge `#8a8a8a`; focus ring `#4a771d`; brand text
`#4a771d` (green-ink) and `#6e9b36` (large). Restoring the original removes every Lab variable so
these stylesheet values apply untouched.

## 5. Usage rules (how the ten base tokens map onto the site)

| Base token | Where it appears | Rule |
|---|---|---|
| Primary | navigation bar, primary buttons, icon circles, badges, event labels, gallery filter, Back to Top, volunteer panel; as `brand-ink` for eyebrows, links and accents on light surfaces | applied unchanged; label colour measured (white for all ten) |
| Secondary | outline "View all"/"Learn more" buttons, light buttons, social squares, light language tab (`charcoal` token); shadcn secondary | `charcoal` = secondary darkened only if needed for 4.5:1 on white/light surfaces |
| Accent | brand colour on dark surfaces (`primary-on-dark`): active menu tab, header/footer icons, hero name highlight, breadcrumb current page, statistics tiles on the dark band; accent chip | lightened only if needed for 4.5:1 against nav, utility bar and footer |
| Donation CTA | the four "Support" buttons (header, mobile menu, hero, closing call to action) | applied unchanged; an inset edge in the on-dark accent is added on dark bars when the donation colour is below 3:1 there |
| Background | page background | unchanged |
| Surface | cards, popovers (`card`) | unchanged; white header row and white cards (`bg-white`) are the same white |
| Alternative surface | alternating sections (`secondary-bg`) | unchanged |
| Heading | headings, card titles; utility bar and dark bands (`topbar-bg`, `charcoal-dark`); footer (`footer-bg` = heading + 30 % black) | text unchanged; dark surfaces ≥ 7:1 under white |
| Body text | body copy (`foreground`); muted text is a lighter mix kept ≥ 4.5:1 | unchanged |
| Border | decorative borders, dividers, card borders | unchanged; **not** used for form controls (`input` is derived, ≥ 3:1) |

Functional status colours are fixed for every palette: success `#1e7a38`, warning `#8a5300`,
info `#1d5fa0`, error/destructive `#b23434` (6.11:1 on white).

Suggested distribution (guideline, not measured in pixels): neutrals ≈ 65 %, primary ≈ 20 %
(navigation, buttons, icons), secondary ≈ 8 % (outline buttons), accent ≈ 4 % (on-dark details),
donation ≈ 3 % (four buttons). The statistics tiles on the dark band put more accent on the
home page than 4 %; see the visual review.

## 6. Derived semantic values

Derived by `deriveTokens()` (rules in the implementation report, section 5.4). Values for the
tokens that differ by role; every other token equals a base value or a fixed constant.

| Token | Baseline | NAC-01 | NAC-02 | NAC-03 | NAC-04 | NAC-05 | NAC-06 | NAC-07 | NAC-08 | NAC-09 | NAC-10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `primary-foreground` | `#1a1a1a` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| `primary-hover` | `#74a936` | `#005E35` | `#315D56` | `#143659` | `#2B5134` | `#473E79` | `#2F5E44` | `#713634` | `#1C4F7B` | `#2A423B` | `#125154` |
| `primary-active` | `#689c2f` | `#00532F` | `#2C534C` | `#12304F` | `#26482E` | `#3F376C` | `#29533C` | `#64302E` | `#19466D` | `#253B34` | `#10484B` |
| `brand-ink` | `#4a771d` | `#006B3C` | `#386A62` | `#173D65` | `#315C3B` | `#51468A` | `#356B4D` | `#803D3B` | `#205A8C` | `#304B43` | `#145C60` |
| `brand-display` | `#6e9b36` | `#006B3C` | `#386A62` | `#173D65` | `#315C3B` | `#51468A` | `#356B4D` | `#803D3B` | `#205A8C` | `#304B43` | `#145C60` |
| `secondary-foreground` | `#1a1a1a` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| `secondary-hover` | `#74a936` | `#005096` | `#95463B` | `#236B63` | `#803730` | `#206271` | `#496E73` | `#2C5E51` | `#306A52` | `#566072` | `#684779` |
| `charcoal` | `#333333` | `#005BAA` | `#A95043` | `#27786E` | `#923F37` | `#246F80` | `#496E73` | `#326B5C` | `#36765B` | `#606B7F` | `#76518A` |
| `accent-foreground` | `#1a1a1a` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` |
| `donation-foreground` | `#1a1a1a` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| `donation-hover` | `#74a936` | `#B1212A` | `#8F362F` | `#205E4C` | `#803730` | `#473E79` | `#204F34` | `#932F38` | `#9F3737` | `#2A423B` | `#9C373C` |
| `donation-active` | `#74a936` | `#9D1D25` | `#7F3029` | `#1C5343` | `#72312B` | `#3F376C` | `#1C462E` | `#822932` | `#8D3030` | `#253B34` | `#8A3035` |
| `donation-edge-on-dark` | `transparent` | `#F5D346` | `#F2DBAE` | `#D7AC52` | `#E3C375` | `#E9BB58` | `#EADAB6` | `#E8BD70` | `#F1C861` | `#CEAF7A` | `#E8C369` |
| `primary-on-dark` | `#80b53f` | `#F5D346` | `#F2DBAE` | `#D7AC52` | `#E3C375` | `#E9BB58` | `#EADAB6` | `#E8BD70` | `#F1C861` | `#CEAF7A` | `#E8C369` |
| `primary-on-dark-hover` | `#74a936` | `#F6D85C` | `#F4DFB8` | `#DCB667` | `#E6CA86` | `#ECC36C` | `#EDDEBF` | `#EBC581` | `#F3CF74` | `#D4B98A` | `#EBCA7B` |
| `primary-on-dark-foreground` | `#1a1a1a` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` |
| `nav-bg` | `#333333` | `#006B3C` | `#386A62` | `#173D65` | `#315C3B` | `#51468A` | `#356B4D` | `#803D3B` | `#205A8C` | `#304B43` | `#145C60` |
| `charcoal-dark` | `#2c2c2c` | `#142D23` | `#263B35` | `#14283F` | `#283728` | `#30294C` | `#233D2C` | `#422C2A` | `#19334B` | `#252E29` | `#183737` |
| `footer-bg` | `#1a1a1a` | `#0E2019` | `#1B2925` | `#0E1C2C` | `#1C271C` | `#221D35` | `#192B1F` | `#2E1F1D` | `#122435` | `#1A201D` | `#112727` |
| `footer-text` | `#c2c2c2` | `#CFD2D1` | `#D1D4D3` | `#CFD2D5` | `#D2D4D2` | `#D3D2D7` | `#D1D5D2` | `#D5D2D2` | `#D0D3D7` | `#D1D2D2` | `#CFD4D4` |
| `muted-foreground` | `#6b6b6b` | `#646F69` | `#646C67` | `#626C7B` | `#6A6C60` | `#6A6777` | `#5F6C60` | `#746763` | `#5C6C7B` | `#666B66` | `#5C6D6D` |
| `input` | `#8a8a8a` | `#7E8C83` | `#808881` | `#7D8895` | `#87887A` | `#868393` | `#7C897C` | `#90827D` | `#788895` | `#868983` | `#788987` |
| `ring` | `#4a771d` | `#006B3C` | `#386A62` | `#173D65` | `#315C3B` | `#51468A` | `#356B4D` | `#803D3B` | `#205A8C` | `#304B43` | `#145C60` |
| `link-hover` | `#3b5f17` | `#005630` | `#2D554E` | `#123151` | `#274A2F` | `#41386E` | `#2A563E` | `#66312F` | `#1A4870` | `#263C36` | `#104A4D` |
| `primary-light` | `#a6cf72` | `#73AE94` | `#92ADA9` | `#7F94AA` | `#8EA593` | `#9F99BF` | `#90AE9D` | `#B99493` | `#84A4C0` | `#8D9C98` | `#7EA5A8` |
| `disabled-foreground` | `#8a8a8a` | `#959E98` | `#9DA29B` | `#959EAA` | `#A0A093` | `#A09DAC` | `#99A399` | `#A79C98` | `#94A2AF` | `#9DA09B` | `#95A3A3` |



## 7. Deviations from the canonical values

No canonical value was changed. Where a base colour could not serve a role, a **derived token**
was used for that role only:

- NAC-01: primary-on-dark #F5D346 (accent lightened)
- NAC-02: primary-on-dark #F2DBAE (accent lightened)
- NAC-03: charcoal (secondary as text) #27786E
- NAC-04: primary-on-dark #E3C375 (accent lightened)
- NAC-05: primary-on-dark #E9BB58 (accent lightened)
- NAC-06: charcoal (secondary as text) #496E73; primary-on-dark #EADAB6 (accent lightened)
- NAC-07: primary-on-dark #E8BD70 (accent lightened)
- NAC-08: charcoal (secondary as text) #36765B; primary-on-dark #F1C861 (accent lightened)
- NAC-09: charcoal (secondary as text) #606B7F; primary-on-dark #CEAF7A (accent lightened)
- NAC-10: primary-on-dark #E8C369 (accent lightened)


- "accent lightened": the accent is below 4.5:1 against the primary-coloured navigation bar, so a
  lighter tint is used for text and icons on dark surfaces. NAC-03 needs none.
- "secondary as text": the secondary colour is 4.5:1 on white but slightly below on the tinted
  background or alternative surface, so the outline-button text is a little darker.
- `donation-edge-on-dark` is active in all ten palettes: every donation colour is below 3:1
  against at least one dark bar (1.00–2.65:1), and in NAC-05 and NAC-09 the donation colour equals
  the primary (the navigation bar itself). The edge (2 px, inset, no size change) keeps the
  button visible there.

## 8. Measured contrast ratios

Thirty-three checks per palette (`lib/checks.ts`); minimum in brackets. **FAIL** = below the
WCAG 2.2 AA minimum; *adv* = advisory check below its threshold (not a conformance failure).
Checks on white text use the components' fixed `#FFFFFF`.

| Check (min) | Baseline | NAC-01 | NAC-02 | NAC-03 | NAC-04 | NAC-05 | NAC-06 | NAC-07 | NAC-08 | NAC-09 | NAC-10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Body text on background (4.5) | 7.45 | 7.78 | 6.54 | 7.06 | 6.67 | 6.81 | 6.46 | 7.04 | 6.49 | 6.43 | 6.63 |
| Heading on background (4.5) | 12.63 | 14.04 | 11.17 | 13.92 | 11.68 | 12.73 | 11.03 | 12.14 | 12.15 | 12.83 | 12.06 |
| Body text on surface (cards) (4.5) | 7.45 | 8.14 | 6.98 | 7.57 | 7.19 | 7.26 | 6.92 | 7.49 | 6.94 | 7.01 | 7.03 |
| Body text on alternative surface (4.5) | 7.07 | 7.16 | 5.93 | 6.53 | 6.06 | 6.12 | 5.75 | 6.23 | 5.84 | 5.93 | 5.95 |
| Secondary (muted) text on alternative surface (4.5) | 5.05 | 4.59 | 4.59 | 4.58 | 4.50 | 4.63 | 4.59 | 4.52 | 4.55 | 4.60 | 4.59 |
| Link / brand text on background (4.5) | 5.31 | 6.33 | 5.77 | 10.34 | 7.15 | 7.59 | 5.82 | 7.45 | 6.76 | 8.70 | 7.24 |
| Link / brand text on alternative surface (4.5) | 5.04 | 5.82 | 5.24 | 9.57 | 6.49 | 6.83 | 5.19 | 6.60 | 6.09 | 8.02 | 6.50 |
| Large brand headings on background (3) | 3.27 | 6.33 | 5.77 | 10.34 | 7.15 | 7.59 | 5.82 | 7.45 | 6.76 | 8.70 | 7.24 |
| Primary button label on primary (4.5) | 7.12 | 6.62 | 6.16 | 11.10 | 7.70 | 8.09 | 6.24 | 7.92 | 7.23 | 9.48 | 7.69 |
| Primary button label on hover state (4.5) | 6.19 | 7.91 | 7.41 | 12.34 | 9.01 | 9.40 | 7.48 | 9.21 | 8.55 | 10.81 | 9.01 |
| Secondary (outline) button label on white (4.5) | 12.63 | 6.82 | 5.36 | 5.25 | 7.02 | 5.73 | 5.58 | 6.18 | 5.38 | 5.37 | 6.33 |
| Secondary button label on its hover fill (4.5) | 12.63 | 6.82 | 5.36 | 5.25 | 7.02 | 5.73 | 5.58 | 6.18 | 5.38 | 5.37 | 6.33 |
| Secondary foreground on secondary (4.5) | 7.12 | 6.82 | 5.36 | 5.11 | 7.02 | 5.73 | 4.53 | 6.18 | 5.24 | 5.21 | 6.33 |
| Donation button label on donation colour (4.5) | 7.12 | 5.53 | 6.40 | 6.33 | 7.02 | 8.09 | 8.07 | 6.50 | 5.64 | 9.48 | 5.76 |
| Donation button label on hover state (4.5) | 6.19 | 6.72 | 7.67 | 7.58 | 8.37 | 9.40 | 9.41 | 7.76 | 6.82 | 10.81 | 6.94 |
| Accent foreground on accent (4.5) | 7.12 | 11.45 | 9.77 | 8.21 | 8.36 | 9.62 | 8.83 | 9.55 | 10.71 | 7.58 | 9.66 |
| Navigation text on navigation bar (4.5) | 12.63 | 6.62 | 6.16 | 11.10 | 7.70 | 8.09 | 6.24 | 7.92 | 7.23 | 9.48 | 7.69 |
| Active navigation tab label (4.5) | 7.12 | 11.84 | 12.86 | 8.21 | 10.21 | 9.70 | 12.59 | 9.89 | 10.91 | 8.31 | 10.31 |
| Brand text and icons on navigation bar (4.5) | 5.17 | 4.50 | 4.55 | 5.23 | 4.52 | 4.51 | 4.52 | 4.50 | 4.53 | 4.53 | 4.55 |
| Utility bar text (4.5) | 12.63 | 14.69 | 11.93 | 14.94 | 12.59 | 13.57 | 11.82 | 12.92 | 12.99 | 13.98 | 12.80 |
| Footer text on footer (4.5) | 9.77 | 11.12 | 10.11 | 11.32 | 10.38 | 10.78 | 10.06 | 10.51 | 10.51 | 10.92 | 10.43 |
| Footer links and icons (brand on dark) (4.5) | 7.12 | 11.52 | 11.16 | 8.11 | 9.08 | 9.04 | 10.80 | 8.98 | 9.90 | 7.91 | 9.26 |
| Text on dark feature sections (4.5) | 7.84 | 9.64 | 7.99 | 9.84 | 8.44 | 9.02 | 7.97 | 8.60 | 8.64 | 9.23 | 8.54 |
| Brand text on dark feature sections (4.5) | 5.71 | 9.99 | 8.82 | 7.05 | 7.39 | 7.57 | 8.56 | 7.34 | 8.15 | 6.68 | 7.58 |
| Focus indicator against background (3) | 5.31 | 6.33 | 5.77 | 10.34 | 7.15 | 7.59 | 5.82 | 7.45 | 6.76 | 8.70 | 7.24 |
| Focus indicator against alternative surface (3) | 5.04 | 5.82 | 5.24 | 9.57 | 6.49 | 6.83 | 5.19 | 6.60 | 6.09 | 8.02 | 6.50 |
| Focus indicator (white) against navigation bar (3) | 12.63 | 6.62 | 6.16 | 11.10 | 7.70 | 8.09 | 6.24 | 7.92 | 7.23 | 9.48 | 7.69 |
| Focus indicator on primary-coloured panels (3) | 7.12 | 6.62 | 6.16 | 11.10 | 7.70 | 8.09 | 6.24 | 7.92 | 7.23 | 9.48 | 7.69 |
| Form control border on surface (3) | 3.45 | 3.51 | 3.64 | 3.60 | 3.60 | 3.69 | 3.66 | 3.70 | 3.64 | 3.54 | 3.66 |
| Form control border on alternative surface (3) | 3.27 | 3.09 | 3.10 | 3.10 | 3.03 | 3.11 | 3.04 | 3.08 | 3.07 | 3.00 | 3.10 |
| Error message on surface (4.5) | 6.11 | 6.11 | 6.11 | 6.11 | 6.11 | 6.11 | 6.11 | 6.11 | 6.11 | 6.11 | 6.11 |
| Donation button outline against navigation bar (3) | 5.17 | 4.50 | 4.55 | 5.23 | 4.52 | 4.51 | 4.52 | 4.50 | 4.53 | 4.53 | 4.55 |
| Primary fills (icons, badges) against background (3) | 2.44 *adv* | 6.33 | 5.77 | 10.34 | 7.15 | 7.59 | 5.82 | 7.45 | 6.76 | 8.70 | 7.24 |



### Summary

- Baseline: pass 32, fail 0, advisory 1 of 33
- NAC-01: pass 33, fail 0, advisory 0 of 33
- NAC-02: pass 33, fail 0, advisory 0 of 33
- NAC-03: pass 33, fail 0, advisory 0 of 33
- NAC-04: pass 33, fail 0, advisory 0 of 33
- NAC-05: pass 33, fail 0, advisory 0 of 33
- NAC-06: pass 33, fail 0, advisory 0 of 33
- NAC-07: pass 33, fail 0, advisory 0 of 33
- NAC-08: pass 33, fail 0, advisory 0 of 33
- NAC-09: pass 33, fail 0, advisory 0 of 33
- NAC-10: pass 33, fail 0, advisory 0 of 33


Every candidate passes all 33 measured combinations as supplied. The baseline's single advisory is
its bright green used as a fill on white (2.44:1): by design it always carries dark text, and its
buttons are identified by their labels.

Passing these checks does **not** make a palette fully WCAG compliant. Not measured here: text on
photographs (fixed 70 % black hero overlay, banner overlays), the gallery hover label (85 %
primary over photos), focus visibility on every individual component, and whole-page sensory
comfort. See `NAC-BRAND-LAB-TEST-RESULTS.md` for the axe results on rendered pages and
`NAC-BRAND-LAB-VISUAL-REVIEW.md` for the manual inspection.

Notes on the tightest margins (all pass): muted text on the alternative surface (4.50–4.63), brand
text on the navigation bar (4.50–4.55, by construction: the accent is lightened exactly to the
threshold), and form-control borders on the alternative surface (3.00–3.11). These are deliberate
minimum adjustments; a final brand system could choose more margin.
