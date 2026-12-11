import { test as base, expect } from '@playwright/test';

/** The Contact page's Google Maps embed (see ORGANIZATION.mapsEmbedUrl). */
export const MAPS_EMBED = /^https:\/\/www\.google\.com\/maps\/embed/;

/**
 * Regression specs import `test` from here. The Contact page's third-party map frame made
 * `page.goto` wait on Google's servers (10 s+ observed), so it is answered locally with a stub
 * page. The site's own markup, including the iframe element and its attributes, is unchanged
 * and still asserted. Set EXTERNAL_SMOKE=1 to load the real map (see external-smoke.spec.ts).
 */
export const test = base.extend<{ stubExternalMap: void }>({
  stubExternalMap: [
    async ({ context }, use) => {
      if (!process.env.EXTERNAL_SMOKE) {
        await context.route(MAPS_EMBED, (route) =>
          route.fulfill({
            contentType: 'text/html',
            body: '<!doctype html><html lang="en"><title>Map (test stub)</title><p>Map stub</p></html>',
          }),
        );
      }
      await use();
    },
    { auto: true },
  ],
});

export { expect };
export type { Page } from '@playwright/test';
