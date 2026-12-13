import type { Metadata } from "next";
import { business } from "@/config/business";

export function buildMetadata(origin: string | null): Metadata {
  return {
    metadataBase: origin ? origin : undefined,
    title: { absolute: business.seo.title },
    description: business.seo.description,
    applicationName: business.name,
    authors: [{ name: business.owner }],
    creator: business.owner,
    publisher: business.name,
    robots: { index: true, follow: true },
    alternates: {
      canonical: origin ?? "/",
    },
    openGraph: {
      type: "website",
      siteName: business.name,
      title: business.seo.ogTitle,
      description: business.seo.ogDescription,
      locale: "en_US",
      url: origin ?? undefined,
      images: origin
        ? [
            {
              url: `${origin}${business.ogImage.src}`,
              width: business.ogImage.width,
              height: business.ogImage.height,
              alt: business.ogImage.alt,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: business.seo.twitterTitle,
      description: business.seo.twitterDescription,
      images: origin ? [`${origin}${business.ogImage.src}`] : undefined,
    },
    other: {
      "geo.region": business.seo.geoRegion,
      "geo.placename": business.seo.geoPlacename,
    },
    formatDetection: {
      telephone: false,
      email: false,
      address: false,
    },
  };
}
