import {
  business,
  minimumChargeLabel,
  verifiedEmail,
  verifiedPhone,
} from "@/config/business";

type JsonLd = Record<string, unknown>;

/**
 * HomeAndConstructionBusiness / LocalBusiness using verified facts only.
 * Telephone, email, url, and logo are omitted until real values exist.
 */
export function buildJsonLd(origin: string | null): JsonLd {
  const data: JsonLd = {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    name: business.name,
    description: business.seo.jsonLdDescription,
    founder: {
      "@type": "Person",
      name: business.owner,
      jobTitle: "Licensed handyman",
    },
    address: {
      "@type": "PostalAddress",
      addressRegion: business.address.addressRegion,
      addressCountry: business.address.addressCountry,
    },
    areaServed: business.serviceAreas.map((area) => ({
      "@type": area.schemaType,
      name: area.name,
    })),
    priceRange: minimumChargeLabel(),
    sameAs: [business.facebookUrl],
  };

  if (origin) {
    data["@id"] = `${origin}#business`;
    data.url = origin;
    data.logo = `${origin}${business.logo.src}`;
    data.image = `${origin}${business.ogImage.src}`;
  }

  const phone = verifiedPhone();
  if (phone) data.telephone = phone.e164;

  const email = verifiedEmail();
  if (email) data.email = email;

  return data;
}

export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
