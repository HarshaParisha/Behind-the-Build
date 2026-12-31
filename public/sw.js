const CACHE = 'btb-studio-3';
const pages = new Set([
  '/',
  '/work',
  '/about',
  '/leadership',
  '/services',
  '/contact',
  '/careers',
  '/privacy',
  '/terms',
  '/start-a-project',
]);
const offline = '/offline.html';
self.addEventListener('install', (event) =>
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll([offline, '/btb-192.png', '/btb-512.png'])),
  ),
);
self.addEventListener('activate', (event) =>
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith('btb-studio-') && key !== CACHE) await caches.delete(key);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (
    request.method !== 'GET' ||
    url.origin !== self.location.origin ||
    request.headers.has('RSC') ||
    request.headers.has('range') ||
    url.pathname.startsWith('/api/')
  )
    return;
  const navigation = request.mode === 'navigate';
  const asset =
    url.pathname.startsWith('/_next/static/') || /^\/[\w-]+\.(woff2|webp|png)$/.test(url.pathname);
  if (!navigation && !asset) return;
  if (request.cache === 'only-if-cached' && request.mode !== 'same-origin') return;
  const save =
    asset ||
    (!url.search &&
      (pages.has(url.pathname) || /^\/(services|case-studies)\/[a-z0-9-]+$/.test(url.pathname)));
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      if (url.pathname.startsWith('/_next/static/')) {
        const hit = await cache.match(request);
        if (hit) return hit;
      }
      let result;
      try {
        result = await fetch(request, { cache: 'no-cache' });
      } catch {
        if (!navigation) return Response.error();
        return (
          (save && (await cache.match(request))) || (await cache.match(offline)) || Response.error()
        );
      }
      if (
        save &&
        result.status === 200 &&
        (!navigation || result.headers.get('content-type')?.includes('text/html')) &&
        !result.redirected &&
        !/no-store|private/.test(result.headers.get('cache-control') || '')
      ) {
        try {
          await cache.put(request, result.clone());
        } catch {}
      }
      return result;
    })(),
  );
});
