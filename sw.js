// Oefentafel service worker, versie 2026-12-10c
const CACHE = 'oefentafel-2026-12-10c';
const BESTANDEN = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BESTANDEN)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('oefentafel-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Eerst online proberen (zo krijg je updates), anders de opgeslagen versie (offline).
// Bij een trage verbinding na 4 seconden alvast de opgeslagen versie tonen.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const isPagina = req.mode === 'navigate';
  const online = fetch(req).then(r => {
    // Alleen goede antwoorden bewaren: geen foutpagina's of halve downloads.
    if (r.ok && r.type === 'basic'){ const kopie = r.clone(); caches.open(CACHE).then(c => c.put(req, kopie)); }
    return r;
  });
  const opgeslagen = () => caches.match(req, { ignoreSearch: isPagina })
    .then(r => r || (isPagina ? caches.match('./index.html') : undefined));
  e.respondWith(new Promise(klaar => {
    let gedaan = false;
    const geef = r => { if (!gedaan && r){ gedaan = true; klaar(r); } };
    const timer = setTimeout(() => opgeslagen().then(geef), 4000);
    online.then(r => { clearTimeout(timer); if (r.ok || !gedaan) geef(r); })
      .catch(() => { clearTimeout(timer); opgeslagen().then(r => r ? geef(r) : geef(Response.error())); });
  }));
  e.waitUntil(online.catch(() => {}));
});
