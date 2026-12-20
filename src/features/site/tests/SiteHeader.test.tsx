import { cleanup, fireEvent, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderRoute } from './renderRoute';

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function menuButton() {
  return screen.getByRole('button', { name: 'Menu' });
}

function mainNav() {
  return screen.getByRole('navigation', { name: 'Main' });
}

describe('SiteHeader', () => {
  it('puts every page in the menu drawer, in reading order', () => {
    renderRoute('/');

    expect(
      within(mainNav())
        .getAllByRole('link')
        .map((link) => link.textContent),
    ).toEqual([
      'Home',
      'Why it matters',
      'Our approach',
      'The evidence',
      'Progress',
      'Videos',
      'Clean air program',
      'Clean air science',
      'Impact',
      'Meet the team',
      'Support',
      'Due diligence',
      'Downloads',
    ]);
    expect(
      within(mainNav()).getByRole('link', { name: 'Meet the team' }).getAttribute('href'),
    ).toBe('/meet-the-team/');
  });

  it('keeps the drawer closed and out of reach until the menu button is pressed', () => {
    renderRoute('/');

    expect(menuButton().getAttribute('aria-expanded')).toBe('false');
    expect(menuButton().getAttribute('aria-controls')).toBe('site-menu');
    expect(mainNav().id).toBe('site-menu');
    expect(mainNav().hasAttribute('inert')).toBe(true);
    expect(mainNav().className).not.toContain('menu-drawer-open');

    fireEvent.click(menuButton());

    expect(menuButton().getAttribute('aria-expanded')).toBe('true');
    expect(mainNav().hasAttribute('inert')).toBe(false);
    expect(mainNav().className).toContain('menu-drawer-open');
    expect(document.body.style.overflow).toBe('hidden');
  });

  it('moves focus into the drawer when it opens', () => {
    renderRoute('/');

    fireEvent.click(menuButton());

    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Close menu' }));
  });

  it('closes with the close button, Escape, or the backdrop, returning focus to the menu button', () => {
    renderRoute('/');

    fireEvent.click(menuButton());
    fireEvent.click(screen.getByRole('button', { name: 'Close menu' }));
    expect(menuButton().getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(menuButton());
    expect(document.body.style.overflow).toBe('');

    fireEvent.click(menuButton());
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(menuButton().getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(menuButton());

    fireEvent.click(menuButton());
    const backdrop = document.querySelector('.menu-backdrop');
    expect(backdrop).not.toBeNull();
    fireEvent.click(backdrop as Element);
    expect(menuButton().getAttribute('aria-expanded')).toBe('false');
  });

  it('closes after choosing a page and navigates to it', () => {
    const router = renderRoute('/');

    fireEvent.click(menuButton());
    fireEvent.click(within(mainNav()).getByRole('link', { name: 'Downloads' }));

    expect(router.state.location.pathname).toBe('/downloads/');
    expect(menuButton().getAttribute('aria-expanded')).toBe('false');
  });

  it('highlights only the current page', () => {
    renderRoute('/meet-the-team/');

    const active = within(mainNav())
      .getAllByRole('link')
      .filter((link) => link.className.includes('menu-link-active'));

    expect(active.map((link) => link.textContent)).toEqual(['Meet the team']);
    expect(
      within(mainNav()).getByRole('link', { name: 'Meet the team' }).getAttribute('aria-current'),
    ).toBe('page');
    expect(
      within(mainNav()).getByRole('link', { name: 'Home' }).getAttribute('aria-current'),
    ).toBeNull();
  });

  it('highlights only Home on the home page', () => {
    renderRoute('/');

    const active = within(mainNav())
      .getAllByRole('link')
      .filter((link) => link.className.includes('menu-link-active'));

    expect(active.map((link) => link.textContent)).toEqual(['Home']);
  });

  it('links the brand to the home page', () => {
    renderRoute('/support/');

    expect(
      screen.getByRole('link', { name: 'Coconut Earth Foundation home' }).getAttribute('href'),
    ).toBe('/');
  });
});
