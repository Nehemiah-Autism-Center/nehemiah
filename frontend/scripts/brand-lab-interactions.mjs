/**
 * Interaction timings for the Brand Design Lab (NAC-BRAND-002), in Playwright Chromium against
 * a running Lab-enabled production server:
 *
 *   node scripts/brand-lab-interactions.mjs --base http://127.0.0.1:3004 [--cpu 4] [--out f.json]
 *
 * Method: for each interaction the page records performance.now(), triggers the control with a
 * real DOM click/input, then waits for two animation frames (the frame that paints the change)
 * and confirms the expected computed style changed. That interval is the reported latency. Event
 * Timing entries (durationThreshold 16 ms) and long tasks are collected alongside, as are any
 * network requests and layout shifts caused by switching. These are laboratory timings, not
 * field Core Web Vitals.
 */
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { parseArgs } from 'node:util';

const require = createRequire(new URL('../package.json', import.meta.url));
const { chromium } = require('@playwright/test');

const { values: args } = parseArgs({
  options: { base: { type: 'string' }, cpu: { type: 'string' }, out: { type: 'string' } },
});
const base = args.base ?? 'http://127.0.0.1:3004';
const cpu = Number(args.cpu ?? 1);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const cdp = await page.context().newCDPSession(page);
if (cpu > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu });

await page.addInitScript(() => {
  window.__perf = { events: [], longtasks: [], shifts: [] };
  new PerformanceObserver((l) => window.__perf.events.push(...l.getEntries())).observe({
    type: 'event',
    durationThreshold: 16,
    buffered: true,
  });
  new PerformanceObserver((l) => window.__perf.longtasks.push(...l.getEntries())).observe({
    type: 'longtask',
    buffered: true,
  });
  new PerformanceObserver((l) => window.__perf.shifts.push(...l.getEntries())).observe({
    type: 'layout-shift',
    buffered: true,
  });
});

await page.goto(base + '/en', { waitUntil: 'networkidle' });

/** Runs `action` (a selector + kind) in the page and returns ms until the painted frame. */
async function timed(selector, kind, value) {
  return page.evaluate(
    async ([sel, k, v]) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const nav = document.querySelector('header .bg-nav-bg');
      const before = nav && getComputedStyle(nav).backgroundColor;
      const t0 = performance.now();
      if (k === 'click') el.click();
      else {
        const setter = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value').set;
        setter.call(el, v);
        el.dispatchEvent(new Event(k === 'select' ? 'change' : 'input', { bubbles: true }));
      }
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const t1 = performance.now();
      const after = nav && getComputedStyle(nav).backgroundColor;
      return { ms: Number((t1 - t0).toFixed(1)), changedNav: before !== after };
    },
    [selector, kind, value],
  );
}

const stats = (xs) => {
  const s = xs.filter((x) => x != null).sort((a, b) => a - b);
  if (!s.length) return null;
  return {
    n: s.length,
    median: s[Math.floor(s.length / 2)],
    p95: s[Math.min(s.length - 1, Math.floor(s.length * 0.95))],
    max: s[s.length - 1],
  };
};

let requests = 0;
page.on('request', () => requests++);

const result = { base, cpuThrottle: cpu, userAgent: await browser.version() };

const openStart = await page.evaluate(() => performance.now());
await page.getByRole('button', { name: 'Open Brand Design Lab' }).click();
await page.getByRole('dialog', { name: 'Brand Design Lab' }).waitFor();
result.openDrawerMs = Number(
  ((await page.evaluate(() => performance.now())) - openStart).toFixed(1),
);

const all = page.locator('[data-collection-filter="all"]');
if (await all.count()) await all.click();
const ids = await page.$$eval('[data-palette-option]', (els) =>
  els.map((e) => e.getAttribute('data-palette-option')),
);
result.paletteCount = ids.length;

const heap = () => page.evaluate(() => performance.memory?.usedJSHeapSize ?? null);
const heapBefore = await heap();
const requestsBefore = requests;
const shiftsBefore = await page.evaluate(() => window.__perf.shifts.length);

// Palette switching: three passes over every palette (including the original).
const switches = [];
let navChanged = 0;
for (let pass = 0; pass < 3; pass++) {
  for (const id of ids) {
    const r = await timed(`[data-palette-option="${id}"] input`, 'click');
    if (r) {
      switches.push(r.ms);
      if (r.changedNav) navChanged++;
    }
  }
}
result.paletteSwitch = { ...stats(switches), navColourChanged: navChanged };

// Profile switching, when the Lab has profiles.
const profiles = await page.$$eval('[data-profile-option]', (els) =>
  els.map((e) => e.getAttribute('data-profile-option')),
);
if (profiles.length) {
  await timed('[data-palette-option="NAC-12"] input', 'click');
  const times = [];
  for (let pass = 0; pass < 5; pass++)
    for (const p of profiles)
      times.push((await timed(`[data-profile-option="${p}"] input`, 'click'))?.ms);
  result.profileSwitch = stats(times);
} else result.profileSwitch = 'not available in this build';

// Colour editing: type valid HEX values into the Primary field.
await timed(`[data-palette-option="${ids.find((i) => i !== 'baseline')}"] input`, 'click');
const edits = [];
// The first HEX text field is Primary (the colour pickers have no aria-invalid).
await page.$eval('input[aria-invalid]', (el) => el.setAttribute('data-perf-target', '1'));
for (const hex of ['#1A4FA0', '#7A2E8C', '#0F6B4F', '#A0331F', '#204060'])
  edits.push((await timed('[data-perf-target="1"]', 'input', hex))?.ms);
result.colourEdit = stats(edits);

// Comparison: change the comparison palette.
const options = await page.$$eval('[data-compare-select] option, select option', (os) =>
  os.map((o) => o.value),
);
const cmp = [];
for (const v of options.slice(0, 12))
  cmp.push(
    (await timed('[data-compare-select], dialog select, [role="dialog"] select', 'select', v))?.ms,
  );
result.comparisonChange = stats(cmp);

result.networkRequestsDuringInteractions = requests - requestsBefore;
result.layoutShiftsDuringInteractions = await page.evaluate(
  (n) => window.__perf.shifts.slice(n).map((s) => Number(s.value.toFixed(4))),
  shiftsBefore,
);
const perf = await page.evaluate(() => ({
  longTasks: window.__perf.longtasks.map((t) => Math.round(t.duration)),
  slowEvents: window.__perf.events
    .filter((e) => e.name === 'click' || e.name === 'input' || e.name === 'change')
    .map((e) => ({ name: e.name, duration: Math.round(e.duration) })),
}));
result.longTasksMs = perf.longTasks;
result.eventTimingOver16ms = perf.slowEvents;
const heapAfter = await heap();
result.heapMB = heapBefore && {
  before: Number((heapBefore / 1048576).toFixed(1)),
  after: Number((heapAfter / 1048576).toFixed(1)),
};

process.stdout.write(JSON.stringify(result, null, 2) + '\n');
if (args.out) fs.writeFileSync(args.out, JSON.stringify(result, null, 2));
await browser.close();
