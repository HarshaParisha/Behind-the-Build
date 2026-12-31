import { test, expect } from '@playwright/test';
import { services, plans, durations, rupees } from '../content/services';
test('the header responds to scroll and keeps the logo width', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 820 });
  await page.goto('/');
  const header = page.locator('header');
  const logo = header.locator('.mark');
  await expect(logo).toHaveCSS('width', '94px');
  await page.mouse.move(1200, 650);
  await page.mouse.wheel(0, 540);
  await expect(header).toHaveAttribute('data-away', '');
  await page.mouse.wheel(0, -100);
  await expect(header).not.toHaveAttribute('data-away', '');
  await expect(logo).toHaveCSS('width', '94px');
  for (const [width, size] of [
    [768, 82],
    [390, 76],
    [320, 76],
  ]) {
    await page.setViewportSize({ width, height: 844 });
    await expect(logo).toHaveCSS('width', size + 'px');
  }
  await page.getByLabel('Open menu').click();
  await page.keyboard.press('Escape');
  await expect(page.getByLabel('Open menu')).toBeFocused();
});
test('motion preferences, manual stepping, drag and service focus', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const position = () =>
    page
      .locator('.print')
      .first()
      .evaluate((e) => (e as HTMLElement).style.transform);
  const initial = await position();
  await expect(page.locator('.gallery button')).toHaveCount(0);
  const gallery = page.locator('.projection');
  await page.waitForTimeout(210);
  expect(await position()).toEqual(initial);
  await gallery.press('ArrowRight');
  await expect.poll(position).not.toEqual(initial);
  await gallery.press('ArrowLeft');
  await expect.poll(position).toEqual(initial);
  await page.mouse.move(735, 675);
  await page.mouse.down();
  await page.mouse.move(499, 675, { steps: 8 });
  await page.mouse.up();
  await expect.poll(position).not.toEqual(initial);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.mouse.click(20, 180);
  const active = await position();
  await expect.poll(position).not.toEqual(active);
  await gallery.hover();
  const paused = await position();
  await page.waitForTimeout(220);
  expect(await position()).toEqual(paused);
  await page.mouse.move(20, 180);
  await expect.poll(position).not.toEqual(paused);
  const panels = page.locator('.discipline');
  await panels.nth(2).hover();
  await expect(panels.nth(2)).toHaveClass(/featured/);
  await panels.nth(4).focus();
  await expect(panels.nth(4)).toHaveClass(/featured/);
  await page.locator('.facts').scrollIntoViewIfNeeded();
  await expect(page.locator('.facts dd')).toHaveText(['50+', '150+', '98%', '5+']);
});
test('work views, comparison totals and shortcuts', async ({ page }) => {
  await page.goto('/work');
  await page.getByLabel('List view').click();
  await expect(page.locator('.rows .project')).toHaveCount(4);
  await page.getByLabel('Grid view').click();
  await expect(page.locator('.rows')).toHaveCount(0);
  await page.locator('.project').first().click();
  await page.locator('.nextStory').click();
  await expect(page.locator('h1')).toHaveText('DelusionAI');
  await page.goto('/services');
  for (const [i, tier] of plans.entries()) {
    await page.getByRole('button', { name: tier }).click();
    await expect(page.getByText('Total for ' + durations[i])).toBeVisible();
    await expect(page.locator('.price')).toHaveText(services.map((s) => rupees(s.fees[i])));
  }
  await page.goto('/privacy');
  await page.locator('aside a').last().click();
  await expect(page).toHaveURL(/#contact/);
  await expect(page.locator('#contact')).toBeInViewport();
});
