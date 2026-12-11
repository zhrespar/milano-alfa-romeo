import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceTiles } from "@/components/sections/ServiceTiles";
import { JsonLd } from "@/components/seo/JsonLd";
import { images } from "@/data/images";
import { services } from "@/data/services";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hizmetler: bakım, kaporta-boya, ekspertiz ve yedek parça",
  description:
    "Milano Alfa hizmetleri: periyodik bakım ve mekanik, kaporta-boya, 101 nokta ekspertiz, lastik otel, araç teslim alma, 7/24 yol yardım, oto kuaför ve yedek parça.",
  alternates: { canonical: "/hizmetler" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Hizmetlerimiz"
        eyebrow="Maslak · Tek atölye, tek sorumluluk"
        lead="Milano Alfa; mekanik bakım, kaporta-boya, ekspertiz, lastik otel, araç transferi, 7/24 yol yardım, oto kuaför ve yedek parça hizmetlerini Maslak'taki tek bir atölyede sunar."
        image={images.engine}
        crumbs={[{ name: "Hizmetler", href: "/hizmetler" }]}
      />
      <section aria-label="Hizmet listesi" className="bg-carbon pb-px">
        <ServiceTiles items={services} headingLevel="h2" />
      </section>
      <CtaBand title="Hangi hizmete ihtiyacınız olduğundan emin değil misiniz? Arayın, birlikte karar verelim." />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${siteUrl}/hizmetler/${s.slug}`,
            name: s.title,
          })),
        }}
      />
    </>
  );
}
