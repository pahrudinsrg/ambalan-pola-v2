// Buku Kas Ambalan POLA: utamakan versi terbaru dari server, cache hanya untuk offline.
const CACHE = 'kas-ambalan-pola-v3';
const ASET = ['./', './index.html', './manifest.json', './icon.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c =>
    Promise.all(ASET.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})))));
});

self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('kas-ambalan-pola-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  e.respondWith(
    fetch(r, { cache: 'no-cache' })
      .then(res => {
        if (res.status === 200) {
          const salinan = res.clone();
          e.waitUntil(caches.open(CACHE).then(c => c.put(r, salinan)));
        }
        return res;
      })
      .catch(async () => {
        const c = await caches.open(CACHE);
        return (await c.match(r, { ignoreSearch: true }))
          || (r.mode === 'navigate' && await c.match('./index.html'))
          || Response.error();
      })
  );
});
