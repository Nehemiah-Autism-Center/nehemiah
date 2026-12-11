# NAC brand palette registry (NAC-BRAND-001 and NAC-BRAND-002)

Experimental candidate palettes for review in the Brand Design Lab. **None is approved
organisational branding.** The original Generosity design remains the website default.

**How this document is organised.** Sections 1–8 are the round 1 record exactly as delivered by
NAC-BRAND-001 (commit `e02d7b5`): ten palettes, one colour placement, 33 checks. They are kept
for history. Section 9 onwards documents NAC-BRAND-002: twenty palettes in two collections, three
colour application profiles and 37 checks. NAC-BRAND-002 changed a few derived values for the
round 1 palettes too; those changes are listed in section 9.6. Where sections 1–8 and section 9
differ, section 9 describes the current code.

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

---

## 9. NAC-BRAND-002: round 2 palettes, collections and profiles

### 9.1 Collections and design intentions

The registry now holds **20 candidate palettes in two collections**. With the original design,
the Lab offers **21 selectable configurations**. Each palette record carries its ID, name,
collection (`round-1` or `round-2`), design direction, ten canonical base tokens and display
order (1–20). Nothing in the code assumes a fixed count: counts, filters, Previous/Next,
validation and the comparison list are all derived from the registry.

| ID | Name | Collection | Direction |
|---|---|---|---|
| NAC-01 … NAC-10 | see section 2 | Round 1 (NAC-BRAND-001) | see section 2 |
| NAC-11 | Cobalt & Tangerine | Round 2 | Bold, contemporary, energetic and internationally recognizable. |
| NAC-12 | Midnight & Marigold | Round 2 | Premium, editorial, confident and institutionally credible. |
| NAC-13 | Clay & Indigo | Round 2 | Humanitarian, culturally expressive, artistic and warm. |
| NAC-14 | Orchid & Jade | Round 2 | Inclusive, empowering, expressive and unconventional. |
| NAC-15 | Ink & Emerald | Round 2 | Minimalist, architectural, premium and philanthropic. |
| NAC-16 | Mediterranean Light | Round 2 | Fresh, approachable, optimistic and contemporary. |
| NAC-17 | Berry & Sapphire | Round 2 | Empowering, editorial, advocacy-oriented and expressive. |
| NAC-18 | Evergreen & Ultramarine | Round 2 | Authentic, confident, heritage-driven and hopeful. |
| NAC-19 | Aubergine & Honey | Round 2 | Sophisticated, dignified, refined and warm. |
| NAC-20 | Crimson & Atlantic | Round 2 | Bold, humanitarian, recognizable and action-oriented. |

### 9.2 Round 2 canonical base values (unchanged from the work order)

A unit test compares all 200 canonical values (NAC-01 to NAC-20) against an independent
transcription of both work orders. The registry is deep-frozen at run time.

| Token | NAC-11 | NAC-12 | NAC-13 | NAC-14 | NAC-15 | NAC-16 | NAC-17 | NAC-18 | NAC-19 | NAC-20 |
|---|---|---|---|---|---|---|---|---|---|---|
| Primary | `#1647B8` | `#172C4D` | `#A3402C` | `#653073` | `#202A35` | `#006C82` | `#942554` | `#176B36` | `#42295D` | `#A82431` |
| Secondary | `#08746F` | `#006B64` | `#51468A` | `#08785B` | `#006D49` | `#1846A3` | `#243D85` | `#283E83` | `#946000` | `#1C3972` |
| Accent | `#FFCB47` | `#FFCA3A` | `#F7BB83` | `#F6C74E` | `#E9BC52` | `#F8D44B` | `#FFB86C` | `#F4CD32` | `#EBCB87` | `#70D7C9` |
| Donation CTA | `#BF431A` | `#A64B00` | `#203A88` | `#AD2E5C` | `#B74626` | `#B93C59` | `#006C5A` | `#A92034` | `#006E75` | `#176C48` |
| Background | `#F5F8FF` | `#FFFDF6` | `#FFF8F3` | `#FCF7FF` | `#F9F8F4` | `#F3FCFC` | `#FFF7FA` | `#F7FBF4` | `#FFFBF4` | `#FAF8F8` |
| Surface | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| Alternative surface | `#E5ECFF` | `#FFF1CB` | `#FBE5D9` | `#EFE0F6` | `#E5F2EA` | `#DDF3F3` | `#F8DFEB` | `#E3F2E2` | `#F2E7D5` | `#E4F4F1` |
| Heading | `#10234D` | `#14233B` | `#402922` | `#34213E` | `#19252C` | `#143943` | `#412137` | `#183728` | `#332441` | `#282A39` |
| Body text | `#34445E` | `#39465A` | `#5A443C` | `#52445C` | `#414C50` | `#35535C` | `#594455` | `#405345` | `#51485A` | `#494B58` |
| Border | `#CCD9F4` | `#E8DDBF` | `#EAD4C9` | `#E3D3E9` | `#D5DDD7` | `#C5E3E5` | `#E8CFDD` | `#D0E4D0` | `#E5D9C8` | `#D9DDE5` |

