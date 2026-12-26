// Retire only the old district viewer cache, never any other site cache or data.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await caches.delete('rznamah-v1');
    await self.clients.claim();
  })());
});
