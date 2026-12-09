import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Every /admin page needs a session. This is a cheap presence check before render;
// the API verifies the token on every request and app/admin/layout.tsx re-checks it on the client.
const LOGIN = "/admin/crm/login";
const NOINDEX = "noindex, nofollow, noarchive";

export function proxy(request: NextRequest) {
  const loggedIn = request.cookies.has("astral_crm_token");
  const onLogin = request.nextUrl.pathname === LOGIN;
  if (!loggedIn && !onLogin) {
    const url = new URL(LOGIN, request.url);
    url.searchParams.set("next", request.nextUrl.pathname + request.nextUrl.search);
    const res = NextResponse.redirect(url);
    res.headers.set("X-Robots-Tag", NOINDEX);
    return res;
  }
  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", NOINDEX);
  return res;
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
