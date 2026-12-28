import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

/**
 * Prisma singleton. Returns null when DATABASE_URL is absent so the public
 * site renders from built-in seed content and the dashboard can show a
 * clean setup-needed state instead of crashing.
 */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export function getDb(): PrismaClient | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = new PrismaClient({
      adapter: new PrismaPg({ connectionString: url }),
    });
  }
  return globalForPrisma.prisma;
}

export function isDbConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}
