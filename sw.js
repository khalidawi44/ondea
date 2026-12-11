/* Ondéa : service worker. Incrémenter VERSION à chaque mise en ligne. */
const VERSION = 'ondea-v1.1.0';
const IMG = 'ondea-img-v1';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/icon-32.png', 'favicon.ico'];
const IMG_MAX = 600;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k !== IMG).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

async function trimImg() {
  const c = await caches.open(IMG); const ks = await c.keys();
  if (ks.length > IMG_MAX) await Promise.all(ks.slice(0, ks.length - IMG_MAX).map(k => c.delete(k)));
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    if (req.mode === 'navigate') {
      e.respondWith(caches.match('index.html', { ignoreSearch: true }).then(r => r || fetch(req)));
      return;
    }
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req)));
    return;
  }
  if (url.hostname === 'archive.org' && url.pathname.startsWith('/services/img/')) {
    const key = new Request(url.href, { mode: 'no-cors' });
    e.respondWith(caches.open(IMG).then(async c => {
      const hit = await c.match(key);
      if (hit) return hit;
      try {
        const r = await fetch(key);
        if (r && (r.ok || r.type === 'opaque')) { c.put(key, r.clone()).then(trimImg).catch(() => {}); }
        return r;
      } catch (err) { return Response.error(); }
    }));
  }
  /* audio et API : gérés par la page (IndexedDB), pas interceptés ici */
});
