/* Ultraviolet configuration for GWhit’s Proxy.
   Works from a domain root or a GitHub Pages repository subpath. */
(() => {
  const root = typeof document !== "undefined" && document.currentScript
    ? new URL("../../", document.currentScript.src)
    : new URL("./", self.location.href);
  const path = (part) => new URL(part, root).pathname;

  self.__uv$config = {
    prefix: path("service/"),
    bare: path("bare/"),
    encodeUrl: Ultraviolet.codec.xor.encode,
    decodeUrl: Ultraviolet.codec.xor.decode,
    handler: path("static/uv/uv.handler.js"),
    bundle: path("static/uv/uv.bundle.js"),
    config: path("static/uv/uv.config.js"),
  };
})();
