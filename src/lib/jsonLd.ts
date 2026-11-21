import { siteName, siteUrl } from "./site";
import type { SiteContent } from "./types";

export function buildJsonLd({ settings, services }: SiteContent) {
  const orgId = `${siteUrl}/#organization`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": orgId,
        name: settings.companyName,
        legalName: "G.BINGO Limited",
        url: siteUrl,
        logo: `${siteUrl}/apple-icon`,
        image: `${siteUrl}/apple-icon`,
        description: settings.intro,
        slogan: settings.tagline,
        telephone: settings.phone,
        email: settings.email,
        foundingDate: settings.founded,
        founder: { "@type": "Person", name: settings.director, jobTitle: "Managing Director" },
        address: {
          "@type": "PostalAddress",
          streetAddress: settings.address,
          addressLocality: "Kigali",
          addressRegion: "Nyarugenge District",
          addressCountry: "RW",
        },
        areaServed: [
          { "@type": "Country", name: "Rwanda" },
          { "@type": "Place", name: "East Africa" },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: settings.phone,
          email: settings.email,
          areaServed: "RW",
          availableLanguage: ["en", "rw", "fr"],
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.summary, provider: { "@id": orgId } },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: siteName,
        inLanguage: "en",
        publisher: { "@id": orgId },
      },
    ],
  };
}

export const serializeJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
