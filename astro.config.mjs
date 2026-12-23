import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://vintagecounter.yapplic.com",
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith("/app/"),
      i18n: {
        defaultLocale: "en",
        locales: { en: "en", es: "es", ca: "ca" },
      },
    }),
  ],
});
