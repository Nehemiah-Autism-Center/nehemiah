import type { ReactElement } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

const FLAG = 'NEXT_PUBLIC_ENABLE_BRAND_DESIGN_LAB';

/** Renders the public layout's element tree (not the DOM) with the flag set to `value`. */
async function layoutChildren(value: string | undefined) {
  vi.resetModules();
  vi.stubEnv(FLAG, value as string);
  const { default: PublicLayout } = await import('@/app/[locale]/(public)/layout');
  const lab = await import('@/features/brand-design-lab');
  const tree = (await PublicLayout({
    children: null,
    params: Promise.resolve({ locale: 'en' }),
  })) as ReactElement<{ children: unknown[] }>;
  const types = tree.props.children.flat().map((child) => (child as ReactElement | null)?.type);
  return {
    hasLab: types.includes(lab.BrandDesignLab),
    hasBootScript: types.includes(lab.BrandLabBootScript),
  };
}

afterEach(() => vi.unstubAllEnvs());

describe('Brand Design Lab feature flag (public layout)', { timeout: 60_000 }, () => {
  it('mounts nothing by default', async () => {
    expect(await layoutChildren(undefined)).toEqual({ hasLab: false, hasBootScript: false });
  });

  it('mounts nothing for any value other than exactly "true"', async () => {
    for (const value of ['false', 'TRUE', '1', 'yes', '']) {
      expect(await layoutChildren(value)).toEqual({ hasLab: false, hasBootScript: false });
    }
  });

  it('mounts the drawer and the boot script when "true"', async () => {
    expect(await layoutChildren('true')).toEqual({ hasLab: true, hasBootScript: true });
  });
});
