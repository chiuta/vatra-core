/* VATRA — service worker (din TRONUL). Apache-2.0 — Alexio.
 * index.html: network-first (cade pe cache dacă nu e rețea).
 * Fișiere proprii + Leaflet (cdnjs): cache, reîmprospătate în fundal.
 * /api/*, tile-uri OSM și orice altceva: doar rețea (niciodată din cache).
 * La schimbarea versiunii, cache-urile vechi sunt șterse. */
'use strict';
importScripts('app.config.js');
const PREFIX = self.VATRA_APP.id + '-';
const CACHE = PREFIX + self.VATRA_APP.version;
const CORE = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './app.config.js', './app.js', './fedi.js', './compare.js', './mail.js', './app.css', './geo.js', './i18n.js', './nostr.js',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css', 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(CORE.map(u => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.includes('/api/') || url.pathname === '/health' || url.pathname.endsWith('/version.json')) return; // doar rețea
  const own = url.origin === self.location.origin;
  if (url.pathname.endsWith('/reports.json')) { // raportările: rețea întâi, cache doar fără rețea
    e.respondWith(fetch(req).then(r => {
      if (r.ok) { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(req, c)); }
      return r;
    }).catch(() => caches.match(req)));
    return;
  }
  const isApp = own && (req.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname.endsWith('/'));
  if (isApp) {
    e.respondWith(fetch(req).then(r => {
      if (r.ok) { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(req, c)); }
      return r;
    }).catch(() => caches.match(req).then(m => m || caches.match('./index.html'))));
    return;
  }
  if (own || url.href.startsWith(self.VATRA_APP.data) || url.hostname === 'cdnjs.cloudflare.com') {
    e.respondWith(caches.match(req).then(cached => {
      const net = fetch(req).then(r => {
        if (r.ok) { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(req, c)); }
        return r;
      }).catch(() => cached);
      return cached || net;
    }));
  }
});
