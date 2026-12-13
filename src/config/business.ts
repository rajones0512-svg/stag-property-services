/**
 * Stag Property Services, LLC — single source for facts, contact, and SEO.
 *
 * Coder 2 / QA: fill only verified values. Leave unknown fields null.
 * Null phone, email, and site URL are omitted from the page and JSON-LD.
 * Do not put placeholders ("[Phone Number]", "TBD", a guessed address,
 * a license number, or reviews) in this file.
 *
 * Call and text buttons appear when BOTH phone fields are set, for example:
 *   phone: "(931) 000-0000",
 *   phoneE164: "+19310000000",
 * Leave phone, phoneE164, and email null until they are verified.
 * Do not surface these setup notes on the public page.
 *
 * siteUrl is the production origin with no trailing slash. It drives the
 * canonical link, sitemap, robots.txt, Open Graph and Twitter URLs, and
 * JSON-LD. Change this one line if the site moves to another domain.
 */

export type ServiceArea = {
  schemaType: "AdministrativeArea" | "City";
  /** Schema.org place name. */
  name: string;
  /** Short label for the page and the quote form. */
  label: string;
};

export type BusinessConfig = {
  name: string;
  owner: string;
  /** Display phone, for example "(931) 555-0100". Null until verified. */
  phone: string | null;
  /** E.164 phone, for example "+19315550100". Null until verified. */
  phoneE164: string | null;
  /** Public email. Null until verified. */
  email: string | null;
  /**
   * Production origin, no trailing slash.
   * One-line swap if the site moves, for example to
   * "https://stagpropertyservices.com".
   */
  siteUrl: string | null;
  facebookUrl: string;
  minimumServiceChargeUsd: number;
  /** ISO date for sitemap lastmod. Bump when public copy changes. */
  contentUpdated: string;
  logo: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  ogImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  colors: {
    ink: string;
    gold: string;
    goldBright: string;
    cream: string;
  };
  address: {
    addressRegion: string;
    addressCountry: string;
  };
  serviceAreas: ServiceArea[];
  services: { title: string; description: string }[];
  seo: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    twitterTitle: string;
    twitterDescription: string;
    jsonLdDescription: string;
    geoRegion: string;
    geoPlacename: string;
  };
  copy: {
    heroEyebrow: string;
    heroHeadline: string;
    heroSubheadline: string;
    primaryCta: string;
    facebookCta: string;
    callCta: string;
    textCta: string;
    pricingHeading: string;
    pricingIntro: string;
    pricingFreeQuotes: string;
    pricingFreeQuotesByPhone: string;
    pricingBeforeWork: string;
    servicesHeading: string;
    servicesIntro: string;
    servicesNote: string;
    servicesNoteByPhone: string;
    aboutHeading: string;
    aboutLead: string;
    aboutBody: string;
    aboutQuote: string;
    aboutQuoteByPhone: string;
    areaHeading: string;
    areaLead: string;
    areaLocal: string;
    areaUnsure: string;
    areaUnsureByPhone: string;
    quoteHeading: string;
    quoteIntro: string;
    quoteIntroByPhone: string;
    footerTagline: string;
  };
};

const minimumServiceChargeUsd = 40;
const minimumLabel = `$${minimumServiceChargeUsd} minimum service charge`;

