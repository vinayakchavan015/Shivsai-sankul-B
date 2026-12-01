const CACHE_NAME = 'shivsai-b-wing-v1';
const CORE = ['./', './index.html', './manifest.json', './pwa-192x192.png', './pwa-512x512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(CORE).catch(() => {})).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET') return; const u = new URL(e.request.url); if (u.origin !== self.location.origin) return; e.respondWith(fetch(e.request).then(r => { if (r && r.status === 200) { const cl = r.clone(); caches.open(CACHE_NAME).then(c => c.put(e.request, cl)).catch(() => {}); } return r; }).catch(() => caches.match(e.request).then(c => c || caches.match('./index.html')))); });