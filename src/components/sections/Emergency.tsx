import { business } from "@/data/business";

export function Emergency() {
  return (
    <section aria-labelledby="acil-baslik" className="relative isolate overflow-hidden bg-rosso text-white">
      <div aria-hidden className="absolute -right-20 -top-20 -z-10 h-[28rem] w-[28rem] rounded-full bg-rosso-glow blur-3xl" />
      <div className="container-x grid gap-8 py-16 md:grid-cols-12 md:items-center md:py-24">
        <div className="md:col-span-7">
          <p className="eyebrow text-white/80">7 gün · 24 saat</p>
          <h2 id="acil-baslik" className="mt-4 font-display text-h2 leading-[1.05]">Yolda mı kaldınız?</h2>
          <p className="mt-4 max-w-lg text-white/85">
            Acil yol yardım ekibimiz sorunu mümkünse yerinde çözer; çözülemezse aracınız çekiciyle servisimize getirilir.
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
