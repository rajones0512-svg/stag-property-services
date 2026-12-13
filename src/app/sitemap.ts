import type { MetadataRoute } from "next";
import { business, configuredSiteUrl } from "@/config/business";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = configuredSiteUrl();
  if (!origin) return [];

  return [
    {
      url: `${origin}/`,
      lastModified: business.contentUpdated,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
