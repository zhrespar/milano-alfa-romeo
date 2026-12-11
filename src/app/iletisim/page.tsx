import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { services } from "@/data/services";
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
      <section aria-labelledby="form-baslik" className="section-y bg-ivory text-carbon">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel index="02" tone="light">Mesaj</SectionLabel>
            <h2 id="form-baslik" className="mt-8 font-display text-h2 leading-[1.05]">Size dönelim.</h2>
            <p className="mt-6 max-w-sm text-stone">Aracınızı ve ihtiyacınızı kısaca yazın; ekibimiz sizi arasın. Acil durumlarda lütfen doğrudan arayın.</p>
          </div>
          <div className="md:col-span-8">
            <ContactForm services={services.map((s) => ({ slug: s.slug, title: s.title }))} />
          </div>
        </div>
      </section>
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
