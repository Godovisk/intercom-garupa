const C = 'intercom-garupa-v2';
const FILES = ['./', 'index.html', 'qrcode.js', 'jsQR.js', 'mqtt.min.js', 'manifest.json', 'icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))); self.clients.claim(); });
// Rede primeiro (pega atualizações), com limite de 3 s; sem rede, usa a cópia salva.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(C);
    try {
      const r = await Promise.race([fetch(e.request), new Promise((_, no) => setTimeout(no, 3000))]);
      if (r.ok) cache.put(e.request, r.clone());
      return r;
    } catch (x) {
      return (await cache.match(e.request, { ignoreSearch: true })) || (await cache.match('index.html')) || Response.error();
    }
  })());
});
