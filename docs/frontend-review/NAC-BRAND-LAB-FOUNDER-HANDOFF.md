# Brand Design Lab — guide for organisational leadership

Work order NAC-BRAND-001 · Nehemiah Autism Center · local review tool

## What this is

The **Brand Design Lab** is a small settings panel that shows the real Nehemiah Autism Center
website in ten proposed colour schemes ("palettes"). You can switch between them, compare them
with the current design, adjust individual colours, check readability, and send your preferred
choice to the developer.

Nothing you do in the Lab changes the real website, the logo, the photographs or any text. Your
choices are stored only in the web browser you are using.

**None of the ten palettes is approved branding.** They are proposals for you to evaluate. The
current green design stays the default until the organisation decides otherwise.

## 1. Start the preview

The preview runs on the review computer (this laptop), not on the internet. A developer usually
starts it for you. To start it yourself, open **Windows PowerShell** and paste these lines one at
a time:

```powershell
cd C:\Users\naods\Documents\nac-generosity-wt\frontend
$env:NEXT_PUBLIC_ENABLE_BRAND_DESIGN_LAB = "true"
$env:NEXT_STANDALONE = "0"
pnpm build
pnpm exec next start -p 3003
```

`pnpm build` takes about a minute. When the last line says `Ready`, leave the window open.

## 2. Open the website

In Chrome or Edge, go to **http://localhost:3003/en** (English) or **http://localhost:3003/am**
(Amharic).

## 3. Open the panel

Look for the round **dark button with a palette icon** in the **bottom-left corner** of every
page. Click it (or press Tab until it is highlighted, then Enter). The panel opens on the right
(on a phone, from the bottom).

You can keep scrolling and clicking around the website while the panel is open. Close it with
the **X** at the top, or press **Esc**.

## 4. Switch between palettes

- In **Choose a palette**, click any of the ten options (NAC-01 to NAC-10). The website changes
  immediately; no reload.
- Or use **Previous** / **Next** under *Active palette*; the counter shows where you are
  ("3 of 10").
- The selected option has a dark outline, a filled radio button and the word **Selected**.
- Your choice stays when you move to another page, refresh, switch to Amharic, or come back
  later in the same browser.

Suggested first look (preliminary shortlist, not a decision): **NAC-08 Open Horizons**,
**NAC-01 Heritage of Hope**, **NAC-02 Gentle Compassion**, **NAC-03 Institutional Trust**.
Please look at all ten.

Good pages to compare: the **home page** (top bar, menu, large photo, *Support* button,
statistics, footer), **About**, **Donate** and **Contact**.

## 5. Adjust a colour

With a palette selected, scroll to **Customise NAC-xx**. Each of the ten colours has:

- a colour square — click it to pick a colour visually;
- a text box — type a colour code such as `#1A5C8C`;
- a circular-arrow button — puts that one colour back to the proposal's value.

If you type something that is not a colour code, the box turns red and **nothing changes** on
the website. A changed palette is labelled **Modified**. Changes are kept per palette, so you
can adjust several palettes and switch between them.

## 6. Check readability (accessibility)

Scroll to **Accessibility inspector**. Each row compares a text colour with the colour behind it
and shows **Pass** or **Fail** against the international minimum (WCAG 2.2 level AA). All ten
proposals pass every measured row as supplied. If you change a colour and a row turns **Fail**,
that combination would be hard for some people to read.

The list at the bottom (**Needs manual visual inspection**) names places a calculation cannot
judge, such as text on top of photographs. Please look at those yourself.

A full pass here does **not** mean the whole website is certified accessible; it covers colour
only.

## 7. Undo and restore

- **Reset palette** — removes all your changes to the selected palette.
- **Restore original** — shows the current website design again (your changes to palettes are
  kept for later).
- **Reset all palettes and restore the original website** — clears everything.

## 8. Send your preferred palette to the developer

Scroll to **Export and import**:

- **Download** saves a small file named like `nac-brand-palette-NAC-08.json`. Email or message
  that file to the developer. This is the easiest option.
- **Copy JSON** copies the same content so you can paste it into an email.
- **Copy CSS** is for the developer only.

If copying does not work, the panel shows the text in a box: select it all (Ctrl+A) and copy
(Ctrl+C).

To look at a palette someone sent you, paste its content into **Import a palette export** and
press **Import**, or use **Choose file…**.

## 9. Stop the preview and switch the Lab off

- To stop the preview, click the PowerShell window and press **Ctrl+C**.
- The Lab is **off by default**. A normal build (without the
  `NEXT_PUBLIC_ENABLE_BRAND_DESIGN_LAB` line) has no button, no panel, and ignores any saved
  choices. The public website must always be built without it.

## 10. Decisions that remain with leadership

1. Whether to keep the current green design or adopt a new palette.
2. If adopting, which palette (with or without adjustments) — please send the exported file.
3. Whether the chosen colours should be tested with autistic people and families before
   adoption (colour comfort differs from person to person).
4. Whether a designer should formalise the choice into official brand guidelines (exact logo
   colours, print colours, usage rules). The logo colours used for reference are approximate.
5. Photo permissions: the website's demonstration photographs, some showing children, still
   need consent before publication (approval register, item MD-01). The Lab's screenshots are
   therefore kept on this computer only and must not be shared publicly.
