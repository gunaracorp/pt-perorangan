import type { MetadataRoute } from "next";
import { DOMAIN_LIVE_URL } from "@/lib/landing-constants";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: DOMAIN_LIVE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
