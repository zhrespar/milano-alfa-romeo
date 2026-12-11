import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { Faq } from "@/components/sections/Faq";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { brandFaqs } from "@/data/brands";
import { homeFaqs } from "@/data/business";
import { images } from "@/data/images";
import { services } from "@/data/services";
import { faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Sıkça sorulan sorular",
  description:
    "Periyodik bakım aralığı, ekspertiz kapsamı, boyasız göçük düzeltme, araç teslim alma, lastik otel ve 7/24 yol yardım hakkında sık sorulan sorular.",
  alternates: { canonical: "/sss" },
};

// One canonical list: home FAQs plus each service's FAQs, de-duplicated by question.
const allFaqs = [...homeFaqs, ...brandFaqs, ...services.flatMap((s) => s.faqs)].filter(
  (f, i, arr) => arr.findIndex((x) => x.question === f.question) === i,
);

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="Sıkça sorulan sorular"
        eyebrow="SSS"
        lead="Bakım, onarım, ekspertiz ve yol yardım hakkında en çok sorulan soruların kısa ve net cevapları."
        image={images.obd}
        crumbs={[{ name: "SSS", href: "/sss" }]}
      />
      <Faq items={allFaqs} index="01" title="Tüm sorular" />
      <CtaBand title="Sorunuzun cevabını bulamadınız mı? Bizi arayın." />
      <JsonLd data={faqSchema(allFaqs)} />
    </>
  );
}
