import Link from "next/link";
import { ViewTransition } from "react";
import { Picture } from "@/components/ui/Picture";
import type { Service } from "@/data/services";

/** Cinematic image tiles linking to each service page. Image morphs into the service hero. */
export function ServiceTiles({ items, headingLevel = "h3" }: { items: Service[]; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <ul className={`grid gap-px bg-silver/10 sm:grid-cols-2 ${items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
      {items.map((s, i) => (
        <li key={s.slug} className="bg-carbon" data-reveal>
          <Link href={`/hizmetler/${s.slug}`} className="group relative block aspect-[4/5] overflow-hidden">
            <ViewTransition name={`hizmet-${s.slug}`}>
              <Picture
                image={s.image}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="absolute inset-0 block"
                imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
            </ViewTransition>
            <span aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(14_14_15/0.95),rgb(14_14_15/0.15)_60%)] transition-opacity duration-500 group-hover:opacity-80" />
            <span className="absolute inset-x-0 bottom-0 p-6">
              <span className="font-display text-sm text-rosso">{String(i + 1).padStart(2, "0")}</span>
              <Heading className="mt-2 font-display text-h3 leading-tight">{s.name}</Heading>
              <span className="mt-3 block max-h-0 overflow-hidden text-sm leading-relaxed text-ash opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100 group-focus-visible:max-h-24 group-focus-visible:opacity-100">
                {s.summary}
              </span>
              <span className="mt-4 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-ivory/80">
                <span aria-hidden className="h-px w-8 origin-left bg-rosso transition-transform duration-500 group-hover:scale-x-150" />
                Detaylar
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