### 9.3 Colour application profiles

A profile decides **where** a palette's colours go, never **which** colours. All three use the
same components, page layouts and ten base colours. Profiles are review-only and have no effect
while the original design is active. Restoring the original removes every Lab variable.

| Role | Classic | Brand Forward (default) | Light Editorial |
|---|---|---|---|
| Navigation bar (`nav-bg`) | dark: the heading colour | primary (darkened only if white text would fall below 4.5:1; never needed) | surface (white) |
| Menu link text (`nav-text`) | white | white | heading colour |
| Active tab and hover (`nav-brand`) | accent, lightened only if below 4.5:1 on the bar | same rule as Classic | brand ink (primary) |
| Focus ring on the bar (`nav-ring`) | white | white | brand ink, adjusted to 3:1 on the bar |
| Statistics tiles (`stat`) | accent tile, dark text (the NAC-BRAND-001 look) | white tile, heading-colour label, brand-ink figure | white tile, heading-colour label, secondary-colour figure (text-safe `charcoal`) |
| Hero highlight, footer icons, dark bands (`primary-on-dark`) | canonical accent (see 9.6) | same | same |
| Everything else | identical in all three profiles | | |

The utility bar, footer, dark feature bands and photo overlays are the same in all three
profiles. Only the navigation bar and statistics tiles change.

### 9.4 Derived semantic values, round 2

Generated by `deriveTokens(base, profile)`. Tokens not listed equal a base value or a fixed
constant (functional status colours are unchanged: success `#1e7a38`, warning `#8a5300`, info
`#1d5fa0`, error `#b23434`). `green-ink` and `green-display` are compatibility names for brand
ink and brand display; despite the name, they render the palette's primary colour.

#### Classic (tokens that differ from Brand Forward)

| Token | NAC-11 | NAC-12 | NAC-13 | NAC-14 | NAC-15 | NAC-16 | NAC-17 | NAC-18 | NAC-19 | NAC-20 |
|---|---|---|---|---|---|---|---|---|---|---|
| nav-bg | `#10234D` | `#14233B` | `#402922` | `#34213E` | `#19252C` | `#143943` | `#412137` | `#183728` | `#332441` | `#282A39` |
| nav-text | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| nav-brand | `#FFCB47` | `#FFCA3A` | `#F7BB83` | `#F6C74E` | `#E9BC52` | `#F8D44B` | `#FFB86C` | `#F4CD32` | `#EBCB87` | `#70D7C9` |
| nav-brand-foreground | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` |
| nav-ring | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| donation-edge-on-nav | `#FFCB47` | `#FFCA3A` | `#F7BB83` | `#F6C74E` | `#E9BC52` | `#F8D44B` | `#FFB86C` | `#F4CD32` | `#EBCB87` | `#70D7C9` |
| stat | `#FFCB47` | `#FFCA3A` | `#F7BB83` | `#F6C74E` | `#E9BC52` | `#F8D44B` | `#FFB86C` | `#F4CD32` | `#EBCB87` | `#70D7C9` |
| stat-foreground | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` |
| stat-value | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` |

#### Brand Forward (recommended starting profile)

