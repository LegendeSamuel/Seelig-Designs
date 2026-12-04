import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://seelig-designs.eu",
  output: "static",
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes("/impressum/") &&
        !page.includes("/datenschutz/") &&
        !page.includes("/cv/print/") &&
        !page.includes("/404"),
    }),
  ],
  vite: {
    build: {
      target: "esnext",
    },
  },
});
