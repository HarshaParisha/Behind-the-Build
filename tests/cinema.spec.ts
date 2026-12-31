import { test, expect } from '@playwright/test';
test('cinema, favicon and compact work views', async ({ page, request }) => {
  const ico = await request.get('/favicon.ico');
  expect(ico.status()).toBe(200);
  expect((await ico.body()).length).toBeGreaterThan(1000);
  for (const [width, height] of [
    [1366, 768],
    [390, 844],
    [844, 390],
    [320, 568],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto('/work');
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        Array.from(document.querySelectorAll<HTMLImageElement>('.cover img'), (i) => {
          i.loading = 'eager';
          return i.decode();
        }),
      );
    });
    await page.screenshot({ path: 'review/index-' + width + '.png' });
    await page.getByLabel('List view').click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
    await page.goto('/');
    await page.getByText('Play studio film').click();
    const modal = page.locator('dialog');
    await expect
      .poll(() => page.locator('video').evaluate((v) => (v as HTMLVideoElement).currentTime))
      .toBeGreaterThan(0);
    expect(await modal.evaluate((d) => d.scrollHeight - d.clientHeight)).toBeLessThanOrEqual(1);
    await expect
      .poll(() => page.locator('video').evaluate((v) => v.clientHeight))
      .toBeGreaterThan(height * 0.65);
    await page.getByLabel('Pause film').click();
    await page.screenshot({ path: 'review/film-' + width + '.png' });
    await page.getByLabel('Film description').click();
    await expect(page.locator('#transcript')).toBeVisible();
    await page.getByText('Continue film').click();
    await page.getByLabel('Expand film').click();
    await expect
      .poll(() => page.locator('video').evaluate((v) => v.clientHeight))
      .toBeGreaterThan(height * 0.88);
    await page.getByLabel('Close film').click();
    await expect(modal).not.toBeVisible();
  }
});
