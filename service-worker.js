/* STAY IN CONTROL PWA service worker — scoped to the GitHub Pages project */
const CACHE_NAME = 'stay-in-control-shell-v1';
const BASE = new URL('./', self.registration.scope);
const CORE_ASSETS = [
  new URL('./', BASE).href,
  new URL('./index.html', BASE).href,
  new URL('./manifest.webmanifest', BASE).href,
  new URL('./icons/icon-192.png', BASE).href,
  new URL('./icons/icon-512.png', BASE).href,
  new URL('./icons/icon-512-maskable.png', BASE).href
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('stay-in-control-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request, {ignoreSearch: true});
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok && (url.pathname.startsWith(new URL('./', self.registration.scope).pathname))) {
        cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      if (request.mode === 'navigate') {
        return (await cache.match(new URL('./index.html', BASE).href)) || Response.error();
      }
      return Response.error();
    }
  })());
});
