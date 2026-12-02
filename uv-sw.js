/* Root-level worker so it can control the /service/ path on GitHub Pages. */
importScripts("./static/uv/uv.bundle.js", "./static/uv/uv.config.js", "./static/uv/uv.sw.js");
const uv = new UVServiceWorker();
self.addEventListener("fetch", (event) => {
  if (new URL(event.request.url).pathname.startsWith(self.__uv$config.prefix)) {
    event.respondWith(uv.fetch(event));
  }
});
