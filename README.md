# GWhit’s Proxy

A refreshed Ultraviolet frontend based on the files supplied for the original project.

## Included
- Green terminal-inspired landing page and URL/search bar
- Ultraviolet bundle, client, handler, and service-worker libraries
- Root-level service worker with a repository-relative scope
- URL/path configuration that supports GitHub Pages project subpaths
- HTTPS/localhost validation with a readable error message

## Important: the Bare server is still required
Ultraviolet's browser frontend is not a complete proxy by itself. The configuration points to `bare/`, so a compatible Bare server must be deployed at that path (or `bare` in `static/uv/uv.config.js` must be changed to the URL of a Bare server you control). This package does not include a Bare backend, and the frontend cannot proxy sites until that endpoint exists and is reachable.

## Deploy
1. Upload the contents of this folder to a repository (keep the folder structure).
2. Enable GitHub Pages for the repository.
3. In the Pages settings, enable **Enforce HTTPS** when available.
4. Deploy a compatible Bare server at the configured `bare/` endpoint.
5. Open the HTTPS Pages URL. Test the home page first, then test proxying after the Bare endpoint is configured.

For local frontend testing, serve this folder from `http://localhost` using a local development server. Opening `index.html` directly with `file://` will not work.
