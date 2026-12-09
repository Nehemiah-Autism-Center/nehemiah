import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BrandDesignLab } from '@/features/brand-design-lab/components/BrandDesignLab';
import { CANDIDATE_PALETTES } from '@/features/brand-design-lab/data/palettes';
import { STORAGE_KEY } from '@/features/brand-design-lab/lib/state';

const rootVar = (name: string) => document.documentElement.style.getPropertyValue(name);

function openLab() {
  render(<BrandDesignLab />);
  fireEvent.click(screen.getByRole('button', { name: 'Open Brand Design Lab' }));
  return screen.getByRole('dialog', { name: 'Brand Design Lab' });
}

const option = (id: string) =>
  document.querySelector(`[data-palette-option="${id}"]`) as HTMLElement;

beforeEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute('style');
});
afterEach(() => vi.restoreAllMocks());

describe('Brand Design Lab drawer', () => {
  it('renders only the labelled trigger until opened', () => {
    render(<BrandDesignLab />);
    expect(screen.getByRole('button', { name: 'Open Brand Design Lab' })).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens with its header and closes with the close button', () => {
    const dialog = openLab();
    expect(within(dialog).getByText('Nehemiah Autism Center · Development Preview')).toBeVisible();
    expect(within(dialog).getByText(/not officially approved/)).toBeVisible();
    fireEvent.click(within(dialog).getByRole('button', { name: 'Close Brand Design Lab' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('closes on Escape and returns focus to the trigger', async () => {
    render(<BrandDesignLab />);
    const trigger = screen.getByRole('button', { name: 'Open Brand Design Lab' });
    trigger.focus(); // a real click focuses the button; jsdom's synthetic click does not
    fireEvent.click(trigger);
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it('applies each of the ten palettes immediately and marks it selected', () => {
    openLab();
    for (const p of CANDIDATE_PALETTES) {
      fireEvent.click(within(option(p.id)).getByRole('radio'));
      expect(rootVar('--color-primary')).toBe(p.base.primary);
      expect(rootVar('--color-donation')).toBe(p.base.donation);
      expect(within(option(p.id)).getByRole('radio')).toBeChecked();
      expect(within(option(p.id)).getByText('Selected')).toBeInTheDocument();
    }
  });

  it('steps with Previous/Next and restores the original design', () => {
    const dialog = openLab();
    fireEvent.click(within(dialog).getByRole('button', { name: /Next/ }));
    expect(within(dialog).getByText('1 of 10')).toBeInTheDocument();
    expect(rootVar('--color-primary')).toBe('#006B3C');
    fireEvent.click(within(dialog).getByRole('button', { name: /Previous/ }));
    expect(within(dialog).getByText('10 of 10')).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole('button', { name: /Restore original/ }));
    expect(rootVar('--color-primary')).toBe('');
    expect(within(dialog).getByText('Original design', { selector: 'p' })).toBeInTheDocument();
  });

  it('applies a valid HEX edit, rejects an invalid one and resets', () => {
    const dialog = openLab();
    fireEvent.click(within(option('NAC-01')).getByRole('radio'));
    const field = within(dialog).getByRole('textbox', { name: /^Primary/ });

    fireEvent.change(field, { target: { value: '#123456' } });
    expect(rootVar('--color-primary')).toBe('#123456');
    expect(within(dialog).getAllByText('Modified').length).toBeGreaterThan(0);

    fireEvent.change(field, { target: { value: 'zzz' } });
    expect(field).toHaveAttribute('aria-invalid', 'true');
    expect(within(dialog).getByText(/Not applied/)).toBeInTheDocument();
    expect(rootVar('--color-primary')).toBe('#123456');

    fireEvent.click(within(dialog).getByRole('button', { name: /Reset Primary to canonical/ }));
    expect(rootVar('--color-primary')).toBe('#006B3C');
    expect(field).toHaveValue('#006B3C');
  });

  it('resets a whole palette and all palettes', () => {
    const dialog = openLab();
    fireEvent.click(within(option('NAC-02')).getByRole('radio'));
    fireEvent.change(within(dialog).getByRole('textbox', { name: /^Accent/ }), {
      target: { value: '#000000' },
    });
    fireEvent.click(within(dialog).getByRole('button', { name: /Reset palette/ }));
    expect(rootVar('--color-accent')).toBe('#E7BC69');
    fireEvent.click(within(dialog).getByRole('button', { name: /Reset all palettes/ }));
    expect(rootVar('--color-primary')).toBe('');
  });

  it('updates the contrast inspector when a colour changes', () => {
    const dialog = openLab();
    fireEvent.click(within(option('NAC-08')).getByRole('radio'));
    const row = () => dialog.querySelector('[data-check="body-bg"]')!;
    expect(row()).toHaveAttribute('data-status', 'pass');
    fireEvent.change(within(dialog).getByRole('textbox', { name: /^Body text/ }), {
      target: { value: '#EEEEEE' },
    });
    expect(row()).toHaveAttribute('data-status', 'fail');
    expect(within(row() as HTMLElement).getByText('Fail')).toBeInTheDocument();
  });

  it('copies JSON and CSS, with a manual fallback when the clipboard is unavailable', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    const dialog = openLab();
    fireEvent.click(within(option('NAC-03')).getByRole('radio'));

    await act(async () => {
      fireEvent.click(within(dialog).getByRole('button', { name: /Copy JSON/ }));
    });
    expect(JSON.parse(writeText.mock.calls[0][0])).toMatchObject({ paletteId: 'NAC-03' });
    await act(async () => {
      fireEvent.click(within(dialog).getByRole('button', { name: /Copy CSS/ }));
    });
    expect(writeText.mock.calls[1][0]).toContain('--color-primary: #173D65;');

    Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true });
    await act(async () => {
      fireEvent.click(within(dialog).getByRole('button', { name: /Copy CSS/ }));
    });
    expect(within(dialog).getByText(/Clipboard unavailable/)).toBeInTheDocument();
    const manual = within(dialog).getByRole('textbox', { name: /manual copying/ });
    expect((manual as HTMLTextAreaElement).value).toContain('--color-primary: #173D65;');
  });

  it('imports a valid export and refuses an invalid one', () => {
    const dialog = openLab();
    const box = within(dialog).getByRole('textbox', { name: /Import a palette export/ });
    const exported = {
      kind: 'nac-brand-palette',
      schemaVersion: 1,
      paletteId: 'NAC-10',
      effective: { ...CANDIDATE_PALETTES[9].base, accent: '#ABCDEF' },
    };
    fireEvent.change(box, { target: { value: JSON.stringify(exported) } });
    fireEvent.click(within(dialog).getByRole('button', { name: /^Import$/ }));
    expect(rootVar('--color-accent')).toBe('#ABCDEF');
    expect(within(dialog).getByText('Imported NAC-10.')).toBeInTheDocument();

    fireEvent.change(box, { target: { value: '{"kind":"x"}' } });
    fireEvent.click(within(dialog).getByRole('button', { name: /^Import$/ }));
    expect(within(dialog).getByText(/Import failed/)).toBeInTheDocument();
    expect(rootVar('--color-accent')).toBe('#ABCDEF');
  });

  it('saves the choice and restores it on the next visit', () => {
    openLab();
    fireEvent.click(within(option('NAC-05')).getByRole('radio'));
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).activeId).toBe('NAC-05');

    document.documentElement.removeAttribute('style');
    render(<BrandDesignLab />);
    expect(rootVar('--color-primary')).toBe('#51468A');
  });

  it('ignores corrupt saved state', () => {
    localStorage.setItem(STORAGE_KEY, '{"version":1,"activeId":"NAC-01","overrides":"x"}');
    render(<BrandDesignLab />);
    expect(rootVar('--color-primary')).toBe('');
  });
});
