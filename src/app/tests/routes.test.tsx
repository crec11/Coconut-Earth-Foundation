import { cleanup, render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { appRoutes } from '../routes';

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function renderAt(path: string) {
  const router = createMemoryRouter(appRoutes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
  return router;
}

describe('appRoutes', () => {
  it('renders the current tabbed site at the root path', () => {
    renderAt('/');

    expect(
      screen.getByRole('heading', { level: 1, name: /Protect forests\. ?Share what works\./ }),
    ).toBeDefined();
    expect(screen.getByRole('tablist')).toBeDefined();
    expect(
      screen.getByRole('link', { name: 'Coconut Earth Foundation home' }).getAttribute('href'),
    ).toBe('/');
  });

  it('renders the dev home page at /dev', () => {
    renderAt('/dev');

    expect(
      screen.getByRole('heading', { level: 1, name: /Most charcoal starts as a tree\./ }),
    ).toBeDefined();
  });

  it.each([
    ['/dev/why-it-matters', 'Why it matters'],
    ['/dev/evidence', 'The evidence'],
    ['/dev/meet-the-team', 'Meet the team'],
    ['/dev/approach', 'Our approach'],
    ['/dev/progress', 'Progress'],
    ['/dev/impact', 'Impact'],
    ['/dev/support', 'Support'],
    ['/dev/due-diligence', 'Due diligence'],
    ['/dev/downloads', 'Downloads'],
    ['/dev/videos', 'Videos'],
  ])('renders the %s section page', (path, label) => {
    renderAt(path);

    expect(screen.getByRole('heading', { level: 1, name: label })).toBeDefined();
  });

  it.each(['/does-not-exist', '/dev/not-a-page'])(
    'shows the not-found page at %s without redirecting',
    (path) => {
      const router = renderAt(path);

      expect(router.state.location.pathname).toBe(path);
      expect(
        screen.getByRole('heading', { level: 1, name: "We couldn't find that page." }),
      ).toBeDefined();
      expect(screen.getByRole('link', { name: 'Go to the home page' }).getAttribute('href')).toBe(
        '/',
      );
    },
  );
});
