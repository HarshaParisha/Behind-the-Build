import { chromium, webkit } from 'playwright';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { once } from 'node:events';
import assert from 'node:assert/strict';
let version = 'test-v1';
const script = readFileSync('public/sw.js', 'utf8');
const server = createServer((req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  if (req.url === '/sw.js') {
    res.setHeader('Content-Type', 'application/javascript');
    return res.end(script.replace(/btb-studio-\d+/, 'btb-studio-' + version));
  }
  res.setHeader('Content-Type', 'text/html');
  res.end('<html><title>Local update test</title><body>Test</body></html>');
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const base = 'http://127.0.0.1:' + server.address().port;
try {
  for (const channel of ['chrome', 'msedge', 'webkit']) {
    version = 'test-v1';
    const b = channel === 'webkit' ? await webkit.launch() : await chromium.launch({ channel });
    try {
      const ctx = await b.newContext();
      const page = await ctx.newPage();
      await page.goto(base);
      if (!(await page.evaluate(() => 'serviceWorker' in navigator))) {
        console.log(channel, 'no service worker API in this browser engine');
        continue;
      }
      await page.evaluate(async () => {
        await navigator.serviceWorker.register('/sw.js');
        await navigator.serviceWorker.ready;
        await caches.open('unrelated');
      });
      await page.waitForFunction(() => navigator.serviceWorker.controller);
      version = 'test-v2';
      await page.evaluate(async () => {
        const r = await navigator.serviceWorker.ready;
        await r.update();
      });
      await page.waitForFunction(
        async () => Boolean((await navigator.serviceWorker.ready).waiting),
        null,
        { timeout: 10000 },
      );
      await page.close();
      const next = await ctx.newPage();
      await next.goto(base);
      await next.waitForFunction(
        async () => !(await caches.keys()).includes('btb-studio-test-v1'),
        null,
        { timeout: 10000 },
      );
      assert.deepEqual(await next.evaluate(async () => (await caches.keys()).sort()), [
        'btb-studio-test-v2',
        'unrelated',
      ]);
      console.log(
        channel,
        'PASS: update waited for close, cleared previous cache and preserved unrelated cache',
      );
    } finally {
      await b.close();
    }
  }
} finally {
  server.close();
}