| Token | NAC-11 | NAC-12 | NAC-13 | NAC-14 | NAC-15 | NAC-16 | NAC-17 | NAC-18 | NAC-19 | NAC-20 |
|---|---|---|---|---|---|---|---|---|---|---|
| primary-hover | `#133EA2` | `#142744` | `#8F3827` | `#592A65` | `#1C252F` | `#005F72` | `#82214A` | `#145E30` | `#3A2452` | `#94202B` |
| primary-foreground | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| secondary-foreground | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| donation-hover | `#A83B17` | `#924200` | `#1C3378` | `#982851` | `#A13E21` | `#A3354E` | `#005F4F` | `#951C2E` | `#006167` | `#145F3F` |
| donation-foreground | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| accent-foreground | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` |
| green-ink | `#1647B8` | `#172C4D` | `#A3402C` | `#653073` | `#202A35` | `#006C82` | `#942554` | `#176B36` | `#42295D` | `#A82431` |
| green-display | `#1647B8` | `#172C4D` | `#A3402C` | `#653073` | `#202A35` | `#006C82` | `#942554` | `#176B36` | `#42295D` | `#A82431` |
| primary-on-dark | `#FFCB47` | `#FFCA3A` | `#F7BB83` | `#F6C74E` | `#E9BC52` | `#F8D44B` | `#FFB86C` | `#F4CD32` | `#EBCB87` | `#70D7C9` |
| charcoal | `#08746F` | `#006B64` | `#51468A` | `#087357` | `#006D49` | `#1846A3` | `#243D85` | `#283E83` | `#915E00` | `#1C3972` |
| charcoal-dark | `#10234D` | `#14233B` | `#402922` | `#34213E` | `#19252C` | `#143943` | `#412137` | `#183728` | `#332441` | `#282A39` |
| footer-bg | `#0B1936` | `#0E1929` | `#2D1D18` | `#24172B` | `#121A1F` | `#0E282F` | `#2E1727` | `#11271C` | `#24192E` | `#1C1D28` |
| input | `#78869F` | `#8B8C87` | `#958179` | `#8C7E93` | `#808988` | `#718C91` | `#917C8A` | `#7A8C7D` | `#8C8383` | `#858892` |
| ring | `#1647B8` | `#172C4D` | `#A3402C` | `#653073` | `#202A35` | `#006C82` | `#942554` | `#176B36` | `#42295D` | `#A82431` |
| nav-bg | `#1647B8` | `#172C4D` | `#A3402C` | `#653073` | `#202A35` | `#006C82` | `#942554` | `#176B36` | `#42295D` | `#A82431` |
| nav-text | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| nav-brand | `#FFCB47` | `#FFCA3A` | `#FAD3B0` | `#F6C74E` | `#E9BC52` | `#FADD73` | `#FFB86C` | `#F6D44F` | `#EBCB87` | `#8ADED3` |
| nav-brand-foreground | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` | `#1A1A1A` |
| nav-ring | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| donation-edge-on-dark | `#FFCB47` | `#FFCA3A` | `#F7BB83` | `#F6C74E` | `#E9BC52` | `#F8D44B` | `#FFB86C` | `#F4CD32` | `#EBCB87` | `#70D7C9` |
| donation-edge-on-nav | `#FFCB47` | `#FFCA3A` | `#FAD3B0` | `#F6C74E` | `#E9BC52` | `#FADD73` | `#FFB86C` | `#F6D44F` | `#EBCB87` | `#8ADED3` |
| stat | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| stat-foreground | `#10234D` | `#14233B` | `#402922` | `#34213E` | `#19252C` | `#143943` | `#412137` | `#183728` | `#332441` | `#282A39` |
| stat-value | `#1647B8` | `#172C4D` | `#A3402C` | `#653073` | `#202A35` | `#006C82` | `#942554` | `#176B36` | `#42295D` | `#A82431` |

#### Light Editorial (tokens that differ from Brand Forward)

| Token | NAC-11 | NAC-12 | NAC-13 | NAC-14 | NAC-15 | NAC-16 | NAC-17 | NAC-18 | NAC-19 | NAC-20 |
|---|---|---|---|---|---|---|---|---|---|---|
| nav-bg | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| nav-text | `#10234D` | `#14233B` | `#402922` | `#34213E` | `#19252C` | `#143943` | `#412137` | `#183728` | `#332441` | `#282A39` |
| nav-brand | `#1647B8` | `#172C4D` | `#A3402C` | `#653073` | `#202A35` | `#006C82` | `#942554` | `#176B36` | `#42295D` | `#A82431` |
| nav-brand-foreground | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| nav-ring | `#1647B8` | `#172C4D` | `#A3402C` | `#653073` | `#202A35` | `#006C82` | `#942554` | `#176B36` | `#42295D` | `#A82431` |
| donation-edge-on-nav | `transparent` | `transparent` | `transparent` | `transparent` | `transparent` | `transparent` | `transparent` | `transparent` | `transparent` | `transparent` |
| stat | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| stat-foreground | `#10234D` | `#14233B` | `#402922` | `#34213E` | `#19252C` | `#143943` | `#412137` | `#183728` | `#332441` | `#282A39` |
| stat-value | `#08746F` | `#006B64` | `#51468A` | `#087357` | `#006D49` | `#1846A3` | `#243D85` | `#283E83` | `#915E00` | `#1C3972` |



