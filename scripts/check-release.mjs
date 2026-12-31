import { chromium, firefox, webkit } from 'playwright';
import { readFileSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const baseURL = process.env.REVIEW_URL || 'http://127.0.0.1:3234';
const report = 'review/release';
mkdirSync(report, { recursive: true });
const engines = {
  chrome: [chromium, 'chrome'],
  edge: [chromium, 'msedge'],
  firefox: [firefox],
  webkit: [webkit],
};
for (const name of (process.env.ENGINES || 'chrome,edge,firefox,webkit').split(',')) {
  const [engine, channel] = engines[name];
  let browser;
  try {
    browser = await engine.launch({ channel });
    const context = await browser.newContext({ baseURL, reducedMotion: 'no-preference' });
    if (process.env.REVIEW_COOKIE) {
      const cookies = readFileSync(process.env.REVIEW_COOKIE, 'utf8')
        .split(/\r?\n/)
        .map((line) => line.replace(/^#HttpOnly_/, ''))
        .filter((line) => line && !line.startsWith('#'))
        .map((line) => line.split('\t'))
        .filter((a) => a.length === 7 && new URL(baseURL).hostname === a[0])
        .map((a) => ({ name: a[5], value: a[6], url: baseURL }));
      await context.addCookies(cookies);
    }
    const p = await context.newPage();
    p.setDefaultTimeout(30000);
    const failures = new Set();
    p.on('pageerror', (e) => failures.add(e.message.slice(0, 140)));
    p.on('console', (m) => {
      if (m.type() === 'error')
        failures.add(new URL(p.url()).pathname + ' ' + m.text().slice(0, 140));
    });
    const sitemap = await context.request.get('/sitemap.xml');
    assert.equal(sitemap.status(), 200);
    const routes = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map(
      (m) => new URL(m[1]).pathname,
    );
    assert.equal(routes.length, 20);
    for (const route of routes) {
      const r = await p.goto(route, { waitUntil: 'domcontentloaded' });
      assert.equal(r.status(), 200, route);
      if (route === '/')
        await p.waitForFunction(() => !!navigator.serviceWorker?.controller, null, {
          timeout: 20000,
        });
      await p.waitForSelector('h1');
      await p.evaluate(() => document.fonts.ready);
      for (const width of [1440, 1280, 768, 390, 320]) {
        await p.setViewportSize({ width, height: width === 1280 ? 720 : 850 });
        const delta = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        if (delta > 1) failures.add(route + ' ' + width + ' overflow ' + delta);
      }
    }
    await p.setViewportSize({ width: 1280, height: 800 });
    await p.goto('/booking?service=tech-event-coverage&plan=premium');
    await p.getByText('Remote', { exact: true }).click();
    await p.getByText('Event location', { exact: true }).click();
    await p.waitForSelector('input[name=venue]');
    await p.waitForTimeout(700);
    await p
      .locator('.fields fieldset')
      .first()
      .screenshot({ path: report + '/' + name + '-location.png' });
    if (await p.getByText('Preview only', { exact: true }).count()) {
      for (const [key, value] of Object.entries({
        name: 'Sample Client',
        email: 'qa@example.test',
        phone: '9000000000',
        venue: 'Sample venue',
        brief: 'Preview validation only',
      }))
        await p.locator('[name=' + key + ']').fill(value);
      await p.getByRole('button', { name: 'Check sample enquiry' }).click();
      await p.getByText('Preview complete.').waitFor();
      console.log(name, 'preview validation passed');
    }
    await p.goto('/');
    await p.getByText('Play studio film').click();
    await p.waitForFunction(() => document.querySelector('video')?.currentTime > 0);
    console.log(
      name,
      'video',
      await p.locator('video').evaluate((v) => [v.currentTime, v.error?.message]),
    );
    await p.getByLabel('Close film').click();
    await p.locator('dialog').waitFor({ state: 'hidden' });
    await p.locator('nav').getByText('Work', { exact: true }).click();
    await p.waitForURL('**/work');
    await p.locator('.project').first().click();
    await p.waitForURL('**/case-studies/consistency-ai');
    const manifest = await context.request.get('/manifest.webmanifest');
    assert.equal((await manifest.json()).display, 'standalone');
    const ready = await p.evaluate(() =>
      Promise.race([
        navigator.serviceWorker
          ?.getRegistration()
          .then((r) => !!r?.active && !!navigator.serviceWorker.controller),
        new Promise((r) => setTimeout(() => r(false), 16000)),
      ]),
    );
    if (channel) {
      const cdp = await context.newCDPSession(p);
      const check = await cdp.send('Page.getInstallabilityErrors');
      console.log(
        name,
        'installability',
        check.installabilityErrors.map((e) => e.errorId),
      );
    }
    console.log(
      name,
      routes.length,
      'routes, 5 widths, service worker',
      ready,
      'issues',
      Array.from(failures).slice(0, 6),
    );
    if (failures.size || !ready) process.exitCode = 1;
  } catch (e) {
    console.error(name, e.message.slice(0, 1300));
    process.exitCode = 1;
  } finally {
    await browser?.close();
  }
}
