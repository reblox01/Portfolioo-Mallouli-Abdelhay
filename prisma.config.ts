import { defineConfig, env } from "prisma/config";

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
    url: env("DIRECT_URL"),
  },
});
