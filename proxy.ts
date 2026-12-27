import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const sections = ["about", "programs", "coaches", "gallery", "news", "contact", "player-registration", "age-groups", "facilities", "matches", "stories", "faq"];
    const equivalent = pathname === "/en" ? "" : pathname.slice("/en/".length);
    const destination = !equivalent ? "/" : sections.includes(equivalent) ? `/${equivalent}` : sections.includes(equivalent.split("/")[0]) ? `/${equivalent}` : "/";
    const hash = request.nextUrl.hash;
    const search = request.nextUrl.search;
    return NextResponse.redirect(new URL(`${destination}${search}${hash}`, request.url), 308);
  }

  const locale = pathname.split("/")[1] === "ar" ? "ar" : "en";
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-diamond-language", locale);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
