/**
 * Service Worker — Materiali Didattici Arabo
 * Strategia: Cache-first per asset statici, network-first per HTML.
 */

const CACHE_NAME = 'arabo-v2';

const PRECACHE_ASSETS = [
  '/',
  '/index.html',
  '/alfabeto.html',
  '/ricerca.html',
  '/risorse.html',
  '/assets/style.css',
  '/assets/components.css',
  '/assets/site.js',
  '/assets/sidebar.js',
  '/manifest.json',
  '/lezioni/index.html',
  '/lezioni/singolare-duale-plurale.html',
  '/lezioni/pronomi-dimostrativi.html',
  '/lezioni/pronomi-personali.html',
  '/lezioni/lam-solare-lunare.html',
  '/lezioni/articolo-determinativo.html',
  '/esercizi/index.html',
  '/esercizi/2026-03-28.html',
  '/vocabolario/index.html',
  '/vocabolario/data.js',
  '/vocabolario/flashcard.html',
  '/appunti/index.html',
  '/appunti/articolo-e-tanwin.html',
];

/* ── Install: precache ── */
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

/* ── Activate: pulisce cache vecchie ── */
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

/* ── Fetch: cache-first per asset, network-first per navigazione ── */
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;

  const url = new URL(e.request.url);

  // Richieste esterne (Google Fonts, CDN) → solo network
  if (url.origin !== self.location.origin) return;

  // HTML → network-first (contenuto aggiornato), con fallback cache
  if (e.request.headers.get('accept')?.includes('text/html')) {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
          return res;
        })
        .catch(() => caches.match(e.request))
    );
    return;
  }

  // Asset statici (CSS, JS) → cache-first
  e.respondWith(
    caches.match(e.request).then((cached) => {
      if (cached) return cached;
      return fetch(e.request).then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
        return res;
      });
    })
  );
});
