"use strict";
async function registerSW() {
  if (location.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(location.hostname)) {
    throw new Error("GWhit’s Proxy needs HTTPS. Enable HTTPS on your hosting provider, or test on localhost.");
  }
  if (!("serviceWorker" in navigator)) {
    throw new Error("This browser does not support service workers.");
  }
  const workerUrl = new URL("./uv-sw.js", document.baseURI);
  await navigator.serviceWorker.register(workerUrl, {
    scope: window.__uv$config.prefix,
    updateViaCache: "none"
  });
  await navigator.serviceWorker.ready;
}
