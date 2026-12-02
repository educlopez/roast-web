import type { MetadataRoute } from "next";
import { GALLERY_LAST_MODIFIED, GALLERY_URL } from "@/lib/gallery-schema";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://roast.educalvolopez.com",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 1,
    },
    {
      url: GALLERY_URL,
      lastModified: GALLERY_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.8,
    },
  ];
}
