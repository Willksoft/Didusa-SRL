// Service worker retirado: este archivo existe solo para que los navegadores que ya tenían
// uno instalado lo reemplacen por este, borren todas las cachés y se desregistren.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => caches.delete(k)));
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: 'window' });
      clients.forEach(c => c.navigate(c.url));
    })()
  );
});

// Sin handler de fetch: todo va directo a la red.
