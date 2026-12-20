import { cleanup, fireEvent, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { navigationGroups } from '../navigation';
import { sections } from '../sectionList';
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

describe('DesktopNavigation', () => {
  function primaryNav() {
    return within(screen.getByRole('navigation', { name: 'Primary' }));
  }

  it('groups every page exactly once', () => {
    expect(navigationGroups.flatMap((group) => group.pages).sort()).toEqual(
      sections.map((section) => section.id).sort(),
    );
  });

  it('opens one group at a time and closes it again', () => {
    renderRoute('/');
    const science = primaryNav().getByRole('button', { name: 'Science' });
    const projects = primaryNav().getByRole('button', { name: 'Projects' });

    expect(primaryNav().queryByRole('link', { name: 'The evidence' })).toBeNull();
    fireEvent.click(science);
    expect(science.getAttribute('aria-expanded')).toBe('true');
    expect(primaryNav().getByRole('link', { name: 'The evidence' })).toBeDefined();

    fireEvent.click(projects);
    expect(science.getAttribute('aria-expanded')).toBe('false');
    expect(projects.getAttribute('aria-expanded')).toBe('true');

    fireEvent.click(projects);
    expect(projects.getAttribute('aria-expanded')).toBe('false');
  });

  it('closes on Escape with focus back on the group, and when focus or a press lands outside', () => {
    renderRoute('/');
    const science = primaryNav().getByRole('button', { name: 'Science' });

    fireEvent.click(science);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(science.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(science);

    fireEvent.click(science);
    fireEvent.pointerDown(document.body);
    expect(science.getAttribute('aria-expanded')).toBe('false');
  });

  it('marks only the current page and highlights its group', () => {
    renderRoute('/evidence/');
    const science = primaryNav().getByRole('button', { name: 'Science' });

    expect(science.className).toContain('desktop-nav-item-current');
    fireEvent.click(science);
    const current = primaryNav()
      .getAllByRole('link')
      .filter((link) => link.getAttribute('aria-current') === 'page');
    expect(current.map((link) => link.textContent)).toEqual(['The evidence']);
  });
});

describe('SiteLayout', () => {
  it('starts with a skip link to the main content', () => {
    renderRoute('/evidence/');
    const first = document.querySelector('a, button');

    expect(first?.textContent).toBe('Skip to main content');
    expect(first?.getAttribute('href')).toBe('#main-content');
    expect(screen.getByRole('main').id).toBe('main-content');
  });

  it('makes the page behind the open drawer inert', () => {
    renderRoute('/');
    fireEvent.click(menuButton());
    expect(document.querySelector('.site-shell')?.hasAttribute('inert')).toBe(true);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(document.querySelector('.site-shell')?.hasAttribute('inert')).toBe(false);
  });
});
