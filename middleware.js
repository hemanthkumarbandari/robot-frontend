import { NextResponse } from "next/server";

/** Normalize service URLs to lowercase so /services/Update-din-... resolves correctly. */
export function middleware(request) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith("/services/")) {
    return NextResponse.next();
  }

  const lower = pathname.toLowerCase();
  if (lower !== pathname) {
    const url = request.nextUrl.clone();
    url.pathname = lower.endsWith("/") ? lower : `${lower}/`;
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/services/:path*"],
};
