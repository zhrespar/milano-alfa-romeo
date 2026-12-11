import { Cta } from "@/components/ui/Cta";
import { business, mapsUrl } from "@/data/business";

/** Closing conversion band used at the end of internal pages. */
export function CtaBand({ title = "Aracınız için bize ulaşın." }: { title?: string }) {
  return (
    <section aria-label="İletişim çağrısı" className="border-t border-silver/15 bg-carbon py-20 md:py-28">
      <div className="container-x grid gap-8 md:grid-cols-12 md:items-end">
        <p className="font-display text-h2 leading-[1.05] md:col-span-7" data-reveal>{title}</p>
        <div className="flex flex-wrap gap-4 md:col-span-5 md:justify-end" data-reveal>
          <Cta href={`tel:${business.phone.e164}`}>{business.phone.display}</Cta>
          <Cta href={mapsUrl} target="_blank" rel="noopener noreferrer" variant="outline">Yol tarifi</Cta>
        </div>
      </div>
    </section>
  );
}
