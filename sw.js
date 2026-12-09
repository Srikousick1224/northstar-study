const CACHE = 'northstar-shell-v7';
const CORE = ['/', '/styles.css', '/app.js', '/mark.svg', '/manifest.webmanifest'];
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await Promise.all(CORE.map(async asset => {
    const response = await fetch(asset, { cache: 'reload' });
    if (!response.ok) throw new Error(`Failed to precache ${asset}: ${response.status}`);
    await cache.put(asset, response);
  }));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    try {
      const response = await fetch(event.request);
      if (response.ok) await caches.open(CACHE).then(cache => cache.put(event.request, response.clone()));
      return response;
    } catch {
      return (await caches.match(event.request)) || caches.match('/');
    }
  })());
});

