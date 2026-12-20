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

const pages = [
  [
    '/why-it-matters',
    'Why it matters',
    'Charcoal demand is growing, and forests are paying for it.',
  ],
  [
    '/approach',
    'Our approach',
    'The proposed model has three stages, with expansion based on results.',
  ],
  ['/evidence', 'The evidence', 'What the research shows so far.'],
  ['/progress', 'Progress', 'Building in Thailand, preparing in California.'],
  ['/videos', 'Videos', 'See the process and the fuel in action.'],
  ['/clean-air', 'Clean air program', 'Recovering crop waste instead of burning it.'],
  ['/clean-air-research', 'Clean air science', 'How crop waste becomes charcoal.'],
  ['/impact', 'Impact', 'Results should be measurable and verifiable.'],
  ['/meet-the-team', 'Meet the team', 'The founders behind Coconut Earth Foundation.'],
  ['/support', 'Support', 'Funding priorities are tied to evidence.'],
  [
    '/due-diligence',
    'Due diligence',
    'Funding decisions should account for evidence, risks, and open questions.',
  ],
  ['/downloads', 'Downloads', 'Review the available materials.'],
] as const;

const allPages = [
  ...pages,
  ['/videos', 'Videos', 'See the process and the fuel in action.'],
] as const;

describe('SectionPage', () => {
  it.each(allPages)('renders %s as its own page', (path, label, contentHeading) => {
    renderRoute(path);

    expect(screen.getByRole('heading', { level: 1, name: label })).toBeDefined();
    expect(screen.getByRole('heading', { level: 2, name: contentHeading })).toBeDefined();
    expect(screen.queryByRole('tablist')).toBeNull();
  });

  it('does not show a section number above the page heading', () => {
    renderRoute('/impact');

    expect(screen.queryByText(/Section \d+ of \d+/)).toBeNull();
  });

  it('walks through every page using the next-section callouts', () => {
    const router = renderRoute('/why-it-matters');

    for (const [nextPath, nextLabel] of pages.slice(1).map(([path, label]) => [path, label])) {
      const callout = screen.getByRole('complementary', { name: 'Continue exploring' });
      // Real links, so search engines can follow them from page to page.
      fireEvent.click(within(callout).getByRole('link'));

      expect(router.state.location.pathname).toBe(nextPath);
      expect(screen.getByRole('heading', { level: 1, name: nextLabel })).toBeDefined();
    }

    expect(screen.queryByRole('complementary', { name: 'Continue exploring' })).toBeNull();
  });

  it('keeps the existing page content, such as the founder profiles', () => {
    renderRoute('/meet-the-team');

    expect(screen.getByRole('heading', { name: 'Captain Britt Reynolds' })).toBeDefined();
    expect(screen.getByRole('heading', { name: 'Skipper Eric James Leitzke' })).toBeDefined();
  });

  it('links to the due diligence page from the footer', () => {
    const router = renderRoute('/support');

    fireEvent.click(screen.getByRole('link', { name: /Read the safety and due diligence notes/ }));

    expect(router.state.location.pathname).toBe('/due-diligence');
  });

  it("links to the Foundation's Instagram profile from the footer", () => {
    renderRoute('/support');

    const instagram = within(screen.getByRole('contentinfo')).getByRole('link', {
      name: /Follow us on Instagram/,
    });
    expect(instagram.getAttribute('href')).toBe(
      'https://www.instagram.com/coconutearthfoundation/',
    );
    expect(instagram.getAttribute('target')).toBe('_blank');
    expect(instagram.getAttribute('rel')).toBe('me noreferrer');
  });

  it('ends the footer with the copyright and website credit', () => {
    renderRoute('/support');

    const credit = screen.getByRole('contentinfo').lastElementChild;
    expect(credit?.className).toBe('site-credit');
    expect(credit?.textContent).toBe(
      `© ${new Date().getFullYear()} Coconut Earth Foundation. Website by Chris Crellin.`,
    );
  });
});
