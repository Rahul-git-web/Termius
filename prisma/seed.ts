import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import fs from "node:fs";
import path from "node:path";
import { PLANETS } from "../src/data/planets";
import { GALAXIES } from "../src/data/galaxies";
import { MISSIONS } from "../src/data/missions";
import { ASTRONAUTS_DATA } from "../src/data/astronauts";

// Load .env.local only when DATABASE_URL is not already provided by the shell / CI
const envPath = path.resolve(process.cwd(), ".env.local");
if (!process.env.DATABASE_URL && fs.existsSync(envPath)) {
  try {
    process.loadEnvFile(envPath);
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.warn("[Seed] Warning: Could not load .env.local via process.loadEnvFile:", errorMsg);
  }
}

const connectionUrl = process.env.DATABASE_URL;
if (!connectionUrl) {
  console.error("❌ [Seed] CRITICAL: DATABASE_URL is not set.");
  process.exit(1);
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
  requireCa =
    process.env.DATABASE_REQUIRE_CA === "true" ||
    parsed.searchParams.get("require_ca") === "true";
} catch {
  console.warn("[Seed] Warning: Could not parse DATABASE_URL with URL constructor; using defaults.");
}

let sslConfig: { ca?: string; rejectUnauthorized: true } | undefined = undefined;
if (useSsl) {
  const rawCa = process.env.DATABASE_CA_CERT;
  const normalizedCa = rawCa ? rawCa.replace(/\\n/g, "\n").trim() : undefined;

  if (requireCa && (!normalizedCa || normalizedCa.length === 0)) {
    console.error(
      "❌ [Seed] CRITICAL: DATABASE_REQUIRE_CA / require_ca=true requires DATABASE_CA_CERT, but it is missing or empty."
    );
    process.exit(1);
  }

  if (normalizedCa && !normalizedCa.includes("-----BEGIN CERTIFICATE-----")) {
    console.error(
      "❌ [Seed] CRITICAL: DATABASE_CA_CERT is malformed. Expected valid PEM format containing '-----BEGIN CERTIFICATE-----'."
    );
    process.exit(1);
  }

  sslConfig = {
    rejectUnauthorized: true,
    ...(normalizedCa && normalizedCa.length > 0 ? { ca: normalizedCa } : {}),
  };
}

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

