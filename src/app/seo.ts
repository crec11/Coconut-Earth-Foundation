import canopyImage from '../assets/coconut-canopy.jpg';
import foundersImage from '../assets/coconut-earth-foundation-founders.jpg';
import kilnImage from '../assets/kiln-poster.jpg';
import { founders } from '../features/site/founders';
import { sectionPath, sections } from '../features/site/sectionList';
import { instagramUrl } from '../features/site/socialLinks';
import type { SectionId } from '../features/site/sectionList';

export const siteUrl = 'https://coconutearth.foundation';
export const siteName = 'Coconut Earth Foundation';

interface ShareImage {
  src: string;
  alt: string;
}

const defaultShareImage: ShareImage = {
  src: canopyImage,
  alt: 'A dense canopy of coconut palms in a tropical forest',
};

/** Pages with a real photo or video frame of their own subject; the others share the default. */
const sectionShareImages: Partial<Record<SectionId, ShareImage>> = {
  'meet-the-team': {
    src: foundersImage,
    alt: 'Separate photos of co-founders Skipper Eric James Leitzke, surfing, and Captain Britt Reynolds, beside a charcoal display',
  },
  videos: { src: kilnImage, alt: 'Coconut-shell charcoal logs burning inside a kiln' },
};

export interface SitePage {
  /** Route path rendered for this page. */
  path: string;
  /** Pre-rendered file, relative to the repository root that GitHub Pages serves. */
  outputFile: string;
  title: string;
  description: string;
  /** Whether search engines may index the page and it belongs in the sitemap. */
  indexable: boolean;
  /** Picture shown when the page is shared; the default is used when unset. */
  shareImage?: ShareImage;
  /** Whether the page carries the organization and founder structured data. */
  structuredData?: boolean;
}

/** Search titles that differ from "<page label> | Coconut Earth Foundation". */
const sectionTitles: Partial<Record<SectionId, string>> = {
  'meet-the-team': `Meet the team: founders Eric James Leitzke and Captain Britt Reynolds, board and contributors | ${siteName}`,
};

/** Search descriptions that differ from the page summary. */
const sectionDescriptions: Partial<Record<SectionId, string>> = {
  'meet-the-team':
    "Meet Coconut Earth Foundation's co-founders, Skipper Eric James Leitzke and Captain Britt Reynolds, its board members and contributors, and the forest-protection mission beginning in Thailand.",
};

/** Every route that is pre-rendered. Add new routes here so they get their own HTML file. */
export const sitePages: readonly SitePage[] = [
  {
    path: '/',
    outputFile: 'index.html',
    title: 'Coconut Earth Foundation | Protecting forests, starting in Thailand',
    description:
      'Founded by Captain Britt Reynolds and Skipper Eric James Leitzke, Coconut Earth Foundation works to protect forests by recovering discarded coconut shells. Meet the team and review the mission, progress, and due diligence.',
    indexable: true,
    structuredData: true,
  },
  ...sections.map((section) => ({
    path: sectionPath(section.id),
    outputFile: `${section.id}/index.html`,
    title: sectionTitles[section.id] ?? `${section.label} | ${siteName}`,
    description: sectionDescriptions[section.id] ?? section.summary,
    indexable: true,
    shareImage: sectionShareImages[section.id],
    structuredData: section.id === 'meet-the-team',
  })),
];

/** Served by GitHub Pages for any address without its own file. */
export const notFoundPage: SitePage = {
  path: '/404',
  outputFile: '404.html',
  title: `Page not found | ${siteName}`,
  description: 'The page you were looking for could not be found.',
  indexable: false,
};

function normalizePath(pathname: string) {
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
}

export function findSitePage(pathname: string): SitePage {
  const path = normalizePath(pathname);
  return sitePages.find((page) => normalizePath(page.path) === path) ?? notFoundPage;
}

/** Canonical address; page paths already end in a slash, as GitHub Pages serves them. */
export function canonicalUrl(page: SitePage) {
  return `${siteUrl}${page.path}`;
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

export function buildHeadTags(page: SitePage): string {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const image = page.shareImage ?? defaultShareImage;
  const imageUrl = escapeHtml(new URL(image.src, siteUrl).href);
  const imageAlt = escapeHtml(image.alt);
  const tags = [`<title>${title}</title>`, `<meta name="description" content="${description}" />`];

  if (page !== notFoundPage) {
    const url = escapeHtml(canonicalUrl(page));
    tags.push(
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="${escapeHtml(siteName)}" />`,
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${description}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${imageUrl}" />`,
      `<meta property="og:image:alt" content="${imageAlt}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
    );
  }

  if (!page.indexable) {
    tags.push('<meta name="robots" content="noindex, follow" />');
  }

  if (page.structuredData) {
    // Escaping "<" keeps the JSON from closing the script element early.
    const json = JSON.stringify(buildStructuredData()).replaceAll('<', '\\u003c');
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }

  return tags.join('\n    ');
}

const organizationId = `${siteUrl}/#organization`;

/** Each founder's profile on the team page; also identifies them in the structured data. */
function founderId(id: string) {
  return `${siteUrl}${sectionPath('meet-the-team')}#${id}`;
}

interface NodeReference {
  '@id': string;
}

export interface OrganizationNode extends NodeReference {
  '@type': 'Organization';
  name: string;
  url: string;
  description: string;
  founder: NodeReference[];
  /** The Foundation's official profiles elsewhere on the web. */
  sameAs: string[];
}

export interface PersonNode extends NodeReference {
  '@type': 'Person';
  name: string;
  alternateName: readonly string[];
  jobTitle: string;
  description: string;
  image: string;
  url: string;
  worksFor: NodeReference;
}

export interface StructuredData {
  '@context': 'https://schema.org';
  '@graph': [OrganizationNode, ...PersonNode[]];
}

/** Schema.org data linking the Foundation to its founders, for search engines. */
export function buildStructuredData(): StructuredData {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: siteName,
        url: `${siteUrl}/`,
        description:
          'Coconut Earth Foundation works to protect forests by recovering discarded coconut shells, testing soil and tree-restoration approaches, and sharing evidence, starting in Thailand.',
        founder: founders.map((founder) => ({ '@id': founderId(founder.id) })),
        sameAs: [instagramUrl],
      },
      ...founders.map((founder): PersonNode => ({
        '@type': 'Person',
        '@id': founderId(founder.id),
        name: founder.name,
        alternateName: founder.alternateNames,
        jobTitle: founder.role,
        description: founder.bio[0],
        image: new URL(founder.photo, siteUrl).href,
        url: founderId(founder.id),
        worksFor: { '@id': organizationId },
      })),
    ],
  };
}

/** Leaves out lastmod: the build date says nothing about when a page's content changed. */
export function buildSitemap(pages: readonly SitePage[]): string {
  const entries = pages
    .filter((page) => page.indexable)
    .map((page) => `  <url>\n    <loc>${escapeHtml(canonicalUrl(page))}</loc>\n  </url>`);

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n');
}

export function buildRobotsTxt(): string {
  return [
    'User-agent: *',
    // GitHub Pages also serves the repository's source and research notes; keep them out of search.
    'Disallow: /src/',
    'Disallow: /docs/html/',
    'Disallow: /docs/knowledge_bank/',
    '',
    `Sitemap: ${siteUrl}/sitemap.xml`,
    '',
  ].join('\n');
}
