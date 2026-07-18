const CACHE_NAME = 'optimize-v600-day1-audio-v2';
const APP_SHELL = [
  './',
  './index.html',
  './profil.html',
  './progression.html',
  './organisation.html',
  './aujourdhui.html',
  './css/styles.css?v=6.0-audio2',
  './js/config.js',
  './js/app.js?v=6.0-audio2',
  './manifest.json',
  './favicon.png',
  './assets/icon-192.png',
  './assets/icon-512.png'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin.includes('cdn.jsdelivr.net')) return;

  event.respondWith(
    fetch(request)
      .then(response => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        return response;
      })
      .catch(() => caches.match(request).then(cached => cached || caches.match('./index.html')))
  );
});
