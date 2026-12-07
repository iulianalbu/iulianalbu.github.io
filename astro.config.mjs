// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { SITE_URL } from "./src/consts.ts";
import { isNoindexRoute } from "./src/utils/seo.ts";

export default defineConfig({
  site: SITE_URL,
  integrations: [
    sitemap({
      filter: (page) => !isNoindexRoute(new URL(page).pathname),
    }),
  ],
  fonts: [
    {
      name: "DeFonte Plus",
      cssVariable: "--font-defonte",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            // Léger covers text and headings (400/500), keeping the light look.
            weight: "100 500",
            style: "normal",
            src: ["./src/assets/fonts/DeFontePlus-Leger.woff2"],
          },
          {
            weight: 600,
            style: "normal",
            src: ["./src/assets/fonts/DeFontePlus-DemiGras.woff2"],
          },
          {
            weight: "700 900",
            style: "normal",
            src: ["./src/assets/fonts/DeFontePlus-Gros.woff2"],
          },
        ],
      },
    },
    {
      name: "Inter",
      cssVariable: "--font-inter",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            weight: 400,
            style: "normal",
            src: ["./src/assets/fonts/inter-regular.woff2"],
          },
        ],
      },
    },
  ],
  vite: { build: { cssTarget: "safari15.4" } },
});
