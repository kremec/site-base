// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://www.subbyte.dev",
  integrations: [mdx(), sitemap()],
  build: { inlineStylesheets: "always" },

  vite: {
    plugins: [tailwindcss()],
  },
});
