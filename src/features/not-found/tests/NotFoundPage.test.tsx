import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it } from 'vitest';
import { NotFoundPage } from '../NotFoundPage';

afterEach(cleanup);

describe('NotFoundPage', () => {
  it('explains the page is missing and links home', () => {
    render(<NotFoundPage />, { wrapper: MemoryRouter });

    expect(
      screen.getByRole('heading', { level: 1, name: "We couldn't find that page." }),
    ).toBeDefined();
    expect(screen.getByRole('link', { name: 'Go to the home page' }).getAttribute('href')).toBe(
      '/',
    );
    expect(
      screen.getByRole('link', { name: 'Coconut Earth Foundation home' }).getAttribute('href'),
    ).toBe('/');
  });
});
