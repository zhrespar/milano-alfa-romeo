import { SectionLabel } from "@/components/ui/SectionLabel";
import { services } from "@/data/business";

export function ServicesIndex() {
  return (
    <section id="hizmetler" aria-labelledby="hizmetler-baslik" className="section-y scroll-mt-16 bg-carbon">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel index="02">Hizmetler</SectionLabel>
          </div>
          <h2 id="hizmetler-baslik" data-lines className="font-display text-h2 leading-[1.05] md:col-span-8">
            <span className="line"><span>Bakımdan kaportaya,</span></span>{" "}
            <span className="line"><span className="italic text-ash">tek atölye, tek sorumluluk.</span></span>{" "}
          </h2>
        </div>

        <ol className="mt-16 border-t border-silver/15">
          {services.map((s, i) => (
            <li key={s.slug} data-reveal className="group relative grid gap-3 border-b border-silver/15 py-8 md:grid-cols-12 md:items-baseline md:gap-8">
              <span aria-hidden className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-rosso transition-transform duration-500 group-hover:scale-x-100" />
              <span className="font-display text-sm text-rosso md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-h3 md:col-span-5">{s.name}</h3>
              <p className="max-w-xl text-ash md:col-span-6">{s.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
