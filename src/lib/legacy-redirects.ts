/**
 * 301 map for URLs of the previous site (docs/seo/REDIRECT_MAP.csv).
 * Old pages lived on "/?page=XXX[&id=YYY]"; the 2015 sitemap also listed "/Home/..." paths.
 */
const serviceById: Record<string, string> = {
  MEK: "/hizmetler/periyodik-bakim-mekanik",
  KAP: "/hizmetler/kaporta-boya",
  EKS: "/hizmetler/ekspertiz",
  LAS: "/hizmetler/lastik-otel",
  TRA: "/hizmetler/arac-teslim-alma",
  YOL: "/hizmetler/yol-yardim",
  CAS: "/hizmetler/yol-yardim",
  KUA: "/hizmetler/oto-kuafor-boya-koruma",
  YDK: "/hizmetler/yedek-parca",
  SIG: "/hizmetler", // no dedicated insurance page yet
};

const pageByCode: Record<string, string> = {
  ABT: "/hakkimizda",
  CNT: "/iletisim",
  GLRY: "/hakkimizda",
  CAMP: "/", // expired campaigns: no equivalent page
  SAT: "/", // used-car listings: no equivalent page yet
};

const legacyPaths: Record<string, string> = {
  "/home/about": "/hakkimizda",
  "/home/contact": "/iletisim",
  "/home/campaign": "/",
  "/home/vehicledetail": "/",
};

/** Returns the new path for a legacy URL, or null when the URL is not a legacy one. */
export function resolveLegacy(pathname: string, search: URLSearchParams): string | null {
  const path = pathname.toLowerCase().replace(/\/$/, "");
  if (path === "" ) {
    const page = search.get("page")?.toUpperCase();
    if (!page) return null;
    if (page === "SVC") return serviceById[search.get("id")?.toUpperCase() ?? ""] ?? "/hizmetler";
    return pageByCode[page] ?? "/";
  }
  if (legacyPaths[path]) return legacyPaths[path];
  const m = path.match(/^\/home\/servicedetail\/([a-z]{3})$/);
  if (m) return serviceById[m[1].toUpperCase()] ?? "/hizmetler";
  return null;
}
