// Офлайн-режим «Плана 2027». Положи рядом с index.html.
// Сначала открывает сохранённую копию (быстро и без сети), потом тихо скачивает новую.
const CACHE = 'plan2027';

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.add(new Request('./', { cache: 'reload' }))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match('./');
    const fresh = fetch(e.request).then((r) => { if (r.ok) return cache.put('./', r.clone()).then(() => r); return r; });
    if (!saved) return fresh;
    e.waitUntil(fresh.catch(() => {}));
    return saved;
  })());
});
