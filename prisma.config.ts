import { config } from "dotenv";
import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "prisma/config";

// Explicitly load .env.local if present (Next.js local development override)
const localEnvPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(localEnvPath)) {
  config({
    path: localEnvPath,
    override: true,
  });
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env["DATABASE_URL"],
  },
});
