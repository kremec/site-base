// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: "https://www.subbyte.dev",
  integrations: [mdx(), sitemap()],
  build: { inlineStylesheets: "always" },

  vite: {
    plugins: [tailwindcss()],
  },
});
