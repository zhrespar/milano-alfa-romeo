import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Team } from "@/components/sections/Team";
import { JsonLd } from "@/components/seo/JsonLd";
import { Picture } from "@/components/ui/Picture";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { business } from "@/data/business";
import { images } from "@/data/images";
import { businessId, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hakkımızda: 1998'den beri Maslak'ta",
  description:
    "Milano Alfa 1998'de Maslak Atatürk Oto Sanayi Sitesi'nde 144 m² ve 5 kişiyle kuruldu; bugün 450 m² servis alanı ve 20 kişilik ekiple hizmet veriyor.",
  alternates: { canonical: "/hakkimizda" },
};

const milestones = [
  { year: "1998", text: "Milano Alfa, Maslak Atatürk Oto Sanayi Sitesi 2. Kısım'da 144 m²'lik bir alanda 5 kişilik bir kadroyla kuruldu." },
  { year: "Bugün", text: "Yolculuk 450 m²'lik bir servis alanında ve 20 kişilik bir ekiple sürüyor; mekanik, kaporta ve boya atölyeleri tek çatı altında." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="1998'den beri aynı tutku"
        eyebrow="Hakkımızda"
        lead={`Milano Alfa, ${business.foundingYear} yılından bu yana Maslak Atatürk Oto Sanayi Sitesi'nde, müşteri memnuniyeti odaklı anlayışıyla doğru teknolojiyi kaliteli hizmetle buluşturan özel bir oto servistir.`}
        image={images.classic}
        crumbs={[{ name: "Hakkımızda", href: "/hakkimizda" }]}
      />

      <section aria-labelledby="hikaye-baslik" className="section-y bg-ivory text-carbon">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel index="01" tone="light">Hikâyemiz</SectionLabel>
          </div>
          <div className="md:col-span-8">
            <h2 id="hikaye-baslik" data-lines className="font-display text-h2 leading-[1.05]">
              <span className="line"><span>Merkezi konum, tecrübeli kadro</span></span>{" "}
              <span className="line"><span className="italic text-rosso">ve doğru teknoloji.</span></span>
            </h2>
            <div className="mt-10 space-y-6 text-lg leading-relaxed text-stone" data-reveal>
              <p>
                Kurulduğu yıllarda sunduğu servis kalitesi, merkezi konumu ve tecrübeli çekirdek kadrosuyla kısa sürede ilgi
                odağı olan Milano Alfa, yatırımlarını müşteri memnuniyetine, teknolojiye, bilgiye ve tecrübeye yaptı.
              </p>
              <p>
                Bugün mekanik, kaporta ve boya atölyelerinde eksiksiz hizmet veriyor; güçlü ve çeşitli yedek parça stoğuyla
                parça teminini hızlandırıyor. Müşterilerinin ihtiyaçlarına cevap verebilmek için ikinci el araç alım-satım ve
                sigorta hizmetleri de sunuyor.
              </p>
            </div>
            <figure data-clip className="mt-12 overflow-hidden">
              <Picture image={images.facade} sizes="(min-width: 768px) 800px, 100vw" imgClassName="h-auto w-full" />
              <figcaption className="mt-4 text-sm text-stone">Servisimizin Maslak&apos;taki cephesi.</figcaption>
            </figure>
            <ol className="mt-14 border-t border-carbon/15">
              {milestones.map((m) => (
                <li key={m.year} data-reveal className="grid gap-4 border-b border-carbon/15 py-8 md:grid-cols-[10rem_1fr]">
                  <span className="font-display text-display-l leading-none text-rosso">{m.year}</span>
                  <p className="text-lg leading-relaxed">{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Team index="02" headingLevel="h2" />
      <CtaBand title="Atölyemizi ziyaret edin." />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: `${siteUrl}/hakkimizda`,
          about: { "@id": businessId },
          inLanguage: "tr-TR",
        }}
      />
    </>
  );
}
