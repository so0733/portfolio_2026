import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route('https://**/*', route => route.abort());
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveClass(/light|dark/);
});

test('first toggle overrides the system theme and persists', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.getByRole('button', { name: '화면 테마 전환' }).click();
  await expect(page.locator('html')).toHaveClass(/light/);
  await expect(page.locator('footer')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveClass(/light/);
});

test('project details support keyboard navigation and return focus', async ({ page }) => {
  const trigger = page.getByRole('button', { name: 'Ardeo Shop 상세 보기' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const modal = page.getByRole('dialog', { name: 'Ardeo Shop' });
  await expect(modal).toBeVisible();
  await expect(modal.getByRole('button', { name: '상세 닫기' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(modal).toHaveCount(0);
  await expect(trigger).toBeFocused();
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden');
});

test('last project fits after desktop resizing', async ({ page }) => {
  const section = page.locator('#projects > section');
  for (const width of [1440, 768, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(section).toHaveCSS('height', '3600px');
    await section.evaluate(el => window.scrollBy(0, el.getBoundingClientRect().bottom - innerHeight));
    await expect.poll(() => page.locator('[data-card]').last().evaluate(el =>
      Math.abs(el.getBoundingClientRect().right - innerWidth * 0.9)
    )).toBeLessThan(3);
  }
});

test('copy rejection shows the address and allows a retry', async ({ page }) => {
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: {
      writeText: async () => { throw new Error('Denied'); }
    } });
  });
  const copy = page.getByRole('button', { name: 'Copy Address' });
  await copy.click();
  await expect(page.locator('#contact').getByRole('alert')).toContainText('so0733@naver.com');
  await page.evaluate(() => { navigator.clipboard.writeText = async () => {}; });
  await copy.click();
  await expect(page.getByText('Email Copied')).toBeVisible();
});

test('reduced motion enables native horizontal scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('#projects > section > div')).toHaveCSS('overflow-x', 'auto');
});

test.describe('touch', () => {
  test.use({ hasTouch: true });
  for (const width of [390, 820]) {
    test('skills and projects at ' + width + 'px', async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await expect(page.locator('.skill-description').first()).toHaveCSS('opacity', '1');
      await expect(page.locator('#projects > section > div')).toHaveCSS('overflow-x', 'auto');
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      await page.getByRole('button', { name: 'Ardeo Shop 상세 보기' }).tap();
      await expect(page.getByRole('dialog')).toBeVisible();
      await page.getByRole('button', { name: '상세 닫기' }).tap();
      await expect(page.getByRole('dialog')).toHaveCount(0);
    });
  }
});
