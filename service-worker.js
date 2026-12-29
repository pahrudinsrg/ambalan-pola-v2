const CACHE_NAME = 'kas-ambalan-pola-v1';
const ASSETS_TO_CACHE = [
  '/kas-ambalan-pola/',
  '/kas-ambalan-pola/index.html',
  '/kas-ambalan-pola/manifest.json',
  '/kas-ambalan-pola/icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
