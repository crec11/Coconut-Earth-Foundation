// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { notFoundPage, render, sitePages } from '../../entry-server';

describe('pre-rendering', () => {
  it('puts the home page content, including the founders, in the HTML', async () => {
    const html = await render('/');

    expect(html).toContain('Most charcoal starts as a tree.');
    expect(html).toContain('Founded by Captain Britt Reynolds');
    expect(html).toContain('Skipper Eric James Leitzke');
  });

  it("puts both founder profiles, with Eric's anchor and photo, in the team page HTML", async () => {
    const html = await render('/meet-the-team/');

    expect(html).toContain('Captain Britt Reynolds');
    expect(html).toContain('id="eric-james-leitzke"');
    expect(html).toContain('eric-james-leitzke-coconut-earth-foundation');
  });

  it('keeps dollar signs in page text intact', async () => {
    const html = await render('/support/');

    expect(html).toContain('$500,000');
  });

  it.each(sitePages.map((page) => [page.path]))('renders %s', async (path) => {
    const html = await render(path);

    expect(html).toMatch(/<h1[\s>]/);
    expect(html).not.toContain('find that page.');
  });

  it('includes every page link in the menu, even while the drawer is closed', async () => {
    const html = await render('/');

    for (const page of sitePages) {
      expect(html).toContain(`href="${page.path}"`);
    }
    expect(html).not.toContain('href="#/');
    expect(html).not.toContain('href="/dev');
  });

  it('renders the not-found page for the 404 file', async () => {
    const html = await render(notFoundPage.path);

    expect(html).toContain('find that page.');
  });
});
