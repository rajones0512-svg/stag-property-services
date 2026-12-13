import type { Metadata, Viewport } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { business, configuredSiteUrl } from "@/config/business";
import { buildJsonLd, serializeJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: business.colors.ink,
  colorScheme: "light",
};

export const metadata: Metadata = buildMetadata(configuredSiteUrl());

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = serializeJsonLd(buildJsonLd(configuredSiteUrl()));

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream font-sans text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:bg-gold-bright focus:px-4 focus:py-3 focus:text-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
