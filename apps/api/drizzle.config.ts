import { existsSync } from "node:fs";

import { defineConfig } from "drizzle-kit";

// drizzle-kit runs outside Next, so it doesn't load this file itself.
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

export default defineConfig({
  dialect: "postgresql",
  schema: "./server/db/schema/index.ts",
  out: "./server/db/migrations",
  // Migrations need the direct connection, not the pooled one.
  dbCredentials: { url: process.env.DATABASE_URL_UNPOOLED ?? "" },
});
