import { SectionLabel } from "@/components/ui/SectionLabel";

const steps = [
  { title: "Bize ulaşın", text: "Telefonla arayın ya da servisimize gelin; ihtiyacınızı birlikte netleştirelim." },
  { title: "Aracınızı teslim alalım", text: "Dilerseniz aracınızı bulunduğunuz adresten alıyoruz." },
  { title: "Tespit ve onay", text: "Arıza ve ihtiyaçlar tespit edilir; işlem öncesinde sizinle paylaşılır." },
  { title: "Teslimat", text: "İşlemler tamamlandığında aracınız servisimizde ya da adresinizde teslim edilir." },
];

export function Process() {
  return (
    <section aria-labelledby="surec-baslik" className="section-y bg-graphite">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionLabel index="03">Süreç</SectionLabel>
          </div>
          <h2 id="surec-baslik" data-lines className="font-display text-h2 leading-[1.05] md:col-span-8">
            <span className="line"><span>Servise gelmek zorunda değilsiniz.</span></span>{" "}
          </h2>
        </div>
        <ol className="mt-16 grid gap-px bg-silver/15 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal className="bg-graphite p-6 md:p-8">
              <span className="font-display text-display-l leading-none text-rosso/80">{i + 1}</span>
              <h3 className="mt-8 font-display text-h3">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-ash">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
