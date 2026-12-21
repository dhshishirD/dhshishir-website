import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") || "";
  const { pathname } = request.nextUrl;

  // Serve /ict on the ict.* subdomain (e.g., ict.dhshishir.com)
  if (host.startsWith("ict.") && pathname === "/") {
    const url = request.nextUrl.clone();
    url.pathname = "/ict";
    const res = NextResponse.rewrite(url);
    res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    return res;
  }

  if (pathname.startsWith("/ict")) {
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/ict/:path*"],
};
