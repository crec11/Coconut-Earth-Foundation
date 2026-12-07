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

describe('DevHomePage', () => {
  it('leads with the tree-to-coconut-shell hook', () => {
    renderDevRoute('/dev');

    const heroHeading = screen.getByRole('heading', {
      level: 1,
      name: /Most charcoal starts as a tree\. ?It should start with a coconut shell\./,
    });
    expect(heroHeading.querySelector('br')).not.toBeNull();
    expect(screen.getByText(/testing the results in the open/)).toBeDefined();
    expect(screen.getByText(/Founded by Captain Britt Reynolds/)).toBeDefined();
  });

  it('refers to charcoal rather than barbecue charcoal', () => {
    renderDevRoute('/dev');

    expect(screen.queryByText(/barbecue|bbq/i)).toBeNull();
  });

  it('links the hero actions to the approach and support pages', () => {
    renderDevRoute('/dev');

    expect(screen.getByRole('link', { name: /See the plan/ }).getAttribute('href')).toBe(
      '/dev/approach',
    );
    expect(screen.getByRole('link', { name: 'Ways to support' }).getAttribute('href')).toBe(
      '/dev/support',
    );
  });

  it('shows four sourced statistics explaining why the mission matters', () => {
    renderDevRoute('/dev');

    const statsSection = screen.getByRole('region', {
      name: 'Charcoal is costing the world its forests.',
    });
    const stats = within(statsSection).getAllByRole('listitem');

    expect(stats).toHaveLength(4);
    stats.forEach((stat) => expect(within(stat).getByText(/^Source:/)).toBeDefined());
    expect(within(statsSection).getByText('54M tonnes')).toBeDefined();
  });

  it('compares current charcoal practice with the proposed model', () => {
    renderDevRoute('/dev');

    const comparison = screen.getByRole('region', {
      name: 'From felled trees to recovered shells.',
    });
    const proposed = within(comparison).getByRole('heading', {
      name: 'The model we are building',
    });

    expect(within(proposed.closest('article') as HTMLElement).getByText('Proposed')).toBeDefined();
    expect(within(comparison).getByText(/subject to testing/)).toBeDefined();
  });

  it('commits to independent testing and lists what will be measured', () => {
    renderDevRoute('/dev');

    const promise = screen.getByRole('region', {
      name: 'We would rather prove it than claim it.',
    });

    expect(within(promise).getByText(/whether or not they are favourable/)).toBeDefined();
    expect(within(promise).getAllByRole('listitem')).toHaveLength(6);
  });

  it('closes with the mission text and a link to every section page in order', () => {
    renderDevRoute('/dev');

    const index = screen.getByRole('region', { name: 'One mission, clearly told.' });
    expect(within(index).getByText(/Explore Coconut Earth Foundation's purpose/)).toBeDefined();
    expect(screen.getByRole('main').lastElementChild).toBe(index);

    const hrefs = within(index)
      .getAllByRole('link')
      .map((link) => link.getAttribute('href'));
    expect(hrefs).toEqual([
      '/dev/why-it-matters',
      '/dev/evidence',
      '/dev/meet-the-team',
      '/dev/approach',
      '/dev/progress',
      '/dev/impact',
      '/dev/support',
      '/dev/due-diligence',
      '/dev/downloads',
      '/dev/videos',
    ]);
  });

  it('opens a section page from the mission index', () => {
    const router = renderDevRoute('/dev');

    const index = screen.getByRole('region', { name: 'One mission, clearly told.' });
    fireEvent.click(within(index).getByRole('link', { name: /Progress/ }));

    expect(router.state.location.pathname).toBe('/dev/progress');
    expect(screen.getByRole('heading', { level: 1, name: 'Progress' })).toBeDefined();
  });

  it('links the stats and testing promise to the detailed pages', () => {
    renderDevRoute('/dev');

    expect(screen.getByRole('link', { name: /Read why it matters/ }).getAttribute('href')).toBe(
      '/dev/why-it-matters',
    );
    expect(
      screen.getByRole('link', { name: /See what the evidence shows/ }).getAttribute('href'),
    ).toBe('/dev/evidence');
  });

  it('no longer shows the tabbed section on the home page', () => {
    renderDevRoute('/dev');

    expect(screen.queryByRole('tablist')).toBeNull();
  });
});
