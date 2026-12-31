import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { services, plans, rupees, durations } from '../content/services';
import { projects } from '../content/work';
const pages = [
  '/',
  '/work',
  '/services',
  '/about',
  '/leadership',
  '/careers',
  '/contact',
  '/start-a-project',
  '/booking',
  '/privacy',
  '/terms',
  ...services.map((s) => '/services/' + s.slug),
  ...projects.map((p) => '/case-studies/' + p.slug),
];
test('pages, layout, internal links and accessibility', async ({ page, request }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  const links = new Set<string>();
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const path of pages) {
    await page.setViewportSize({ width: 1440, height: 900 });
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    expect(sitemap).toContain('.in' + path + '</loc>');
    await expect(page.locator('h1')).toHaveCount(1);
    const body = await page.locator('body').innerText();
    if (/[-–—]/.test(body)) errors.push('Dash on ' + path);
    await page
      .locator('a[href]')
      .evaluateAll((els) => els.map((e) => e.getAttribute('href') || ''))
      .then((hrefs) => hrefs.forEach((h) => links.add(h.startsWith('#') ? path + h : h)));
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        Array.from(document.images, (img) => {
          img.loading = 'eager';
          return img.decode();
        }),
      );
    });
    for (const width of [1440, 1024, 768, 390, 320]) {
      await page.setViewportSize({ width, height: 850 });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (overflow > 1) errors.push(path + ' overflow ' + overflow + ' at ' + width);
    }
    {
      const audit = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze();
      for (const v of audit.violations)
        errors.push(
          path +
            ' ' +
            v.id +
            ' ' +
            v.nodes
              .map((n) => n.target)
              .slice(0, 2)
              .join(','),
        );
    }
  }
  for (const href of links) {
    if (href.startsWith('mailto:') || href.startsWith('https://')) continue;
    const link = new URL(href, 'http://127.0.0.1:3211');
    if (!pages.includes(link.pathname)) errors.push('unknown link ' + href);
    if (link.hash && link.hash !== '#main') {
      await page.goto(link.pathname);
      if (!(await page.locator(link.hash).count())) errors.push('unknown anchor ' + href);
    }
  }
  expect(errors).toEqual([]);
});
test('interactive components', async ({ page }) => {
  await page.goto('/');
  await page.getByText('Play studio film').click();
  await expect(page.locator('dialog')).toBeVisible();
  await expect
    .poll(() => page.locator('video').evaluate((v) => (v as HTMLVideoElement).currentTime))
    .toBeGreaterThan(0);
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog')).toBeHidden();
  await page.getByText('Explore work').click();
  await expect(page).toHaveURL(/#work/);
  for (let i = 0; i < 5; i++) {
    const before = await page.locator('blockquote').innerText();
    await page.getByLabel('Next testimonial').click();
    expect(await page.locator('blockquote').innerText()).not.toEqual(before);
  }
  await page.getByLabel('Previous testimonial').click();
  await expect(page.locator('figcaption')).toContainText('TechRoxx');
  for (const path of ['/', '/about', '/careers', ...services.map((s) => '/services/' + s.slug)]) {
    await page.goto(path);
    for (const el of await page.locator('main .list summary').all()) {
      await el.click();
      await expect(el.locator('..')).toHaveAttribute('open', '');
      await el.click();
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByLabel('Open menu').click();
  await page.locator('nav').getByText('Contact').click();
  await expect(page).toHaveURL(/contact/);
  await expect(page.locator('nav')).toBeHidden();
});
test('plan handoffs and location changes', async ({ page }) => {
  for (const s of services) {
    for (const [i, p] of plans.entries()) {
      await page.goto('/services/' + s.slug);
      await page.getByText('Choose ' + p).click();
      await expect(page.locator('select[name=service]')).toHaveValue(s.slug);
      await expect(page.locator('.amount strong')).toHaveText(rupees(s.fees[i]));
      await expect(page.locator('select[name=duration]')).toHaveValue(durations[i]);
      const next = (i + 1) % 3;
      await page.locator('select[name=duration]').selectOption(durations[next]);
      await expect(page.locator('[name=plan]:checked')).toHaveValue(plans[next]);
      await expect(page.locator('.amount strong')).toHaveText(rupees(s.fees[next]));
    }
  }
  await page.goto('/booking?service=design&plan=custom');
  await expect(page.locator('input[name=custom]')).toBeChecked();
  await page.getByText('Event location').click();
  await expect(page.locator('input[name=venue]')).toBeVisible();
  await page.getByText('Remote').click();
  await expect(page.locator('input[name=venue]')).toHaveCount(0);
});
test('validated local persistence, tampering and throttling', async ({
  page,
  request,
  baseURL,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/booking?service=tech-event-coverage&plan=premium');
  await page.getByText('Send enquiry').click();
  await expect(page.locator('input[name=name]')).toBeFocused();
  const data = {
    name: 'QA Fixture',
    phone: '+91 90000 00000',
    email: 'local@example.test',
    venue: 'Test venue',
    brief: 'Local verification only.',
  };
  for (const [k, v] of Object.entries(data)) await page.locator('[name=' + k + ']').fill(v);
  await page.route(
    '**/api/enquiries',
    (route) => route.fulfill({ status: 503, json: { message: 'Storage unavailable' } }),
    { times: 1 },
  );
  await page.getByText('Send enquiry').click();
  await expect(page.locator('form').getByRole('alert')).toContainText('Storage unavailable');
  await expect(page.locator('[name=brief]')).toHaveValue(data.brief);
  await page.getByText('Send enquiry').click();
  await expect(page.locator('h1')).toHaveText('Enquiry received.', { timeout: 12000 });
  const valid = {
    ...data,
    location: 'Event location',
    service: 'video-editing',
    plan: 'Starter',
    duration: '1 month',
  };
  const post = (d: Record<string, string | undefined>, origin = baseURL!) =>
    request.post('/api/enquiries', { data: d, headers: { origin } });
  for (const patch of [
    { price: '0' },
    { duration: '3 months' },
    { venue: '' },
    { phone: 'bad' },
    { website: 'spam' },
    { service: 'missing' },
    { plan: 'fake' },
  ])
    expect((await post({ ...valid, ...patch })).status()).toBe(400);
  expect((await post(valid, 'https://invalid.example')).status()).toBe(403);
  for (let i = 0; i < 3; i++) expect((await post(valid)).status()).toBe(201);
  expect((await post(valid)).status()).toBe(429);
});
