/**
 * Lighthouse runs for the Brand Design Lab (NAC-BRAND-002), against an already running
 * production server. Lighthouse is not a project dependency: it runs through `pnpm dlx`.
 *
 *   node scripts/brand-lab-lighthouse.mjs --base http://127.0.0.1:3004 --path /en \
 *     --preset desktop --runs 3 [--palette NAC-12] [--profile brand-forward] --label nac-12
 *
 * Each run uses a fresh browser profile: the palette is chosen through the Lab's own UI (so the
 * app writes its own localStorage), the browser is closed and its caches deleted. Chromium is
 * then started on that profile with a DevTools port and Lighthouse attaches to it (--port) with
 * storage reset disabled: cold cache, palette applied. (Passing --user-data-dir through
 * --chrome-flags does not work: Lighthouse's launcher adds its own profile, so the palette was
 * silently missing.) After each run the script reads --color-primary from the same browser and
 * records it as `appliedPrimary`, so a run that did not apply the palette is visible.
 * Output: one JSON line per run and a median line, to stdout and to --out (JSONL).
 */
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { parseArgs } from 'node:util';

const require = createRequire(new URL('../package.json', import.meta.url));
const { chromium } = require('@playwright/test');

const { values: args } = parseArgs({
  options: Object.fromEntries(
    ['base', 'path', 'preset', 'runs', 'label', 'out', 'palette', 'profile', 'screenshot'].map(
      (k) => [k, { type: 'string' }],
    ),
  ),
});
const base = args.base ?? 'http://127.0.0.1:3004';
const route = args.path ?? '/en';
const preset = args.preset ?? 'desktop';
const runs = Number(args.runs ?? 3);
const label = args.label ?? 'run';
const out = args.out;

/** A fresh Chromium profile with the palette saved by the Lab itself and an empty HTTP cache. */
async function seededProfile() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'nac-lh-'));
  // Full Chromium (same build Lighthouse launches below), so the profile format matches.
  const context = await chromium.launchPersistentContext(dir, { channel: 'chromium' });
  const page = context.pages()[0] ?? (await context.newPage());
  if (args.palette || args.profile) {
    await page.goto(base + '/en');
    await page.getByRole('button', { name: 'Open Brand Design Lab' }).click();
    const dialog = page.getByRole('dialog', { name: 'Brand Design Lab' });
    // Round 2 cards may sit behind a collection filter; "All" shows every palette.
    const all = dialog.locator('[data-collection-filter="all"]');
    if (await all.count()) await all.click();
    if (args.palette) await dialog.locator(`[data-palette-option="${args.palette}"] input`).check();
    if (args.profile) await dialog.locator(`[data-profile-option="${args.profile}"] input`).check();
  }
  await context.close();
  // Measure in a brand-new profile that holds only the Local Storage the Lab wrote: no HTTP,
  // code or font cache can survive from the seeding visit.
  const fresh = fs.mkdtempSync(path.join(os.tmpdir(), 'nac-lh-'));
  const storage = path.join(dir, 'Default', 'Local Storage');
  if (fs.existsSync(storage)) {
    fs.cpSync(storage, path.join(fresh, 'Default', 'Local Storage'), { recursive: true });
  }
  fs.rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 });
  return fresh;
}

/** Starts Chromium on the seeded profile with a DevTools port; resolves when the port answers. */
async function startChrome(profileDir, port) {
  const chrome = spawn(
    chromium.executablePath(),
    [
      '--headless=new',
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${profileDir}`,
      '--no-first-run',
      '--no-default-browser-check',
      'about:blank',
    ],
    { stdio: 'ignore' },
  );
  for (let i = 0; i < 100; i++) {
    try {
      if ((await fetch(`http://127.0.0.1:${port}/json/version`)).ok) {
        await clearHttpCache(port);
        return chrome;
      }
    } catch {
      /* not up yet */
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  chrome.kill();
  throw new Error('Chromium did not open its DevTools port');
}

/**
 * Empties the HTTP cache (seeding loaded the page) but keeps localStorage, so the measured load
 * is cold. Deleting the profile's cache folders alone did not achieve this.
 */
async function clearHttpCache(port) {
  const browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`);
  try {
    const page = browser.contexts()[0].pages()[0] ?? (await browser.contexts()[0].newPage());
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Network.clearBrowserCache');
  } finally {
    await browser.close().catch(() => {});
  }
}

/** The --color-primary the site resolves in this browser profile (after the measured run). */
async function appliedPrimary(port) {
  const browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`);
  try {
    const page = await browser.contexts()[0].newPage();
    await page.goto(base + route);
    return await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--color-primary').trim(),
    );
  } finally {
    await browser.close().catch(() => {});
  }
}

