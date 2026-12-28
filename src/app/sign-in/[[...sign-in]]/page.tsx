import type { Metadata } from "next";
import Link from "next/link";
import { ClerkProvider, SignIn } from "@clerk/nextjs";
import { isClerkConfigured, missingAdminEnv } from "@/lib/admin-auth";
import { SetupNeeded } from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: "Sign in - Sohail Koutari",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default function SignInPage() {
  if (!isClerkConfigured()) {
    return (
      <html lang="en"><body><SetupNeeded missing={missingAdminEnv()} /></body></html>
    );
  }
  return (
    <html lang="en">
      <body>
        <ClerkProvider>
          <main className="grid min-h-screen place-items-center bg-canvas p-4">
            <div>
              <SignIn forceRedirectUrl="/dashboard" />
              <p className="mt-4 text-center text-sm">
                <Link href="/" className="underline underline-offset-4">Back to public site</Link>
              </p>
            </div>
          </main>
        </ClerkProvider>
      </body>
    </html>
  );
}
