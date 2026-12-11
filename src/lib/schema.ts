import { business, type Faq } from "@/data/business";
import { services } from "@/data/services";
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
        itemOffered: { "@id": `${siteUrl}/hizmetler/${s.slug}#service` },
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

export function serviceSchema(s: { slug: string; title: string; metaDescription: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteUrl}/hizmetler/${s.slug}#service`,
    name: s.title,
    description: s.metaDescription,
    url: `${siteUrl}/hizmetler/${s.slug}`,
    provider: { "@id": businessId },
    areaServed: { "@type": "City", name: "İstanbul" },
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteUrl}${item.href}`,
    })),
  };
}
