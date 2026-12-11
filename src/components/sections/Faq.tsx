import Link from "next/link";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Faq as FaqItem } from "@/data/business";

type FaqProps = { items: FaqItem[]; index?: string; title?: string; showAllLink?: boolean };

export function Faq({ items, index = "05", title = "Merak edilenler", showAllLink = false }: FaqProps) {
  return (
    <section aria-labelledby="sss-baslik" className="section-y bg-carbon">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionLabel index={index}>Sıkça sorulanlar</SectionLabel>
          <h2 id="sss-baslik" className="mt-8 font-display text-h2 leading-[1.05]" data-reveal>
            {title}
          </h2>
          {showAllLink ? (
            <p className="mt-6" data-reveal>
              <Link href="/sss" className="text-sm underline decoration-rosso underline-offset-8 hover:text-ivory">Tüm sorular</Link>
            </p>
          ) : null}
        </div>
        <div className="md:col-span-8">
          {items.map((f) => (
            <details key={f.question} className="group border-b border-silver/15 first:border-t" data-reveal>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-h3 [&::-webkit-details-marker]:hidden">
                <h3>{f.question}</h3>
                <span aria-hidden className="text-rosso transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-2xl pb-8 leading-relaxed text-ash">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
