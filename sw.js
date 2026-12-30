'use strict';
// Update this revision whenever app assets change.
const REVISION = 'f68d91305ee3';
const SCOPE = new URL(self.registration.scope);
const PREFIX = 'cbe-workout-pwa:' + SCOPE.href + ':';
const CACHE_NAME = PREFIX + REVISION;
const assetNames = ['index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
const assets = assetNames.map(name => new URL(name, SCOPE).href);
const SHELL = assets[0];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(assets.map(url => new Request(url, {cache:'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await Promise.all((await caches.keys())
      .filter(name => name.startsWith(PREFIX) && name !== CACHE_NAME)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== SCOPE.origin || !url.pathname.startsWith(SCOPE.pathname)) return;

  // Treat the repo root and index.html as the same cached app shell.
  if (request.mode === 'navigate' &&
      (url.pathname === SCOPE.pathname || url.pathname === new URL(SHELL).pathname)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      return (await cache.match(SHELL)) || fetch(request);
    })());
    return;
  }

  const asset = assets.find(href => new URL(href).pathname === url.pathname);
  if (asset) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      return (await cache.match(asset)) || fetch(request);
    })());
  }
});
