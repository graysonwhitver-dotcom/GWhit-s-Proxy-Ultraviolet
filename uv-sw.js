/* Root-level worker so it can control the repository-relative /service/ path. */
importScripts("./uv.bundle.js", "./uv.config.js", "./uv.sw.js");

const uv = new UVServiceWorker();
self.addEventListener("fetch", (event) => {
  if (new URL(event.request.url).pathname.startsWith(self.__uv$config.prefix)) {
    event.respondWith(uv.fetch(event));
  }
});
