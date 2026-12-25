import { cleanup, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { sitePages } from '../../../app/seo';
import { renderRoute } from '../../site/tests/renderRoute';

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it('shows the shared components in development without being a published page', async () => {
  renderRoute('/style-showcase/');

  expect(await screen.findByRole('heading', { level: 1, name: 'Style showcase' })).toBeDefined();
  expect(screen.getAllByRole('link', { name: 'Primary action' })[0].className).toBe(
    'button button-primary',
  );
  expect(sitePages.some((page) => page.path.includes('showcase'))).toBe(false);
  expect(screen.queryByRole('link', { name: 'Style showcase' })).toBeNull();
});
