import mysql from "mysql2/promise";
import fs from "node:fs";
import path from "node:path";

async function verifyDatabaseConnection() {
  console.log("==================================================");
  console.log("SPACE EXPLORER — DATABASE CONNECTION VERIFICATION");
  console.log("==================================================");

  // 1. Locate and load .env.local safely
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
  const dbName = parsed.pathname ? parsed.pathname.replace(/^\//, "") : "";

  // Mask credentials for display
  console.log(`[Config] Host:     ${dbHost}:${dbPort}`);
  console.log(`[Config] Database: ${dbName}`);
  console.log(`[Config] User:     ${dbUser}`);
  console.log(`[Config] Password: [PROTECTED / MASKED]`);

  let connection;
  try {
    // Test 1 & 2: Reachability & Authentication
    console.log("\n[Test 1 & 2] Connecting to MySQL server and authenticating...");
    connection = await mysql.createConnection({
      host: dbHost,
      port: dbPort,
      user: dbUser,
      password: dbPassword,
      database: dbName,
    });
    console.log("✔ Test 1: MySQL server is reachable");
    console.log("✔ Test 2: Application credentials authenticated successfully");

    // Test 3: Database space_explorer exists and is selected
    console.log("\n[Test 3] Verifying current active database...");
    const [dbRows] = await connection.query("SELECT DATABASE() AS currentDb");
    const currentDb = dbRows[0]?.currentDb;
    if (currentDb === "space_explorer") {
      console.log(`✔ Test 3: Active database confirmed as '${currentDb}'`);
    } else {
      throw new Error(`Unexpected active database: '${currentDb}', expected 'space_explorer'`);
    }

    // Test 4: Database character set and collation
    console.log("\n[Test 4] Verifying character set and collation...");
    const [charsetRows] = await connection.query(
      `SELECT DEFAULT_CHARACTER_SET_NAME, DEFAULT_COLLATION_NAME
       FROM information_schema.SCHEMATA
       WHERE SCHEMA_NAME = ?`,
      [dbName]
    );

    if (charsetRows.length === 0) {
      throw new Error(`Schema '${dbName}' not found in information_schema.SCHEMATA`);
    }

    const { DEFAULT_CHARACTER_SET_NAME, DEFAULT_COLLATION_NAME } = charsetRows[0];
    if (
      DEFAULT_CHARACTER_SET_NAME === "utf8mb4" &&
      DEFAULT_COLLATION_NAME === "utf8mb4_unicode_ci"
    ) {
      console.log(
        `✔ Test 4: Character set '${DEFAULT_CHARACTER_SET_NAME}' and collation '${DEFAULT_COLLATION_NAME}' are correct`
      );
    } else {
      throw new Error(
        `Incorrect charset/collation: ${DEFAULT_CHARACTER_SET_NAME}/${DEFAULT_COLLATION_NAME}. Expected utf8mb4/utf8mb4_unicode_ci`
      );
    }

    // Test 5: Execute SELECT 1
    console.log("\n[Test 5] Executing SELECT 1 query...");
    const [queryRows] = await connection.query("SELECT 1 AS test_result");
    if (queryRows[0]?.test_result === 1) {
      console.log("✔ Test 5: SELECT 1 executed successfully (result: 1)");
    } else {
      throw new Error("SELECT 1 query returned unexpected result");
    }

    // Test 6: Clean disconnection
    console.log("\n[Test 6] Closing database connection...");
    await connection.end();
    connection = null;
    console.log("✔ Test 6: Connection closed cleanly");

    console.log("\n==================================================");
    console.log("ALL 6 DATABASE CONNECTION TESTS PASSED SUCCESSFULLY!");
    console.log("==================================================");
    process.exit(0);
  } catch (error) {
    console.error(`\n❌ DATABASE VERIFICATION ERROR: ${error.message}`);
    if (connection) {
      try {
        await connection.end();
      } catch {}
    }
    process.exit(1);
  }
}

verifyDatabaseConnection();
