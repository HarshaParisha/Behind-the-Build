import { test, expect } from '@playwright/test';
test('app installation assets, offline and privacy boundaries', async ({
  page,
  context,
  request,
}) => {
  const manifest = await (await request.get('/manifest.webmanifest')).json();
  expect(manifest.display).toBe('standalone');
  for (const icon of manifest.icons) expect((await request.get(icon.src)).status()).toBe(200);
  const response = await page.goto('/');
  expect(response?.headers()['content-security-policy']).toContain("frame-ancestors 'none'");
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/work');
  await page.locator('.cover').first().scrollIntoViewIfNeeded();
  expect((await page.locator('.cover').first().boundingBox())!.height).toBeLessThanOrEqual(342);
  await page.screenshot({ path: 'review/work-updated.png' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/booking');
  await page.locator('.selection').screenshot({ path: 'review/packages-updated.png' });
  await page.evaluate(async () => {
    await fetch('/api/enquiries', { method: 'POST', body: '{}' });
  });
  const keys = await page.evaluate(async () =>
    (await (await caches.open('btb-studio-3')).keys()).map((x) => x.url),
  );
  expect(keys.some((url) => /\/booking|\/api\//.test(url))).toBe(false);
  await context.setOffline(true);
  await page.goto('/booking');
  await expect(page.locator('h1')).toContainText('offline');
  await page.goto('/work');
  await expect(page.locator('h1')).toContainText('Selected work');
});
