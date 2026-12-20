import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cleanup, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderRoute } from './renderRoute';

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('Why it matters page', () => {
  it('shows the scale of the problem with four facts', () => {
    renderRoute('/why-it-matters/');

    const facts = within(
      screen.getByRole('list', { name: 'The scale of the problem' }),
    ).getAllByRole('listitem');
    expect(facts).toHaveLength(4);
    expect(screen.getByText('54M tonnes')).toBeDefined();
    expect(screen.getByText('2.9M')).toBeDefined();
  });

  it('explains why production damages forests and where charcoal ends up', () => {
    renderRoute('/why-it-matters/');

    expect(
      screen.getByRole('heading', { name: 'Why charcoal production damages forests' }),
    ).toBeDefined();
    expect(screen.getByText('Little reason to replant')).toBeDefined();
    expect(screen.getByText(/over 70% of the charcoal sold in Germany is/)).toBeDefined();
    expect(screen.getByText(/EU Deforestation Regulation applies from 30/)).toBeDefined();
  });

  it('covers health effects and Thailand air quality', () => {
    renderRoute('/why-it-matters/');

    expect(screen.getByText(/about 2.9 million deaths in 2021/)).toBeDefined();
    expect(screen.getByText(/repeatedly banned outdoor burning/)).toBeDefined();
  });

  it('lists its sources, linking to the WHO fact sheet', () => {
    renderRoute('/why-it-matters/');

    const sources = screen.getByRole('region', { name: 'Sources' });
    const whoLink = within(sources).getByRole('link', { name: /World Health Organization/ });
    expect(whoLink.getAttribute('href')).toBe(
      'https://www.who.int/news-room/fact-sheets/detail/household-air-pollution-and-health',
    );
    expect(whoLink.getAttribute('rel')).toBe('noreferrer');
  });

  it('links on to the approach page', () => {
    renderRoute('/why-it-matters/');

    const callout = screen.getByRole('complementary', { name: 'Continue exploring' });
    expect(within(callout).getByText('Next: Our approach')).toBeDefined();
    expect(within(callout).getByRole('link').getAttribute('href')).toBe('/approach/');
  });
});

