import Link from "next/link";
import { Picture } from "@/components/ui/Picture";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { business } from "@/data/business";
import { images } from "@/data/images";

const facts = [
  { value: business.foundingYear, display: String(business.foundingYear), label: "Kuruluş yılı", count: false },
  { value: 101, display: "101", label: "Noktada ekspertiz kontrolü", count: true },
  { value: business.facilityAreaM2, display: String(business.facilityAreaM2), suffix: " m²", label: "Servis alanı", count: true },
  { value: 24, display: "7/24", label: "Yol yardım hattı", count: false },
];

export function Manifesto() {
  return (
    <>
      <section aria-labelledby="manifesto-baslik" className="section-y bg-ivory text-carbon">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel index="01" tone="light">Hikâyemiz</SectionLabel>
          </div>
          <div className="md:col-span-8">
            <h2 id="manifesto-baslik" data-lines className="font-display text-h2 leading-[1.05]">
              <span className="line"><span>144 metrekarede beş kişiyle başlayan yolculuk,</span></span>{" "}
              <span className="line"><span className="italic text-rosso">bugün 450 metrekarelik bir atölyede sürüyor.</span></span>
            </h2>
            <div className="mt-10 grid gap-6 text-lg leading-relaxed text-stone md:grid-cols-2" data-reveal>
              <p>
                {business.foundingYear} yılında Maslak Atatürk Oto Sanayi Sitesi 2. Kısım&apos;da kurulan Milano Alfa;
                merkezi konumu ve tecrübeli çekirdek kadrosuyla kısa sürede İtalyan otomobil sahiplerinin adresi oldu.
              </p>
              <p>
                Mekanik, kaporta ve boya atölyelerimizde eksiksiz hizmet veriyor; güçlü yedek parça stoğumuzla parça
                teminini hızlandırıyoruz. Bugün farklı markalara da aynı özenle hizmet veriyoruz.
              </p>
            </div>
            <p className="mt-8" data-reveal>
              <Link href="/hakkimizda" className="text-sm font-medium underline decoration-rosso underline-offset-8 hover:text-rosso">
                Hikâyemizin devamı
              </Link>
            </p>
          </div>
        </div>

        <dl className="container-x mt-20 grid grid-cols-2 border-t border-carbon/15 md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse border-b border-carbon/15 py-8 pr-6 md:border-b-0 md:border-r md:pl-6 md:first:pl-0 md:last:border-r-0">
              <dt className="eyebrow mt-3 block text-stone">{f.label}</dt>
              <dd className="font-display text-display-l leading-none">
                <span data-count={f.count ? f.value : undefined}>{f.display}</span>
                {f.suffix ? <span className="text-h3">{f.suffix}</span> : null}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Renewal band: full-bleed cinematic image with parallax */}
      <section aria-labelledby="yenilenme-baslik" className="relative isolate flex min-h-[80svh] items-center overflow-hidden bg-carbon">
        <div data-parallax className="absolute inset-x-0 -inset-y-[12%] -z-20">
          <Picture image={images.classic} sizes="100vw" className="block h-full" imgClassName="h-full w-full object-cover" />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(14_14_15/0.9),rgb(14_14_15/0.2)_70%)]" />
        <div className="container-x py-24">
          <p className="eyebrow text-ash" data-reveal>Yenilenme</p>
          <h2 id="yenilenme-baslik" data-lines className="mt-6 max-w-3xl font-display text-display-l leading-[1.02]">
            <span className="line"><span>Her araç bir hikâye.</span></span>{" "}
            <span className="line"><span className="italic text-ivory/80">Biz onu yeniden yazıyoruz.</span></span>
          </h2>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-ivory/80" data-reveal>
            Periyodik bakımdan boyasız göçük düzeltmeye, ekspertizden pasta cilaya kadar her işlemde amacımız aynı:
            aracınızı ilk günkü hâline yaklaştırmak.
          </p>
        </div>
      </section>
    </>
  );
}
