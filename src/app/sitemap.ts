import type { MetadataRoute } from "next";
import { DOMAIN_MAIN_URL } from "@/lib/landing-constants";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: DOMAIN_MAIN_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
