import { business, mapsUrl } from "@/data/business";

/** Sticky call/directions bar on small screens. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-silver/15 bg-carbon/95 text-sm backdrop-blur-sm md:hidden">
      <a href={`tel:${business.phone.e164}`} className="flex min-h-14 items-center justify-center gap-2 bg-rosso font-medium text-white">
        Ara
      </a>
      <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-center gap-2">
        Yol tarifi
      </a>
    </div>
  );
}
