import { describe, expect, it } from 'vitest';
import { devPages } from '../../features/dev/devPages';
import { founders } from '../../features/home/founders';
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

describe('sitePages', () => {
  it('lists the home page, the dev home page and every dev section page once', () => {
    const paths = sitePages.map((page) => page.path);

    expect(paths).toEqual(['/', '/dev', ...devPages.map((page) => `/dev/${page.id}`)]);
    expect(new Set(sitePages.map((page) => page.outputFile)).size).toBe(sitePages.length);
    expect(sitePages.find((page) => page.path === '/dev/meet-the-team')?.outputFile).toBe(
      'dev/meet-the-team/index.html',
    );
  });

  it('makes only the home page indexable while the redesign is a preview', () => {
    expect(sitePages.filter((page) => page.indexable).map((page) => page.path)).toEqual(['/']);
  });

  it('gives every page a unique title and a description', () => {
    expect(new Set(sitePages.map((page) => page.title)).size).toBe(sitePages.length);
    sitePages.forEach((page) => expect(page.description.length).toBeGreaterThan(20));
  });
});

describe('findSitePage', () => {
  it('matches paths with or without a trailing slash', () => {
    expect(findSitePage('/')).toBe(homePage);
    expect(findSitePage('/dev/impact/').path).toBe('/dev/impact');
    expect(findSitePage('/dev').path).toBe('/dev');
  });

  it('falls back to the not-found page', () => {
    expect(findSitePage('/nope')).toBe(notFoundPage);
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

  it('escapes text so it cannot break out of an attribute', () => {
    expect(head('Foundation\'s "plan" & <goals>')).toContain(
      'content="Foundation\'s &quot;plan&quot; &amp; &lt;goals&gt;"',
    );
  });

  it('keeps preview pages out of search results', () => {
    const devTeamPage = findSitePage('/dev/meet-the-team');
    const head = buildHeadTags(devTeamPage);

    expect(head).toContain('<meta name="robots" content="noindex, follow" />');
    expect(head).toContain(
      '<link rel="canonical" href="https://coconutearth.foundation/dev/meet-the-team/" />',
    );
  });

  it('gives the not-found page no canonical address', () => {
    const head = buildHeadTags(notFoundPage);

    expect(head).toContain('noindex');
    expect(head).not.toContain('canonical');
  });
});

function head(description: string) {
  return buildHeadTags({ ...homePage, description });
}

describe('buildStructuredData', () => {
  it('describes the Foundation and links it to both founders', () => {
    const data = buildStructuredData();
    const [organization, ...people] = data['@graph'];

    expect(organization).toMatchObject({
      '@type': 'Organization',
      name: 'Coconut Earth Foundation',
      url: 'https://coconutearth.foundation/',
    });
    expect(people.map((person) => person.name)).toEqual(['Britt Reynolds', 'Eric James Leitzke']);
    expect(organization.founder).toEqual(people.map((person) => ({ '@id': person['@id'] })));
  });

  it('identifies Eric James Leitzke under the names people search for', () => {
    const eric = buildStructuredData()['@graph'].find(
      (node) => node['@id'] === 'https://coconutearth.foundation/#eric-james-leitzke',
    );

    expect(eric).toMatchObject({
      '@type': 'Person',
      name: 'Eric James Leitzke',
      alternateName: ['Skipper Eric James Leitzke', 'Eric Leitzke'],
      jobTitle: 'Co-founder',
      url: 'https://coconutearth.foundation/#eric-james-leitzke',
      worksFor: { '@id': 'https://coconutearth.foundation/#organization' },
    });
    expect(eric?.['@type'] === 'Person' ? eric.image : '').toMatch(
      /^https:\/\/coconutearth\.foundation\/.*eric-james-leitzke-coconut-earth-foundation/,
    );
  });

  it('is added to the home page only, as a JSON-LD script', () => {
    const homeHead = buildHeadTags(homePage);
    const json = homeHead.match(/<script type="application\/ld\+json">(.+)<\/script>/)?.[1];

    expect(json).toBeDefined();
    expect(JSON.parse(json ?? '{}')).toEqual(buildStructuredData());
    expect(buildHeadTags(findSitePage('/dev/meet-the-team'))).not.toContain('ld+json');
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
    expect(canonicalUrl(findSitePage('/dev'))).toBe('https://coconutearth.foundation/dev/');
  });
});

describe('buildSitemap', () => {
  it('lists only indexable pages', () => {
    const sitemap = buildSitemap(sitePages, '2026-12-06');

    expect(sitemap).toContain('<loc>https://coconutearth.foundation/</loc>');
    expect(sitemap).toContain('<lastmod>2026-12-06</lastmod>');
    expect(sitemap).not.toContain('/dev');
    expect(sitemap.match(/<url>/g)).toHaveLength(1);
  });
});

describe('buildRobotsTxt', () => {
  it('points to the sitemap and keeps repository internals out of search', () => {
    const robots = buildRobotsTxt();

    expect(robots).toContain('Sitemap: https://coconutearth.foundation/sitemap.xml');
    expect(robots).toContain('Disallow: /src/');
    expect(robots).toContain('Disallow: /docs/knowledge_bank/');
    expect(robots).not.toContain('Disallow: /dev/');
    expect(robots).not.toContain('Disallow: /docs/pdf/');
  });
});
