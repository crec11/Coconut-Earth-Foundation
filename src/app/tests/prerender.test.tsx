// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { notFoundPage, render, sitePages } from '../../entry-server';

describe('pre-rendering', () => {
  it('puts the home page content, including every tab and both founders, in the HTML', async () => {
    const html = await render('/');

    expect(html).toContain('Protect forests.');
    expect(html).toContain('Skipper Eric James Leitzke');
    expect(html).toContain('Captain Britt Reynolds');
    expect(html).toContain('Founded by Captain Britt Reynolds and Skipper Eric James Leitzke.');
    expect(html).toContain('id="eric-james-leitzke"');
    expect(html).toContain('eric-james-leitzke-coconut-earth-foundation');
    // Tabs other than the first are hidden but present.
    expect(html).toContain('Funding decisions should account for evidence');
    expect(html).toContain('href="/docs/pdf/CEF_Donor_One_Page_Key_Points.pdf"');
  });

  it('keeps dollar signs in page text intact', async () => {
    const html = await render('/');

    expect(html).toContain('$500,000');
  });

  it.each(sitePages.map((page) => [page.path]))('renders %s', async (path) => {
    const html = await render(path);

    expect(html).toMatch(/<h1[\s>]/);
    expect(html).not.toContain('We couldn&#x27;t find that page.');
  });

  it('uses real links rather than hash routes', async () => {
    const html = await render('/dev');

    expect(html).toContain('href="/dev/meet-the-team"');
    expect(html).not.toContain('href="#/');
  });

  it('renders the not-found page for the 404 file', async () => {
    const html = await render(notFoundPage.path);

    expect(html).toContain('find that page.');
  });
});
