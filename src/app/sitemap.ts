import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/hizmetler", "/markalar", "/calismalarimiz", "/hakkimizda", "/iletisim", "/sss"];
  return [
    ...pages.map((p) => ({ url: `${siteUrl}${p === "/" ? "/" : p}`, changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.8 })),
    ...services.map((s) => ({ url: `${siteUrl}/hizmetler/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
