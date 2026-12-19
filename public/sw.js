const CACHE_VERSION = 'sitpanda-v12';
const CORE_ASSETS = [
  '/',
  '/offline/',
  '/assets/css/main.css?v=12',
  '/assets/css/calculator.css?v=12',
  '/assets/js/main.js?v=12',
  '/assets/js/search.js?v=12',
  '/assets/js/utils.js?v=12',
  '/assets/js/calculator-core.js?v=12',
  '/assets/img/favicon.svg',
  '/manifest.json'
];

// Install: Pre-cache core shell & offline fallback
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

// Activate: Clean up old cache versions
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_VERSION)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// Fetch: Network-First for HTML/JSON, Cache-First for Static Assets
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== location.origin) return;

  const isHtml = request.headers.get('accept')?.includes('text/html') || url.pathname.endsWith('/');
  const isData = url.pathname.startsWith('/data/') || url.pathname === '/search-index.json';

  if (isHtml || isData) {
    // Network-First so tax slabs and content stay fresh
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then((cached) => cached || caches.match('/offline/'))
        )
    );
  } else {
    // Cache-First for CSS, JS, and Images
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        });
      })
    );
  }
});
