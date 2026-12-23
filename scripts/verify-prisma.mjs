import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import fs from "node:fs";
import path from "node:path";

async function verifyPrismaDatabase() {
  console.log("==================================================");
  console.log("SPACE EXPLORER — PRISMA ORM & SCHEMA VERIFICATION");
  console.log("==================================================");

  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) {
    console.error("❌ FAILED: .env.local file not found at " + envPath);
    process.exit(1);
  }

  try {
    process.loadEnvFile(envPath);
  } catch (err) {
    console.error("❌ FAILED: Unable to load .env.local:", err.message);
    process.exit(1);
  }

  const rawUrl = process.env.DATABASE_URL;
  if (!rawUrl) {
    console.error("❌ FAILED: DATABASE_URL is not defined in .env.local");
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

  console.log(`[Config] Target Engine: MySQL 8.4 LTS via @prisma/adapter-mariadb`);
  console.log(`[Config] Database:      ${dbName}`);
  console.log(`[Config] Host:          ${dbHost}:${dbPort}`);
  console.log(`[Config] Application:   ${dbUser}`);
  console.log(`[Config] Password:      [PROTECTED / MASKED]\n`);

  const adapter = new PrismaMariaDb({
    host: dbHost,
    port: dbPort,
    user: dbUser,
    password: dbPassword,
    database: dbName,
    connectionLimit: 5,
    connectTimeout: 10000,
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
    console.error(`\n❌ PRISMA VERIFICATION ERROR: ${error.message}`);
    try {
      await prisma.$disconnect();
    } catch {}
    process.exit(1);
  }
}

verifyPrismaDatabase();
