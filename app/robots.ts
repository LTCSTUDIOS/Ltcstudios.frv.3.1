import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/espace"],
    },
    sitemap: "https://www.ltcstudios.fr/sitemap.xml",
    host: "https://www.ltcstudios.fr",
  };
}
