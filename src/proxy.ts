import { NextResponse, type NextRequest } from "next/server";
import { resolveLegacy } from "@/lib/legacy-redirects";
import { services } from "@/data/services";

const serviceSlugs = new Set(services.map((s) => s.slug));

/** Permanent redirects from the previous site's URLs (query-string based, so not expressible in next.config redirects without leaking the query). */
export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // Unknown service slugs must return a real 404 status (not a streamed 200 soft-404).
  const serviceMatch = pathname.match(/^\/hizmetler\/([^/]+)\/?$/);
  if (serviceMatch && !serviceSlugs.has(serviceMatch[1])) {
    return NextResponse.rewrite(new URL("/404", request.url), { status: 404 });
  }

  const target = resolveLegacy(pathname, searchParams);
  if (!target) return NextResponse.next();
  return NextResponse.redirect(new URL(target, request.url), 301);
}

export const config = {
  matcher: ["/", "/Home/:path*", "/home/:path*", "/hizmetler/:slug"],
};
