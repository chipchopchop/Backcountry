// Backcountry, kept on the phone so it opens like an app and works with no signal.
// Pages: newest version when you are online, the kept one when you are not. three.js and pictures: kept, they do not change.
// Your jumps, crew and mountains are NOT in here. They are saved separately and nothing in this file touches them.
const VERSION = 'backcountry-v71';
const CORE = ['./', 'index.html', 'body.html', 'terra.html', 'three.min.js', 'manifest.json', 'icon.png', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const PAGE = /(\/|\.html|manifest\.json)$/;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.allSettled(CORE.map(u => c.add(new Request(u, { cache: 'reload' }))))).then(() => self.skipWaiting()));
});
// other tools on the same site keep their own caches, so only ever clear this game's old ones
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('backcountry-') && n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
const soon = (p, ms) => new Promise((ok, no) => { const t = setTimeout(() => no(new Error('slow')), ms); p.then(v => { clearTimeout(t); ok(v); }, x => { clearTimeout(t); no(x); }); });

self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(new URL('./', location.href).pathname)) return;   // map data goes straight to the map services
  e.respondWith((async () => {
    const c = await caches.open(VERSION), kept = () => c.match(q, { ignoreSearch: true });
    if (!PAGE.test(u.pathname)) { const hit = await kept(); if (hit) return hit; }
    try {
      const r = await soon(fetch(q), 6000);
      if (r.ok && r.status === 200 && !u.search) c.put(q, r.clone());
      return r;
    } catch (x) {
      const hit = await kept() || (q.mode === 'navigate' && await c.match('index.html'));
      return hit || new Response('No signal, and this page has not been opened before.', { status: 503, headers: { 'Content-Type': 'text/plain' } });
    }
  })());
});
