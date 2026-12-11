import { expect, test } from './fixtures';

/**
 * Optional check of the real third-party map, kept out of the deterministic regression run.
 * Run with EXTERNAL_SMOKE=1; it needs internet access and depends on Google's response time.
 */
test.describe('external integrations (smoke)', () => {
  test.skip(
    !process.env.EXTERNAL_SMOKE,
    'Set EXTERNAL_SMOKE=1 to load the real Google Maps embed.',
  );

  test('Contact page loads the real Google Maps embed', async ({ page }) => {
    test.setTimeout(120_000);
    const response = page.waitForResponse(/www\.google\.com\/maps\/embed/, { timeout: 90_000 });
    await page.goto('/en/contact', { waitUntil: 'domcontentloaded' });
    await page.locator('iframe[src*="google.com/maps/embed"]').scrollIntoViewIfNeeded();
    expect((await response).ok()).toBe(true);
  });
});
