import { NextRequest, NextResponse } from "next/server";

const supportedLocales = new Set(["tr", "en", "ro"]);

export function middleware(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  const segment = request.nextUrl.pathname.split("/").filter(Boolean)[0];
  const locale = supportedLocales.has(segment) ? segment : "tr";

  requestHeaders.set("x-current-locale", locale);

  return NextResponse.next({
    request: {
      headers: requestHeaders
    }
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|assets|api).*)"]
};
