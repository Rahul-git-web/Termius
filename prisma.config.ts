import { config } from "dotenv";
import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "prisma/config";

// Load .env.local only when DATABASE_URL is not already provided by the shell / CI
const localEnvPath = path.resolve(process.cwd(), ".env.local");
if (!process.env["DATABASE_URL"] && fs.existsSync(localEnvPath)) {
  config({
    path: localEnvPath,
    override: false,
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
