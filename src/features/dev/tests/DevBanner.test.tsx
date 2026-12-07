import { cleanup, fireEvent, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderDevRoute } from './renderDevRoute';

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('DevBanner', () => {
  it('lists the home page and every section page', () => {
    renderDevRoute('/dev');

    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(
      within(nav)
        .getAllByRole('link')
        .map((link) => link.textContent),
    ).toEqual([
      'Home',
      'Why it matters',
      'The evidence',
      'Meet the team',
      'Our approach',
      'Progress',
      'Impact',
      'Support',
      'Due diligence',
      'Downloads',
      'Videos',
    ]);
  });

  it('marks the current page in the banner', () => {
    renderDevRoute('/dev/impact');

    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(within(nav).getByRole('link', { name: 'Impact' }).getAttribute('aria-current')).toBe(
      'page',
    );
    expect(within(nav).getByRole('link', { name: 'Home' }).getAttribute('aria-current')).toBeNull();
  });

  it('appears on every dev page and navigates between them', () => {
    const router = renderDevRoute('/dev/meet-the-team');

    const nav = screen.getByRole('navigation', { name: 'Main' });
    fireEvent.click(within(nav).getByRole('link', { name: 'Downloads' }));
    expect(router.state.location.pathname).toBe('/dev/downloads');

    fireEvent.click(
      within(screen.getByRole('navigation', { name: 'Main' })).getByRole('link', { name: 'Home' }),
    );
    expect(router.state.location.pathname).toBe('/dev');
  });

  it('links the brand to the dev home page', () => {
    renderDevRoute('/dev/support');

    expect(
      screen.getByRole('link', { name: 'Coconut Earth Foundation home' }).getAttribute('href'),
    ).toBe('/dev');
  });

  it('toggles the compact menu and closes it with Escape or after choosing a page', () => {
    renderDevRoute('/dev');

    const menuButton = screen.getByRole('button', { name: 'Menu' });
    expect(menuButton.getAttribute('aria-expanded')).toBe('false');

    fireEvent.click(menuButton);
    expect(menuButton.getAttribute('aria-expanded')).toBe('true');
    expect(menuButton.textContent).toBe('Close');

    fireEvent.keyDown(menuButton, { key: 'Escape' });
    expect(menuButton.getAttribute('aria-expanded')).toBe('false');

    fireEvent.click(menuButton);
    fireEvent.click(
      within(screen.getByRole('navigation', { name: 'Main' })).getByRole('link', {
        name: 'Support',
      }),
    );
    expect(screen.getByRole('button', { name: 'Menu' }).getAttribute('aria-expanded')).toBe(
      'false',
    );
  });
});
