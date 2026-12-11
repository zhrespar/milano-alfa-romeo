import { Cta } from "@/components/ui/Cta";
import { business, mapsUrl } from "@/data/business";

export function Hero() {
  return (
    <section aria-labelledby="hero-baslik" className="relative isolate flex min-h-dvh items-end overflow-hidden bg-carbon">
      <div aria-hidden className="hero-glow -z-10" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,transparent_55%,var(--color-carbon))]" />

      <div className="container-x pb-28 pt-36 md:pb-24">
        <p className="eyebrow mb-8 flex items-center gap-4 text-ash">
          <span aria-hidden className="h-px w-10 bg-rosso" />
          Maslak · İstanbul · {business.foundingYear}&apos;den beri
        </p>

        <h1 id="hero-baslik" data-lines data-immediate className="font-display text-display-xl leading-[0.98] tracking-tight">
          <span className="line"><span>İtalyan ruhuna</span></span>{" "}
          <span className="line"><span className="italic text-ivory/90">ustalıkla</span></span>{" "}
          <span className="line"><span>bakıyoruz.</span></span>{" "}
        </h1>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:items-end">
          <p className="max-w-xl text-lg leading-relaxed text-ivory/80 md:col-span-6">
            Milano Alfa, Maslak Atatürk Oto Sanayi Sitesi&apos;nde {business.foundingYear}&apos;den beri hizmet veren özel
            oto servistir. Alfa Romeo, Lancia ve Jeep başta olmak üzere aracınızın mekanik, kaporta-boya, ekspertiz ve
            yedek parça ihtiyaçlarını tek çatı altında karşılıyoruz.
          </p>
          <div className="flex flex-wrap gap-4 md:col-span-6 md:justify-end">
            <Cta href={`tel:${business.phone.e164}`}>Servisi arayın</Cta>
            <Cta href={mapsUrl} target="_blank" rel="noopener noreferrer" variant="outline">
              Yol tarifi
            </Cta>
          </div>
        </div>

        <p className="mt-14 border-t border-silver/15 pt-6 text-sm text-ash">
          7/24 yol yardım:{" "}
          <a href={`tel:${business.emergencyPhone.e164}`} className="text-ivory underline-offset-4 hover:underline">
            {business.emergencyPhone.display}
          </a>
        </p>
      </div>
    </section>
  );
}
