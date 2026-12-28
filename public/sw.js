const VERSION = "yot-manager-shell-v2";

self.addEventListener("install", (event) => {
  // Activate the new manager worker as soon as the browser downloads it.
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    // Remove only obsolete YOT-owned caches. The manager does not cache
    // authenticated pages, sessions, customer data, or orders.
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith("yot-manager-") && key !== VERSION).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  // Always use the network: account pages and order data must never be stale or cached.
  event.respondWith(fetch(request));
});
