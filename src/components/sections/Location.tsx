import { Cta } from "@/components/ui/Cta";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { business, mapsUrl } from "@/data/business";

export function Location({ index = "06", headingLevel = "h2" }: { index?: string; headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  const { address, openingHours } = business;
  return (
    <section aria-labelledby="iletisim-baslik" className="section-y bg-ivory text-carbon">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionLabel index={index} tone="light">İletişim</SectionLabel>
          <Heading id="iletisim-baslik" data-lines className="mt-8 font-display text-h2 leading-[1.05]">
            <span className="line"><span>Maslak&apos;ta,</span></span>{" "}
            <span className="line"><span className="italic text-rosso">oto sanayinin kalbinde.</span></span>
          </Heading>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 md:col-span-8" data-reveal>
          <address className="not-italic">
            <p className="eyebrow text-stone">Adres</p>
            <p className="mt-3 text-lg leading-relaxed">
              {address.street}
              <br />
              {address.neighborhood}, {address.city}
            </p>
          </address>
          <div>
            <p className="eyebrow text-stone">Telefon</p>
            <p className="mt-3 text-lg">
              <a href={`tel:${business.phone.e164}`} className="hover:text-rosso">{business.phone.display}</a>
            </p>
            <p className="mt-1 text-stone">
              7/24 acil: <a href={`tel:${business.emergencyPhone.e164}`} className="text-carbon hover:text-rosso">{business.emergencyPhone.display}</a>
            </p>
          </div>
          <div>
            <p className="eyebrow text-stone">E-posta</p>
            <p className="mt-3 text-lg">
              <a href={`mailto:${business.email}`} className="hover:text-rosso">{business.email}</a>
            </p>
          </div>
          <div>
            <p className="eyebrow text-stone">Çalışma saatleri</p>
            {openingHours.length ? (
              <dl className="mt-3 text-lg">
                {openingHours.map((o) => (
                  <div key={o.days} className="flex justify-between gap-4">
                    <dt>{o.days}</dt>
                    <dd>{o.hours}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-3 text-lg text-stone">Çalışma saatleri için lütfen arayın.</p>
            )}
          </div>
          <div className="flex flex-wrap gap-4 sm:col-span-2">
            <Cta href={mapsUrl} target="_blank" rel="noopener noreferrer">Yol tarifi al</Cta>
            <Cta href={`tel:${business.phone.e164}`} variant="outline">Hemen arayın</Cta>
          </div>
        </div>
      </div>
    </section>
  );
}