### 9.5 Donation buttons against the navigation bar

Each palette has its own donation colour, distinct from its primary colour, and its own
donation-foreground (white, at least 5.20:1 for every round 2 palette). A distinct hue is not
enough on its own, however. The table shows the donation fill against the navigation bar: below
3:1, the button keeps its fill and gains a 2 px inset edge in the bar's accent colour (`edge`).
That edge is at least 4.5:1 on the bar, so the button's shape stays clear without relying on
hue. Under Brand Forward, every round 2 donation colour is close in lightness to its primary bar
(1.08–2.71:1), so the edge is drawn in all ten. Under Light Editorial the bar is white and the
fill alone is enough (5.20–10.38:1). On the dark utility bar, footer and hero, the
`donation-edge-on-dark` edge (the canonical accent) is active in all twenty palettes.

| Palette | Donation | classic: bar / donation-vs-bar / edge | brand-forward: bar / donation-vs-bar / edge | light-editorial: bar / donation-vs-bar / edge |
|---|---|---|---|---|
| NAC-11 | `#BF431A` | `#10234D` / 2.94 / `#FFCB47` | `#1647B8` / 1.53 / `#FFCB47` | `#FFFFFF` / 5.20 / none |
| NAC-12 | `#A64B00` | `#14233B` / 2.72 / `#FFCA3A` | `#172C4D` / 2.41 / `#FFCA3A` | `#FFFFFF` / 5.78 / none |
| NAC-13 | `#203A88` | `#402922` / 1.29 / `#F7BB83` | `#A3402C` / 1.64 / `#FAD3B0` | `#FFFFFF` / 10.38 / none |
| NAC-14 | `#AD2E5C` | `#34213E` / 2.31 / `#F6C74E` | `#653073` / 1.49 / `#F6C74E` | `#FFFFFF` / 6.32 / none |
| NAC-15 | `#B74626` | `#19252C` / 2.91 / `#E9BC52` | `#202A35` / 2.71 / `#E9BC52` | `#FFFFFF` / 5.36 / none |
| NAC-16 | `#B93C59` | `#143943` / 2.27 / `#F8D44B` | `#006C82` / 1.11 / `#FADD73` | `#FFFFFF` / 5.44 / none |
| NAC-17 | `#006C5A` | `#412137` / 2.19 / `#FFB86C` | `#942554` / 1.24 / `#FFB86C` | `#FFFFFF` / 6.37 / none |
| NAC-18 | `#A92034` | `#183728` / 1.82 / `#F4CD32` | `#176B36` / 1.08 / `#F6D44F` | `#FFFFFF` / 7.13 / none |
| NAC-19 | `#006E75` | `#332441` / 2.37 / `#EBCB87` | `#42295D` / 2.04 / `#EBCB87` | `#FFFFFF` / 6.02 / none |
| NAC-20 | `#176C48` | `#282A39` / 2.21 / `#70D7C9` | `#A82431` / 1.10 / `#8ADED3` | `#FFFFFF` / 6.41 / none |

### 9.6 Changes to the derivation that also affect round 1

The canonical values of NAC-01 to NAC-10 are unchanged (enforced by test). Two derivation rules
changed in NAC-BRAND-002, so round 1 palettes render differently from NAC-BRAND-001:

1. **Accent on dark surfaces is no longer lightened.** In round 1, `primary-on-dark` (used for the
   hero highlight, footer icons, breadcrumbs and the menu tab) was lightened until it reached
   4.5:1 against the primary navigation bar. This produced pale creams such as `#F2DBAE`
   (NAC-02) and `#EADAB6` (NAC-06); the round 1 visual review noted the washed-out hero
   highlight. The bar now has its own token (`nav-brand`), so only the menu tab is lightened.
   Everywhere else the accent is used as supplied when it passes its requirements: 4.5:1 on the
   dark bands and footer, and 3:1 on the hero's brightest overlay pixel `#4D4D4D`. All twenty
   accents pass unchanged, so `primary-on-dark` now equals the canonical accent in every palette.
