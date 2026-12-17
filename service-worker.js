const CACHE_NAME = "chi-shopping-shell-v2";
const CACHE_PREFIX = "chi-shopping-shell-";
const SHELL = [
  "/Chi-shopping/",
  "/Chi-shopping/index.html",
  "/Chi-shopping/manifest.json",
  "/Chi-shopping/icon-192.png",
  "/Chi-shopping/icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(
        SHELL.map(url => new Request(url, {cache: "reload"}))
      ))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys
        .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map(key => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || request.method !== "GET") return;

  const freshRequest = new Request(request.url, {
    cache: "no-cache",
    credentials: request.credentials,
    headers: request.headers,
    redirect: request.redirect
  });

  event.respondWith(
    fetch(freshRequest)
      .then(response => {
        if (response.ok && response.type === "basic") {
          return caches.open(CACHE_NAME)
            .then(cache => cache.put(request, response.clone()))
            .catch(error => {
              console.error("Could not update the offline cache.", error);
            })
            .then(() => response);
        }
        return response;
      })
      .catch(() => caches.open(CACHE_NAME)
        .then(cache => cache.match(request))
        .then(response => {
          if (response) return response;
          throw new Error("No cached response is available while offline.");
        }))
  );
});
