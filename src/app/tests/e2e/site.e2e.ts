import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

const siteUrl = 'https://coconutearth.foundation';
const sitemap = readFileSync(new URL('../../../../sitemap.xml', import.meta.url), 'utf8');
const paths = [...sitemap.matchAll(/<loc>(.+?)<\/loc>/g)].map(
  (match) => new URL(match[1]).pathname,
);
const widths = [320, 375, 390, 640, 768, 1024, 1363, 1440];

function pageOverflow(page: Page) {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
}

test('the sitemap lists 13 pages', () => {
  expect(paths).toHaveLength(13);
});

for (const path of paths) {
  test.describe(path, () => {
    test('loads directly with its own metadata and no errors', async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
      });

      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      expect(response?.request().redirectedFrom()).toBeNull();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', siteUrl + path);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
        'content',
        siteUrl + path,
      );
      await expect(page.locator('main h1')).toHaveCount(1);
      await expect(page.locator('main')).toHaveCount(1);
      expect(new URL(page.url()).pathname).toBe(path);
      expect(errors).toEqual([]);
    });

    test('never scrolls sideways, including with text at 200%', async ({ page }) => {
      await page.goto(path);
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        expect(await pageOverflow(page), `at ${width}px`).toBeLessThanOrEqual(0);
      }
      await page.setViewportSize({ width: 1363, height: 900 });
      await page.addStyleTag({ content: 'html { font-size: 200% }' });
      expect(await pageOverflow(page), 'with large text').toBeLessThanOrEqual(0);
    });

    for (const width of [390, 1363]) {
      test(`has no serious accessibility problems at ${width}px`, async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.setViewportSize({ width, height: 900 });
        await page.goto(path);
        const { violations } = await new AxeBuilder({ page }).analyze();
        const serious = violations
          .filter(({ impact }) => impact === 'serious' || impact === 'critical')
          .map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target).join(', ')}`);
        expect(serious).toEqual([]);
      });
    }
  });
}

test('section titles sit above content that fills the page width', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const path of paths) {
    await page.goto(path);
    const problems = await page
      .locator('.content-block, .section-heading, .member-copy, .detail-disclosure')
      .evaluateAll((blocks) =>
        blocks.flatMap((block) => {
          const frame = block.getBoundingClientRect();
          const parent = block.parentElement;
          const parentEnd =
            parent &&
            parent.getBoundingClientRect().right -
              parseFloat(getComputedStyle(parent).paddingRight);
          const title = block.querySelector('h2, h3, h4, summary')?.getBoundingClientRect();
          const texts = [
            ...block.querySelectorAll(
              ':scope > p:not(.eyebrow), .content-block-body > :is(p, ul, .table-scroll)',
            ),
          ].map((text) => text.getBoundingClientRect());
          const fits =
            parentEnd !== null &&
            title !== undefined &&
            Math.abs(frame.right - parentEnd) <= 1 &&
            texts.every(
              (text) => text.top >= title.bottom && Math.abs(text.width - frame.width) <= 1,
            );
          return fits ? [] : [block.textContent.slice(0, 60)];
        }),
      );
    expect(problems, path).toEqual([]);
  }
});

test('the footer lines up its logo and links on one row', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const centres = await page.locator('.site-footer .brand, .footer-links a').evaluateAll((items) =>
    items.map((item) => {
      const { top, height } = item.getBoundingClientRect();
      return top + height / 2;
    }),
  );
  expect(centres).toHaveLength(3);
  expect(Math.max(...centres) - Math.min(...centres)).toBeLessThanOrEqual(1);
});

test('addresses without the slash redirect once, keeping the query', async ({ request }) => {
  for (const path of paths.filter((item) => item !== '/')) {
    const response = await request.get(`${path.slice(0, -1)}?a=1`, { maxRedirects: 0 });
    expect(response.status()).toBe(301);
    expect(response.headers().location).toBe(`${path}?a=1`);
  }
});

test('unknown addresses are real 404s with a way home', async ({ page }) => {
  const response = await page.goto('/no-such-page');
  expect(response?.status()).toBe(404);
  await page.getByRole('main').getByRole('link').first().click();
  await expect(page).toHaveURL('/');
});

test.describe('wide navigation', () => {
  test.use({ viewport: { width: 1363, height: 900 } });

  test('fits on one line and replaces the menu button', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Primary' });
    await expect(nav).toBeVisible();
    await expect(page.getByRole('button', { name: 'Menu', exact: true })).toBeHidden();
    const tops = await nav
      .locator('.desktop-nav-item')
      .evaluateAll((items) => items.map((item) => Math.round(item.getBoundingClientRect().top)));
    expect(new Set(tops).size).toBe(1);
  });

  test('works by keyboard and keeps the highlight right through Back and Forward', async ({
    page,
  }) => {
    await page.goto('/meet-the-team/');
    const nav = page.getByRole('navigation', { name: 'Primary' });
    const current = nav.locator('[aria-current="page"]');
    await expect(current).toHaveText('Meet the team');

    const science = nav.getByRole('button', { name: 'Science' });
    await science.focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Escape');
    await expect(science).toBeFocused();
    await expect(science).toHaveAttribute('aria-expanded', 'false');
    await page.keyboard.press('Space');
    await page.keyboard.press('Tab');
    await expect(nav.getByRole('link', { name: 'The evidence' })).toBeFocused();
    await page.keyboard.press('Enter');

    await expect(page).toHaveURL('/evidence/');
    await expect(current).toHaveCount(1);
    await expect(current).toHaveText('The evidence');
    await page.goBack();
    await expect(current).toHaveText('Meet the team');
    await page.goForward();
    await expect(current).toHaveText('The evidence');
  });

  test('closes a group when focus moves past it', async ({ page }) => {
    await page.goto('/');
    const mission = page.getByRole('button', { name: 'Our mission' });
    await mission.click();
    await page.locator('main a').first().focus();
    await expect(mission).toHaveAttribute('aria-expanded', 'false');
  });
});

test.describe('menu drawer', () => {
  test.use({ viewport: { width: 390, height: 700 }, hasTouch: true });

  test('holds focus, closes on Escape and returns focus', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('navigation', { name: 'Primary' })).toBeHidden();
    const button = page.getByRole('button', { name: 'Menu', exact: true });
    await button.tap();
    const drawer = page.getByRole('navigation', { name: 'Main' });
    await expect(drawer.getByRole('link')).toHaveCount(13);

    for (let press = 0; press < 16; press += 1) {
      await page.keyboard.press('Tab');
      expect(await drawer.evaluate((node) => node.contains(document.activeElement))).toBe(true);
    }
    await page.keyboard.press('Escape');
    await expect(button).toBeFocused();
    await expect(drawer).toBeHidden();
  });

  test('closes if the screen becomes wide', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Menu', exact: true }).tap();
    await page.setViewportSize({ width: 1363, height: 900 });
    await expect(page.locator('#site-menu')).toBeHidden();
    await expect(page.locator('.site-shell')).not.toHaveAttribute('inert');
  });
});

test('the skip link is the first stop and moves focus to the content', async ({ page }) => {
  await page.goto('/evidence/');
  await page.keyboard.press('Tab');
  const skipLink = page.getByRole('link', { name: 'Skip to main content' });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('wide tables can be scrolled by keyboard on small screens', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/evidence/');
  const region = page.getByRole('region', { name: 'Typical charcoal analyses reported by FAO' });
  await region.focus();
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => region.evaluate((node) => node.scrollLeft)).toBeGreaterThan(0);
});

test('the calculator works by keyboard', async ({ page }) => {
  await page.goto('/clean-air-research/');
  const sliders = page.getByRole('slider');
  await expect(sliders).toHaveCount(6);
  for (const slider of await sliders.all()) {
    const before = await slider.getAttribute('aria-valuetext');
    await slider.press('ArrowRight');
    await expect(slider).not.toHaveAttribute('aria-valuetext', before ?? '');
  }
  await page.getByRole('button', { name: 'Reset to example' }).click();
  await expect(sliders.first()).toHaveAttribute('aria-valuetext', '3 plants');
});

test('videos have posters, captions, transcripts and downloads, and never autoplay', async ({
  page,
  request,
}) => {
  await page.goto('/videos/');

  const players = await page.locator('video').evaluateAll((videos) =>
    videos.map((video) => ({
      autoplay: video.hasAttribute('autoplay'),
      files: [
        video.getAttribute('poster'),
        video.getAttribute('src'),
        ...[...video.querySelectorAll('track')].map((track) => track.getAttribute('src')),
      ],
      ratio: video.clientWidth / video.clientHeight,
    })),
  );
  expect(players).toHaveLength(6);
  for (const player of players) {
    expect(player.autoplay).toBe(false);
    expect(player.ratio).toBeCloseTo(16 / 9, 1);
    for (const file of player.files) {
      const response = await request.get(file ?? '', { headers: { range: 'bytes=0-99' } });
      expect(response.status(), file ?? 'missing').toBe(206);
      expect(response.headers()['content-type']).toMatch(/^(image\/jpeg|video\/mp4|text\/vtt)/);
    }
  }

  await page.getByText('Transcript of Kiln').click();
  await expect(page.getByText('all organic')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Download Kiln (MP4)' })).toHaveAttribute(
    'href',
    '/media/videos/kiln.mp4',
  );
});

test('every video plays, pauses, seeks and reaches its end', async ({ page }) => {
  await page.goto('/videos/');
  const lengths = [228, 55, 24.8, 37.3, 17.7, 15.4];

  for (const [index, length] of lengths.entries()) {
    const result = await page
      .locator('video')
      .nth(index)
      .evaluate(async (video: HTMLVideoElement) => {
        const once = (name: string) =>
          new Promise<void>((resolve, reject) => {
            video.addEventListener(name, () => resolve(), { once: true });
            video.addEventListener('error', () => reject(new Error(video.error?.message)), {
              once: true,
            });
          });

        video.muted = true;
        await video.play();
        video.pause();
        const pausedAfterPause = video.paused;
        const seeked = once('seeked');
        video.currentTime = video.duration - 0.5;
        await seeked;
        const ended = once('ended');
        await video.play();
        await ended;
        return { duration: video.duration, pausedAfterPause, end: video.currentTime };
      });
    expect(result.pausedAfterPause).toBe(true);
    expect(Math.abs(result.duration - length)).toBeLessThan(0.5);
    expect(Math.abs(result.end - result.duration)).toBeLessThan(0.5);
  }
});

test('caption files load as captions', async ({ page }) => {
  await page.goto('/videos/');
  const tracks = page.locator('track');
  await expect(tracks).toHaveCount(3);
  await tracks.evaluateAll((items) =>
    items.forEach((item) => ((item as HTMLTrackElement).track.mode = 'showing')),
  );
  await expect
    .poll(() =>
      tracks.evaluateAll((items) =>
        items.map((item) => ((item as HTMLTrackElement).track.cues?.length ?? 0) > 0),
      ),
    )
    .toEqual([true, true, true]);
});