2. **Statistics tiles follow the profile.** Round 1 painted the three home and About statistics
   tiles in the accent colour, which the round 1 review identified as the most intense area.
   Brand Forward and Light Editorial use white tiles with coloured figures. Classic keeps the
   accent tiles.

There is therefore no profile that exactly reproduces the NAC-BRAND-001 rendering. Brand Forward
equals round 1 except for points 1 and 2; Classic adds a dark menu bar. The round 1 screenshots
in `evidence-brand-lab/` remain the record of the original round 1 look.

Round 1 values now, Brand Forward:

| Token | NAC-01 | NAC-02 | NAC-03 | NAC-04 | NAC-05 | NAC-06 | NAC-07 | NAC-08 | NAC-09 | NAC-10 |
|---|---|---|---|---|---|---|---|---|---|---|
| primary-on-dark | `#F4CF36` | `#E7BC69` | `#D7AC52` | `#D9AE45` | `#E9BA55` | `#D5B56D` | `#E7B967` | `#F0C65A` | `#C9A66B` | `#E5BC58` |
| nav-bg | `#006B3C` | `#386A62` | `#173D65` | `#315C3B` | `#51468A` | `#356B4D` | `#803D3B` | `#205A8C` | `#304B43` | `#145C60` |
| nav-text | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| nav-brand | `#F5D346` | `#F2DBAE` | `#D7AC52` | `#E3C375` | `#E9BB58` | `#EADAB6` | `#E8BD70` | `#F1C861` | `#CEAF7A` | `#E8C369` |
| donation-edge-on-dark | `#F4CF36` | `#E7BC69` | `#D7AC52` | `#D9AE45` | `#E9BA55` | `#D5B56D` | `#E7B967` | `#F0C65A` | `#C9A66B` | `#E5BC58` |
| donation-edge-on-nav | `#F5D346` | `#F2DBAE` | `#D7AC52` | `#E3C375` | `#E9BB58` | `#EADAB6` | `#E8BD70` | `#F1C861` | `#CEAF7A` | `#E8C369` |
| stat | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| stat-value | `#006B3C` | `#386A62` | `#173D65` | `#315C3B` | `#51468A` | `#356B4D` | `#803D3B` | `#205A8C` | `#304B43` | `#145C60` |

### 9.7 White text on primary, secondary and donation: reproduction

The work order lists preliminary minimum ratios for white text over each round 2 palette's
primary, secondary and donation colours. Reproduced independently with the WCAG relative
luminance formula; also enforced by a unit test:

| Palette | Primary | Secondary | Donation | Minimum, exact | Work order | Note |
|---|---|---|---|---|---|---|
| NAC-11 | 7.9922 | 5.6179 | 5.2070 | 5.2070 | 5.21 | matches when rounded; truncated it is 5.20 |
| NAC-12 | 13.9640 | 6.3886 | 5.7886 | 5.7886 | 5.79 | matches when rounded; truncated it is 5.78 |
| NAC-13 | 6.3119 | 8.0990 | 10.3850 | 6.3119 | 6.31 | matches |
| NAC-14 | 9.4438 | 5.4574 | 6.3211 | 5.4574 | 5.46 | matches when rounded; truncated it is 5.45 |
| NAC-15 | 14.5428 | 6.3953 | 5.3606 | 5.3606 | 5.36 | matches |
| NAC-16 | 6.0565 | 8.5933 | 5.4497 | 5.4497 | 5.45 | matches when rounded; truncated it is 5.44 |
| NAC-17 | 7.9191 | 10.0903 | 6.3778 | 6.3778 | 6.38 | matches when rounded; truncated it is 6.37 |
| NAC-18 | 6.5773 | 9.9667 | 7.1351 | 6.5773 | 6.58 | matches when rounded; truncated it is 6.57 |
| NAC-19 | 12.3031 | 5.3403 | 6.0219 | 5.3403 | 5.34 | matches |
| NAC-20 | 7.0906 | 11.1844 | 6.4122 | 6.4122 | 6.41 | matches |

