const CACHE = 'mm-imports-v10';
const ARQUIVOS = ['./', 'index.html', 'style.css?v=10', 'app.js?v=10', 'manifest.json', 'assets/logo.png', 'assets/icon-192.png', 'assets/icon-512.png', 'assets/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const mesmaOrigem = new URL(e.request.url).origin === location.origin;
  e.respondWith(
    fetch(mesmaOrigem ? new Request(e.request.url, { cache: 'no-cache' }) : e.request)
      .then(r => {
        if (mesmaOrigem && r.ok) {
          const copia = r.clone();
          caches.open(CACHE).then(c => c.put(e.request, copia));
        }
        return r;
      })
      .catch(() => caches.match(e.request))
  );
});
