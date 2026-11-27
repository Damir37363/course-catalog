import { NextResponse, type NextRequest } from "next/server";

// Only an optimistic redirect for a better UX: it cannot verify the token.
// The real check is verifySession() in lib/dal.ts.
export function proxy(request: NextRequest) {
  if (!request.cookies.has("session")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/account/:path*"] };
