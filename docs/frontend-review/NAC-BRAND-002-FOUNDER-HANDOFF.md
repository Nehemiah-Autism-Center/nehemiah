# Brand Design Lab, round 2: guide for organisational leadership

Work order NAC-BRAND-002 · Nehemiah Autism Center · local review tool

## What is new

The **Brand Design Lab** shows the real Nehemiah Autism Center website in proposed colour
schemes ("palettes"). This round adds **ten new palettes (NAC-11 to NAC-20)**. You can still see
the first ten (NAC-01 to NAC-10) and the current website design ("Original Generosity design").

The other new features:

- **Lists:** Round 2, Round 1, All, Favourites and Customised.
- **Stars** to mark your favourites, and a **search box**.
- **Colour application profiles**, which change *where* the colours go on the page (explained in
  section 5).
- **Comparison** of any two palettes side by side.

Nothing you do in the Lab changes the real website, the logo, the photographs or any text. Your
choices are stored only in the web browser you use. **No palette is approved branding.** The
current design stays the default until the organisation decides otherwise.

## 1. Start the preview

The preview runs on this computer only. It is not on the internet. A developer usually starts it
for you. To start it yourself:

1. Open **Windows PowerShell**.
2. Paste these lines one at a time:

   ```powershell
   cd C:\Users\naods\Documents\nac-generosity-wt\frontend
   $env:NEXT_PUBLIC_ENABLE_BRAND_DESIGN_LAB = "true"
   $env:NEXT_STANDALONE = "0"
   pnpm build
   pnpm exec next start -p 3004 -H 127.0.0.1
   ```

3. Wait. `pnpm build` takes one to two minutes. When the last line says `Ready`, leave the window
   open.

## 2. Open the website

In Chrome or Edge, go to one of these addresses:

- English: **http://127.0.0.1:3004/en**
- Amharic: **http://127.0.0.1:3004/am**

## 3. Open the Lab and find Round 2

1. Click the round **dark button with a palette icon** in the **bottom-left corner** of any page.
   You can also press Tab until it is highlighted, then press Enter. The panel opens on the right;
   on a phone it opens from the bottom.
2. Under **Choose a palette**, the **Round 2 — New** list is already selected. It shows NAC-11 to
   NAC-20.
3. The other buttons show **Round 1 — Original** (NAC-01 to NAC-10), **All palettes**,
   **Favourites** and **Customised**. The number in brackets is how many palettes each list has.

Opening the Lab does not change the website by itself. The original design stays on screen until
you choose a palette.

You can keep scrolling and clicking around the website while the panel is open. Close it with
the **X** at the top, or press **Esc**.

## 4. Switch palettes

- **Pick one:** click any palette in the list. The website changes immediately, without
  reloading.
- **Step through:** use **Previous** and **Next** under *Active palette*. They step through the
  list that is currently selected. The counter shows your position, for example "3 of 10". If
  the active palette is not in the current list, it says "Not in this list"; **Next** then jumps
  to the first one.
- **Search:** type a name, number or word (for example `marigold`, `NAC-15` or `warm`) to
  shorten the list.
- **See which is chosen:** the selected palette has a dark outline, a filled round button and
  the word **Selected**.

Your choice stays when you change page, refresh, switch to Amharic, or come back later in the
same browser.

Good pages to compare:

- the **home page**: top bar, menu, the large photograph and its coloured words, the *Support*
  button, the statistics band and the footer;
- **About**, **Our Services**, **Donate**, **Contact** and **Gallery**.

## 5. Switch colour application profiles

Above the palette list, **Colour application profile** has three choices. They use the same
colours but place them differently:

| Profile | What you will see |
|---|---|
| **Brand Forward** (starting choice) | The menu bar takes the palette's main colour. Statistics sit on white tiles. |
| **Classic** | The menu bar and footer stay dark, like the current website. Statistics use the palette's highlight colour. |
| **Light Editorial** | A white menu bar with coloured text. The page looks calmer, with less large colour. |

The profile applies to whichever palette you pick. It has no effect on the original design.

## 6. Mark favourites

- Click the **star** beside a palette to add it to your favourites. Click it again to remove it.
- Choose **Favourites** to see only those palettes. **Previous** and **Next** then step through
  your favourites.
- Favourites are saved in this browser. They are your notes, not an approval.

## 7. Customise colours

Select a palette, then scroll to **Customise NAC-xx**. Each of the ten colours has:

- a colour square: click it to pick a colour visually;
- a text box: type a colour code such as `#1A5C8C`;
- a circular arrow: puts that colour back to the proposal's value.

If you type something that is not a colour code, the box turns red and **nothing changes**.

A changed palette is labelled **Modified** and appears in the **Customised** list. Each palette
keeps its own changes.

