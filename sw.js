// Service worker:
//  - App shell (HTML/CSS/JS/icons): stale-while-revalidate.
const CACHE_NAME = 'grocery-v5';
const STATIC_ASSETS = [
  './',
  './index.html',
  './style.css',
  './print.css',
  './manifest.json',
  './main.js',
  './router.js',
  './state.js',
  './dom.js',
  './data.js',
  './keys.js',
  './icons.js',
  './ui.js',
  './storage.js',
  './session.js',
  './share.js',
  './screens/home.js',
  './screens/shop.js',
  './screens/summary.js',
  './screens/settings.js',
  './screens/history.js',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      // addAll fails the whole install if one asset 404s; tolerate misses.
      .then(c => Promise.all(STATIC_ASSETS.map(a => c.add(a).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Stale-while-revalidate for the app shell.
  e.respondWith(
    caches.match(req).then(cached => {
      const fetching = fetch(req).then(resp => {
        if (resp && resp.status === 200 && url.origin === location.origin) {
          const copy = resp.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        return resp;
      }).catch(() => cached);
      return cached || fetching;
    })
  );
});
