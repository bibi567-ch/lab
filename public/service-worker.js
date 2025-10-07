
const CACHE_NAME = 'campusconnect-v1';
const ASSETS = [
  '/public/index.html',
  '/manifest.json',
  '/styles/styles.css',
  '/src/app.main.js',
  '/src/core/database.js'
];

self.addEventListener('install', ev => {
  ev.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', ev => {
  ev.respondWith(
    caches.match(ev.request).then(resp => {
      return resp || fetch(ev.request);
    })
  );
});
