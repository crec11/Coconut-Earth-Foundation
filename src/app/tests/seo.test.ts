import { describe, expect, it } from 'vitest';
import buildOutputs from '../../../scripts/build-outputs.json';
import { founders } from '../../features/site/founders';
import { sections } from '../../features/site/sectionList';
import {
  buildHeadTags,
  buildRobotsTxt,
  buildSitemap,
  buildStructuredData,
  canonicalUrl,
  findSitePage,
  notFoundPage,
  sitePages,
} from '../seo';

const homePage = sitePages[0];
const teamPage = findSitePage('/meet-the-team');
const ericId = 'https://coconutearth.foundation/meet-the-team/#eric-james-leitzke';

describe('sitePages', () => {
  it('lists the home page and every section page once, at root paths', () => {
    expect(sitePages.map((page) => page.path)).toEqual([
      '/',
      ...sections.map((section) => `/${section.id}/`),
    ]);
    expect(new Set(sitePages.map((page) => page.outputFile)).size).toBe(sitePages.length);
    expect(teamPage.outputFile).toBe('meet-the-team/index.html');
  });

  it('makes every page indexable', () => {
    expect(sitePages.every((page) => page.indexable)).toBe(true);
  });

  it('gives every page a unique title and a description', () => {
    expect(new Set(sitePages.map((page) => page.title)).size).toBe(sitePages.length);
    sitePages.forEach((page) => expect(page.description.length).toBeGreaterThan(20));
  });

  it('names both founders, Eric first, in the team page title and description', () => {
    expect(teamPage.title).toBe(
      'Meet the team: founders Eric James Leitzke and Captain Britt Reynolds, board and contributors | Coconut Earth Foundation',
    );
    expect(teamPage.description).toMatch(/Skipper Eric James Leitzke and Captain Britt Reynolds/);
  });

  it('lists every generated page folder for clean-up before each build', () => {
    for (const page of [...sitePages, notFoundPage]) {
      expect(buildOutputs.paths).toContain(page.outputFile.split('/')[0]);
    }
  });
});

describe('findSitePage', () => {
  it('matches paths with or without a trailing slash', () => {
    expect(findSitePage('/')).toBe(homePage);
    expect(findSitePage('/impact/').path).toBe('/impact/');
  });

  it('falls back to the not-found page', () => {
    expect(findSitePage('/nope')).toBe(notFoundPage);
    expect(findSitePage('/dev/impact')).toBe(notFoundPage);
  });
});

