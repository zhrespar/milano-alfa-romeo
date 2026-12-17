import type { Faq } from "@/data/business";

/**
 * Brands and partner institutions, taken from the client's current site (milanoalfaromeo.com, checked 2026-12-11):
 * the home-page brand carousel, the "Yedek Parça" text, the Castrol Service Point banner and the
 * "Anlaşmalı Olduğumuz Kurumlar" logo strip. Names are shown as text, never as logos (trademark safety).
 * Anything with `confirmed: false` is NOT rendered until the client confirms it (docs/audit/MISSING_INFORMATION.md).
 */

/** Italian brands the business started with: parts stock and signage name these explicitly. */
export const specialistBrands = [
  { name: "Alfa Romeo", note: "Kuruluşumuzdan bu yana uzmanlık alanımız; geniş yedek parça stoğu." },
  { name: "Lancia", note: "Mekanik bakım ve yedek parça." },
  { name: "Jeep", note: "Mekanik bakım ve yedek parça." },
] as const;

/** Other brands listed in the client's "diğer markalara da hizmet vermekteyiz" carousel. */
export const otherBrands = [
  "Audi", "Bentley", "BMW", "Honda", "Jaguar", "Kia", "Land Rover", "Maserati", "Mazda",
  "Mercedes-Benz", "Nissan", "Toyota", "Volkswagen",
] as const;

export const allBrands = [...specialistBrands.map((b) => b.name), ...otherBrands];

type Partner = { name: string; formerly?: string; confirmed: boolean };

/**
 * Insurance companies from the old "Anlaşmalı Olduğumuz Kurumlar" strip. Several have since been renamed;
 * the current trade name is used and the old one kept in `formerly`. Companies whose current status
 * could not be determined are held back (`confirmed: false`).
 */
export const insurancePartners: Partner[] = [
  { name: "Allianz Sigorta", formerly: "Koç Allianz", confirmed: true },
  { name: "Anadolu Sigorta", confirmed: true },
  { name: "AXA Sigorta", formerly: "AXA Oyak", confirmed: true },
  { name: "Doğa Sigorta", confirmed: true },
  { name: "Generali Sigorta", confirmed: true },
  { name: "Mapfre Sigorta", confirmed: true },
  { name: "Quick Sigorta", confirmed: true },
  { name: "Sompo Sigorta", formerly: "Sompo Japan Sigorta", confirmed: true },
  // Güneş Sigorta merged into Türkiye Sigorta (2020); ERGO Sigorta's brand status is unclear. Client must confirm.
  { name: "Güneş Sigorta", confirmed: false },
  { name: "ERGO Sigorta", confirmed: false },
];

export const visibleInsurancePartners = insurancePartners.filter((p) => p.confirmed);

/** "MilanoAlfa bir Castrol Servis Noktasıdır." — old home page; Castrol signage is visible on the facade photo. */
export const programPartners = [{ name: "Castrol Service Point", note: "Castrol servis noktası" }] as const;

const list = (xs: readonly string[]) => `${xs.slice(0, -1).join(", ")} ve ${xs[xs.length - 1]}`;

export const brandFaqs: Faq[] = [
  {
    question: "Milano Alfa hangi araç markalarına hizmet veriyor?",
    answer: `Milano Alfa, 1998'den beri uzmanlaştığı Alfa Romeo, Lancia ve Jeep'in yanı sıra ${list([...otherBrands])} marka araçlara mekanik bakım, kaporta-boya ve ekspertiz hizmeti veriyor.`,
  },
  {
    question: "Alfa Romeo yedek parçası bulabilir miyim?",
    answer: "Evet. Milano Alfa'nın yedek parça stoğu başta Alfa Romeo, Lancia ve Jeep olmak üzere geniştir; stokta olmayan parçalar için tedarik süresi telefonla öğrenilebilir.",
  },
  {
    question: "Milano Alfa hangi sigorta şirketleriyle anlaşmalı?",
    answer: `Milano Alfa'nın anlaşmalı olduğu kurumlar arasında ${list(visibleInsurancePartners.map((p) => p.name))} bulunuyor. Güncel anlaşma durumunu poliçenize göre telefonla teyit edebilirsiniz.`,
  },
];
