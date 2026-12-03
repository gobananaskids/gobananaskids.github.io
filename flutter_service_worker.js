// The old Flutter version of this site installed a service worker that caches the app.
// This replacement removes that cache and unregisters itself, so returning visitors
// get the new site instead of the old cached one. Safe to keep; it does nothing for new visitors.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((c) => c.navigate(c.url));
  })());
});
