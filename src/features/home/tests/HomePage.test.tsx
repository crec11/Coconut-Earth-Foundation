import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { HomePage } from '../HomePage';

afterEach(cleanup);

function renderHomePage() {
  return render(<HomePage />, { wrapper: MemoryRouter });
}

describe('HomePage', () => {
  it('renders the mission and starts on the meet the team tab', () => {
    renderHomePage();

    const heroHeading = screen.getByRole('heading', {
      level: 1,
      name: /Protect forests\. ?Share what works\./,
    });
    expect(heroHeading.querySelector('br')).not.toBeNull();
    expect(screen.queryByRole('button', { name: /Where donor support can help/ })).toBeNull();
    expect(screen.getByRole('tab', { name: 'Meet the team' }).getAttribute('aria-selected')).toBe(
      'true',
    );
    expect(screen.getByText(/reduce pressure on forests/i)).toBeDefined();
  });

  it('keeps every tab panel in the page, hiding all but the selected one', () => {
    const { container } = renderHomePage();

    const panels = container.querySelectorAll<HTMLElement>('[role="tabpanel"]');
    expect(panels).toHaveLength(7);
    expect(Array.from(panels).filter((panel) => !panel.hidden)).toHaveLength(1);
    expect(screen.getAllByRole('tabpanel')).toHaveLength(1);

    // Content from tabs that are not selected is still in the markup for search engines.
    expect(container.textContent).toMatch(/Funding decisions should account for evidence/);
    expect(container.textContent).toMatch(/Download One-pager PDF/);
  });

  it('places the creator credit at the bottom of the footer', () => {
    renderHomePage();

    const footer = screen.getByRole('contentinfo');
    expect(footer.lastElementChild?.textContent).toBe('Website created by Chris Crellin.');
  });

  it('switches sections using click and arrow-key navigation', () => {
    renderHomePage();

    const teamTab = screen.getByRole('tab', { name: 'Meet the team' });
    expect(teamTab.getAttribute('aria-controls')).toBe(
      screen.getByRole('tabpanel').getAttribute('id'),
    );

    fireEvent.click(screen.getByRole('tab', { name: 'Our approach' }));

    expect(
      screen.getByRole('heading', {
        name: 'The proposed model has three stages, with expansion based on results.',
      }),
    ).toBeDefined();

    const approachTab = screen.getByRole('tab', { name: 'Our approach' });
    fireEvent.keyDown(approachTab, { key: 'ArrowRight' });
    const progressTab = screen.getByRole('tab', { name: 'Progress' });

    expect(progressTab.getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(progressTab);
    expect(
      screen.getByRole('heading', {
        name: 'The program includes reported activity and proposals that have not yet begun.',
      }),
    ).toBeDefined();
    expect(
      screen.getByText(/The factory forms part of the Foundation's self-funded mission/),
    ).toBeDefined();

    fireEvent.keyDown(progressTab, { key: 'ArrowRight' });
    expect(
      screen.getByText(
        /The Foundation intends to report verified results rather than projected outcomes/,
      ),
    ).toBeDefined();
  });

  it('supports Home and End keyboard shortcuts in the tab list', () => {
    renderHomePage();

    const teamTab = screen.getByRole('tab', { name: 'Meet the team' });
    fireEvent.keyDown(teamTab, { key: 'End' });

    const downloadsTab = screen.getByRole('tab', { name: 'Downloads' });
    expect(downloadsTab.getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(downloadsTab);

    fireEvent.keyDown(downloadsTab, { key: 'Home' });
    expect(teamTab.getAttribute('aria-selected')).toBe('true');
    expect(document.activeElement).toBe(teamTab);
  });

  it('states that California property terms need confirmation before funding claims', () => {
    renderHomePage();

    fireEvent.click(screen.getByRole('tab', { name: 'Progress' }));
    expect(
      screen.getByText('California site status needs confirmation').closest('details')?.open,
    ).toBe(true);

    expect(
      screen.getByText(
        /Confirmation of the site's current status and terms is required before any public statement or funding decision relies on the property/,
      ),
    ).toBeDefined();
  });

  it('shows a next-tab callout on each content tab and navigates to the next section', () => {
    renderHomePage();

    const tabFlow = [
      ['Meet the team', 'Our approach'],
      ['Our approach', 'Progress'],
      ['Progress', 'Impact'],
      ['Impact', 'Support'],
      ['Support', 'Due diligence'],
      ['Due diligence', 'Downloads'],
    ];

    for (const [currentTab, nextTab] of tabFlow) {
      fireEvent.click(screen.getByRole('tab', { name: currentTab }));

      const callout = screen.getByRole('complementary', { name: 'Continue exploring' });
      expect(screen.getByRole('tabpanel').lastElementChild).toBe(callout);
      expect(within(callout).queryByText('CE')).toBeNull();
      if (currentTab === 'Meet the team') {
        expect(within(callout).getByText('Next: Our approach')).toBeDefined();
        expect(within(callout).getByText(/three stages of the proposed model/)).toBeDefined();
      }
      fireEvent.click(within(callout).getByRole('button'));

      expect(screen.getByRole('tab', { name: nextTab }).getAttribute('aria-selected')).toBe('true');
    }
  });

  it('scrolls the mission heading into view when a next card is clicked', () => {
    renderHomePage();

    const headingContainer = screen.getByRole('heading', {
      name: 'One mission, clearly told.',
    }).parentElement;
    expect(headingContainer).not.toBeNull();
    if (!headingContainer) {
      return;
    }

    const scrollIntoView = vi.fn();
    Object.defineProperty(headingContainer, 'scrollIntoView', {
      configurable: true,
      value: scrollIntoView,
    });

    fireEvent.click(
      within(screen.getByRole('complementary', { name: 'Continue exploring' })).getByRole('button'),
    );

    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
  });

  it('provides downloads for the one-pager and full slide deck', () => {
    renderHomePage();

    fireEvent.click(screen.getByRole('tab', { name: 'Downloads' }));

    expect(screen.queryByRole('complementary', { name: 'Continue exploring' })).toBeNull();

    const onePagerLink = screen.getByRole('link', { name: 'Download One-pager PDF' });
    const slideDeckLink = screen.getByRole('link', { name: 'Download Full slide deck PDF' });

    expect(onePagerLink.getAttribute('download')).toBe('coconut-earth-foundation-one-pager.pdf');
    expect(onePagerLink.getAttribute('href')).toBe('/docs/pdf/CEF_Donor_One_Page_Key_Points.pdf');
    expect(slideDeckLink.getAttribute('download')).toBe(
      'coconut-earth-foundation-full-slide-deck.pdf',
    );
    expect(slideDeckLink.getAttribute('href')).toBe('/docs/pdf/CEF_Donor_Full_Presentation.pdf');
  });

  it('shows operational details expanded by default', () => {
    renderHomePage();

    fireEvent.click(screen.getByRole('tab', { name: 'Our approach' }));
    expect(screen.getByText('Community collection pilot').closest('details')?.open).toBe(true);

    expect(screen.getByText(/prioritize fallen or discarded coconuts/)).toBeDefined();
    expect(
      screen.getByText(/published acceptance rules, weighing records, receipts/),
    ).toBeDefined();
  });

  it('shows the factory concept image with its illustrative status', () => {
    renderHomePage();

    fireEvent.click(screen.getByRole('tab', { name: 'Our approach' }));

    expect(
      screen.getByRole('img', { name: /Illustrative layout of a small coconut-shell charcoal/ }),
    ).toBeDefined();
    expect(screen.getByText(/not a photograph of an operating facility/)).toBeDefined();
  });

  it('names both founders in the hero', () => {
    renderHomePage();

    expect(
      screen.getByText('Founded by Captain Britt Reynolds and Skipper Eric James Leitzke.'),
    ).toBeDefined();
  });

  it('leads the meet the team tab with the founders rather than a collapsed section', () => {
    renderHomePage();

    const panel = screen.getByRole('tabpanel');
    expect(
      within(panel).getByRole('heading', {
        level: 2,
        name: 'The founders behind Coconut Earth Foundation.',
      }),
    ).toBeDefined();
    expect(panel.querySelector('details')).toBeNull();

    const ericProfile = within(panel).getByRole('article', { name: 'Skipper Eric James Leitzke' });
    expect(ericProfile.id).toBe('eric-james-leitzke');

    const ericPhoto = within(ericProfile).getByRole('img');
    expect(ericPhoto.getAttribute('alt')).toBe(
      'Skipper Eric James Leitzke, co-founder of Coconut Earth Foundation, surfing a breaking wave',
    );
    expect(ericPhoto.getAttribute('src')).toMatch(/eric-james-leitzke-coconut-earth-foundation/);
    expect(ericPhoto.getAttribute('width')).toBe('760');
    expect(ericPhoto.getAttribute('height')).toBe('960');
  });

  it('shows each founder in a separate photo profile', () => {
    renderHomePage();

    const captainPhoto = screen.getByRole('img', { name: /Captain Britt Reynolds/ });
    const skipperPhoto = screen.getByRole('img', { name: /Skipper Eric James Leitzke/ });

    expect(captainPhoto.closest('article')).not.toBe(skipperPhoto.closest('article'));
    expect(screen.getByRole('heading', { name: 'Captain Britt Reynolds' })).toBeDefined();
    expect(screen.getByRole('heading', { name: 'Skipper Eric James Leitzke' })).toBeDefined();
    expect(screen.getByText(/majority of incoming support/).textContent).toMatch(
      /^The mission is currently self-funded/,
    );
  });

  it('shows health and donation caveats with source links', () => {
    renderHomePage();

    fireEvent.click(screen.getByRole('tab', { name: 'Due diligence' }));

    expect(screen.getByText(/not evidence of Coconut Earth Foundation outcomes/)).toBeDefined();
    expect(
      screen
        .getByRole('link', { name: /World Health Organization: Household air pollution/ })
        .getAttribute('href'),
    ).toBe('https://www.who.int/news-room/fact-sheets/detail/household-air-pollution-and-health');
    expect(
      screen.getByText(
        /Tax-exempt status and the deductibility of contributions have not been confirmed/,
      ),
    ).toBeDefined();
  });

  it('opens expandable sections by default on every content tab', () => {
    renderHomePage();

    for (const tabName of ['Our approach', 'Progress', 'Impact', 'Support', 'Due diligence']) {
      fireEvent.click(screen.getByRole('tab', { name: tabName }));

      const disclosures = screen.getByRole('tabpanel').querySelectorAll('details');
      expect(disclosures.length).toBeGreaterThan(0);
      disclosures.forEach((disclosure) => expect(disclosure.open).toBe(true));
    }
  });
});
