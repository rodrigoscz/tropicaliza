import { defineConfig } from "astro/config";

// Served as a subdirectory of the main site rather than its own subdomain,
// so every tool builds authority on the same host instead of on four
// separate ones. A Cloudflare Worker on novasanchez.com proxies
// /tropicaliza/* to this project's own deployment.
export default defineConfig({
  site: "https://novasanchez.com",
  base: "/tropicaliza",
  trailingSlash: "always",
});
