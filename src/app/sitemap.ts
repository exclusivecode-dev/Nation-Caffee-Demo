import type { MetadataRoute } from "next";

/** Single-page concept — one canonical URL, updated with content changes. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "http://localhost:3000/",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
