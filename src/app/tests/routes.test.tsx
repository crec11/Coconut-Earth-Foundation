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
  it('renders the site home page at the root path', () => {
    renderAt('/');

    expect(
      screen.getByRole('heading', { level: 1, name: /Most charcoal starts as a tree\./ }),
    ).toBeDefined();
    expect(screen.queryByRole('tablist')).toBeNull();
  });

  it.each([
    ['/why-it-matters/', 'Why it matters'],
    ['/evidence/', 'The evidence'],
    ['/meet-the-team/', 'Meet the team'],
    ['/approach/', 'Our approach'],
    ['/progress/', 'Progress'],
    ['/clean-air/', 'Clean air program'],
    ['/clean-air-research/', 'Clean air science'],
    ['/impact/', 'Impact'],
    ['/support/', 'Support'],
    ['/due-diligence/', 'Due diligence'],
    ['/downloads/', 'Downloads'],
    ['/videos/', 'Videos'],
  ])('renders the %s page', (path, label) => {
    renderAt(path);

    expect(screen.getByRole('heading', { level: 1, name: label })).toBeDefined();
  });

  it.each(['/does-not-exist', '/dev/evidence'])(
    'shows the not-found page at %s inside the site layout',
    (path) => {
      const router = renderAt(path);

      expect(router.state.location.pathname).toBe(path);
      expect(
        screen.getByRole('heading', { level: 1, name: "We couldn't find that page." }),
      ).toBeDefined();
      expect(screen.getByRole('navigation', { name: 'Main' })).toBeDefined();
      expect(screen.getByRole('contentinfo')).toBeDefined();
    },
  );
});
