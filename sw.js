const CACHE_NAME = 'gtest-poster-v1';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './data/domains.js',
  './data/questions-d01.js',
  './data/questions-d02.js',
  './data/questions-d03.js',
  './data/questions-d04.js',
  './data/questions-d05.js',
  './data/questions-d06.js',
  './data/questions-d07.js',
  './data/questions-d08.js',
  './data/questions-d09.js',
  './data/questions-d10.js',
  './data/terms-d01.js',
  './data/terms-d02.js',
  './data/terms-d03.js',
  './data/terms-d04.js',
  './data/terms-d05.js',
  './data/terms-d06.js',
  './data/terms-d07.js',
  './data/terms-d08.js',
  './data/terms-d09.js',
  './data/terms-d10.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
