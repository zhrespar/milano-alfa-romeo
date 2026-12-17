import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/sections/CtaBand";
import { Faq } from "@/components/sections/Faq";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Picture } from "@/components/ui/Picture";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { allBrands, brandFaqs, otherBrands, programPartners, specialistBrands, visibleInsurancePartners } from "@/data/brands";
import { images } from "@/data/images";
import { faqSchema } from "@/lib/schema";
import { businessId, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hizmet verdiğimiz markalar ve anlaşmalı kurumlar",
  description: `Maslak'ta Alfa Romeo, Lancia, Jeep, BMW, Mercedes-Benz, Audi, Land Rover ve ${allBrands.length - 7} markaya daha bakım, kaporta-boya ve ekspertiz. Anlaşmalı sigorta şirketleri ve Castrol Service Point.`,
  alternates: { canonical: "/markalar" },
};

export default function BrandsPage() {
  return (
    <>
      <PageHero
        title="Markalar ve anlaşmalı kurumlar"
        eyebrow={`${allBrands.length} marka · ${visibleInsurancePartners.length} anlaşmalı sigorta şirketi`}
        lead={`Milano Alfa, 1998'den beri uzmanlaştığı Alfa Romeo, Lancia ve Jeep'in yanı sıra ${otherBrands.length} markaya daha Maslak'taki atölyesinde mekanik bakım, kaporta-boya ve ekspertiz hizmeti veriyor.`}
        image={images.classic}
        crumbs={[{ name: "Markalar", href: "/markalar" }]}
      />

      <section aria-labelledby="uzmanlik-baslik" className="section-y bg-ivory text-carbon">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel index="01" tone="light">Uzmanlık</SectionLabel>
            <h2 id="uzmanlik-baslik" data-lines className="mt-8 font-display text-h2 leading-[1.05]">
              <span className="line"><span>İtalyan</span></span>{" "}
              <span className="line"><span className="italic text-rosso">köklerimiz.</span></span>
            </h2>
          </div>
          <ul className="md:col-span-8">
            {specialistBrands.map((b) => (
              <li key={b.name} data-reveal className="grid gap-3 border-b border-carbon/15 py-8 first:border-t md:grid-cols-[1fr_1.2fr] md:items-baseline">
                <h3 className="font-display text-display-l leading-none">{b.name}</h3>
                <p className="text-lg text-stone">{b.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="diger-baslik" className="section-y bg-carbon">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel index="02">Diğer markalar</SectionLabel>
            <h2 id="diger-baslik" className="mt-8 font-display text-h2 leading-[1.05]" data-reveal>Aynı titizlik, her markada.</h2>
            <p className="mt-6 max-w-sm text-ash" data-reveal>
              Deneyimli ekibimizle bugün aşağıdaki markalara da aynı kalite anlayışıyla hizmet veriyoruz.
            </p>
          </div>
          <div className="md:col-span-8">
            <ul className="grid grid-cols-2 border-l border-t border-silver/15 sm:grid-cols-3">
              {otherBrands.map((b) => (
                <li key={b} data-reveal className="group border-b border-r border-silver/15 px-6 py-8 font-display text-h3 transition-colors duration-500 hover:bg-graphite hover:text-rosso-glow">
                  {b}
                </li>
              ))}
            </ul>
            <figure data-clip className="mt-12 overflow-hidden">
              <Picture image={images.facade} sizes="(min-width: 768px) 800px, 100vw" imgClassName="h-auto w-full" />
              <figcaption className="mt-4 text-sm text-ash">Maslak&apos;taki servisimiz: farklı markalardan araçlar aynı çatı altında.</figcaption>
            </figure>
            <p className="mt-10" data-reveal>
              <Link href="/calismalarimiz" className="text-sm underline decoration-rosso underline-offset-8 hover:text-ivory">Çalışmalarımızdan kareler</Link>
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="kurumlar-baslik" className="section-y border-t border-silver/15 bg-graphite">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel index="03">Kurumlar</SectionLabel>
            <h2 id="kurumlar-baslik" className="mt-8 font-display text-h2 leading-[1.05]" data-reveal>Anlaşmalı olduğumuz kurumlar</h2>
            <p className="mt-6 max-w-sm text-ash" data-reveal>
              Kasko ve sigorta süreçlerinde müşterilerimize en uygun alternatifi sunmak için Türkiye&apos;nin önde gelen sigorta
              şirketleriyle çalışıyoruz. Poliçenize göre güncel durumu telefonla teyit edebilirsiniz.
            </p>
          </div>
          <div className="md:col-span-8">
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {visibleInsurancePartners.map((p) => (
                <li key={p.name} data-reveal className="flex items-baseline justify-between gap-4 border-b border-silver/15 py-6">
                  <span className="font-display text-h3">{p.name}</span>
                  {p.formerly ? <span className="text-xs uppercase tracking-[0.2em] text-ash">eski adıyla {p.formerly}</span> : null}
                </li>
              ))}
            </ul>
            <ul className="mt-12">
              {programPartners.map((p) => (
                <li key={p.name} data-reveal className="flex items-center gap-6 border-l-2 border-rosso pl-6">
                  <span className="font-display text-h3">{p.name}</span>
                  <span className="text-ash">Milano Alfa bir {p.note}dır.</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Faq items={brandFaqs} index="04" title="Markalar hakkında" />
      <CtaBand title="Aracınızın markası listede yoksa bize sorun." />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          url: `${siteUrl}/markalar`,
          name: "Hizmet verdiğimiz markalar ve anlaşmalı kurumlar",
          inLanguage: "tr-TR",
          about: { "@id": businessId },
          mainEntity: {
            "@type": "ItemList",
            name: "Hizmet verilen araç markaları",
            itemListElement: allBrands.map((name, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Brand", name } })),
          },
          mentions: [...visibleInsurancePartners, ...programPartners].map((p) => ({ "@type": "Organization", name: p.name })),
        }}
      />
      <JsonLd data={faqSchema(brandFaqs)} />
    </>
  );
}
