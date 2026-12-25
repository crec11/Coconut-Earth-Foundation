import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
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

describe('SiteHomePage', () => {
  it('leads with the roots headline and keeps the tree-to-coconut-shell hook', () => {
    renderRoute('/');

    const heroHeading = screen.getByRole('heading', {
      level: 1,
      name: 'Change begins at the roots.',
    });
    expect(heroHeading.querySelector('em')?.textContent).toBe('roots.');
    expect(
      screen.getByText(/Most charcoal starts as a tree\. The future is coconut\sshells\./),
    ).toBeDefined();
    expect(screen.getByText(/testing the results in the open/)).toBeDefined();
    expect(screen.getByText(/Founded by Captain Britt Reynolds/)).toBeDefined();
  });

  it('uses the supplied artwork, unaltered, for the hero and the roots detail', () => {
    renderRoute('/');

    const hero = screen.getByRole('img', { name: /meditating between two coconut palms/ });
    expect(hero.getAttribute('src')).toMatch(/coconut-earth-roots-original.*\.jpeg/);
    const roots = screen.getByRole('region', { name: 'Everything is connected.' });
    expect(roots.querySelector('img')?.getAttribute('src')).toMatch(/coconut-earth-root-network/);
    expect(roots.querySelector('img')?.getAttribute('alt')).toBe('');

    const original = readFileSync('src/assets/coconut-earth-roots-original.jpeg');
    expect(createHash('sha256').update(original).digest('hex')).toBe(
      'f385ded104419cdb8d0e5ca6bb0c75764d65835e5dcd569dca9be22ddc01676a',
    );
  });

  it('refers to charcoal rather than barbecue charcoal', () => {
    renderRoute('/');

    expect(screen.queryByText(/barbecue|bbq/i)).toBeNull();
  });

  it('links the hero actions to the approach and support pages', () => {
    renderRoute('/');

    expect(screen.getByRole('link', { name: 'Explore our approach' }).getAttribute('href')).toBe(
      '/approach/',
    );
    expect(screen.getByRole('link', { name: 'Ways to support' }).getAttribute('href')).toBe(
      '/support/',
    );
  });

  it('shows four sourced statistics explaining why the mission matters', () => {
    renderRoute('/');

    const statsSection = screen.getByRole('region', {
      name: 'Charcoal is costing the world its forests.',
    });
    const stats = within(statsSection).getAllByRole('listitem');

    expect(stats).toHaveLength(4);
    stats.forEach((stat) => expect(within(stat).getByText(/^Source:/)).toBeDefined());
    expect(stats.map((stat) => stat.querySelector('.stat-value')?.textContent)).toEqual([
      '54M',
      '70%+',
      '30 a day',
      'About 60M',
    ]);
  });

  it('compares current charcoal practice with the proposed model', () => {
    renderRoute('/');

    const comparison = screen.getByRole('region', {
      name: 'From felled trees to recovered shells.',
    });
    const proposed = within(comparison).getByRole('heading', {
      name: 'The model we are building',
    });

    expect(within(proposed.closest('article') as HTMLElement).getByText('Proposed')).toBeDefined();
    expect(within(comparison).getByText(/Designed to capture process gases/)).toBeDefined();
  });

  it('commits to independent testing and lists what will be measured', () => {
    renderRoute('/');

    const promise = screen.getByRole('region', {
      name: 'We would rather prove it than claim it.',
    });

    expect(within(promise).getByText(/whether or not they are favourable/)).toBeDefined();
    expect(within(promise).getAllByRole('listitem')).toHaveLength(6);
  });

  it('ends with the mission text and a link to every section page in order', () => {
    renderRoute('/');

    const index = screen.getByRole('region', { name: 'One mission, clearly told.' });
    expect(within(index).getByText(/Explore Coconut Earth Foundation's purpose/)).toBeDefined();
    const support = screen.getByRole('region', { name: 'Help test the idea.' });
    expect(screen.getByRole('main').lastElementChild).toBe(support);
    expect(support.previousElementSibling).toBe(index);

    const hrefs = within(index)
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'));
    expect(hrefs).toEqual([
      '/why-it-matters/',
      '/approach/',
      '/evidence/',
      '/progress/',
      '/videos/',
      '/clean-air/',
      '/clean-air-research/',
      '/impact/',
      '/meet-the-team/',
      '/support/',
      '/due-diligence/',
      '/downloads/',
    ]);
  });

  it('opens a section page from the mission index', () => {
    const router = renderRoute('/');

    const index = screen.getByRole('region', { name: 'One mission, clearly told.' });
    fireEvent.click(within(index).getByRole('link', { name: /Progress/ }));

    expect(router.state.location.pathname).toBe('/progress/');
    expect(screen.getByRole('heading', { level: 1, name: 'Progress' })).toBeDefined();
  });

  it('links the stats and testing promise to the detailed pages', () => {
    renderRoute('/');

    expect(screen.getByRole('link', { name: /Read why it matters/ }).getAttribute('href')).toBe(
      '/why-it-matters/',
    );
    expect(
      screen.getByRole('link', { name: /See what the evidence shows/ }).getAttribute('href'),
    ).toBe('/evidence/');
  });

  it('no longer shows the tabbed section on the home page', () => {
    renderRoute('/');

    expect(screen.queryByRole('tablist')).toBeNull();
  });
});
