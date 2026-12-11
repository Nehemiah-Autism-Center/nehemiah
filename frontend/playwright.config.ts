import { defineConfig, devices } from '@playwright/test';

// `pnpm dev` serves on port 3001 (see package.json). Override the target with
// PLAYWRIGHT_BASE_URL to test an already running server (e.g. a production build).
const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:3001';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [['list']],
  use: { baseURL, trace: 'on-first-retry' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    // Firefox and WebKit run only the targeted cross-browser Lab spec (NAC-BRAND-002), and only
    // when asked (they need `playwright install firefox webkit`): CROSS_BROWSER=1.
    ...(process.env.CROSS_BROWSER ? (['firefox', 'webkit'] as const) : []).map((name) => ({
      name,
      use: { ...devices[name === 'firefox' ? 'Desktop Firefox' : 'Desktop Safari'] },
      testMatch: /brand-lab-cross-browser\.spec\.ts/,
    })),
  ],
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : {
        command: 'pnpm dev',
        url: baseURL,
        timeout: 180_000,
        reuseExistingServer: !process.env.CI,
      },
});
