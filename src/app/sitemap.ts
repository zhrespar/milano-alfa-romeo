import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Add routes here as pages are implemented (docs/strategy/SITEMAP.md).
  return [{ url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 }];
}
