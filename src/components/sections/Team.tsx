import Link from "next/link";
import { Picture } from "@/components/ui/Picture";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { team } from "@/data/business";
import { images } from "@/data/images";

export function Team({ index = "04", headingLevel = "h2" }: { index?: string; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <section aria-labelledby="ekip-baslik" className="section-y bg-ivory text-carbon">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionLabel index={index} tone="light">Ekip</SectionLabel>
          <Heading id="ekip-baslik" data-lines className="mt-8 font-display text-h2 leading-[1.05]">
            <span className="line"><span>Aracınızı</span></span>{" "}
            <span className="line"><span className="italic text-rosso">tanıyan insanlar.</span></span>
          </Heading>
          <p className="mt-6 max-w-sm text-stone" data-reveal>
            Mekanik, kaporta, sigorta-hasar ve ikinci el bölümlerinde yıllara dayanan deneyim.
          </p>
        </div>
        <div className="md:col-span-8">
          <figure data-clip className="w-fit overflow-hidden bg-carbon">
            <Picture image={images.team} sizes="(min-width: 768px) 609px, 100vw" imgClassName="h-auto w-full max-w-[609px] grayscale contrast-110" />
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
          {headingLevel === "h2" ? (
            <p className="mt-6" data-reveal>
              <Link href="/hakkimizda" className="text-sm font-medium underline decoration-rosso underline-offset-8 hover:text-rosso">
                Hakkımızda
              </Link>
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
