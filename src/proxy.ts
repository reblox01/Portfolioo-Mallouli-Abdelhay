import createMiddleware from "next-intl/middleware";
import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "@/i18n/routing";

/**
 * Locale negotiation plus Clerk auth context.
 *
 * English is un-prefixed at `/`, French lives under `/fr`. The dashboard
 * and sign-in routes are locale-free and must not be rewritten.
 * Clerk middleware only runs when its keys are configured, so the public
 * site works with zero env vars.
 */
const intlMiddleware = createMiddleware(routing);

function isAdminRoute(pathname: string): boolean {
  return (
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/sign-in") ||
    // Upload route handlers call Clerk auth(), which needs the
    // middleware context, so /api/admin must not skip the proxy.
    pathname.startsWith("/api/admin")
  );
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
  // Skip Next internals, API, metadata icons and anything with a file
  // extension. The double-escaped dot is load-bearing: a single backslash
  // in the string literal collapses to a plain dot and the matcher then
  // excludes every non-root path.
  matcher: [
    "/((?!api/(?!admin)|_next|_vercel|icon|apple-icon|(?:en|de)/opengraph-image|opengraph-image|.*\\..*).*)",
  ],
};