All ten figures are reproduced. Six of them (NAC-11, 12, 14, 16, 17, 18) are rounded up in the
work order; for example, NAC-11's true minimum is 5.2070, which is 5.20 when truncated as the
Lab displays it. The difference does not affect any result: every value is well above 4.5:1.

### 9.8 Measured contrast, round 2 (37 checks)

Each round 2 cell is the **lowest value across the three profiles**. The original design's column
is unaffected by profiles. Ratios are truncated to two decimals; "adv." marks an advisory check
below its threshold, which is not a conformance failure.

| Check (minimum) | Original | NAC-11 | NAC-12 | NAC-13 | NAC-14 | NAC-15 | NAC-16 | NAC-17 | NAC-18 | NAC-19 | NAC-20 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Body text on background (4.5:1) | 7.45 | 9.25 | 9.38 | 8.58 | 8.49 | 8.32 | 7.91 | 8.36 | 7.89 | 8.39 | 8.16 |
| Heading on background (4.5:1) | 12.63 | 14.42 | 15.47 | 12.81 | 13.87 | 14.72 | 11.87 | 13.31 | 12.41 | 13.85 | 13.40 |
| Body text on surface (cards) (4.5:1) | 7.45 | 9.83 | 9.55 | 9.02 | 8.97 | 8.84 | 8.25 | 8.81 | 8.26 | 8.66 | 8.63 |
| Body text on alternative surface (4.5:1) | 7.07 | 8.32 | 8.50 | 7.43 | 7.12 | 7.67 | 7.15 | 7.02 | 7.10 | 7.08 | 7.61 |
| Secondary (muted) text on alternative surface (4.5:1) | 5.05 | 4.76 | 4.80 | 4.61 | 4.55 | 4.51 | 4.55 | 4.51 | 4.50 | 4.52 | 4.60 |
| Link / brand text on background (4.5:1) | 5.31 | 7.51 | 13.71 | 6.00 | 8.94 | 13.68 | 5.80 | 7.51 | 6.28 | 11.92 | 6.70 |
| Link / brand text on alternative surface (4.5:1) | 5.04 | 6.76 | 12.43 | 5.20 | 7.49 | 12.61 | 5.24 | 6.31 | 5.65 | 10.05 | 6.24 |
| Large brand headings on background (3:1) | 3.27 | 7.51 | 13.71 | 6.00 | 8.94 | 13.68 | 5.80 | 7.51 | 6.28 | 11.92 | 6.70 |
| Primary button label on primary (4.5:1) | 7.12 | 7.99 | 13.96 | 6.31 | 9.44 | 14.54 | 6.05 | 7.91 | 6.57 | 12.30 | 7.09 |
| Primary button label on hover state (4.5:1) | 6.19 | 9.38 | 14.96 | 7.60 | 10.80 | 15.49 | 7.29 | 9.26 | 7.85 | 13.51 | 8.39 |
| Secondary (outline) button label on white (4.5:1) | 12.63 | 5.61 | 6.38 | 8.09 | 5.83 | 6.39 | 8.59 | 10.09 | 9.96 | 5.51 | 11.18 |
| Secondary button label on its hover fill (4.5:1) | 12.63 | 5.61 | 6.38 | 8.09 | 5.83 | 6.39 | 8.59 | 10.09 | 9.96 | 5.51 | 11.18 |
| Secondary foreground on secondary (4.5:1) | 7.12 | 5.61 | 6.38 | 8.09 | 5.45 | 6.39 | 8.59 | 10.09 | 9.96 | 5.34 | 11.18 |
| Donation button label on donation colour (4.5:1) | 7.12 | 5.20 | 5.78 | 10.38 | 6.32 | 5.36 | 5.44 | 6.37 | 7.13 | 6.02 | 6.41 |
| Donation button label on hover state (4.5:1) | 6.19 | 6.35 | 6.99 | 11.70 | 7.61 | 6.50 | 6.61 | 7.63 | 8.45 | 7.22 | 7.66 |
| Accent foreground on accent (4.5:1) | 7.12 | 11.50 | 11.40 | 10.26 | 10.93 | 9.76 | 12.02 | 10.21 | 11.29 | 11.12 | 10.15 |
| Navigation text on navigation bar (4.5:1) | 12.63 | 7.99 | 13.96 | 6.31 | 9.44 | 14.54 | 6.05 | 7.91 | 6.57 | 12.30 | 7.09 |
| Active navigation tab label (4.5:1) | 7.12 | 7.99 | 11.40 | 6.31 | 9.44 | 9.76 | 6.05 | 7.91 | 6.57 | 11.12 | 7.09 |
| Active tab and hover colour on navigation bar (4.5:1) | 5.17 | 5.28 | 9.15 | 4.51 | 5.93 | 8.15 | 4.51 | 4.64 | 4.52 | 7.86 | 4.54 |
| Utility bar text (white) (4.5:1) | 12.63 | 15.33 | 15.75 | 13.47 | 14.65 | 15.64 | 12.38 | 14.02 | 12.99 | 14.29 | 14.18 |
| Footer text on footer (4.5:1) | 9.77 | 11.37 | 11.53 | 10.74 | 11.23 | 11.50 | 10.29 | 10.96 | 10.52 | 11.04 | 11.07 |
| Footer links and icons (brand on dark) (4.5:1) | 7.12 | 11.50 | 11.56 | 9.52 | 10.70 | 9.87 | 10.64 | 9.71 | 10.23 | 10.70 | 9.75 |
| Text on dark feature sections (4.5:1) | 7.84 | 10.02 | 10.29 | 8.96 | 9.66 | 10.23 | 8.27 | 9.28 | 8.66 | 9.42 | 9.39 |
| Brand text on dark feature sections (4.5:1) | 5.71 | 10.13 | 10.32 | 7.95 | 9.20 | 8.77 | 8.55 | 8.23 | 8.43 | 9.13 | 8.27 |
| Focus indicator against background (3:1) | 5.31 | 7.51 | 13.71 | 6.00 | 8.94 | 13.68 | 5.80 | 7.51 | 6.28 | 11.92 | 6.70 |
| Focus indicator against alternative surface (3:1) | 5.04 | 6.76 | 12.43 | 5.20 | 7.49 | 12.61 | 5.24 | 6.31 | 5.65 | 10.05 | 6.24 |
| Focus indicator against navigation bar (3:1) | 12.63 | 7.99 | 13.96 | 6.31 | 9.44 | 14.54 | 6.05 | 7.91 | 6.57 | 12.30 | 7.09 |
| Focus indicator on primary-coloured panels (3:1) | 7.12 | 7.99 | 13.96 | 6.31 | 9.44 | 14.54 | 6.05 | 7.91 | 6.57 | 12.30 | 7.09 |
| Form control border on surface (3:1) | 3.45 | 3.67 | 3.38 | 3.68 | 3.80 | 3.58 | 3.58 | 3.85 | 3.57 | 3.69 | 3.53 |
| Form control border on alternative surface (3:1) | 3.27 | 3.11 | 3.01 | 3.04 | 3.01 | 3.11 | 3.10 | 3.07 | 3.07 | 3.01 | 3.11 |
| Error message on surface (4.5:1) | 6.11 | 6.11 | 6.11 | 6.11 | 6.11 | 6.11 | 6.11 | 6.11 | 6.11 | 6.11 | 6.11 |
| Donation button (fill, or its outline) against navigation bar (3:1) | 5.17 | 5.20 | 5.78 | 4.51 | 5.93 | 5.36 | 4.51 | 4.64 | 4.52 | 6.02 | 4.54 |
| Hero highlight (large text) on the brightest photo pixel under the overlay (3:1) | 3.46 | 5.58 | 5.53 | 4.98 | 5.31 | 4.74 | 5.84 | 4.96 | 5.48 | 5.40 | 4.93 |
| Statistic label on statistic tile (4.5:1) | 7.12 | 11.50 | 11.40 | 10.26 | 10.93 | 9.76 | 12.02 | 10.21 | 11.29 | 11.12 | 10.15 |
| Statistic figure (large text) on statistic tile (3:1) | 7.12 | 5.61 | 6.38 | 6.31 | 5.83 | 6.39 | 6.05 | 7.91 | 6.57 | 5.51 | 7.09 |
| Small brand text (breadcrumb) on the brightest banner photo pixel (4.5:1) | 4.24 (adv.) | 6.85 | 6.79 | 6.11 | 6.51 | 5.81 | 7.16 | 6.08 | 6.72 | 6.62 | 6.04 |
| Primary as a fill or edge on the page background (accent bars, card edges, icon discs, selected gallery filter) (3:1) | 2.44 (adv.) | 7.51 | 13.71 | 6.00 | 8.94 | 13.68 | 5.80 | 7.51 | 6.28 | 11.92 | 6.70 |

