import Link from "next/link";
import { Wordmark } from "@/components/ui/Wordmark";
import { business, mapsUrl } from "@/data/business";
import { navItems } from "./nav";

export function Footer() {
  const { address } = business;
  return (
    <footer className="border-t border-silver/15 bg-carbon pb-24 pt-16 text-sm text-ash md:pb-12">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Wordmark className="h-6 w-auto text-ivory" />
          <p className="mt-6 max-w-sm leading-relaxed">{business.description}</p>
        </div>
        <address className="not-italic leading-relaxed md:col-span-4">
          <p className="eyebrow mb-4 text-ivory">Adres</p>
          <p>
            {address.street}
            <br />
            {address.neighborhood}, {address.city}
          </p>
          <p className="mt-4">
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-ivory hover:underline">
              Yol tarifi al
            </a>
          </p>
        </address>
        <nav aria-label="Alt menü" className="md:col-span-3">
          <p className="eyebrow mb-4 text-ivory">Menü</p>
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-ivory">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container-x mt-16 flex flex-col gap-2 border-t border-silver/10 pt-6 text-xs md:flex-row md:justify-between">
        <p>© {business.name} · {business.foundingYear}&apos;den beri Maslak</p>
        <p>Web sitesi: TrairX Technology</p>
      </div>
    </footer>
  );
}
