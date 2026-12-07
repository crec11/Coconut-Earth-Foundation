import { describe, expect, it } from 'vitest';
import { devPages } from '../../features/dev/devPages';
import {
  buildHeadTags,
  buildRobotsTxt,
  buildSitemap,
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
    expect(sitePages.find((page) => page.path === '/dev/overview')?.outputFile).toBe(
      'dev/overview/index.html',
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
    expect(head).toContain('<meta name="description" content="Review the Coconut Earth');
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
    const devOverview = findSitePage('/dev/overview');
    const head = buildHeadTags(devOverview);

    expect(head).toContain('<meta name="robots" content="noindex, follow" />');
    expect(head).toContain(
      '<link rel="canonical" href="https://coconutearth.foundation/dev/overview/" />',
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
