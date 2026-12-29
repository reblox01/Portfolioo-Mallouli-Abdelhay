import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { getAdminStatus, isClerkConfigured } from "@/lib/admin-auth";
import { SetupNeeded, Unauthorised } from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: "Admin dashboard - Sohail Koutari",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const status = await getAdminStatus();
  const content =
    status.state === "setup-needed" ? (
      <SetupNeeded missing={status.missing} />
    ) : status.state === "unauthorised" ? (
      <Unauthorised />
    ) : (
      children
    );
  return (
    <html lang="en">
      <body>
        {isClerkConfigured() ? <ClerkProvider>{content}</ClerkProvider> : content}
      </body>
    </html>
  );
}
