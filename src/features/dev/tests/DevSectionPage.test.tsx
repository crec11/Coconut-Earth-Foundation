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

const pages = [
  [
    '/dev/why-it-matters',
    'Why it matters',
    'Charcoal demand is growing, and forests are paying for it.',
  ],
  ['/dev/evidence', 'The evidence', 'What the research shows, and what still needs proving.'],
  ['/dev/overview', 'Overview', 'A model designed for careful evaluation and local adaptation.'],
  [
    '/dev/approach',
    'Our approach',
    'The proposed model has three stages, with expansion based on results.',
  ],
  [
    '/dev/progress',
    'Progress',
    'The program includes reported activity and proposals that have not yet begun.',
  ],
  ['/dev/impact', 'Impact', 'Results should be measurable and verifiable.'],
  ['/dev/support', 'Support', 'Funding priorities are tied to evidence.'],
  [
    '/dev/due-diligence',
    'Due diligence',
    'Funding decisions should account for evidence, risks, and open questions.',
  ],
  ['/dev/downloads', 'Downloads', 'Review the available materials.'],
] as const;

const allPages = [
  ...pages,
  ['/dev/videos', 'Videos', 'See the process and the fuel in action.'],
] as const;

describe('DevSectionPage', () => {
  it.each(allPages)('renders %s as its own page', (path, label, contentHeading) => {
    renderDevRoute(path);

    expect(screen.getByRole('heading', { level: 1, name: label })).toBeDefined();
    expect(screen.getByRole('heading', { level: 2, name: contentHeading })).toBeDefined();
    expect(screen.queryByRole('tablist')).toBeNull();
  });

  it('does not show a section number above the page heading', () => {
    renderDevRoute('/dev/impact');

    expect(screen.queryByText(/Section \d+ of \d+/)).toBeNull();
  });

  it('walks through every page using the next-section callouts', () => {
    const router = renderDevRoute('/dev/why-it-matters');

    for (const [nextPath, nextLabel] of pages.slice(1).map(([path, label]) => [path, label])) {
      const callout = screen.getByRole('complementary', { name: 'Continue exploring' });
      const nextControl =
        within(callout).queryByRole('link') ?? within(callout).getByRole('button');
      fireEvent.click(nextControl);

      expect(router.state.location.pathname).toBe(nextPath);
      expect(screen.getByRole('heading', { level: 1, name: nextLabel })).toBeDefined();
    }

    expect(screen.queryByRole('complementary', { name: 'Continue exploring' })).toBeNull();
  });

  it('keeps the existing page content, such as the founder profiles', () => {
    renderDevRoute('/dev/overview');

    expect(screen.getByRole('heading', { name: 'Captain Britt Reynolds' })).toBeDefined();
    expect(screen.getByRole('heading', { name: 'Skipper Eric James Leitzke' })).toBeDefined();
  });

  it('opens the due diligence page from the footer', () => {
    const router = renderDevRoute('/dev/support');

    fireEvent.click(
      screen.getByRole('button', { name: /Read the safety and due diligence notes/ }),
    );

    expect(router.state.location.pathname).toBe('/dev/due-diligence');
    expect(screen.getByRole('contentinfo').lastElementChild?.textContent).toBe(
      'Website created by Chris Crellin.',
    );
  });
});