Summary for all twenty palettes and every profile (pass / fail / advisory of 37):

| Palette | Classic | Brand Forward | Light Editorial |
|---|---|---|---|
| NAC-01 Heritage of Hope | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. |
| NAC-02 Gentle Compassion | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. |
| NAC-03 Institutional Trust | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. |
| NAC-04 Rooted in Ethiopia | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. |
| NAC-05 Spectrum of Possibility | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. |
| NAC-06 A Place to Grow | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. |
| NAC-07 Generosity First | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. |
| NAC-08 Open Horizons | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. |
| NAC-09 Quiet Dignity | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. |
| NAC-10 Universal Belonging | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. |
| NAC-11 Cobalt & Tangerine | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. |
| NAC-12 Midnight & Marigold | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. |
| NAC-13 Clay & Indigo | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. |
| NAC-14 Orchid & Jade | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. |
| NAC-15 Ink & Emerald | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. |
| NAC-16 Mediterranean Light | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. |
| NAC-17 Berry & Sapphire | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. |
| NAC-18 Evergreen & Ultramarine | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. |
| NAC-19 Aubergine & Honey | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. |
| NAC-20 Crimson & Atlantic | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. | 37 pass, 0 fail, 0 adv. |
| Original | 35 pass, 0 fail, 2 adv. (profiles do not apply) | | |

