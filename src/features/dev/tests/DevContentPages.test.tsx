import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanup, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderDevRoute } from './renderDevRoute';

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('Why it matters page', () => {
  it('shows the scale of the problem with four facts', () => {
    renderDevRoute('/dev/why-it-matters');

    const facts = within(
      screen.getByRole('list', { name: 'The scale of the problem' }),
    ).getAllByRole('listitem');
    expect(facts).toHaveLength(4);
    expect(screen.getByText('54M tonnes')).toBeDefined();
    expect(screen.getByText('2.9M')).toBeDefined();
  });

  it('explains why production damages forests and where charcoal ends up', () => {
    renderDevRoute('/dev/why-it-matters');

    expect(
      screen.getByRole('heading', { name: 'Why charcoal production damages forests' }),
    ).toBeDefined();
    expect(screen.getByText('Little reason to replant')).toBeDefined();
    expect(screen.getByText(/over 70% of the charcoal sold in Germany is/)).toBeDefined();
    expect(screen.getByText(/EU Deforestation Regulation applies from 30/)).toBeDefined();
  });

  it('covers health effects and Thailand air quality', () => {
    renderDevRoute('/dev/why-it-matters');

    expect(screen.getByText(/about 2.9 million deaths in 2021/)).toBeDefined();
    expect(screen.getByText(/repeatedly banned outdoor burning/)).toBeDefined();
  });

  it('lists its sources, linking to the WHO fact sheet', () => {
    renderDevRoute('/dev/why-it-matters');

    const sources = screen.getByRole('region', { name: 'Sources' });
    const whoLink = within(sources).getByRole('link', { name: /World Health Organization/ });
    expect(whoLink.getAttribute('href')).toBe(
      'https://www.who.int/news-room/fact-sheets/detail/household-air-pollution-and-health',
    );
    expect(whoLink.getAttribute('rel')).toBe('noreferrer');
  });

  it('links on to the evidence page', () => {
    renderDevRoute('/dev/why-it-matters');

    const callout = screen.getByRole('complementary', { name: 'Continue exploring' });
    expect(within(callout).getByText('Next: The evidence')).toBeDefined();
    expect(within(callout).getByRole('link').getAttribute('href')).toBe('/dev/evidence');
  });
});

describe('The evidence page', () => {
  it('shows the SGS laboratory results with their caveat', () => {
    renderDevRoute('/dev/evidence');

    const table = screen.getByRole('table', { name: /SGS results/ });
    expect(within(table).getByText('33.05 MJ/kg (about 7,900 kcal/kg)')).toBeDefined();
    expect(within(table).getByText('83.12%')).toBeDefined();
    expect(screen.getByText(/not a test of the Foundation's own fuel/)).toBeDefined();
  });

  it('compares coconut-shell charcoal with wood charcoal', () => {
    renderDevRoute('/dev/evidence');

    const table = screen.getByRole('table', { name: /Typical charcoal analyses/ });
    expect(within(table).getByRole('rowheader', { name: 'Coconut shell' })).toBeDefined();
    expect(within(table).getByRole('rowheader', { name: 'Oak' })).toBeDefined();
    expect(screen.getByText(/It is not automatically better/)).toBeDefined();
  });

  it('states what has not been shown yet', () => {
    renderDevRoute('/dev/evidence');

    const heading = screen.getByRole('heading', { name: 'What has not been shown yet' });
    const block = heading.closest('section') as HTMLElement;
    expect(within(block).getAllByRole('listitem')).toHaveLength(3);
    expect(within(block).getByText(/not yet been independently tested/)).toBeDefined();
  });

  it('lists the planned independent tests', () => {
    renderDevRoute('/dev/evidence');

    const table = screen.getByRole('table', { name: 'Proposed test program' });
    expect(within(table).getAllByRole('row')).toHaveLength(9);
  });

  it('links on to the meet the team page', () => {
    renderDevRoute('/dev/evidence');

    const callout = screen.getByRole('complementary', { name: 'Continue exploring' });
    expect(within(callout).getByRole('link').getAttribute('href')).toBe('/dev/meet-the-team');
  });
});

describe('Videos page', () => {
  const videoBase = 'https://coconutearth.foundation/src/assets';

  it('plays all four videos from the GitHub repository rather than the bundle', () => {
    renderDevRoute('/dev/videos');

    const players = document.querySelectorAll('video');
    expect(Array.from(players).map((player) => player.getAttribute('src'))).toEqual([
      `${videoBase}/kiln.mp4`,
      `${videoBase}/burning_log_1.mp4`,
      `${videoBase}/burning_log_2.mp4`,
      `${videoBase}/burning_square.mp4`,
    ]);
    players.forEach((player) => {
      expect(player.hasAttribute('controls')).toBe(true);
      expect(player.getAttribute('preload')).toBe('metadata');
    });
  });

  it('gives each video an accessible name and a visible title', () => {
    renderDevRoute('/dev/videos');

    for (const title of [
      'Kiln',
      'Burning log, clip 1',
      'Burning log, clip 2',
      'Burning square briquette',
    ]) {
      expect(screen.getByRole('heading', { level: 3, name: title })).toBeDefined();
      expect(document.querySelector(`video[aria-label="${title}"]`)).not.toBeNull();
    }
  });

  it('is the last page, so it has no next-page callout', () => {
    renderDevRoute('/dev/videos');

    expect(screen.queryByRole('complementary', { name: 'Continue exploring' })).toBeNull();
  });
});

describe('Dev content wording', () => {
  it.each(['/dev/why-it-matters', '/dev/evidence'])(
    'refers to charcoal rather than barbecue charcoal on %s',
    (path) => {
      renderDevRoute(path);

      expect(screen.queryByText(/barbecue|bbq/i)).toBeNull();
    },
  );
});

describe('Dev content layout', () => {
  it('does not cap the width of body text on the content pages', () => {
    const css = readFileSync(resolve(__dirname, '../DevLayout.css'), 'utf8');

    expect(css).not.toMatch(/max-width:\s*52rem/);
    expect(css).toMatch(/\.section-page-panel \.panel-lead\s*\{\s*max-width:\s*none;/);
  });
});