## 8. Compare two palettes

Scroll to **Compare** and choose any palette, or the original design, from the drop-down list.
It is grouped into Round 2 and Round 1.

The panel then shows two small previews side by side. Each preview has a menu bar, buttons, a
card, a statistic, a form field and a footer: the active palette on the left, your choice on the
right.

## 9. Check readability

- **What it measures:** the **Accessibility inspector** lists 37 colour pairs (text on its
  background, buttons, the menu bar, statistics and others). Each shows **Pass** or **Fail**
  against the international minimum, WCAG 2.2 level AA.
- **Current results:** all twenty proposals pass every measured pair, in all three profiles. If
  you change a colour and a row turns **Fail**, that pair would be hard for some people to read.
- **What it cannot check:** the list **Needs manual visual inspection** names places a
  calculation cannot judge, such as words over photographs. Please look at those yourself.
- **What a pass does not mean:** it covers colour only. It does not mean the whole website is
  certified accessible.

## 10. Restore the original website

- **Reset palette** removes your changes to the selected palette.
- **Restore original** shows the current website design again. Your palettes, favourites and
  profile choice are kept for later.
- **Reset all palettes and restore the original website** clears every colour change. Favourites
  and the profile choice stay.

## 11. Send your preferred palette to the developer

Scroll to **Export and import**:

- **Download** saves a small file named like `nac-brand-palette-NAC-12.json`. It records the
  palette, your changes and the profile. Email or message that file to the developer.
- **Copy JSON** copies the same content so you can paste it into an email.
- **Copy CSS** is for the developer only.

Files exported in round 1 can still be imported. To look at a palette someone sent you, paste its
content into **Import a palette export** and press **Import**.

## 12. Look at the screenshots

The screenshots taken for this review are in this folder:

`C:\Users\naods\Documents\nac-generosity-wt\docs\frontend-review\evidence-brand-lab-round-2`

**Double-click `index.html` in that folder.** It opens a page in your browser that shows every
screenshot, grouped by palette and profile. It works without the internet.

The photographs may show children whose permission is still pending. **Do not upload, email or
post these screenshots.**

## 13. What the speed measurements mean

The website was timed with Google's Lighthouse tool on this computer, with and without the Lab.
See `NAC-BRAND-002-PERFORMANCE.md` for the figures. In short:

- **Normal public website:** with the Lab switched off, as on the public site, the website
  downloads exactly the same code as before, and none of the Lab. Its speed scores were in the
  same range as before (desktop 100, phone 90 out of 100).
- **Choice of palette:** the palette makes no measurable difference to loading speed. All ten
  new palettes scored 99–100 on desktop. On a simulated phone they scored 84–92, the same range
  as the original design. The one 84 was a single run, and the phone measurement varies from run
  to run.
- **Phone loading:** on a simulated mid-range phone with a slow connection, the main photograph
  appears after about 3.4 seconds, with or without the Lab and in every palette. Google's target
  is 2.5 seconds. This was already the case before this work: it comes from the large opening
  photograph, not from the colours.
- **Inside the Lab:** switching palettes takes about 0.04 seconds on this laptop, and about 0.2
  seconds when the computer is slowed down four times. That is the same as round 1. It affects
  only the review tool, never the public website.

## 14. Stop the preview and switch the Lab off

- **To stop the preview:** click the PowerShell window and press **Ctrl+C**.
- **The Lab is off by default.** A normal build, without the `NEXT_PUBLIC_ENABLE_BRAND_DESIGN_LAB`
  line, has no button and no panel, and ignores any saved choices. The public website must
  always be built without it.

## 15. Decisions that remain with leadership

If you want a place to start, try these four in this order: NAC-12 Midnight & Marigold, NAC-16 Mediterranean Light, NAC-11 Cobalt & Tangerine, then NAC-18 Evergreen & Ultramarine. The reasons are in `NAC-BRAND-002-VISUAL-REVIEW.md`, section 5. This order is one reviewer's opinion, not a decision.

1. Whether any of the twenty palettes is right for the organisation, or whether the current
   design should stay.
2. If adopting a palette, which one, and which profile. Please send the exported file.
3. Whether the **look** of the website should change beyond colour. Round 1 and round 2 both use
   the same page layout and typography. If none of the palettes feels right, the cause may be the
   layout rather than the colours (see the visual review). That would be a separate design
   piece of work.
4. Whether the chosen colours should be tested with autistic people and families before they are
   adopted. Colour comfort differs from person to person.
5. Whether a designer should turn the choice into official brand guidelines: exact logo colours,
   print colours and usage rules.
6. Photo permissions: the website's demonstration photographs, some showing children, still need
   consent before they are published (approval register, item MD-01).
