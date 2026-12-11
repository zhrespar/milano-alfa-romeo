import Link from "next/link";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { allBrands, visibleInsurancePartners } from "@/data/brands";

/** Home-page band: slow, endless row of serviced brands (static under reduced motion) and the partner list. */
export function BrandMarquee({ index = "03" }: { index?: string }) {
  const row = allBrands.map((b) => (
    <li key={b} className="flex shrink-0 items-center gap-10 pr-10">
      <span>{b}</span>
      <span aria-hidden className="text-rosso">·</span>
    </li>
  ));
  return (
    <section aria-labelledby="markalar-baslik" className="section-y overflow-hidden border-y border-silver/15 bg-graphite">
      <div className="container-x grid gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <SectionLabel index={index}>Markalar ve kurumlar</SectionLabel>
          <h2 id="markalar-baslik" data-lines className="mt-8 font-display text-h2 leading-[1.05]">
            <span className="line"><span>Alfa Romeo ile başladı,</span></span>{" "}
            <span className="line"><span className="italic text-rosso">{allBrands.length} markaya ulaştı.</span></span>
          </h2>
        </div>
        <p className="text-ash md:col-span-5" data-reveal>
          İtalyan otomobillerinde edindiğimiz titizliği bugün Alman, İngiliz ve Japon markalarına da taşıyoruz.
          Kasko ve sigorta süreçlerinde {visibleInsurancePartners.length} kurumla anlaşmalıyız.
        </p>
      </div>
      <div className="marquee mt-14 font-display text-display-l leading-none text-ivory/90" aria-label="Hizmet verdiğimiz markalar">
        <ul className="marquee-track">{row}</ul>
        <ul className="marquee-track" aria-hidden>{row}</ul>
      </div>
      <div className="container-x mt-14 flex flex-wrap gap-x-10 gap-y-4 text-sm" data-reveal>
        <Link href="/markalar" className="underline decoration-rosso underline-offset-8 hover:text-ivory">Tüm markalar ve anlaşmalı kurumlar</Link>
        <Link href="/calismalarimiz" className="underline decoration-rosso underline-offset-8 hover:text-ivory">Çalışmalarımızdan kareler</Link>
      </div>
    </section>
  );
}
