import "server-only";
import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

// PrismaClient singleton declaration for Next.js hot-reload safety
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient(): PrismaClient {
  const connectionUrl = process.env.DATABASE_URL;

  if (!connectionUrl) {
    throw new Error(
      "[Database Architecture] CRITICAL: DATABASE_URL environment variable is missing."
    );
  }

  let dbHost = "localhost";
  let dbPort = 3306;
  let dbUser = "space_explorer_app";
  let dbPassword = "";
  let dbName = "space_explorer";

  let useSsl = false;
  let requireCa = false;

  try {
    const parsed = new URL(connectionUrl);
    dbHost = parsed.hostname || "localhost";
    dbPort = parsed.port ? parseInt(parsed.port, 10) : 3306;
    dbUser = decodeURIComponent(parsed.username || "");
    dbPassword = decodeURIComponent(parsed.password || "");
    dbName = parsed.pathname ? parsed.pathname.replace(/^\//, "") : "space_explorer";
    const sslParam = parsed.searchParams.get("ssl");
    const sslMode = parsed.searchParams.get("sslmode");
    const sslAccept = parsed.searchParams.get("sslaccept");
    useSsl =
      sslParam === "true" ||
      sslParam === "1" ||
      Boolean(sslParam && sslParam.includes("rejectUnauthorized")) ||
      sslMode === "require" ||
      sslMode === "verify-ca" ||
      sslMode === "verify-identity" ||
      sslAccept === "strict";
    // Publicly trusted cloud CAs (e.g. TiDB Cloud, Aiven, Railway) verify cleanly
    // with { rejectUnauthorized: true } using Node's built-in root store.
    // Require DATABASE_CA_CERT only when explicitly requested for private CAs (e.g. DigitalOcean).
    requireCa =
      process.env.DATABASE_REQUIRE_CA === "true" ||
      parsed.searchParams.get("require_ca") === "true";
  } catch {
    // Zero secret logging: do not log connection strings or credentials
    console.warn(
      "[Database Architecture] Warning: Could not parse DATABASE_URL as URL. Using standard defaults."
    );
  }

  // Optimize connection pool limits for serverless vs long-running environments:
  // Vercel serverless functions spin up separate process instances per concurrent request.
  // Setting a small pool (2 connections per lambda) prevents connection exhaustion on the managed MySQL host.
  const isServerless = Boolean(
    process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
  );
  const connectionLimit = isServerless
    ? 2
    : process.env.NODE_ENV === "production"
    ? 15
    : 10;

  // Strict TLS / SSL Configuration:
  // When connecting over SSL/TLS, strict server certificate validation is mandatory (rejectUnauthorized: true).
  // If a cloud provider CA certificate is provided via DATABASE_CA_CERT, it is supplied to verify the leaf certificate.
  // Certificate validation is NEVER disabled (rejectUnauthorized: false is strictly prohibited).
  let sslConfig: { ca?: string; rejectUnauthorized: true } | undefined = undefined;
  if (useSsl) {
    const rawCa = process.env.DATABASE_CA_CERT;
    // Normalize certificate newlines (handling both raw newlines and literal '\n' sequences from environment strings)
    const normalizedCa = rawCa ? rawCa.replace(/\\n/g, "\n").trim() : undefined;

    // Fail early with descriptive error if private CA is explicitly required but missing
    if (requireCa && (!normalizedCa || normalizedCa.length === 0)) {
      throw new Error(
        "[Database Architecture] CRITICAL: DATABASE_REQUIRE_CA / require_ca=true requires a trusted CA certificate, but DATABASE_CA_CERT is missing or empty."
      );
    }

    // Validate PEM structure if certificate string is provided
    if (normalizedCa && !normalizedCa.includes("-----BEGIN CERTIFICATE-----")) {
      throw new Error(
        "[Database Architecture] CRITICAL: DATABASE_CA_CERT is malformed. Expected valid PEM format containing '-----BEGIN CERTIFICATE-----'."
      );
    }

    sslConfig = {
      rejectUnauthorized: true,
      ...(normalizedCa && normalizedCa.length > 0 ? { ca: normalizedCa } : {}),
    };
  }

  // Instantiate the supported MariaDB/MySQL driver adapter for Prisma 7
  const adapter = new PrismaMariaDb({
    host: dbHost,
    port: dbPort,
    user: dbUser,
    password: dbPassword,
    database: dbName,
    connectionLimit,
    connectTimeout: 15000,
    acquireTimeout: 15000,
    ...(sslConfig ? { ssl: sslConfig } : {}),
  });

  return new PrismaClient({
    adapter,
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

globalForPrisma.prisma = prisma;

export default prisma;
