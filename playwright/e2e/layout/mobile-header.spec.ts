import { test, expect } from '@playwright/test';

test.describe('Mobile header layout', () => {
  test('keeps controls and the menu button inside narrow viewports', async ({ page }) => {
    await page.goto('/');

    for (const width of [360, 375, 390]) {
      await page.setViewportSize({ width, height: 800 });

      const measurements = await page.evaluate(() => {
        const header = document.querySelector('header');
        const brand = header?.querySelector('h1');
        const language = [...(header?.querySelectorAll('select') ?? [])]
          .find((element) => element.getBoundingClientRect().width > 0);
        const menu = header?.querySelector('button[aria-label="Open menu"]');

        if (!header || !brand || !language || !menu) {
          throw new Error('Mobile header controls were not rendered');
        }

        return {
          clientWidth: document.documentElement.clientWidth,
          scrollWidth: document.documentElement.scrollWidth,
          brandRight: brand.getBoundingClientRect().right,
          languageLeft: language.getBoundingClientRect().left,
          menuRight: menu.getBoundingClientRect().right,
          menuPosition: getComputedStyle(menu).position,
          menuTop: menu.getBoundingClientRect().top,
        };
      });

      expect(measurements.scrollWidth).toBeLessThanOrEqual(measurements.clientWidth);
      expect(measurements.brandRight).toBeLessThanOrEqual(measurements.languageLeft);
      expect(measurements.menuRight).toBeLessThanOrEqual(measurements.clientWidth);
      expect(measurements.menuPosition).toBe('fixed');

      await page.evaluate(() => {
        window.scrollTo(0, document.body.scrollHeight);
      });
      const menuAfterScroll = await page.locator('header button[aria-label="Open menu"]').boundingBox();
      expect(menuAfterScroll).not.toBeNull();
      expect(menuAfterScroll?.y).toBeCloseTo(measurements.menuTop, 0);

      await page.locator('header button[aria-label="Open menu"]').click();
      const mobileHomeLink = page.getByRole('link', { name: 'Home' }).last();
      await expect(mobileHomeLink).toBeVisible();
      const mobileHomeLinkBox = await mobileHomeLink.boundingBox();
      expect(mobileHomeLinkBox).not.toBeNull();
      if (!mobileHomeLinkBox) {
        throw new Error('Mobile navigation link has no bounding box');
      }
      expect(mobileHomeLinkBox.x).toBeGreaterThanOrEqual(0);
      expect(mobileHomeLinkBox.x + mobileHomeLinkBox.width)
        .toBeLessThanOrEqual(measurements.clientWidth);
      await page.getByRole('button', { name: 'Close menu' }).click();
    }
  });
});
