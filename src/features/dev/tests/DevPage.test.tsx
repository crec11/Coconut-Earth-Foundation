import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DevPage } from '../DevPage';

afterEach(cleanup);

function renderDevPage() {
  return render(<DevPage />, { wrapper: MemoryRouter });
}

describe('DevPage', () => {
  it('leads with the tree-to-coconut-shell hook', () => {
    renderDevPage();

    const heroHeading = screen.getByRole('heading', {
      level: 1,
      name: /Most charcoal starts as a tree\. ?It could start with a coconut shell\./,
    });
    expect(heroHeading.querySelector('br')).not.toBeNull();
    expect(screen.getByText(/testing the results in the open/)).toBeDefined();
    expect(screen.getByText(/Founded by Captain Britt Reynolds/)).toBeDefined();
  });

  it('refers to charcoal rather than barbecue charcoal', () => {
    renderDevPage();

    expect(screen.queryByText(/barbecue|bbq/i)).toBeNull();
  });

  it('shows four sourced statistics explaining why the mission matters', () => {
    renderDevPage();

    const statsSection = screen.getByRole('region', {
      name: 'Charcoal is costing the world its forests.',
    });
    const stats = within(statsSection).getAllByRole('listitem');

    expect(stats).toHaveLength(4);
    stats.forEach((stat) => expect(within(stat).getByText(/^Source:/)).toBeDefined());
    expect(within(statsSection).getByText('51.2M tonnes')).toBeDefined();
    expect(within(statsSection).getByText('Source: WWF Germany, 2018')).toBeDefined();
  });

  it('compares current charcoal practice with the proposed model', () => {
    renderDevPage();

    const comparison = screen.getByRole('region', {
      name: 'From felled trees to recovered shells.',
    });
    const today = within(comparison).getByRole('heading', { name: 'Common practice today' });
    const proposed = within(comparison).getByRole('heading', {
      name: 'The model we are building',
    });

    expect(today.closest('article')?.querySelectorAll('li')).toHaveLength(3);
    expect(within(proposed.closest('article') as HTMLElement).getByText('Proposed')).toBeDefined();
    expect(within(comparison).getByText(/subject to testing/)).toBeDefined();
  });

  it('commits to independent testing and lists what will be measured', () => {
    renderDevPage();

    const promise = screen.getByRole('region', {
      name: 'We would rather prove it than claim it.',
    });

    expect(within(promise).getByText(/whether or not they are favourable/)).toBeDefined();
    expect(within(promise).getAllByRole('listitem')).toHaveLength(6);
    expect(within(promise).getByText('Fine particles (PM2.5)')).toBeDefined();
  });

  it('opens the matching tab and scrolls to it from the hero buttons', () => {
    renderDevPage();

    const headingContainer = screen.getByRole('heading', {
      name: 'One mission, clearly told.',
    }).parentElement as HTMLElement;
    const scrollIntoView = vi.fn();
    Object.defineProperty(headingContainer, 'scrollIntoView', {
      configurable: true,
      value: scrollIntoView,
    });

    fireEvent.click(screen.getByRole('button', { name: /See the plan/ }));
    expect(screen.getByRole('tab', { name: 'Our approach' }).getAttribute('aria-selected')).toBe(
      'true',
    );

    fireEvent.click(screen.getByRole('button', { name: 'Ways to support' }));
    expect(screen.getByRole('tab', { name: 'Support' }).getAttribute('aria-selected')).toBe('true');
    expect(scrollIntoView).toHaveBeenCalledTimes(2);
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
  });

  it('keeps the existing mission tabs and footer from the current site', () => {
    renderDevPage();

    expect(screen.getByRole('tab', { name: 'Overview' }).getAttribute('aria-selected')).toBe(
      'true',
    );
    expect(screen.getAllByRole('tab')).toHaveLength(7);

    fireEvent.click(
      screen.getByRole('button', { name: /Read the safety and due diligence notes/ }),
    );
    expect(screen.getByRole('tab', { name: 'Due diligence' }).getAttribute('aria-selected')).toBe(
      'true',
    );
    expect(screen.getByRole('contentinfo').lastElementChild?.textContent).toBe(
      'Website created by Chris Crellin.',
    );
  });
});