function lighthouse(file, port) {
  const flags = [
    'dlx',
    'lighthouse@12.8.2',
    base + route,
    `--port=${port}`,
    '--disable-storage-reset',
    '--only-categories=performance',
    '--output=json',
    `--output-path=${file}`,
    '--quiet',
  ];
  if (preset === 'desktop') flags.push('--preset=desktop');
  execFileSync('pnpm', flags, {
    stdio: process.env.LH_DEBUG ? 'inherit' : 'ignore',
    shell: true,
    timeout: 240_000,
  });
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function metrics(lhr) {
  const a = lhr.audits;
  const summary = Object.fromEntries(
    a['resource-summary'].details.items.map((i) => [
      i.resourceType,
      { bytes: i.transferSize, requests: i.requestCount },
    ]),
  );
  return {
    score: Math.round(lhr.categories.performance.score * 100),
    fcp: Math.round(a['first-contentful-paint'].numericValue),
    lcp: Math.round(a['largest-contentful-paint'].numericValue),
    si: Math.round(a['speed-index'].numericValue),
    tbt: Math.round(a['total-blocking-time'].numericValue),
    cls: Number(a['cumulative-layout-shift'].numericValue.toFixed(3)),
    ttfb: Math.round(a['server-response-time'].numericValue),
    jsKB: Math.round(summary.script.bytes / 1024),
    cssKB: Math.round(summary.stylesheet.bytes / 1024),
    totalKB: Math.round(summary.total.bytes / 1024),
    requests: summary.total.requests,
    longTasks: a['long-tasks']?.details?.items?.length ?? 0,
  };
}

const median = (values) => {
  const sorted = [...values].sort((x, y) => x - y);
  return sorted[Math.floor(sorted.length / 2)];
};

const results = [];
let environment;
for (let i = 0; i < runs; i++) {
  const dir = await seededProfile();
  const port = 9300 + (process.pid % 500);
  const chrome = await startChrome(dir, port);
  try {
    const file = path.join(os.tmpdir(), `nac-lhr-${process.pid}-${i}.json`);
    const lhr = lighthouse(file, port);
    if (process.env.LH_KEEP) fs.copyFileSync(file, process.env.LH_KEEP);
    fs.rmSync(file, { force: true });
    const primary = await appliedPrimary(port);
    // The final screenshot shows whether the palette was applied (kept for a manual check).
    if (args.screenshot && i === 0) {
      const data = lhr.audits['final-screenshot']?.details?.data ?? '';
      fs.writeFileSync(args.screenshot, Buffer.from(data.split(',')[1] ?? '', 'base64'));
    }
    environment ??= {
      lighthouse: lhr.lighthouseVersion,
      userAgent: lhr.environment.hostUserAgent,
      benchmarkIndex: lhr.environment.benchmarkIndex,
      formFactor: lhr.configSettings.formFactor,
      throttling: lhr.configSettings.throttling,
      method: lhr.configSettings.throttlingMethod,
    };
    const m = metrics(lhr);
    results.push(m);
    const line = { label, preset, route, run: i + 1, ...m, appliedPrimary: primary };
    process.stdout.write(JSON.stringify(line) + '\n');
    if (out) fs.appendFileSync(out, JSON.stringify(line) + '\n');
  } finally {
    chrome.kill();
    await new Promise((r) => setTimeout(r, 500)); // let Chromium release the profile folder
    try {
      fs.rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 });
    } catch {
      // shortcut: a locked temp profile is left in %TEMP% if Chromium is slow to exit; harmless.
    }
  }
}
const med = { label, preset, route, run: 'median', runs };
for (const key of Object.keys(results[0])) med[key] = median(results.map((r) => r[key]));
process.stdout.write(JSON.stringify(med) + '\n');
if (out) {
  fs.appendFileSync(out, JSON.stringify(med) + '\n');
  fs.writeFileSync(out.replace(/\.jsonl$/, '') + '.env.json', JSON.stringify(environment, null, 2));
}
