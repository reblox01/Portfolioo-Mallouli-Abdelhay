import { defineConfig } from "prisma/config";

/**
 * Prisma 7 config. Migrations use the direct (unpooled) Neon connection;
 * the runtime client uses the pooled DATABASE_URL through the pg adapter.
 */
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // Fall back to DATABASE_URL, then a placeholder so `prisma generate`
    // (postinstall) never crashes a build that has no DB env yet.
    url:
      process.env.DIRECT_URL ??
      process.env.DATABASE_URL_UNPOOLED ??
      process.env.DATABASE_URL ??
      "postgresql://postgres:postgres@localhost:5432/portfolio",
  },
});
