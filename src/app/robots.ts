import type { MetadataRoute } from "next";
import { configuredSiteUrl } from "@/config/business";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const origin = configuredSiteUrl();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(origin ? { sitemap: `${origin}/sitemap.xml` } : {}),
  };
}
