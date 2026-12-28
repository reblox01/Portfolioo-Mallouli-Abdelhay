import { auth, currentUser } from "@clerk/nextjs/server";

/**
 * Admin guard, copied from the lesson of Sohail's current portfolio:
 * being signed in with Clerk is NOT enough. The user id must match
 * ADMIN_USER_ID or the email must be listed in ADMIN_EMAILS.
 */
export type AdminStatus =
  | { state: "setup-needed"; missing: string[] }
  | { state: "unauthorised"; userId: string | null }
  | { state: "authorised"; userId: string; email: string | null };

export function missingAdminEnv(): string[] {
  const missing: string[] = [];
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) missing.push("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY");
  if (!process.env.CLERK_SECRET_KEY) missing.push("CLERK_SECRET_KEY");
  if (!process.env.DATABASE_URL) missing.push("DATABASE_URL");
  if (!process.env.ADMIN_USER_ID && !process.env.ADMIN_EMAILS) missing.push("ADMIN_USER_ID or ADMIN_EMAILS");
  return missing;
}

export function isClerkConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY,
  );
}

function allowedEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export async function getAdminStatus(): Promise<AdminStatus> {
  const missing = missingAdminEnv();
  if (missing.length > 0) return { state: "setup-needed", missing };

  const { userId } = await auth();
  if (!userId) return { state: "unauthorised", userId: null };

  if (process.env.ADMIN_USER_ID && userId === process.env.ADMIN_USER_ID) {
    const user = await currentUser();
    return {
      state: "authorised",
      userId,
      email: user?.primaryEmailAddress?.emailAddress ?? null,
    };
  }

  const user = await currentUser();
  const emails = (user?.emailAddresses ?? []).map((entry) =>
    entry.emailAddress.toLowerCase(),
  );
  const allowed = allowedEmails();
  if (emails.some((email) => allowed.includes(email))) {
    return {
      state: "authorised",
      userId,
      email: user?.primaryEmailAddress?.emailAddress ?? null,
    };
  }

  return { state: "unauthorised", userId };
}

/** Throws unless the caller is the authorised admin. Use in every mutation. */
export async function requireAdmin(): Promise<{ userId: string }> {
  const status = await getAdminStatus();
  if (status.state !== "authorised") {
    throw new Error("Unauthorised: admin access required.");
  }
  return { userId: status.userId };
}
