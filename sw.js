const CACHE = "balance-turno-v1";
const CORE = ["./", "./index.html", "./manifest.json"];

self.addEventListener("install", evt => {
  evt.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)));
  self.skipWaiting();
});

self.addEventListener("activate", evt => {
  evt.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", evt => {
  evt.respondWith(
    caches.match(evt.request).then(res =>
      res ||
      fetch(evt.request).then(resp => {
        const copy = resp.clone();
        caches.open(CACHE).then(c => c.put(evt.request, copy));
        return resp;
      }).catch(() => caches.match("./"))
    )
  );
});
