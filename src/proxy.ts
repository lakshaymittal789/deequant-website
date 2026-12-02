import { NextResponse, type NextRequest } from "next/server";
import { services } from "@/config/services";

const slugs = new Set(services.map((s) => s.slug));

/**
 * Unknown /services/<slug> URLs would otherwise render the not-found page with
 * a 200 status (the static shell streams first). Rewriting to a path that
 * doesn't exist returns a proper 404.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !slugs.has(slug)) {
    return NextResponse.rewrite(new URL("/__not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/services/:slug",
};