async function seed() {
  console.log("==================================================");
  console.log("SPACE EXPLORER — SAFE DATABASE SEEDING");
  console.log("==================================================");
  console.log(`[Seed] Target Database: ${dbName} at ${dbHost}:${dbPort}`);
  console.log(`[Seed] Authenticated User: ${dbUser}`);
  console.log(
    `[Seed] SSL/TLS: ${
      sslConfig
        ? sslConfig.ca
          ? "Enabled (strict, custom CA)"
          : "Enabled (strict, system CAs)"
        : "Disabled (plain TCP)"
    }\n`
  );

  try {
    // --------------------------------------------------
    // 1. SEED PLANETS (8 Solar System planets)
    // --------------------------------------------------
    console.log(`[Step 1/5] Seeding ${PLANETS.length} planets...`);
    let planetsSeeded = 0;
    for (const p of PLANETS) {
      await prisma.planet.upsert({
        where: { slug: p.slug },
        update: {
          name: p.name,
          type: p.type,
          description: p.description,
          diameter: p.diameterKm,
          distanceFromSun: p.distanceFromSunKm,
          gravity: p.gravityMs2,
          temperature: p.averageTemperatureC,
          orbitalPeriod: p.orbitalPeriodDays,
          rotationPeriod: p.rotationPeriodHours,
          moonCount: p.moonCount,
          imagePath: p.imagePath ?? null,
        },
        create: {
          id: p.id,
          slug: p.slug,
          name: p.name,
          type: p.type,
          description: p.description,
          diameter: p.diameterKm,
          distanceFromSun: p.distanceFromSunKm,
          gravity: p.gravityMs2,
          temperature: p.averageTemperatureC,
          orbitalPeriod: p.orbitalPeriodDays,
          rotationPeriod: p.rotationPeriodHours,
          moonCount: p.moonCount,
          imagePath: p.imagePath ?? null,
        },
      });
      planetsSeeded++;
    }
    console.log(`✔ Seeded ${planetsSeeded} planets successfully.`);

    // --------------------------------------------------
    // 2. SEED GALAXIES (8 Deep space galaxies)
    // --------------------------------------------------
    console.log(`\n[Step 2/5] Seeding ${GALAXIES.length} galaxies...`);
    let galaxiesSeeded = 0;
    for (const g of GALAXIES) {
      await prisma.galaxy.upsert({
        where: { slug: g.slug },
        update: {
          name: g.name,
          type: g.galaxyType,
          description: g.description,
          distanceLightYears: g.distanceLightYears ?? null,
          constellation: g.constellation,
          estimatedStars: g.estimatedStarCount,
          imagePath: g.imagePath ?? null,
        },
        create: {
          id: g.id,
          slug: g.slug,
          name: g.name,
          type: g.galaxyType,
          description: g.description,
          distanceLightYears: g.distanceLightYears ?? null,
          constellation: g.constellation,
          estimatedStars: g.estimatedStarCount,
          imagePath: g.imagePath ?? null,
        },
      });
      galaxiesSeeded++;
    }
    console.log(`✔ Seeded ${galaxiesSeeded} galaxies successfully.`);

    // --------------------------------------------------
    // 3. SEED MISSIONS (12 Space missions)
    // --------------------------------------------------
    console.log(`\n[Step 3/5] Seeding ${MISSIONS.length} space missions...`);
    let missionsSeeded = 0;
    for (const m of MISSIONS) {
      await prisma.spaceMission.upsert({
        where: { slug: m.slug },
        update: {
          name: m.name,
          agency: m.agency,
          missionType: m.missionType,
          status: m.status,
          launchDate: m.launchDate,
          endDate: m.endDate ?? null,
          destination: m.destination,
          description: m.description,
          launchVehicle: m.launchVehicle,
          spacecraft: m.spacecraft,
        },
        create: {
          id: m.id,
          slug: m.slug,
          name: m.name,
          agency: m.agency,
          missionType: m.missionType,
          status: m.status,
          launchDate: m.launchDate,
          endDate: m.endDate ?? null,
          destination: m.destination,
          description: m.description,
          launchVehicle: m.launchVehicle,
          spacecraft: m.spacecraft,
        },
      });
      missionsSeeded++;
    }
    console.log(`✔ Seeded ${missionsSeeded} space missions successfully.`);

    // --------------------------------------------------
    // 4. SEED ASTRONAUTS (10 Spacefarers)
    // --------------------------------------------------
    console.log(`\n[Step 4/5] Seeding ${ASTRONAUTS_DATA.length} astronaut profiles...`);
    let astronautsSeeded = 0;
    for (const a of ASTRONAUTS_DATA) {
      await prisma.astronaut.upsert({
        where: { slug: a.slug },
        update: {
          name: a.name,
          nationality: a.nationality,
          agency: a.agency,
          birthDate: a.birthDate,
          deathDate: a.deathDate ?? null,
          biography: a.biography,
          role: a.role,
          portraitPath: a.portraitPath,
        },
        create: {
          id: a.id,
          slug: a.slug,
          name: a.name,
          nationality: a.nationality,
          agency: a.agency,
          birthDate: a.birthDate,
          deathDate: a.deathDate ?? null,
          biography: a.biography,
          role: a.role,
          portraitPath: a.portraitPath,
        },
      });
      astronautsSeeded++;
    }
    console.log(`✔ Seeded ${astronautsSeeded} astronaut profiles successfully.`);

    // --------------------------------------------------
    // 5. SEED ASTRONAUT-MISSION RELATIONSHIPS
    // --------------------------------------------------
    console.log("\n[Step 5/5] Establishing verified Astronaut-Mission relationships...");
    const dbMissions = await prisma.spaceMission.findMany({
      select: { id: true, slug: true },
    });
    const missionSlugToIdMap = new Map<string, string>();
    dbMissions.forEach((m) => missionSlugToIdMap.set(m.slug, m.id));

    let relationsSeeded = 0;
    for (const astronaut of ASTRONAUTS_DATA) {
      // Find all missions this astronaut flew that exist in our missions database
      const linkedMissions = astronaut.missions.filter(
        (m) => m.missionSlug && missionSlugToIdMap.has(m.missionSlug)
      );

      // Group by missionSlug to deduplicate multiple expedition flights on the same mission target (e.g. ISS)
      const uniqueMissionAssignments = new Map<string, string>();
      for (const m of linkedMissions) {
        if (!m.missionSlug) continue;
        const existingRole = uniqueMissionAssignments.get(m.missionSlug);
        if (existingRole) {
          uniqueMissionAssignments.set(m.missionSlug, `${existingRole} / ${m.role}`);
        } else {
          uniqueMissionAssignments.set(m.missionSlug, m.role);
        }
      }

      for (const [missionSlug, assignmentRole] of uniqueMissionAssignments.entries()) {
        const missionId = missionSlugToIdMap.get(missionSlug);
        if (!missionId) continue;

        await prisma.astronautMission.upsert({
          where: {
            astronautId_missionId: {
              astronautId: astronaut.id,
              missionId: missionId,
            },
          },
          update: {
            assignmentRole: assignmentRole,
          },
          create: {
            astronautId: astronaut.id,
            missionId: missionId,
            assignmentRole: assignmentRole,
          },
        });
        relationsSeeded++;
      }
    }
    console.log(`✔ Seeded ${relationsSeeded} verified Astronaut-Mission relationships.`);

    // --------------------------------------------------
    // FINAL INTEGRITY AUDIT
    // --------------------------------------------------
    const [finalPlanets, finalGalaxies, finalMissions, finalAstronauts, finalRelations] =
      await Promise.all([
        prisma.planet.count(),
        prisma.galaxy.count(),
        prisma.spaceMission.count(),
        prisma.astronaut.count(),
        prisma.astronautMission.count(),
      ]);

    console.log("\n==================================================");
    console.log("FINAL DATABASE SEED COUNTS:");
    console.log(` - Planets:            ${finalPlanets} (Expected: 8)`);
    console.log(` - Galaxies:           ${finalGalaxies} (Expected: 8)`);
    console.log(` - Space Missions:     ${finalMissions} (Expected: 12)`);
    console.log(` - Astronaut Profiles: ${finalAstronauts} (Expected: 10)`);
    console.log(` - Astronaut Missions: ${finalRelations}`);
    console.log("==================================================");
    console.log("DATABASE SEEDING COMPLETED SUCCESSFULLY!\n");
  } catch (error: unknown) {
    const err = error as {
      message?: string;
      code?: string | number;
      errno?: number;
      sqlState?: string;
      meta?: unknown;
      cause?: { message?: string; code?: string };
    };
    const msg = err?.message ?? String(error);
    console.error("❌ [Seed] Error during database seeding:", msg);
    if (err?.code || err?.errno) {
      console.error(`   Code: ${err.code ?? "N/A"} | Errno: ${err.errno ?? "N/A"} | SQLState: ${err.sqlState ?? "N/A"}`);
    }
    if (err?.meta) {
      console.error("   Details:", JSON.stringify(err.meta));
    }
    if (err?.cause?.message || err?.cause?.code) {
      console.error(`   Root cause: ${err.cause.code ? `[${err.cause.code}] ` : ""}${err.cause.message ?? ""}`);
    }
    if (
      err?.errno === 45028 ||
      err?.code === "ER_GET_CONNECTION_TIMEOUT" ||
      msg.includes("45028") ||
      /ssl|tls|certificate|cert/i.test(msg)
    ) {
      console.error(
        "   Hint: Pool timeout (45028) often masks a TLS/CA, firewall, or auth failure. Verify ?sslaccept=strict, DATABASE_CA_CERT (if using a private CA), credentials, and network reachability."
      );
    }
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

seed();
