import Link from "next/link";
import type { ReactNode } from "react";
import { Wordmark } from "@/components/ui/Wordmark";
import { business, mapsUrl } from "@/data/business";
import { services } from "@/data/services";
import { navItems } from "./nav";

/** TrairX footer pattern: brand · services · contact · pages, then a centred legal strip. */

const icon = (d: string) => (
  <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 size-5 shrink-0 text-rosso-glow">
    <path d={d} />
  </svg>
);
const icons = {
  phone: icon("M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"),
  alert: icon("M12 3 2 20h20L12 3zm0 6v5m0 3v.01"),
  pin: icon("M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"),
  mail: icon("M3 6h18v12H3zM3 7l9 6 9-6"),
};

function Row({ i, children }: { i: ReactNode; children: ReactNode }) {
  return <li className="flex gap-4">{i}<div>{children}</div></li>;
}

const heading = "eyebrow mb-6 text-ivory";
const link = "transition-colors hover:text-ivory";

export function Footer() {
  const { address } = business;
  return (
    <footer className="border-t border-silver/15 bg-carbon pb-28 pt-20 text-ash md:pb-12">
      <div className="container-x grid gap-14 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href="/" aria-label="Milano Alfa ana sayfa" className="inline-block">
            <Wordmark className="h-7 w-auto text-ivory" />
          </Link>
          <p className="mt-4 flex items-center gap-4 text-xs uppercase tracking-[0.35em] text-ash">
            <span aria-hidden className="h-px w-8 bg-rosso" />
            Maslak · {business.foundingYear}
            <span aria-hidden className="h-px w-8 bg-rosso" />
          </p>
          <p className="mt-8 max-w-sm leading-relaxed">
            Maslak Atatürk Oto Sanayi Sitesi&apos;nde mekanik bakım, kaporta-boya ve ekspertiz. Alfa Romeo, Lancia ve Jeep
            başta olmak üzere farklı markalara; 7/24 yol yardım ile.
          </p>
        </div>

        <nav aria-label="Hizmetler" className="lg:col-span-3">
          <p className={heading}>Hizmetler</p>
          <ul className="space-y-3">
            <li><Link href="/hizmetler" className="text-rosso-glow transition-colors hover:text-ivory">Tüm hizmetler</Link></li>
            {services.map((s) => (
              <li key={s.slug}><Link href={`/hizmetler/${s.slug}`} className={link}>{s.title}</Link></li>
            ))}
          </ul>
        </nav>

        <address className="not-italic lg:col-span-3">
          <p className={heading}>İletişim</p>
          <ul className="space-y-6 leading-relaxed">
            <Row i={icons.phone}>
              <a href={`tel:${business.phone.e164}`} className={`text-ivory ${link}`}>{business.phone.display}</a>
              <p className="text-xs text-ash">Servis ve randevu</p>
            </Row>
            <Row i={icons.alert}>
              <a href={`tel:${business.emergencyPhone.e164}`} className={`text-ivory ${link}`}>{business.emergencyPhone.display}</a>
              <p className="text-xs text-ash">7/24 yol yardım</p>
            </Row>
            <Row i={icons.pin}>
              <p>{address.street}, {address.neighborhood} / {address.city}</p>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-xs underline decoration-rosso underline-offset-4 hover:text-ivory">Yol tarifi al</a>
            </Row>
            <Row i={icons.mail}>
              <a href={`mailto:${business.email}`} className={link}>{business.email}</a>
            </Row>
          </ul>
        </address>

        <nav aria-label="Sayfalar" className="lg:col-span-2">
          <p className={heading}>Kurumsal</p>
          <ul className="space-y-3">
            {navItems.filter((n) => n.href !== "/hizmetler").map((n) => (
              <li key={n.href}><Link href={n.href} className={link}>{n.label}</Link></li>
            ))}
          </ul>
          {/* Social profiles render here once business.sameAs is filled (pending from client). */}
          {business.sameAs.length ? (
            <ul className="mt-8 space-y-3">
              {business.sameAs.map((u) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" className={link}>{new URL(u).hostname.replace("www.", "")}</a></li>)}
            </ul>
          ) : null}
        </nav>
      </div>

      <div className="container-x mt-20 border-t border-silver/15 pt-10 text-center text-xs leading-relaxed">
        <p className="text-sm text-ivory/80">© {business.name} · {business.foundingYear}&apos;den beri Maslak</p>
        <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
          {[["/calismalarimiz", "Çalışmalar"], ["/markalar", "Markalar"], ["/sss", "SSS"], ["/iletisim", "Yol tarifi ve iletişim"]].map(([href, label], i) => (
            <li key={href} className="flex items-center gap-3">
              {i > 0 ? <span aria-hidden>·</span> : null}
              <Link href={href} className="underline underline-offset-4 hover:text-ivory">{label}</Link>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-6 max-w-3xl">
          Sitede geçen marka adları ilgili sahiplerine aittir ve yalnızca hizmet verilen araçları belirtmek için kullanılmıştır.
        </p>
        <p className="mt-6">Web tasarım &amp; geliştirme: <span className="font-medium text-ivory">TrairX Technology</span></p>
      </div>
    </footer>
  );
}
