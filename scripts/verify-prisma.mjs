import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import fs from "node:fs";
import path from "node:path";

async function verifyPrismaDatabase() {
  console.log("==================================================");
  console.log("SPACE EXPLORER — PRISMA ORM & SCHEMA VERIFICATION");
  console.log("==================================================");

  // Load .env.local only when DATABASE_URL is not already provided by the shell / CI
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!process.env.DATABASE_URL && fs.existsSync(envPath)) {
    try {
      process.loadEnvFile(envPath);
    } catch (err) {
      console.error("❌ FAILED: Unable to load .env.local:", err.message);
      process.exit(1);
    }
  }

  const rawUrl = process.env.DATABASE_URL;
  if (!rawUrl) {
    console.error("❌ FAILED: DATABASE_URL is not set in the environment or .env.local");
    process.exit(1);
  }

  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    console.error("❌ FAILED: Invalid DATABASE_URL format");
    process.exit(1);
  }

  const dbHost = parsed.hostname || "localhost";
  const dbPort = parsed.port ? parseInt(parsed.port, 10) : 3306;
  const dbUser = decodeURIComponent(parsed.username || "");
  const dbPassword = decodeURIComponent(parsed.password || "");
  const dbName = parsed.pathname ? parsed.pathname.replace(/^\//, "") : "space_explorer";

  const sslParam = parsed.searchParams.get("ssl");
  const sslMode = parsed.searchParams.get("sslmode");
  const sslAccept = parsed.searchParams.get("sslaccept");
  const useSsl =
    sslParam === "true" ||
    sslParam === "1" ||
    Boolean(sslParam && sslParam.includes("rejectUnauthorized")) ||
    sslMode === "require" ||
    sslMode === "verify-ca" ||
    sslMode === "verify-identity" ||
    sslAccept === "strict";
  const requireCa =
    process.env.DATABASE_REQUIRE_CA === "true" ||
    parsed.searchParams.get("require_ca") === "true";

  let sslConfig = undefined;
  if (useSsl) {
    const rawCa = process.env.DATABASE_CA_CERT;
    const normalizedCa = rawCa ? rawCa.replace(/\\n/g, "\n").trim() : undefined;

    if (requireCa && (!normalizedCa || normalizedCa.length === 0)) {
      console.error(
        "❌ FAILED: DATABASE_REQUIRE_CA / require_ca=true requires DATABASE_CA_CERT, but it is missing or empty."
      );
      process.exit(1);
    }

    if (normalizedCa && !normalizedCa.includes("-----BEGIN CERTIFICATE-----")) {
      console.error(
        "❌ FAILED: DATABASE_CA_CERT is malformed. Expected valid PEM format containing '-----BEGIN CERTIFICATE-----'."
      );
      process.exit(1);
    }

    sslConfig = {
      rejectUnauthorized: true,
      ...(normalizedCa && normalizedCa.length > 0 ? { ca: normalizedCa } : {}),
    };
  }

  console.log(`[Config] Target Engine: MySQL 8.0/8.4 via @prisma/adapter-mariadb`);
  console.log(`[Config] Database:      ${dbName}`);
  console.log(`[Config] Host:          ${dbHost}:${dbPort}`);
  console.log(`[Config] Application:   ${dbUser}`);
  console.log(`[Config] Password:      [PROTECTED / MASKED]`);
  console.log(
    `[Config] SSL/TLS:       ${
      sslConfig
        ? sslConfig.ca
          ? "Enabled (strict, custom CA)"
          : "Enabled (strict, system CAs)"
        : "Disabled (plain TCP)"
    }\n`
  );

  const adapter = new PrismaMariaDb({
    host: dbHost,
    port: dbPort,
    user: dbUser,
    password: dbPassword,
    database: dbName,
    connectionLimit: 5,
    connectTimeout: 15000,
    acquireTimeout: 15000,
    ...(sslConfig ? { ssl: sslConfig } : {}),
  });

  const prisma = new PrismaClient({ adapter });

  try {
    console.log("[Test 1] Testing PrismaClient connection via driver adapter...");
    await prisma.$queryRawUnsafe("SELECT 1 AS connection_test");
    console.log("✔ Test 1: Driver adapter connected and executed query successfully");

    console.log("\n[Test 2] Verifying schema models and table queryability...");
    const [
      userCount,
      planetCount,
      galaxyCount,
      missionCount,
      astronautCount,
      astronautMissionCount,
      favoriteCount,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.planet.count(),
      prisma.galaxy.count(),
      prisma.spaceMission.count(),
      prisma.astronaut.count(),
      prisma.astronautMission.count(),
      prisma.favorite.count(),
    ]);

    console.log(`✔ Test 2.1: User model table (users)               -> Count: ${userCount}`);
    console.log(`✔ Test 2.2: Planet model table (planets)           -> Count: ${planetCount}`);
    console.log(`✔ Test 2.3: Galaxy model table (galaxies)          -> Count: ${galaxyCount}`);
    console.log(`✔ Test 2.4: SpaceMission model (space_missions)    -> Count: ${missionCount}`);
    console.log(`✔ Test 2.5: Astronaut model (astronauts)          -> Count: ${astronautCount}`);
    console.log(`✔ Test 2.6: AstronautMission model (join table)    -> Count: ${astronautMissionCount}`);
    console.log(`✔ Test 2.7: Favorite model (favorites)            -> Count: ${favoriteCount}`);

    console.log("\n[Test 3] Closing PrismaClient connection...");
    await prisma.$disconnect();
    console.log("✔ Test 3: PrismaClient disconnected cleanly");

    console.log("\n==================================================");
    console.log("PRISMA SCHEMA & DATABASE INTEGRITY 100% VERIFIED!");
    console.log("==================================================");
    process.exit(0);
  } catch (error) {
    const msg = error?.message ?? String(error);
    console.error(`\n❌ PRISMA VERIFICATION ERROR: ${msg}`);
    if (error.code || error.errno) {
      console.error(`   Code: ${error.code ?? "N/A"} | Errno: ${error.errno ?? "N/A"} | SQLState: ${error.sqlState ?? "N/A"}`);
    }
    if (error.meta) {
      console.error("   Details:", JSON.stringify(error.meta));
    }
    if (error.cause?.message || error.cause?.code) {
      console.error(`   Root cause: ${error.cause.code ? `[${error.cause.code}] ` : ""}${error.cause.message ?? ""}`);
    }
    if (
      error.errno === 45028 ||
      error.code === "ER_GET_CONNECTION_TIMEOUT" ||
      msg.includes("45028") ||
      /ssl|tls|certificate|cert/i.test(msg)
    ) {
      console.error(
        "   Hint: Pool timeout (45028) often masks a TLS/CA, firewall, or auth failure. Verify ?sslaccept=strict, DATABASE_CA_CERT (if using a private CA), credentials, and network reachability."
      );
    }
    try {
      await prisma.$disconnect();
    } catch {}
    process.exit(1);
  }
}

verifyPrismaDatabase();
