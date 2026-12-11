import { z } from "zod";

/**
 * Single source of truth for business entity data.
 * Feeds both visible UI and JSON-LD so they never diverge.
 * Source: https://milanoalfaromeo.com (read 2026-12-11) + user decisions (docs/ASSUMPTIONS.md).
 * Empty values are intentional placeholders: never fill them with invented data.
 */
const phoneSchema = z.object({
  display: z.string(),
  e164: z.string().regex(/^\+\d{10,15}$/),
});

const businessSchema = z.object({
  name: z.string().min(1),
  foundingYear: z.number().int(),
  description: z.string().min(1),
  address: z.object({
    street: z.string(),
    neighborhood: z.string(),
    city: z.string(),
    country: z.string().length(2),
  }),
  geo: z.object({ latitude: z.number(), longitude: z.number() }),
  phone: phoneSchema,
  emergencyPhone: phoneSchema,
  email: z.email(),
  /** Empty until the client confirms opening hours. */
  openingHours: z.array(z.object({ days: z.string(), hours: z.string() })),
  /** Empty until the user provides verified profile URLs. */
  sameAs: z.array(z.url()),
  facilityAreaM2: z.number().int(),
});

export const business = businessSchema.parse({
  name: "Milano Alfa",
  foundingYear: 1998,
  description:
    "Maslak Atatürk Oto Sanayi Sitesi'nde 1998'den beri hizmet veren, Alfa Romeo, Lancia ve Jeep başta olmak üzere farklı markalara hizmet veren özel oto servis.",
  address: {
    street: "Atatürk Oto Sanayi Sitesi 2. Kısım, 16. Sokak No: 544–546, 592–593",
    neighborhood: "Maslak",
    city: "İstanbul",
    country: "TR",
  },
  geo: { latitude: 41.116769, longitude: 29.016169 },
  phone: { display: "+90 212 286 52 70", e164: "+902122865270" },
  emergencyPhone: { display: "+90 532 287 62 71", e164: "+905322876271" },
  email: "info@milanoalfaromeo.com",
  openingHours: [],
  sameAs: [],
  facilityAreaM2: 450,
});

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${business.geo.latitude},${business.geo.longitude}`;

export type Service = { slug: string; name: string; summary: string };

/** Services as published on the current site. Slugs follow docs/strategy/SITEMAP.md. */
export const services: Service[] = [
  { slug: "periyodik-bakim-mekanik", name: "Periyodik bakım ve mekanik", summary: "Filtre, yağ, fren, süspansiyon kontrolleri ve triger, debriyaj gibi ağır bakım işlemleri." },
  { slug: "kaporta-boya", name: "Kaporta ve boya", summary: "Boyasız göçük düzeltme, boyalı göçük onarımı, plastik tampon ve parça onarımı." },
  { slug: "ekspertiz", name: "101 nokta ekspertiz", summary: "OBD arıza tespiti, boya kalınlık ölçümü, tramer kontrolü, motor ve şanzıman testleri." },
  { slug: "lastik-otel", name: "Lastik otel", summary: "Mevsimlik lastikleriniz temizlenir, etiketlenir ve bir sonraki sezona kadar saklanır." },
  { slug: "arac-teslim-alma-transfer", name: "Araç teslim alma", summary: "Aracınız bulunduğunuz yerden alınır, işlemleri yapılır ve yeniden size teslim edilir." },
  { slug: "yol-yardim-cekici", name: "7/24 yol yardım", summary: "Yolda kaldığınızda acil yol yardım ekibi; gerekirse çekici ile servise transfer." },
  { slug: "oto-kuafor-boya-koruma", name: "Oto kuaför ve boya koruma", summary: "İç mekân detaylı temizlik, yüzeysel çizik giderme, boya ve plastik aksam parlatma." },
  { slug: "yedek-parca", name: "Yedek parça", summary: "Alfa Romeo, Lancia ve Jeep başta olmak üzere kapsamlı yedek parça stoğu." },
];

export type TeamMember = { name: string; role: string; area: string };

/** Published on the current About page; consent confirmed by user 2026-12-11. */
export const team: TeamMember[] = [
  { name: "Yılmaz Atıcı", role: "Kurucu ortak", area: "Mekanik, kaporta, elektrik" },
  { name: "Duygu Ekşi", role: "Ortak", area: "İdari işler, muhasebe, satın alma" },
  { name: "Erdem Demirezer", role: "Üst düzey yönetici", area: "Sigorta ve hasar" },
  { name: "Ercan Bayrakçı", role: "Üst düzey yönetici", area: "İkinci el satış" },
];

export type Faq = { question: string; answer: string };

/** Answers are restricted to facts stated on the current site. */
export const homeFaqs: Faq[] = [
  {
    question: "Periyodik bakım kaç kilometrede bir yapılmalı?",
    answer:
      "Genel tavsiye; dizel araçlarda 15.000 km'de, benzinli araçlarda 10.000 km'de bir bakım yapılmasıdır. Yılda bu mesafelerden daha az yol yapıyorsanız bakımın yılda bir kez yapılması önerilir.",
  },
  {
    question: "Ekspertizde neler kontrol ediliyor?",
    answer:
      "101 nokta kontrolünde OBD cihazıyla arıza tespiti yapılır, boya kalınlığı ölçülür, kaza ve tramer kayıtları incelenir; akü, motor ve şanzıman testleri ile iç kondisyon kontrolü gerçekleştirilir.",
  },
  {
    question: "Aracımı adresimden alıyor musunuz?",
    answer:
      "Evet. Araç teslim alma hizmetiyle aracınız bulunduğunuz yerden alınır, bakım veya onarımı yapıldıktan sonra yeniden adresinize teslim edilir.",
  },
  {
    question: "Yolda kaldığımda kime ulaşabilirim?",
    answer:
      "7 gün 24 saat ulaşabileceğiniz acil yol yardım hattımız +90 532 287 62 71'dir. Sorun yerinde çözülemezse araç çekici ile servise getirilir.",
  },
];
