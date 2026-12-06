'use strict';

const cachePrefix = 'hairstyle-boards-';
const release = '2026-12-07.1';
const shellCache = cachePrefix + 'shell-' + release;
const imageCache = cachePrefix + 'images-' + release;
const scope = self.registration.scope;
const index = new URL('index.html', scope).href;
const books = ['cut1', 'cut2', 'cut3', 'cut4', 'bob1', 'bob2', 'bob3', 'bob4', 'bob5', 'perm6', 'perm7', 'perm8'];
const shell = [
  'index.html', 'style.css', 'bob-3d.css', 'catalog.js', 'lessons.js', 'app.js',
  'bob-geometry.js', 'bob-markers.js', 'bob-3d.js', 'pwa.js',
  'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png',
  ...books.map(book => 'assets/visuals/' + book + '-view0.webp'),
  ...[11, 18, 19, 20, 21, 27, 28, 29, 30, 42, 43].map(page => 'assets/bob1/' + String(page).padStart(3, '0') + '.webp'),
  ...[1, 2, 3].map(angle => 'assets/visuals/bob1-view' + angle + '.webp'),
].map(path => new URL(path, scope).href);
const shellFiles = new Set(shell);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(shellCache).then(cache => cache.addAll(shell)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(cachePrefix) && key !== shellCache && key !== imageCache)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function image(request) {
  const cache = await caches.open(imageCache);
  const stored = await cache.match(request);
  if (stored) return stored;
  const response = await fetch(request);
  if (response.ok && response.headers.get('content-type')?.startsWith('image/')) {
    try { await cache.put(request, response.clone()); }
    catch { /* Image remains available when the browser has filled its storage quota. */ }
  }
  return response;
}

async function navigation(request) {
  try { return await fetch(request); }
  catch { return await (await caches.open(shellCache)).match(index) || Response.error(); }
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  if (request.mode === 'navigate') {
    event.respondWith(navigation(request));
  } else if (shellFiles.has(request.url)) {
    event.respondWith(caches.open(shellCache).then(cache => cache.match(request)).then(hit => hit || fetch(request)));
  } else if (request.destination === 'image' && request.url.startsWith(new URL('assets/', scope).href)) {
    event.respondWith(image(request));
  }
});
