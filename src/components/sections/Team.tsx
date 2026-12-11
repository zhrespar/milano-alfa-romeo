import { SectionLabel } from "@/components/ui/SectionLabel";
import { team } from "@/data/business";

export function Team() {
  return (
    <section id="ekip" aria-labelledby="ekip-baslik" className="section-y scroll-mt-16 bg-ivory text-carbon">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionLabel index="04" tone="light">Ekip</SectionLabel>
          <h2 id="ekip-baslik" data-lines className="mt-8 font-display text-h2 leading-[1.05]">
            <span className="line"><span>Aracınızı</span></span>{" "}
            <span className="line"><span className="italic text-rosso">tanıyan insanlar.</span></span>{" "}
          </h2>
        </div>
        <div className="md:col-span-8">
          <figure data-clip className="overflow-hidden bg-carbon">
            <picture>
              <source type="image/avif" srcSet="/images/optimized/milano-alfa-ekip-400.avif 400w, /images/optimized/milano-alfa-ekip-609.avif 609w" sizes="(min-width: 768px) 609px, 100vw" />
              <source type="image/webp" srcSet="/images/optimized/milano-alfa-ekip-400.webp 400w, /images/optimized/milano-alfa-ekip-609.webp 609w" sizes="(min-width: 768px) 609px, 100vw" />
              <img
                src="/images/optimized/milano-alfa-ekip-609.webp"
                alt="Milano Alfa servis ekibi, iş kıyafetleriyle atölyede bir arada"
                width={609}
                height={309}
                loading="lazy"
                decoding="async"
                className="h-auto w-full max-w-[609px] grayscale contrast-110"
              />
            </picture>
          </figure>
          <ul className="mt-12 grid gap-x-8 sm:grid-cols-2">
            {team.map((m) => (
              <li key={m.name} data-reveal className="border-t border-carbon/15 py-6">
                <p className="font-display text-h3">{m.name}</p>
                <p className="mt-1 text-sm text-rosso">{m.role}</p>
                <p className="mt-2 text-stone">{m.area}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