describe('buildHeadTags', () => {
  it('gives the home page a title, description, canonical address and sharing tags', () => {
    const head = buildHeadTags(homePage);

    expect(head).toContain(`<title>${homePage.title}</title>`);
    expect(head).toContain(
      '<meta name="description" content="Founded by Captain Britt Reynolds and Skipper Eric James Leitzke,',
    );
    expect(head).toContain('<link rel="canonical" href="https://coconutearth.foundation/" />');
    expect(head).toContain('<meta property="og:url" content="https://coconutearth.foundation/" />');
    expect(head).toMatch(
      /<meta property="og:image" content="https:\/\/coconutearth\.foundation\/.+" \/>/,
    );
    expect(head).toContain('<meta name="twitter:card" content="summary_large_image" />');
    expect(head).not.toContain('noindex');
  });

  it('gives section pages their own canonical address', () => {
    expect(buildHeadTags(findSitePage('/evidence'))).toContain(
      '<link rel="canonical" href="https://coconutearth.foundation/evidence/" />',
    );
  });

  it('gives the team and videos pages their own sharing image, described in words', () => {
    const imageOf = (path: string) =>
      buildHeadTags(findSitePage(path)).match(/og:image" content="([^"]+)"/)?.[1];

    expect(imageOf('/meet-the-team/')).toContain('coconut-earth-foundation-founders');
    expect(imageOf('/videos/')).toContain('kiln-poster');
    expect(imageOf('/evidence/')).toBe(imageOf('/'));
    sitePages.forEach((page) =>
      expect(buildHeadTags(page)).toMatch(/og:image:alt" content="[^"]{20,}"/),
    );
  });

  it('escapes text so it cannot break out of an attribute', () => {
    expect(buildHeadTags({ ...homePage, description: 'A "plan" & <goals>' })).toContain(
      'content="A &quot;plan&quot; &amp; &lt;goals&gt;"',
    );
  });

  it('keeps the not-found page out of search results without a canonical address', () => {
    const head = buildHeadTags(notFoundPage);

    expect(head).toContain('<meta name="robots" content="noindex, follow" />');
    expect(head).not.toContain('canonical');
  });
});

describe('buildStructuredData', () => {
  it('describes the Foundation and links it to both founders', () => {
    const [organization, ...people] = buildStructuredData()['@graph'];

    expect(organization).toMatchObject({
      '@type': 'Organization',
      '@id': 'https://coconutearth.foundation/#organization',
      name: 'Coconut Earth Foundation',
      url: 'https://coconutearth.foundation/',
    });
    expect(people.map((person) => person.name)).toEqual(['Britt Reynolds', 'Eric James Leitzke']);
    expect(organization.founder).toEqual(people.map((person) => ({ '@id': person['@id'] })));
    expect(organization.sameAs).toEqual(['https://www.instagram.com/coconutearthfoundation/']);
  });

  it('identifies Eric James Leitzke by his names and points to his team page profile', () => {
    const eric = buildStructuredData()['@graph'].find((node) => node['@id'] === ericId);

    expect(eric).toMatchObject({
      '@type': 'Person',
      name: 'Eric James Leitzke',
      alternateName: ['Skipper Eric James Leitzke', 'Eric Leitzke'],
      jobTitle: 'Co-founder',
      url: ericId,
      worksFor: { '@id': 'https://coconutearth.foundation/#organization' },
    });
    expect(eric?.['@type'] === 'Person' ? eric.image : '').toMatch(
      /^https:\/\/coconutearth\.foundation\/.*eric-james-leitzke-coconut-earth-foundation/,
    );
  });

  it('is added as JSON-LD to the home and team pages only', () => {
    const pagesWithData = sitePages.filter((page) =>
      buildHeadTags(page).includes('application/ld+json'),
    );
    expect(pagesWithData.map((page) => page.path)).toEqual(['/', '/meet-the-team/']);

    const json = buildHeadTags(teamPage).match(
      /<script type="application\/ld\+json">(.+)<\/script>/,
    )?.[1];
    expect(JSON.parse(json ?? '{}')).toEqual(buildStructuredData());
  });

  it('matches the founders shown on the site', () => {
    expect(founders.map((founder) => founder.id)).toEqual([
      'captain-britt-reynolds',
      'eric-james-leitzke',
    ]);
  });
});

describe('canonicalUrl', () => {
  it('ends directory pages with a slash, as GitHub Pages serves them', () => {
    expect(canonicalUrl(homePage)).toBe('https://coconutearth.foundation/');
    expect(canonicalUrl(teamPage)).toBe('https://coconutearth.foundation/meet-the-team/');
  });
});

describe('buildSitemap', () => {
  it('lists exactly the canonical address of every page, without build dates', () => {
    const sitemap = buildSitemap(sitePages);

    const locations = [...sitemap.matchAll(/<loc>(.+?)<\/loc>/g)].map((match) => match[1]);

    expect(locations).toEqual(sitePages.map(canonicalUrl));
    expect(locations).toHaveLength(13);
    expect(sitemap).not.toContain('lastmod');
    expect(sitemap).not.toContain('/dev');
  });
});

describe('buildRobotsTxt', () => {
  it('points to the sitemap and keeps repository internals out of search', () => {
    const robots = buildRobotsTxt();

    expect(robots).toContain('Sitemap: https://coconutearth.foundation/sitemap.xml');
    expect(robots).toContain('Disallow: /src/');
    expect(robots).toContain('Disallow: /docs/knowledge_bank/');
    expect(robots).not.toContain('Disallow: /docs/pdf/');
  });
});
