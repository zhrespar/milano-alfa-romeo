import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { Picture } from "@/components/ui/Picture";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { images, workPhotos } from "@/data/images";
import { businessId, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Çalışmalarımız: atölyeden gerçek kareler",
  description:
    "Milano Alfa atölyesinden gerçek fotoğraflar: BMW, Mercedes-Benz, Audi ve Kia araçlarda kaporta onarımı ve mekanik bakım çalışmaları. Maslak, İstanbul.",
  alternates: { canonical: "/calismalarimiz" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        title="Çalışmalarımız"
        eyebrow="Atölyeden gerçek kareler"
        lead="Milano Alfa, Alfa Romeo'da edindiği titizliği farklı markalara da taşıyor. Aşağıdaki fotoğraflar Maslak'taki atölyemizde çalıştığımız araçlardan."
        image={images.paintBooth}
        crumbs={[{ name: "Çalışmalarımız", href: "/calismalarimiz" }]}
      />
      <section aria-labelledby="galeri-baslik" className="section-y bg-carbon">
        <div className="container-x">
          <SectionLabel index="01">Galeri</SectionLabel>
          <h2 id="galeri-baslik" className="mt-8 max-w-3xl font-display text-h2 leading-[1.05]" data-reveal>
            Hasardan teslime, her aşama özenle.
          </h2>
          <ul className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2">
            {workPhotos.map((w, i) => (
              <li key={w.image.name} className={i === 0 ? "md:col-span-2" : undefined}>
                <figure>
                  <div data-clip className="overflow-hidden bg-graphite">
                    <Picture
                      image={w.image}
                      sizes={i === 0 ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                      imgClassName="h-auto w-full transition-transform duration-[1.2s] hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="mt-5 flex flex-wrap items-baseline justify-between gap-2 border-t border-silver/15 pt-5">
                    <h3 className="font-display text-h3">{w.title}</h3>
                    <p className="text-ash">{w.caption}</p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="mt-16 flex flex-wrap gap-x-10 gap-y-4 text-sm" data-reveal>
            <Link href="/hizmetler/kaporta-boya" className="underline decoration-rosso underline-offset-8 hover:text-ivory">Kaporta ve boya</Link>
            <Link href="/hizmetler/periyodik-bakim-mekanik" className="underline decoration-rosso underline-offset-8 hover:text-ivory">Periyodik bakım ve mekanik</Link>
            <Link href="/markalar" className="underline decoration-rosso underline-offset-8 hover:text-ivory">Hizmet verdiğimiz markalar</Link>
          </p>
        </div>
      </section>
      <CtaBand title="Aracınız için bir değerlendirme isteyin." />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ImageGallery",
          url: `${siteUrl}/calismalarimiz`,
          name: "Milano Alfa çalışmalarından kareler",
          inLanguage: "tr-TR",
          about: { "@id": businessId },
          image: workPhotos.map((w) => ({
            "@type": "ImageObject",
            contentUrl: `${siteUrl}/images/optimized/${w.image.name}-960.webp`,
            caption: `${w.title}: ${w.caption}`,
            creator: { "@id": businessId },
          })),
        }}
      />
    </>
  );
}
