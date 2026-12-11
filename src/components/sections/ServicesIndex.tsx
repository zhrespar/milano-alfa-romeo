import { Cta } from "@/components/ui/Cta";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { services } from "@/data/services";
import { ServiceTiles } from "./ServiceTiles";

export function ServicesIndex() {
  return (
    <section aria-labelledby="hizmetler-baslik" className="section-y bg-carbon">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-4">
            <SectionLabel index="02">Hizmetler</SectionLabel>
          </div>
          <h2 id="hizmetler-baslik" data-lines className="font-display text-h2 leading-[1.05] md:col-span-5">
            <span className="line"><span>Bakımdan kaportaya,</span></span>{" "}
            <span className="line"><span className="italic text-ash">tek atölye, tek sorumluluk.</span></span>
          </h2>
          <div className="md:col-span-3 md:text-right" data-reveal>
            <Cta href="/hizmetler" variant="outline">Tüm hizmetler</Cta>
          </div>
        </div>
      </div>
      <div className="mt-16">
        <ServiceTiles items={services} />
      </div>
    </section>
  );
}
