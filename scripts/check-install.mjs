import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const baseURL = process.env.REVIEW_URL || 'http://127.0.0.1:3101';
for (const channel of ['chrome', 'msedge']) {
  const context = await chromium.launchPersistentContext('', { channel, headless: true, baseURL });
  try {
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
    const page = context.pages()[0];
    await page.goto(baseURL + '/');
    await page.waitForFunction(() => navigator.serviceWorker?.controller, null, { timeout: 16000 });
    const session = await context.newCDPSession(page);
    const manifest = await session.send('Page.getAppManifest');
    console.log(
      channel,
      'manifest',
      manifest.errors.map((e) => e.message),
    );
    const errors = (await session.send('Page.getInstallabilityErrors')).installabilityErrors;
    console.log(
      channel,
      'installability',
      errors.map((e) => e.errorId),
    );
    assert.equal(errors.length, 0);
    const manifestId = baseURL + '/';
    const installed = await session.send('PWA.install', {
      manifestId,
      installUrlOrBundleUrl: manifestId,
    });
    console.log(channel, 'installed', JSON.stringify(installed));
    const state = await session.send('PWA.getOsAppState', { manifestId });
    console.log(channel, 'verified', Boolean(state));
    await session.send('PWA.uninstall', { manifestId });
  } catch (e) {
    console.error(channel, e.message.slice(0, 180));
    process.exitCode = 1;
  } finally {
    await context.close();
  }
}