export const business: BusinessConfig = {
  name: "Stag Property Services, LLC",
  owner: "Ben Staggs",
  phone: null,
  phoneE164: null,
  email: null,
  siteUrl: "https://rajones0512-svg.github.io/stag-property-services",
  facebookUrl:
    "https://www.facebook.com/people/Stag-Property-Services-LLC/61578491100873/",
  minimumServiceChargeUsd,
  contentUpdated: "2026-12-13",
  logo: {
    src: "/assets/logo.jpg",
    alt: "Stag Property Services, LLC logo",
    width: 720,
    height: 720,
  },
  ogImage: {
    src: "/assets/og.jpg",
    alt: "Stag Property Services, LLC, licensed handyman in Lawrence County, TN",
    width: 1200,
    height: 630,
  },
  colors: {
    ink: "#0B0B0B",
    gold: "#C9A55A",
    goldBright: "#D8B36A",
    cream: "#F1E6CF",
  },
  address: {
    addressRegion: "TN",
    addressCountry: "US",
  },
  serviceAreas: [
    {
      schemaType: "AdministrativeArea",
      name: "Lawrence County, Tennessee",
      label: "Lawrence County",
    },
    { schemaType: "City", name: "Lawrenceburg, TN", label: "Lawrenceburg" },
    { schemaType: "City", name: "Loretto, TN", label: "Loretto" },
    { schemaType: "City", name: "St. Joseph, TN", label: "St. Joseph" },
    { schemaType: "City", name: "Ethridge, TN", label: "Ethridge" },
    { schemaType: "City", name: "Summertown, TN", label: "Summertown" },
    { schemaType: "City", name: "Leoma, TN", label: "Leoma" },
    { schemaType: "City", name: "Iron City, TN", label: "Iron City" },
  ],
  services: [
    {
      title: "Home Repairs",
      description:
        "The everyday fixes around the house that keep getting put off.",
    },
    {
      title: "Home Improvement Projects",
      description: "Work that helps increase the value of your home.",
    },
    {
      title: "Punch Lists",
      description:
        "Several small jobs handled in one visit, which is handy with a minimum service charge.",
    },
  ],
  seo: {
    title: "Handyman in Lawrence County, TN | Stag Property Services, LLC",
    description: `Licensed handyman in Lawrence County, TN. Ben Staggs handles home repairs and projects that add value. Free quotes by call or text. ${minimumLabel}.`,
    ogTitle:
      "Stag Property Services, LLC | Licensed Handyman in Lawrence County, TN",
    ogDescription:
      "Home repairs and projects that add value, done by Ben Staggs. Free quotes by call or text. Serving Lawrenceburg, Loretto, Ethridge, and all of Lawrence County.",
    twitterTitle:
      "Stag Property Services, LLC | Licensed Handyman in Lawrence County, TN",
    twitterDescription:
      "Home repairs and projects that add value, done by Ben Staggs. Free quotes by call or text. Serving Lawrence County, TN.",
    jsonLdDescription: `Licensed handyman serving Lawrence County, Tennessee. Home repairs and projects that add value to your home. Free quotes by call or text. ${minimumLabel}.`,
    geoRegion: "US-TN",
    geoPlacename: "Lawrence County, Tennessee",
  },
  copy: {
    heroEyebrow: "Lawrence County, Tennessee",
    heroHeadline: "Licensed Handyman for Lawrence County Homes",
    heroSubheadline:
      "From the small fix that keeps getting pushed back to projects that add value to your home, Ben Staggs gets it done.",
    primaryCta: "Request a free quote",
    facebookCta: "Message on Facebook",
    callCta: "Call",
    textCta: "Text",
    pricingHeading: "Straight Answers on Price",
    pricingIntro:
      "Ben Staggs is a licensed handyman. The price talk is short, and it happens before any work starts.",
    pricingFreeQuotes: "Free quotes.",
    pricingFreeQuotesByPhone: "Free quotes by call or text.",
    pricingBeforeWork:
      "Tell me what you need, send a photo if that helps, and I'll get you a quote before any work starts.",
    servicesHeading: "Home Repairs and Projects",
    servicesIntro:
      "Every home has a list. Stag Property Services helps Lawrence County homeowners work through theirs, from quick repairs to projects that make the house look and work better.",
    servicesNote:
      "Don't see your project? Message on Facebook or send a quote request with the details and ask. Quotes are free.",
    servicesNoteByPhone:
      "Don't see your project? Call or text with the details and ask. Quotes are free.",
    aboutHeading: "About Ben Staggs",
    aboutLead:
      "Hi, I'm Ben Staggs, owner of Stag Property Services, LLC, and Lawrence County's newest licensed handyman.",
    aboutBody:
      "Whether you want to increase the value of your home or finally take care of that pesky problem that keeps getting delayed, I'm glad to help.",
    aboutQuote:
      "Tell me what needs doing, and I'll give you a free quote. Use the form on this page or message me on Facebook.",
    aboutQuoteByPhone:
      "Tell me what needs doing, and I'll give you a free quote by call or text.",
    areaHeading: "Serving Lawrence County, TN",
    areaLead:
      "Stag Property Services, LLC serves homeowners across Lawrence County, including Lawrenceburg, Loretto, St. Joseph, Ethridge, Summertown, Leoma, and Iron City.",
    areaLocal:
      "Looking for a handyman in Lawrenceburg, TN, or a licensed handyman in Lawrence County, TN? You can request a free quote from here.",
    areaUnsure:
      "Not sure if you're in the area? Send a quote request or message on Facebook and ask.",
    areaUnsureByPhone: "Not sure if you're in the area? Call or text and ask.",
    quoteHeading: "Get Your Free Quote",
    quoteIntro:
      "Describe the job and prepare a free quote summary. This form does not email or text anyone. Copy the summary and send it on Facebook so Ben can follow up. You can add a photo in that message if it helps.",
    quoteIntroByPhone:
      "Call or text Ben to describe the job and get a free quote, or prepare a summary here and send it on Facebook.",
    footerTagline:
      "Stag Property Services, LLC · Licensed handyman · Lawrence County, TN",
  },
};

const E164 = /^\+[1-9]\d{7,14}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PLACEHOLDER = /\[|TBD|placeholder|example\.com/i;

export function minimumChargeLabel(): string {
  return `$${business.minimumServiceChargeUsd} minimum service charge`;
}

export function verifiedPhone(): { display: string; e164: string } | null {
  const display = business.phone?.trim() ?? "";
  const e164 = business.phoneE164?.trim() ?? "";
  if (!display || !e164) return null;
  if (!E164.test(e164)) return null;
  if (PLACEHOLDER.test(display) || PLACEHOLDER.test(e164)) return null;
  return { display, e164 };
}

export function verifiedEmail(): string | null {
  const email = business.email?.trim() ?? "";
  if (!email || !EMAIL.test(email)) return null;
  if (PLACEHOLDER.test(email)) return null;
  return email;
}

/** Production origin from config. Null when unset or still a placeholder. */
export function configuredSiteUrl(): string | null {
  const raw = business.siteUrl?.trim() ?? "";
  if (!raw || PLACEHOLDER.test(raw)) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    if (url.username || url.password) return null;
    // Keep any subpath (e.g. GitHub Pages project sites) and drop a trailing slash.
    const path = url.pathname.replace(/\/+$/, "");
    return url.origin + path;
  } catch {
    return null;
  }
}

export function serviceTowns(): ServiceArea[] {
  return business.serviceAreas.filter((area) => area.schemaType === "City");
}
