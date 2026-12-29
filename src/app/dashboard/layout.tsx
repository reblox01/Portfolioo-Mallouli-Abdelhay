import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { getAdminStatus, isClerkConfigured } from "@/lib/admin-auth";
import { getDb } from "@/lib/db";
import { AdminShell, SetupNeeded, Unauthorised } from "@/components/admin/AdminShell";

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
  let content: React.ReactNode;
  if (status.state === "setup-needed") {
    content = <SetupNeeded missing={status.missing} />;
  } else if (status.state === "unauthorised") {
    content = <Unauthorised />;
  } else {
    const db = getDb();
    const unread = db
      ? await db.contactMessage.count({ where: { read: false } }).catch(() => 0)
      : 0;
    content = (
      <AdminShell email={status.email} unread={unread} clerkConfigured={isClerkConfigured()}>
        {children}
      </AdminShell>
    );
  }
  return (
    <html lang="en">
      <body>
        {isClerkConfigured() ? <ClerkProvider>{content}</ClerkProvider> : content}
      </body>
    </html>
  );
}
