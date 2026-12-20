import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { isAdminUser } from "@/lib/auth-helpers";

export async function proxy(request) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  if (
    request.nextUrl.pathname.startsWith("/dashboard") &&
    !isAdminUser(session.user)
  ) {
    return NextResponse.redirect(new URL("/your-booking", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/plan-your-event",
    "/your-booking",
    "/dashboard/:path*",
    "/profile",
  ],
};
