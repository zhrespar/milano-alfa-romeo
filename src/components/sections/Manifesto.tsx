import { SectionLabel } from "@/components/ui/SectionLabel";
import { business } from "@/data/business";

const facts = [
  { value: business.foundingYear, display: String(business.foundingYear), label: "Kuruluş yılı", count: false },
  { value: 101, display: "101", label: "Noktada ekspertiz kontrolü", count: true },
  { value: business.facilityAreaM2, display: String(business.facilityAreaM2), suffix: " m²", label: "Servis alanı", count: true },
  { value: 24, display: "7/24", label: "Yol yardım hattı", count: false },
];

export function Manifesto() {
  return (
    <section aria-labelledby="manifesto-baslik" className="section-y bg-ivory text-carbon">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionLabel index="01" tone="light">Hikâyemiz</SectionLabel>
        </div>
        <div className="md:col-span-8">
          <h2 id="manifesto-baslik" data-lines className="font-display text-h2 leading-[1.05]">
            <span className="line"><span>144 metrekarede beş kişiyle başlayan yolculuk,</span></span>{" "}
            <span className="line"><span className="italic text-rosso">bugün 450 metrekarelik bir atölyede sürüyor.</span></span>{" "}
          </h2>
          <div className="mt-10 grid gap-6 text-lg leading-relaxed text-stone md:grid-cols-2" data-reveal>
            <p>
              {business.foundingYear} yılında Maslak Atatürk Oto Sanayi Sitesi 2. Kısım&apos;da kurulan Milano Alfa;
              merkezi konumu ve tecrübeli çekirdek kadrosuyla İtalyan otomobil sahiplerinin güvendiği adreslerden biri oldu.
            </p>
            <p>
              Mekanik, kaporta ve boya atölyelerimizde eksiksiz hizmet veriyor; güçlü yedek parça stoğumuzla parça teminini
              hızlandırıyoruz. Bugün farklı markalara da aynı özenle hizmet veriyoruz.
            </p>
          </div>
        </div>
      </div>

      <dl className="container-x mt-20 grid grid-cols-2 border-t border-carbon/15 md:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label} className="flex flex-col-reverse border-b border-carbon/15 py-8 pr-6 md:border-b-0 md:border-r md:last:border-r-0 md:pl-6 md:first:pl-0">
            <dt className="eyebrow mt-3 block text-stone">{f.label}</dt>
            <dd className="font-display text-display-l leading-none">
              <span data-count={f.count ? f.value : undefined}>{f.display}</span>
              {f.suffix ? <span className="text-h3">{f.suffix}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
