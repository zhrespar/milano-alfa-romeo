import Link from "next/link";
import { Picture } from "@/components/ui/Picture";
import { business } from "@/data/business";
import { images } from "@/data/images";

export function Emergency() {
  return (
    <section aria-labelledby="acil-baslik" className="relative isolate overflow-hidden bg-rosso text-white">
      <div data-parallax className="absolute inset-x-0 -inset-y-[12%] -z-20">
        <Picture image={images.tow} sizes="100vw" className="block h-full" imgClassName="h-full w-full object-cover" />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(179_18_46/0.95)_35%,rgb(94_15_28/0.55))]" />
      <div className="container-x grid gap-8 py-20 md:grid-cols-12 md:items-center md:py-32">
        <div className="md:col-span-7">
          <p className="eyebrow text-white/80">7 gün · 24 saat</p>
          <h2 id="acil-baslik" data-lines className="mt-4 font-display text-h2 leading-[1.05]">
            <span className="line"><span>Yolda mı kaldınız?</span></span>
          </h2>
          <p className="mt-4 max-w-lg text-white/90" data-reveal>
            Acil yol yardım ekibimiz sorunu mümkünse yerinde çözer; çözülemezse aracınız çekiciyle servisimize getirilir.
          </p>
          <p className="mt-6" data-reveal>
            <Link href="/hizmetler/yol-yardim" className="text-sm underline underline-offset-8">Yol yardım hizmeti</Link>
          </p>
        </div>
        <div className="md:col-span-5 md:text-right">
          <a href={`tel:${business.emergencyPhone.e164}`} className="inline-block whitespace-nowrap font-display text-[clamp(2rem,4.5vw,4rem)] leading-none underline-offset-8 hover:underline">
            {business.emergencyPhone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
