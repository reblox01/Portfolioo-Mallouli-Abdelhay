import createMiddleware from "next-intl/middleware";
import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "@/i18n/routing";

/**
 * Locale negotiation plus Clerk auth context.
 *
 * English is un-prefixed at `/`, German lives under `/de`. The dashboard
 * and sign-in routes are locale-free and must not be rewritten.
 * Clerk middleware only runs when its keys are configured, so the public
 * site works with zero env vars.
 */
const intlMiddleware = createMiddleware(routing);

function isAdminRoute(pathname: string): boolean {
  return pathname.startsWith("/dashboard") || pathname.startsWith("/sign-in");
}

const clerkConfigured = Boolean(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY,
);

const withClerk = clerkMiddleware(async (_auth, request) => {
  if (isAdminRoute(request.nextUrl.pathname)) return NextResponse.next();
  return intlMiddleware(request);
});

export function proxy(request: NextRequest) {
  if (clerkConfigured) return withClerk(request, {} as never);
  if (isAdminRoute(request.nextUrl.pathname)) return NextResponse.next();
  return intlMiddleware(request);
}

export const config = {
  matcher: [
    "/((?!api|_next|_vercel|icon|apple-icon|(?:en|de)/opengraph-image|opengraph-image|.*\..*).*)",
  ],
};
