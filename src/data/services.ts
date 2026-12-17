import { images, type SiteImage } from "./images";
import type { Faq } from "./business";

/**
 * Service pages. The content is optimized from the client's current site
 * (https://milanoalfaromeo.com/?page=SVC&id=..., read 2026-12-11).
 * Only facts stated there are used; nothing is invented (no prices, no durations, no guarantees).
 */
export type Service = {
  slug: string;
  /** Short name, used in navigation and lists. */
  name: string;
  /** Page H1. */
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** One-line summary for cards and lists. */
  summary: string;
  /** Answer-first intro: what, where, for whom. */
  lead: string;
  image: SiteImage;
  sections: { heading: string; items: string[]; intro?: string }[];
  faqs: Faq[];
  related: string[];
  /** Legacy URL on the current site, kept for the redirect map. */
  legacyId: string;
};

export const services: Service[] = [
  {
    slug: "periyodik-bakim-mekanik",
    name: "Periyodik bakım ve mekanik",
    title: "Periyodik bakım ve mekanik onarım",
    metaTitle: "Periyodik bakım ve mekanik onarım Maslak",
    metaDescription:
      "Maslak'ta periyodik ve ağır bakım: filtre, yağ, fren, süspansiyon, triger ve debriyaj işlemleri. Alfa Romeo, Lancia, Jeep ve diğer markalar.",
    summary: "Filtre, yağ, fren ve süspansiyon kontrollerinden triger ve debriyaj değişimine kadar.",
    lead:
      "Milano Alfa, Maslak'taki atölyesinde periyodik bakım ve ağır bakım işlemlerini yapar. Düzenli bakım, aracınızı beklenmedik arızalardan korur ve ömrünü uzatır.",
    image: images.engine,
    sections: [
      {
        heading: "Periyodik bakımda yapılan işlemler",
        items: [
          "Motor yağı ve yağ filtresi değişimi",
          "Hava filtresi ve klima polen filtresi değişimi",
          "Benzin veya mazot filtresi değişimi",
          "Buji kontrolü ve değişimi",
          "Ön ve arka fren balatalarının kontrolü ve değişimi",
          "Süspansiyon sistemi kontrolü",
          "Silecek bakımı, far ve sinyal ampullerinin kontrolü",
          "Sıvı kontrolleri, rot ve balans ayarları",
        ],
      },
      {
        heading: "Ağır bakımda ek olarak yapılanlar",
        intro: "Ağır bakımda, periyodik bakım işlemlerine ek olarak şu kontroller ve değişimler yapılır:",
        items: [
          "Triger ve V kayışlarının bakımı ve değişimi",
          "Motor kulakları ve amortisör takozlarının bakımı",
          "Aks körüklerinin bakımı ve değişimi",
          "Debriyaj seti ve baskı balatanın kontrolü ve değişimi",
          "Z-rot bakımı ve değişimi",
          "Diferansiyel ve şanzıman yağlarının kontrolü ve değişimi",
          "Direksiyon kutusu kontrolü, fren hidroliği seviyesi",
        ],
      },
    ],
    faqs: [
      {
        question: "Periyodik bakım kaç kilometrede bir yapılmalı?",
        answer:
          "Genel tavsiye; dizel araçlarda her 15.000 km'de, benzinli araçlarda her 10.000 km'de bir bakım yapılmasıdır. Yılda bu mesafelerden daha az yol yapıyorsanız bakımın yılda bir kez yapılması önerilir.",
      },
      {
        question: "Periyodik bakım ile ağır bakım arasındaki fark nedir?",
        answer:
          "Periyodik bakım; yağ, filtre, fren ve sıvı kontrollerini kapsar. Ağır bakımda bunlara ek olarak triger ve V kayışları, debriyaj seti, aks körükleri, diferansiyel ve şanzıman yağı gibi parçalar kontrol edilir ve gerekirse değiştirilir.",
      },
    ],
    related: ["ekspertiz", "yedek-parca", "arac-teslim-alma"],
    legacyId: "MEK",
  },
  {
    slug: "kaporta-boya",
    name: "Kaporta ve boya",
    title: "Kaporta, boya ve boyasız göçük onarımı",
    metaTitle: "Kaporta boya ve boyasız göçük düzeltme Maslak",
    metaDescription:
      "Maslak'ta kaporta ve boya atölyesi: boyasız göçük düzeltme, boyalı göçük onarımı, plastik tampon ve parça onarımı.",
    summary: "Boyasız göçük düzeltme, boyalı göçük onarımı, plastik tampon ve parça onarımı.",
    lead:
      "Milano Alfa'nın kaporta ve boya atölyesinde küçük göçüklerden darbe hasarlarına kadar kaporta onarımı yapılır. Mümkün olan durumlarda aracın orijinal boyası korunarak çalışılır.",
    image: images.paintBooth,
    sections: [
      {
        heading: "Kaporta atölyesinde verilen hizmetler",
        items: [
          "Boyasız göçük düzeltme: kapı, kaput, tavan, bagaj ve çamurluktaki 1–5 cm çapındaki göçükler boya yapılmadan, aracın orijinalliği bozulmadan düzeltilir.",
          "Boya hasarlı göçük onarımı: dış darbelerle oluşan göçük, ezik ve vuruklar düzeltilir, ardından boyanır.",
          "Plastik tampon ve parça onarımı: plastik aksamdaki yırtık, göçük ve sıyrıklar araç üzerinde ya da sökülerek onarılır; gerekirse boyanır.",
        ],
      },
    ],
    faqs: [
      {
        question: "Boyasız göçük düzeltme hangi göçüklerde yapılır?",
        answer:
          "Kapı, kaput, tavan, bagaj ve çamurluk gibi alanlarda oluşan, yaklaşık 1–5 cm çapındaki göçüklerde uygulanır. Göçük boya yapılmadan düzeltildiği için aracın orijinal boyası korunur.",
      },
      {
        question: "Plastik tampon değiştirilmeden onarılabilir mi?",
        answer:
          "Yırtılma, göçük ve sıyrılma gibi hasarlar çoğu zaman tampon araç üzerindeyken ya da sökülerek onarılabilir; gerekli durumlarda ardından boya uygulanır.",
      },
    ],
    related: ["oto-kuafor-boya-koruma", "ekspertiz", "periyodik-bakim-mekanik"],
    legacyId: "KAP",
  },
  {
    slug: "ekspertiz",
    name: "101 nokta ekspertiz",
    title: "101 nokta kontrollü oto ekspertiz",
    metaTitle: "101 nokta oto ekspertiz Maslak",
    metaDescription:
      "Maslak'ta 101 nokta kontrollü oto ekspertiz: OBD arıza tespiti, boya kalınlık ölçümü, tramer ve hasar kaydı, motor ve şanzıman testleri.",
    summary: "OBD arıza tespiti, boya kalınlık ölçümü, tramer kontrolü, motor ve şanzıman testleri.",
    lead:
      "Milano Alfa'da ekspertiz, uzman kadro tarafından 101 nokta üzerinden yapılır. Aracın kaporta ve boya durumundan motor aksamına kadar tüm detaylar incelenir.",
    image: images.paintGauge,
    sections: [
      {
        heading: "Ekspertizde neler kontrol edilir?",
        items: [
          "OBD diagnoz cihazıyla beyin ve arıza tespiti",
          "Boya kalınlık ölçüm cihazıyla boya ve kaporta kontrolü",
          "Kaza, hasar, sigorta ve tramer kayıtlarının incelenmesi",
          "Akü, motor ve şanzıman testleri",
          "Motor kompresyonu ve sıkıştırma oranlarının ölçülmesi",
          "İç mekânın genel kondisyon kontrolü",
        ],
      },
    ],
    faqs: [
      {
        question: "Ekspertiz neden önemli?",
        answer:
          "Özellikle ikinci el araç alırken aracın boya, kaporta, motor ve şanzıman durumunu ve geçmiş hasar kayıtlarını bilmenizi sağlar.",
      },
      {
        question: "Boya kalınlık ölçümü ne işe yarar?",
        answer:
          "Ölçüm cihazı kaporta üzerindeki boya katmanının kalınlığını gösterir. Böylece hangi parçaların boyalı veya değişmiş olabileceği tespit edilir.",
      },
    ],
    related: ["kaporta-boya", "periyodik-bakim-mekanik", "yedek-parca"],
    legacyId: "EKS",
  },
  {
    slug: "lastik-otel",
    name: "Lastik otel",
    title: "Lastik otel: mevsimlik lastik saklama",
    metaTitle: "Lastik oteli ve mevsimlik lastik saklama Maslak",
    metaDescription:
      "Kışlık ve yazlık lastikleriniz Maslak'ta Milano Alfa lastik otelinde temizlenir, etiketlenir ve bir sonraki sezona kadar saklanır.",
    summary: "Mevsimlik lastikleriniz temizlenir, etiketlenir ve bir sonraki sezona kadar saklanır.",
    lead:
      "Kışlık ve yazlık lastiklerinizi saklamak için yer aramanıza gerek yok. Lastik değişiminden sonra lastikleriniz Milano Alfa'nın lastik otelinde saklanır.",
    image: images.tyres,
    sections: [
      {
        heading: "Lastik otel nasıl çalışır?",
        items: [
          "Mevsimlik lastik değişiminiz servisimizde yapılır.",
          "Sökülen lastikler temizlenir ve etiketlenir.",
          "Lastikler bir sonraki sezona kadar lastik otelimizde güvenle saklanır.",
        ],
      },
    ],
    faqs: [
      {
        question: "Lastikleri doğru saklamak neden önemli?",
        answer:
          "Yanlış koşullarda saklanan lastikler yıpranabilir. Lastik otelinde lastikler temizlenip etiketlenerek düzenli ve güvenli şekilde saklanır.",
      },
    ],
    related: ["periyodik-bakim-mekanik", "arac-teslim-alma", "oto-kuafor-boya-koruma"],
    legacyId: "LAS",
  },
  {
    slug: "arac-teslim-alma",
    name: "Araç teslim alma",
    title: "Aracınızı adresinizden alıp teslim ediyoruz",
    metaTitle: "Adresten araç teslim alma ve transfer hizmeti",
    metaDescription:
      "Milano Alfa araç transfer hizmeti: aracınız bulunduğunuz yerden alınır, bakım veya onarımı yapılır ve yeniden adresinize teslim edilir.",
    summary: "Aracınız bulunduğunuz yerden alınır, işlemleri yapılır ve yeniden size teslim edilir.",
    lead:
      "Bakım için zaman ayırmanıza gerek yok. Milano Alfa, aracınızı bulunduğunuz yerden alır; bakım veya onarım tamamlandıktan sonra yeniden adresinize teslim eder.",
    image: images.keys,
    sections: [
      {
        heading: "Hizmet nasıl işler?",
        items: [
          "Bizi arayın ve aracın alınacağı adresi bildirin.",
          "Aracınız bulunduğunuz yerden teslim alınır.",
          "Bakım veya onarım işlemleri servisimizde yapılır.",
          "Aracınız yeniden bulunduğunuz yere teslim edilir.",
        ],
      },
    ],
    faqs: [
      {
        question: "Araç transfer hizmeti ücretli mi?",
        answer:
          "Mevcut hizmet tanımımıza göre araç, işlemleri yapıldıktan sonra bulunduğunuz yere ücretsiz teslim edilir. Güncel koşullar için lütfen bizi arayın.",
      },
    ],
    related: ["periyodik-bakim-mekanik", "yol-yardim", "ekspertiz"],
    legacyId: "TRA",
  },
  {
    slug: "yol-yardim",
    name: "7/24 yol yardım",
    title: "7/24 yol yardım ve çekici",
    metaTitle: "7/24 yol yardım ve çekici hizmeti İstanbul",
    metaDescription:
      "Yolda kaldığınızda 7 gün 24 saat Milano Alfa yol yardım hattını arayın. Sorun yerinde çözülemezse aracınız çekiciyle servise getirilir.",
    summary: "Yolda kaldığınızda acil yol yardım ekibi; gerekirse çekiciyle servise transfer.",
    lead:
      "Aracınızla yolda yaşadığınız sorunlarda 7 gün 24 saat Milano Alfa'ya ulaşabilirsiniz. Acil yol yardım ekibi sorunu mümkünse yerinde çözer.",
    image: images.tow,
    sections: [
      {
        heading: "Yol yardım nasıl işler?",
        items: [
          "7/24 acil hattı arayın ve konumunuzu bildirin.",
          "Ekibimiz sorunu yerinde hızlı ve etkin şekilde çözmeye çalışır.",
          "Sorun yerinde çözülemezse aracınız çekiciyle servisimize getirilir ve en kısa sürede size teslim edilir.",
        ],
      },
      {
        heading: "Castrol Servis Noktası",
        intro:
          "Milano Alfa, Castrol ile iş ortaklığı kapsamında Castrol Servis Noktası olarak da hizmet verir. Bu kapsamda Inter Partner Assistance aracılığıyla ücretsiz çekici hizmeti sunulur.",
        items: [],
      },
    ],
    faqs: [
      {
        question: "Yolda kaldığımda kimi aramalıyım?",
        answer: "7 gün 24 saat ulaşabileceğiniz acil yol yardım hattımız: +90 532 287 62 71.",
      },
    ],
    related: ["arac-teslim-alma", "periyodik-bakim-mekanik", "yedek-parca"],
    legacyId: "YOL",
  },
  {
    slug: "oto-kuafor-boya-koruma",
    name: "Oto kuaför ve boya koruma",
    title: "Oto kuaför ve boya koruma",
    metaTitle: "Oto kuaför, pasta cila ve boya koruma Maslak",
    metaDescription:
      "Maslak'ta oto kuaför ve boya koruma: iç mekân detaylı temizlik, yüzeysel çizik giderme, boya ve plastik aksam parlatma.",
    summary: "İç mekân detaylı temizlik, yüzeysel çizik giderme, boya ve plastik aksam parlatma.",
    lead:
      "Ne kadar özenli kullanılsa da araçlar zamanla ilk günkü parlaklığını kaybeder. Oto kuaför ve boya koruma işlemleriyle aracınızın ilk gün hissini daha uzun süre korursunuz.",
    image: images.detailing,
    sections: [
      {
        heading: "Oto kuaför",
        items: [
          "Tavan ve taban döşemesi temizliği",
          "Koltuk, paspas ve halıların temizliği",
          "Deri aksamların ve kapı döşemelerinin temizliği",
          "Torpido, plastik aksamlar ve havalandırma panellerinin temizliği",
          "Bagaj içi temizlik",
        ],
      },
      {
        heading: "Boya koruma",
        items: [
          "Boyaya bulaşmış maddelerin temizlenmesi",
          "Yüzeysel çiziklerin giderilmesi",
          "Boya ve plastik aksamların parlatılması",
        ],
      },
    ],
    faqs: [
      {
        question: "Yüzeysel çizikler boyasız giderilebilir mi?",
        answer:
          "Boya koruma işlemleri kapsamında yüzeysel çizikler giderilir, boya ve plastik aksamlar parlatılır. Derin hasarlar için kaporta ve boya hizmeti önerilir.",
      },
    ],
    related: ["kaporta-boya", "lastik-otel", "periyodik-bakim-mekanik"],
    legacyId: "KUA",
  },
  {
    slug: "yedek-parca",
    name: "Yedek parça",
    title: "Alfa Romeo, Lancia ve Jeep yedek parça",
    metaTitle: "Alfa Romeo, Lancia ve Jeep yedek parça İstanbul",
    metaDescription:
      "Milano Alfa'da Alfa Romeo, Lancia ve Jeep başta olmak üzere kapsamlı yedek parça stoğu. Maslak, İstanbul.",
    summary: "Alfa Romeo, Lancia ve Jeep başta olmak üzere kapsamlı yedek parça stoğu.",
    lead:
      "Milano Alfa, Alfa Romeo, Lancia ve Jeep başta olmak üzere çeşitli ve kapsamlı bir yedek parça stoğu bulundurur. Böylece parça bekleme süresi en aza iner.",
    image: images.parts,
    sections: [
      {
        heading: "Orijinal ve kaliteli parça neden önemli?",
        items: [
          "Aracınızın orijinal kalmasını sağlar ve ömrünü uzatır.",
          "Güvenli ve keyifli bir sürüş sunar.",
          "Sorun yaşamanız durumunda parçanın garanti kapsamında kalmasını sağlar.",
        ],
      },
    ],
    faqs: [
      {
        question: "Hangi markalar için yedek parça bulunuyor?",
        answer:
          "Stoğumuz başta Alfa Romeo, Lancia ve Jeep olmak üzere çeşitli markalara yöneliktir. Belirli bir parça için lütfen bizi arayın.",
      },
    ],
    related: ["periyodik-bakim-mekanik", "ekspertiz", "kaporta-boya"],
    legacyId: "YDK",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
