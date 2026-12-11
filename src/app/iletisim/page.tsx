import type { Metadata } from "next";
import { Location } from "@/components/sections/Location";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { businessId, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "İletişim ve yol tarifi",
  description:
    "Milano Alfa adres, telefon ve yol tarifi: Atatürk Oto Sanayi Sitesi 2. Kısım, 16. Sokak, Maslak / İstanbul. Tel: +90 212 286 52 70, 7/24 acil: +90 532 287 62 71.",
  alternates: { canonical: "/iletisim" },
};

export default function ContactPage() {
  return (
    <>
      <div className="bg-ivory pt-32 text-carbon">
        <div className="container-x [&_.eyebrow]:text-stone [&_a]:text-stone [&_span[aria-current]]:text-carbon">
          <Breadcrumbs items={[{ name: "İletişim", href: "/iletisim" }]} />
        </div>
      </div>
      <Location index="01" headingLevel="h1" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${siteUrl}/iletisim`,
          about: { "@id": businessId },
          inLanguage: "tr-TR",
        }}
      />
    </>
  );
}
