import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/CtaBand";
import { Faq } from "@/components/sections/Faq";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceTiles } from "@/components/sections/ServiceTiles";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { business } from "@/data/business";
import { getService, services } from "@/data/services";
import { faqSchema, serviceSchema } from "@/lib/schema";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/hizmetler/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/hizmetler/${service.slug}` },
    openGraph: { title: `${service.metaTitle} | Milano Alfa`, description: service.metaDescription },
  };
}

export default async function ServicePage({ params }: PageProps<"/hizmetler/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.related.map(getService).filter((s) => s !== undefined);

  return (
    <>
      <PageHero
        title={service.title}
        eyebrow={`Milano Alfa · Maslak`}
        lead={service.lead}
        image={service.image}
        crumbs={[
          { name: "Hizmetler", href: "/hizmetler" },
          { name: service.name, href: `/hizmetler/${service.slug}` },
        ]}
        transitionName={`hizmet-${service.slug}`}
      />

      <section className="section-y bg-ivory text-carbon">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel index="01" tone="light">Kapsam</SectionLabel>
            <p className="mt-8 max-w-sm leading-relaxed text-stone" data-reveal>
              Hizmet Maslak Atatürk Oto Sanayi Sitesi&apos;ndeki atölyemizde verilir. Randevu ve bilgi için{" "}
              <a href={`tel:${business.phone.e164}`} className="text-carbon underline decoration-rosso underline-offset-4">
                {business.phone.display}
              </a>
              .
            </p>
          </div>
          <div className="space-y-16 md:col-span-8">
            {service.sections.map((sec) => (
              <div key={sec.heading}>
                <h2 data-reveal className="font-display text-h2 leading-[1.05]">{sec.heading}</h2>
                {sec.intro ? <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone" data-reveal>{sec.intro}</p> : null}
                {sec.items.length ? (
                  <ul className="mt-8 border-t border-carbon/15">
                    {sec.items.map((item, i) => (
                      <li key={item} data-reveal className="grid grid-cols-[3rem_1fr] gap-4 border-b border-carbon/15 py-5 text-lg leading-relaxed">
                        <span className="font-display text-sm text-rosso">{String(i + 1).padStart(2, "0")}</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faq items={service.faqs} index="02" title="Sıkça sorulanlar" showAllLink />

      <section aria-labelledby="ilgili-baslik" className="bg-carbon pb-px pt-20">
        <div className="container-x mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 id="ilgili-baslik" className="font-display text-h2 leading-[1.05]" data-reveal>İlgili hizmetler</h2>
          <Link href="/hizmetler" className="text-sm underline decoration-rosso underline-offset-8" data-reveal>Tüm hizmetler</Link>
        </div>
        <ServiceTiles items={related} />
      </section>

      <CtaBand />
      <JsonLd data={serviceSchema(service)} />
      <JsonLd data={faqSchema(service.faqs)} />
    </>
  );
}
