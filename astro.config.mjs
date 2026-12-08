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
            // Léger covers headings (400/500), keeping the light look.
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
      // Normale on its own family, so buttons can use it without changing body text.
      name: "DeFonte Plus Normale",
      cssVariable: "--font-defonte-normale",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            // Normale is the cut between Léger and DemiGras; buttons use it at 500.
            weight: "400 500",
            style: "normal",
            src: ["./src/assets/fonts/DeFontePlus-Normale.woff2"],
          },
        ],
      },
    },
    {
      // Numbers only. SIL OFL 1.1, licence in Punc-OFL.txt.
      name: "Punc",
      cssVariable: "--font-punc",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            weight: 400,
            style: "normal",
            src: ["./src/assets/fonts/Punc-Regular.otf"],
          },
        ],
      },
    },
    {
      // Geist Mono: sharp, technical text face beside the blurred DeFonte display.
      name: "Geist Mono",
      cssVariable: "--font-geist-mono",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            weight: "100 900",
            style: "normal",
            src: ["./src/assets/fonts/GeistMono-Variable.woff2"],
          },
        ],
      },
    },
  ],
  vite: { build: { cssTarget: "safari15.4" } },
});
