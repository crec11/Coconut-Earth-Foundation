import { cleanup, render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, describe, expect, it } from 'vitest';
import { appRoutes } from '../routes';

afterEach(cleanup);

function renderAt(path: string) {
  const router = createMemoryRouter(appRoutes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
  return router;
}

describe('appRoutes', () => {
  it('renders the current site at the root path', () => {
    renderAt('/');

    expect(
      screen.getByRole('heading', { level: 1, name: /Protect forests\. ?Share what works\./ }),
    ).toBeDefined();
  });

  it('renders the dev page at /dev', () => {
    renderAt('/dev');

    expect(
      screen.getByRole('heading', { level: 1, name: /Most charcoal starts as a tree\./ }),
    ).toBeDefined();
  });

  it('redirects unknown paths to the root', () => {
    const router = renderAt('/does-not-exist');

    expect(router.state.location.pathname).toBe('/');
    expect(screen.getByRole('heading', { level: 1, name: /Protect forests\./ })).toBeDefined();
  });

  it('links the header brand back to the root page', () => {
    renderAt('/dev');

    expect(
      screen.getByRole('link', { name: 'Coconut Earth Foundation home' }).getAttribute('href'),
    ).toBe('/');
  });
});
