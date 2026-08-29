import type { MetadataRoute } from "next";

/**
 * robots — index everything, keep API routes out of crawlers.
 * Sitemap lives at src/app/sitemap.ts.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
  };
}