describe('The evidence page', () => {
  it('shows the SGS laboratory results with their caveat', () => {
    renderRoute('/evidence/');

    const table = screen.getByRole('table', { name: /SGS results/ });
    expect(within(table).getByText('33.05 MJ/kg (about 7,900 kcal/kg)')).toBeDefined();
    expect(within(table).getByText('83.12%')).toBeDefined();
    expect(screen.getByText(/not a test of the Foundation's own fuel/)).toBeDefined();
  });

  it('compares coconut-shell charcoal with wood charcoal', () => {
    renderRoute('/evidence/');

    const table = screen.getByRole('table', { name: /Typical charcoal analyses/ });
    expect(within(table).getByRole('rowheader', { name: 'Coconut shell' })).toBeDefined();
    expect(within(table).getByRole('rowheader', { name: 'Oak' })).toBeDefined();
    expect(screen.getByText(/comparable to good hardwood charcoal, which is why/)).toBeDefined();
  });

  it('no longer lists what has not been shown yet', () => {
    renderRoute('/evidence/');

    expect(screen.queryByRole('heading', { name: 'What has not been shown yet' })).toBeNull();
  });

  it('lists the planned independent tests', () => {
    renderRoute('/evidence/');

    const table = screen.getByRole('table', { name: 'Proposed test program' });
    expect(within(table).getAllByRole('row')).toHaveLength(9);
  });

  it('links on to the progress page', () => {
    renderRoute('/evidence/');

    const callout = screen.getByRole('complementary', { name: 'Continue exploring' });
    expect(within(callout).getByRole('link').getAttribute('href')).toBe('/progress/');
  });
});

describe('Videos page', () => {
  const videoBase = '/media/videos';

  it('plays all six videos, the two films first, from the public media folder rather than the bundle', () => {
    renderRoute('/videos/');

    const players = document.querySelectorAll('video');
    expect(Array.from(players).map((player) => player.getAttribute('src'))).toEqual([
      `${videoBase}/before_the_fire.mp4`,
      `${videoBase}/before_the_fire_ulingan.mp4`,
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
    renderRoute('/videos/');

    for (const title of [
      'Before the Fire',
      'Before the Fire: Ulingan, Manila',
      'Kiln',
      'Coconut-shell charcoal log, clip 1',
      'Coconut-shell charcoal log, clip 2',
      'Burning square briquette',
    ]) {
      expect(screen.getByRole('heading', { level: 4, name: title })).toBeDefined();
      expect(document.querySelector(`video[aria-label="${title}"]`)).not.toBeNull();
    }
  });

  it('groups the films separately from the project clips', () => {
    renderRoute('/videos/');

    const films = screen.getByRole('region', { name: 'The story behind charcoal' });
    const clips = screen.getByRole('region', { name: 'The kiln and the fuel' });
    expect(films.querySelectorAll('video')).toHaveLength(2);
    expect(clips.querySelectorAll('video')).toHaveLength(4);
    expect(
      within(clips).getByText(
        "These clips show the Foundation's own coconut-shell charcoal burning, not ordinary wood charcoal.",
      ),
    ).toBeDefined();
  });

  it('links on to the clean air program page', () => {
    renderRoute('/videos/');

    const callout = screen.getByRole('complementary', { name: 'Continue exploring' });
    expect(within(callout).getByRole('link').getAttribute('href')).toBe('/clean-air/');
  });
});

describe('Coconut focus', () => {
  it.each(['/', '/why-it-matters/', '/evidence/', '/approach/', '/impact/', '/support/'])(
    'does not promote other biomass fuels on %s',
    (path) => {
      renderRoute(path);

      expect(
        screen.queryByText(/coffee|rice straw|bamboo|sawdust|bagasse|corn stalks/i),
      ).toBeNull();
    },
  );
});

describe('Content wording', () => {
  it.each(['/why-it-matters/', '/evidence/'])(
    'refers to charcoal rather than barbecue charcoal on %s',
    (path) => {
      renderRoute(path);

      expect(screen.queryByText(/barbecue|bbq/i)).toBeNull();
    },
  );
});

describe('Content layout', () => {
  it('does not cap the width of body text on the content pages', () => {
    const css = readFileSync(resolve(__dirname, '../SiteLayout.css'), 'utf8');

    expect(css).not.toMatch(/max-width:\s*52rem/);
    expect(css).toMatch(/\.section-page-panel \.panel-lead\s*\{\s*max-width:\s*none;/);
  });
});

describe('Meet the team page', () => {
  it('leads with the founders rather than a collapsed section', () => {
    renderRoute('/meet-the-team/');

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'The founders behind Coconut Earth Foundation.',
      }),
    ).toBeDefined();
    expect(screen.getByRole('main').querySelector('details')).toBeNull();
    expect(screen.getByText(/majority of incoming support/).textContent).toMatch(
      /^The mission is currently self-funded/,
    );
  });

  it("gives Eric's profile an anchor, descriptive alt text and a cropped, named photo", () => {
    renderRoute('/meet-the-team/');

    const ericProfile = screen.getByRole('article', { name: 'Skipper Eric James Leitzke' });
    expect(ericProfile.id).toBe('eric-james-leitzke');

    const photo = within(ericProfile).getByRole('img');
    expect(photo.getAttribute('alt')).toBe(
      'Skipper Eric James Leitzke, co-founder of Coconut Earth Foundation, surfing a breaking wave',
    );
    expect(photo.getAttribute('src')).toMatch(/eric-james-leitzke-coconut-earth-foundation/);
    expect(photo.getAttribute('width')).toBe('620');
    expect(photo.getAttribute('height')).toBe('775');
  });

  it('shows Captain Britt Reynolds in a separate profile', () => {
    renderRoute('/meet-the-team/');

    const brittProfile = screen.getByRole('article', { name: 'Captain Britt Reynolds' });
    expect(brittProfile.id).toBe('captain-britt-reynolds');
    expect(within(brittProfile).getByRole('img').getAttribute('alt')).toMatch(
      /^Captain Britt Reynolds, co-founder of Coconut Earth Foundation/,
    );
  });

  it('lists Famela Ramos under board members, with her photo credited', () => {
    renderRoute('/meet-the-team/');

    const board = screen.getByRole('region', { name: 'Board members' });
    const famela = within(board).getByRole('article', { name: 'Famela Ramos' });
    expect(famela.id).toBe('famela-ramos');
    expect(within(famela).getByText('Board member')).toBeDefined();
    expect(within(famela).getByText(/founded the Right to Try Foundation in 2019/)).toBeDefined();
    expect(within(famela).getByRole('img').getAttribute('src')).toMatch(
      /famela-ramos-coconut-earth-foundation/,
    );
    expect(within(famela).getByText('Photo published by Ballotpedia')).toBeDefined();
  });

  it('lists Lindsey Kat Leitzke under board members as Head of Administration', () => {
    renderRoute('/meet-the-team/');

    const board = screen.getByRole('region', { name: 'Board members' });
    const lindsey = within(board).getByRole('article', { name: 'Lindsey Kat Leitzke' });
    expect(lindsey.id).toBe('lindsey-kat-leitzke');
    expect(within(lindsey).getByText('Board member · Head of Administration')).toBeDefined();
    expect(within(lindsey).getByText(/everything she touches grows/)).toBeDefined();
    const photo = within(lindsey).getByRole('img');
    expect(photo.getAttribute('src')).toMatch(/lindsey-kat-leitzke-coconut-earth-foundation/);
    expect(photo.getAttribute('width')).toBe('480');
    expect(photo.getAttribute('height')).toBe('660');
    expect(lindsey.querySelector('figcaption')).toBeNull();
  });

  it('lists Thomas E. Ichim under board members, with his photo credited', () => {
    renderRoute('/meet-the-team/');

    const board = screen.getByRole('region', { name: 'Board members' });
    const thomas = within(board).getByRole('article', { name: 'Thomas E. Ichim, Ph.D.' });
    expect(thomas.id).toBe('thomas-ichim');
    expect(within(thomas).getByText('Board member')).toBeDefined();
    expect(within(thomas).getByText(/chief scientific officer of Immorta Bio/)).toBeDefined();
    expect(within(thomas).getByText(/University of Waterloo/)).toBeDefined();
    expect(within(thomas).getByRole('img').getAttribute('src')).toMatch(
      /thomas-ichim-coconut-earth-foundation/,
    );
    expect(within(thomas).getByText('Photo published by Immorta Bio')).toBeDefined();
  });

  it('lists Chris Crellin as a contributor and technology advisor, without a photo credit', () => {
    renderRoute('/meet-the-team/');

    const contributorGroup = screen.getByRole('region', { name: 'Contributors' });
    const chris = within(contributorGroup).getByRole('article', { name: 'Chris Crellin' });
    expect(
      within(screen.getByRole('region', { name: 'Board members' })).queryByText('Chris Crellin'),
    ).toBeNull();
    expect(chris.id).toBe('chris-crellin');
    expect(within(chris).getByRole('img').getAttribute('src')).toMatch(
      /chris-crellin-coconut-earth-foundation/,
    );
    expect(chris.querySelector('figcaption')).toBeNull();
    expect(within(chris).getByText('Technology & Data Advisor')).toBeDefined();
    expect(
      within(chris).getByText(/^Chris Crellin is a Principal Enterprise Architect/),
    ).toBeDefined();
    expect(within(chris).getByText(/brings a data-driven approach to technology/)).toBeDefined();
  });

  it('keeps board members and contributors out of the founders list', () => {
    renderRoute('/meet-the-team/');

    const founderGrid = screen.getByRole('main').querySelector('.founder-grid') as HTMLElement;
    expect(within(founderGrid).queryByText('Famela Ramos')).toBeNull();
    expect(within(founderGrid).queryByText('Chris Crellin')).toBeNull();
    expect(within(founderGrid).queryByText('Lindsey Kat Leitzke')).toBeNull();
    expect(within(founderGrid).queryByText('Thomas E. Ichim, Ph.D.')).toBeNull();
  });
});

describe('Our approach page', () => {
  it('shows the factory concept image with its illustrative status', () => {
    renderRoute('/approach/');

    expect(
      screen.getByRole('img', { name: /Illustrative layout of a small coconut-shell charcoal/ }),
    ).toBeDefined();
    expect(screen.getByText(/not a photograph of an operating facility/)).toBeDefined();
    expect(screen.getByText(/prioritize fallen or discarded coconuts/)).toBeDefined();
  });
});

describe('Progress page', () => {
  it('reports the factory as under construction and the California site as purchased', () => {
    renderRoute('/progress/');

    const factory = screen
      .getByRole('heading', { name: 'Thailand eco-factory' })
      .closest('article');
    expect(within(factory as HTMLElement).getByText('Under construction')).toBeDefined();
    const gas = screen
      .getByRole('heading', { name: 'Gas handling and recovery' })
      .closest('article');
    expect(within(gas as HTMLElement).getByText('Being built')).toBeDefined();
    expect(screen.getByRole('region', { name: 'California headquarters' })).toBeDefined();
    expect(screen.getByText(/seven acres in El Cajon, California\.$/)).toBeDefined();
    expect(screen.queryByText(/require confirmation|reported to be underway|differ/)).toBeNull();
  });
});

describe('Clean air program page', () => {
  it('presents the program as a preliminary proposal for the Thai government', () => {
    renderRoute('/clean-air/');

    expect(screen.getByText(/preliminary proposal for discussion with the Thai/)).toBeDefined();
    expect(screen.getByRole('heading', { name: 'The problem' })).toBeDefined();
  });

  it('explains which parts of the sugarcane plant can be used', () => {
    renderRoute('/clean-air/');

    const parts = screen.getByText('Which parts of the sugarcane plant can be used');
    expect(parts.closest('details')?.open).toBe(true);
    expect(screen.getByText(/The fibre left after the juice is pressed out/)).toBeDefined();
  });

  it('shows the phases, candidate regions and government partners', () => {
    renderRoute('/clean-air/');

    const phases = screen
      .getByRole('heading', { name: 'How the program would grow' })
      .closest('section') as HTMLElement;
    expect(within(phases).getAllByRole('article')).toHaveLength(4);
    expect(
      within(screen.getByRole('list', { name: 'Candidate regions' })).getAllByRole('listitem'),
    ).toHaveLength(6);
    const partners = screen.getByRole('table', { name: 'Potential government partners' });
    expect(within(partners).getByText('Pollution Control Department (PCD)')).toBeDefined();
  });

  it('closes with the research priorities and long-term vision', () => {
    renderRoute('/clean-air/');

    const priorities = screen
      .getByRole('heading', { name: 'Next research priorities' })
      .closest('section') as HTMLElement;
    expect(within(priorities).getAllByRole('listitem')).toHaveLength(6);
    expect(screen.getByText(/Stop cutting trees for charcoal/)).toBeDefined();
  });

  it('sits between the videos page and the science page', () => {
    renderRoute('/videos/');
    let callout = screen.getByRole('complementary', { name: 'Continue exploring' });
    expect(within(callout).getByRole('link').getAttribute('href')).toBe('/clean-air/');
    cleanup();

    renderRoute('/clean-air/');
    callout = screen.getByRole('complementary', { name: 'Continue exploring' });
    expect(within(callout).getByRole('link').getAttribute('href')).toBe('/clean-air-research/');
  });
});

describe('Clean air science page', () => {
  it('charts crop-residue charcoal against the coconut-shell reference sample', () => {
    renderRoute('/clean-air-research/');

    const chart = screen.getByRole('figure', { name: /Reported heating values/ });
    expect(within(chart).getByText('27.9 MJ/kg · 6,668 kcal/kg')).toBeDefined();
    expect(within(chart).getByText(/not a side-by-side test/)).toBeDefined();
    expect(screen.getByRole('table', { name: 'Indicative charcoal quality' })).toBeDefined();
  });

  it('describes the four studies, noting that Study B measured fast-pyrolysis char', () => {
    renderRoute('/clean-air-research/');

    for (const study of [
      'Study A results',
      'Study B char heating values',
      'Study C raw residue',
      'Study D results',
    ]) {
      expect(screen.getByRole('table', { name: study })).toBeDefined();
    }
    expect(screen.getByText(/left over from fast pyrolysis/)).toBeDefined();
  });

  it('shows the process flow, temperature profile and energy loop diagrams', () => {
    renderRoute('/clean-air-research/');

    const flow = screen.getByRole('figure', { name: 'How a plant would work' });
    expect(within(flow).getByRole('list', { name: 'Production steps' }).children).toHaveLength(7);
    expect(screen.getByRole('figure', { name: 'Carbonization temperature profile' })).toBeDefined();
    expect(
      screen.getByRole('figure', { name: 'Proposed closed-loop energy system' }),
    ).toBeDefined();
  });

  it('covers emissions control, performance targets and by-products', () => {
    renderRoute('/clean-air-research/');

    expect(
      within(screen.getByRole('table', { name: 'Pollutants to monitor' })).getAllByRole('row'),
    ).toHaveLength(10);
    expect(screen.getByRole('table', { name: 'Emissions-control design' })).toBeDefined();
    expect(
      screen.getByRole('table', { name: 'Preliminary targets for sugarcane charcoal' }),
    ).toBeDefined();
    expect(screen.getByRole('table', { name: 'By-products and how they are used' })).toBeDefined();
  });

  it('lists the pilot samples, trial temperatures and laboratory tests', () => {
    renderRoute('/clean-air-research/');

    expect(
      within(screen.getByRole('table', { name: 'Samples to test' })).getAllByRole('row'),
    ).toHaveLength(9);
    expect(
      within(screen.getByRole('list', { name: 'Trial temperatures' })).getAllByRole('listitem'),
    ).toHaveLength(7);
    expect(
      within(screen.getByRole('table', { name: 'Laboratory tests' })).getAllByRole('row'),
    ).toHaveLength(12);
  });

  it('links every source and continues to the impact page', () => {
    renderRoute('/clean-air-research/');

    const sources = screen.getByRole('region', { name: 'Sources' });
    const links = within(sources).getAllByRole('link');
    expect(links).toHaveLength(9);
    links.forEach((link) => expect(link.getAttribute('href')).toMatch(/^https:\/\//));
    const callout = screen.getByRole('complementary', { name: 'Continue exploring' });
    expect(within(callout).getByRole('link').getAttribute('href')).toBe('/impact/');
  });
});

describe('Due diligence page', () => {
  it('shows health and donation caveats with source links', () => {
    renderRoute('/due-diligence/');

    expect(screen.getByText(/not evidence of Coconut Earth Foundation outcomes/)).toBeDefined();
    expect(
      screen
        .getByRole('link', { name: /World Health Organization: Household air pollution/ })
        .getAttribute('href'),
    ).toBe('https://www.who.int/news-room/fact-sheets/detail/household-air-pollution-and-health');
    expect(screen.queryByText(/Tax-exempt status/)).toBeNull();
    expect(screen.queryByText(/Comparative benefits require testing/)).toBeNull();
  });

  it('links to the funding priorities', () => {
    renderRoute('/due-diligence/');

    expect(
      screen.getByRole('link', { name: 'Review funding priorities' }).getAttribute('href'),
    ).toBe('/support/');
  });
});

describe('Downloads page', () => {
  it('serves the one-pager and full slide deck from the site', () => {
    renderRoute('/downloads/');

    const onePagerLink = screen.getByRole('link', { name: 'Download One-pager PDF' });
    const slideDeckLink = screen.getByRole('link', { name: 'Download Full slide deck PDF' });

    expect(onePagerLink.getAttribute('download')).toBe('coconut-earth-foundation-one-pager.pdf');
    expect(onePagerLink.getAttribute('href')).toBe('/docs/pdf/CEF_Donor_One_Page_Key_Points.pdf');
    expect(slideDeckLink.getAttribute('download')).toBe(
      'coconut-earth-foundation-full-slide-deck.pdf',
    );
    expect(slideDeckLink.getAttribute('href')).toBe('/docs/pdf/CEF_Donor_Full_Presentation.pdf');
  });
});

describe('Expandable sections', () => {
  it.each(['/clean-air/', '/clean-air-research/'])('are open by default on %s', (path) => {
    renderRoute(path);

    const disclosures = screen.getByRole('main').querySelectorAll('details');
    expect(disclosures.length).toBeGreaterThan(0);
    disclosures.forEach((disclosure) => expect(disclosure.open).toBe(true));
  });
});

describe('Titled content sections', () => {
  it.each([
    ['/approach/', ['Community collection pilot', 'Factory production concept', 'When to expand']],
    ['/progress/', ['California headquarters']],
    [
      '/impact/',
      ['Independent evidence and reporting plan', 'Restoration and research safeguards'],
    ],
    [
      '/support/',
      [
        'Proposed initial funding stage',
        'Later activities and separate campaigns',
        'Governance and supporter reporting',
      ],
    ],
    [
      '/due-diligence/',
      ['Charcoal, indoor air, and health claims', 'Public-health context', 'Sources'],
    ],
  ])('are always visible and named by their heading on %s', (path, titles) => {
    renderRoute(path);

    expect(screen.getByRole('main').querySelector('details')).toBeNull();
    titles.forEach((title) => {
      const section = screen.getByRole('region', { name: title });
      expect(within(section).getByRole('heading', { level: 3, name: title })).toBeDefined();
    });
  });
});
