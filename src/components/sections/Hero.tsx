import { Cta } from "@/components/ui/Cta";
import { Picture } from "@/components/ui/Picture";
import { business, mapsUrl } from "@/data/business";
import { images } from "@/data/images";

export function Hero() {
  return (
    <section aria-labelledby="hero-baslik" className="relative isolate flex min-h-svh items-end overflow-hidden bg-carbon">
      <div data-hero-media className="absolute inset-0 -z-20">
        <Picture image={images.hero} sizes="100vw" priority className="block h-full" imgClassName="h-full w-full object-cover object-[57%_center] md:object-[70%_center]" />
      </div>
      <div aria-hidden className="hero-glow -z-10 mix-blend-screen" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--color-carbon)_5%,rgb(14_14_15/0.6)_45%,rgb(14_14_15/0.2)),linear-gradient(to_right,rgb(14_14_15/0.85),transparent_65%)] md:bg-[linear-gradient(to_top,var(--color-carbon)_4%,rgb(14_14_15/0.3)_40%,transparent_75%),linear-gradient(to_right,rgb(14_14_15/0.8),transparent_60%)]" />

      <div className="container-x pb-28 pt-36 md:pb-20">
        <p className="eyebrow mb-8 flex items-center gap-4 text-ash" data-reveal>
          <span aria-hidden className="h-px w-10 bg-rosso" />
          Maslak · İstanbul · {business.foundingYear}&apos;den beri
        </p>

        <h1 id="hero-baslik" data-lines data-immediate className="font-display text-display-xl leading-[0.98] tracking-tight">
          <span className="line"><span>Aracınıza</span></span>{" "}
          <span className="line"><span className="italic text-ivory/90">ilk günkü</span></span>{" "}
          <span className="line"><span>ruhunu geri veriyoruz.</span></span>
        </h1>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-ivory/85 md:col-span-6" data-reveal>
            Milano Alfa, Maslak Atatürk Oto Sanayi Sitesi&apos;nde {business.foundingYear}&apos;den beri hizmet veren özel
            oto servistir. Alfa Romeo, Lancia ve Jeep başta olmak üzere mekanik bakım, kaporta-boya, ekspertiz ve yedek
            parçada tek adres.
          </p>
          <div className="flex flex-wrap gap-4 md:col-span-6 md:justify-end" data-reveal>
            <Cta href="/hizmetler">Hizmetlerimiz</Cta>
            <Cta href={mapsUrl} target="_blank" rel="noopener noreferrer" variant="outline">Yol tarifi</Cta>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-silver/15 pt-6 text-sm text-ash">
          <p>
            7/24 yol yardım:{" "}
            <a href={`tel:${business.emergencyPhone.e164}`} className="text-ivory underline-offset-4 hover:underline">
              {business.emergencyPhone.display}
            </a>
          </p>
          <p aria-hidden className="hidden items-center gap-3 md:flex">
            Keşfedin <span className="block h-8 w-px animate-pulse bg-rosso" />
          </p>
        </div>
      </div>
    </section>
  );
}