The tightest margins (all pass) are deliberate minimum adjustments:

- muted text on the alternative surface: 4.50–4.80;
- the active-tab colour on a Brand Forward bar: 4.51–4.64 for NAC-13, 16, 17, 18 and 20, lightened
  exactly to the threshold;
- form-control borders on the alternative surface: 3.01–3.11.

### 9.9 The original design's two advisories (investigated, not changed)

**2.44:1, "Primary as a fill or edge on the page background"**

- **Colours:** green `#80B53F` on white `#FFFFFF` (2.44:1); on the light-grey sections
  `#F8F9FA` it is 2.32:1.
- **Where it renders** (measured on every element of ten English pages; `/en` shown):
  - the 3 px accent bars under section headings;
  - the green top edge of the three service cards;
  - the left border of pull quotes;
  - the green icon discs and number badges, which carry a `#1A1A1A` icon or number at 7.13:1;
  - the event date label, with `#1A1A1A` text at 7.13:1;
  - the green "Support Our Mission" card and the "Write my email" button, both with dark labels
    at 7.13:1;
  - **the selected gallery filter button** (green fill and edge on `#F8F9FA`).
- **Does WCAG apply?** WCAG 1.4.11 (non-text contrast, 3:1) covers graphics needed to understand
  content and visual information that identifies a component or its state. The bars, card edges
  and quote borders are decorative: exempt. The discs, badges, card and button are identified by
  their dark content or label, which passes easily. So in most places the green-on-white
  combination is rendered but not subject to a requirement.
- **The exception:** the selected gallery filter button. Its selected state is shown by the green
  fill (2.32:1 against the section) plus semi-bold text; the unselected buttons are white with a
  grey border. The weight change is a non-colour cue, but a weak one, so this is a **possible
  1.4.11 / 1.4.1 concern**.
  - The round 1 description, "icons, badges against background", was imprecise: it named
    elements whose meaning is carried by their dark content, and missed this button.
  - The button also has `aria-pressed`, so assistive technology announces the state.
- **Proposed fix (not applied; the baseline is unchanged):** give the selected filter a check
  icon, or a darker edge such as the existing `--color-green-ink` `#4A771D` (5.04:1 on
  `#F8F9FA`). This is one class in `GalleryBrowser.tsx` and changes nothing else.

**4.24:1, small brand text on the brightest banner pixel (advisory, added in round 2)**

- **Colours:** the breadcrumb's current-page label `#80B53F` (small, semi-bold) over interior
  page banners. These have a 75 % black overlay, so the brightest possible pixel is `#404040`.
- **Result:** 4.24:1 at worst. Typical photo areas are darker, so this is a worst-case bound, not a
  measured failure; the same text measures 5.72:1 on the dark `#2C2C2C`.
- **Treatment:** recorded as advisory for the original design. All twenty candidates pass it
  (5.81–7.16 for round 2).
