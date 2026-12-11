import { business, services, type Faq } from "@/data/business";
import { businessId, siteUrl, websiteId } from "@/lib/site";

export function businessSchema() {
  const { address, geo, openingHours, sameAs } = business;
  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": businessId,
    name: business.name,
    url: `${siteUrl}/`,
    logo: `${siteUrl}/brand/milano-alfa-wordmark.svg`,
    description: business.description,
    foundingDate: String(business.foundingYear),
    telephone: business.phone.e164,
    email: business.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${address.street}, ${address.neighborhood}`,
      addressLocality: address.city,
      addressCountry: address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: geo.latitude, longitude: geo.longitude },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Hizmetler",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.summary },
      })),
    },
    ...(openingHours.length ? { openingHours: openingHours.map((o) => `${o.days} ${o.hours}`) } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    url: `${siteUrl}/`,
    name: business.name,
    inLanguage: "tr-TR",
    publisher: { "@id": businessId },
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
