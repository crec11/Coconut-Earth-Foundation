import { statSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanup, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { renderRoute } from './renderRoute';

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it('shows the real size of each PDF', () => {
  renderRoute('/downloads/');
  const links = screen.getAllByRole('link', { name: /^Download .+ PDF/ });

  expect(links).toHaveLength(2);
  for (const link of links) {
    const { size } = statSync(resolve(process.cwd(), `.${link.getAttribute('href')}`));
    expect(link.closest('article')?.textContent).toContain(`${(size / 1e6).toFixed(1)} MB`);
  }
});
