import type { MetadataRoute } from "next";

import { site } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: site.description,
    start_url: "/",
    display: "standalone",
    lang: site.editorial.htmlLang,
    /* The application opens on ink, the same as every route. */
    background_color: site.themeColor,
    theme_color: site.themeColor,
    icons: [
      {
        src: site.icon,
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: site.brand.icon192,
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: site.brand.icon512,
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
