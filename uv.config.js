/* Ultraviolet configuration for GWhit’s Proxy.
   Assets live at the repository root, including on GitHub Pages project sites. */
(() => {
  const root = typeof document !== "undefined" && document.currentScript
    ? new URL("./", document.currentScript.src)
    : new URL("./", self.location.href);
  const path = (part) => new URL(part, root).pathname;

  self.__uv$config = {
    prefix: path("service/"),
    bare: path("bare/"),
    encodeUrl: Ultraviolet.codec.xor.encode,
    decodeUrl: Ultraviolet.codec.xor.decode,
    handler: path("uv.handler.js"),
    bundle: path("uv.bundle.js"),
    config: path("uv.config.js"),
  };
})();
