/**
 * Phase 3 Contact System & API Security Verification Script
 * Tests:
 * 1. Valid POST /api/contact -> 201 Created & DB insertion
 * 2. Zod validation failure cases -> 400 Bad Request
 * 3. Honeypot anti-spam submission -> 200 OK silent drop (no DB insert)
 * 4. Duplicate submission prevention -> 429 Too Many Requests
 * 5. Database state preservation: verifies contact_messages and Space Explorer tables
 */

import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

// Load DATABASE_URL from .env.local if not in process.env
let dbUrl = process.env.DATABASE_URL;
if (!dbUrl) {
  try {
    const envContent = fs.readFileSync(path.join(process.cwd(), ".env.local"), "utf8");
    const match = envContent.match(/DATABASE_URL=["']?([^"'\r\n]+)["']?/);
    if (match) {
      dbUrl = match[1];
    }
  } catch (err) {
    console.error("Could not read .env.local:", err.message);
  }
}

const parsed = new URL(dbUrl);
const adapter = new PrismaMariaDb({
  host: parsed.hostname || "localhost",
  port: parsed.port ? parseInt(parsed.port, 10) : 3306,
  user: decodeURIComponent(parsed.username || "space_explorer_app"),
  password: decodeURIComponent(parsed.password || ""),
  database: parsed.pathname ? parsed.pathname.replace(/^\//, "") : "space_explorer",
  connectionLimit: 5,
});

const prisma = new PrismaClient({ adapter });
const BASE_URL = "http://localhost:3000";

async function runTests() {
  console.log("==================================================");
  console.log("PHASE 3: CONTACT SYSTEM & DATABASE VERIFICATION");
  console.log("==================================================");

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`  [PASS] ${message}`);
      passed++;
    } else {
      console.error(`  [FAIL] ${message}`);
      failed++;
    }
  }

  try {
    // 1. Initial Database Inspection
    console.log("\n[1] Checking initial database state...");
    const initialMessageCount = await prisma.contactMessage.count();
    const planetCount = await prisma.planet.count();
    const galaxyCount = await prisma.galaxy.count();
    const missionCount = await prisma.spaceMission.count();
    const astronautCount = await prisma.astronaut.count();

    console.log(`  Existing contact messages: ${initialMessageCount}`);
    console.log(`  Existing planets: ${planetCount}`);
    console.log(`  Existing galaxies: ${galaxyCount}`);
    console.log(`  Existing space missions: ${missionCount}`);
    console.log(`  Existing astronauts: ${astronautCount}`);

    assert(planetCount === 8, "Planets dataset intact (8 planets)");
    assert(galaxyCount === 8, "Galaxies dataset intact (8 galaxies)");
    assert(missionCount === 12, "Missions dataset intact (12 missions)");
    assert(astronautCount === 10, "Astronauts dataset intact (10 astronauts)");

    // 2. Test Valid Submission
    console.log("\n[2] Testing valid POST /api/contact submission...");
    const uniqueEmail = `test.recruiter.${Date.now()}@example.com`;
    const validPayload = {
      name: "Alex Turner",
      email: uniqueEmail,
      subject: "Full Stack Engineer Inquiry",
      message: "Hello Rahul, we would love to discuss a Senior Full Stack Developer role with our engineering team.",
      website: "", // Empty honeypot
    };

    const resValid = await fetch(`${BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(validPayload),
    });

    const bodyValid = await resValid.json();
    assert(resValid.status === 201, `Valid submission returned HTTP 201 (got ${resValid.status})`);
    assert(bodyValid.success === true, "Response has success: true");
    assert(typeof bodyValid.id === "string" && bodyValid.id.length > 0, `Returned message ID: ${bodyValid.id}`);

    // Verify record in database
    const dbRecord = await prisma.contactMessage.findUnique({
      where: { id: bodyValid.id },
    });
    assert(dbRecord !== null, "Message found in MySQL contact_messages table");
    assert(dbRecord.name === "Alex Turner", "Stored record has correct name");
    assert(dbRecord.email === uniqueEmail.toLowerCase(), "Stored record has lowercase email");
    assert(dbRecord.subject === "Full Stack Engineer Inquiry", "Stored record has correct subject");
    assert(dbRecord.status === "UNREAD", "Stored record has default status 'UNREAD'");

    // 3. Test Validation Failures
    console.log("\n[3] Testing Zod validation edge cases...");

    // 3a: Empty / Missing fields
    const resEmpty = await fetch(`${BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "", email: "", subject: "", message: "" }),
    });
    const bodyEmpty = await resEmpty.json();
    assert(resEmpty.status === 400, `Empty fields returned HTTP 400 (got ${resEmpty.status})`);
    assert(bodyEmpty.success === false, "Empty fields returned success: false");
    assert(Array.isArray(bodyEmpty.details) && bodyEmpty.details.length >= 4, "Returned field error details for all invalid fields");

    // 3b: Invalid email format
    const resBadEmail = await fetch(`${BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Test User",
        email: "not-an-email",
        subject: "General Question",
        message: "This is a valid length message exceeding ten characters.",
      }),
    });
    const bodyBadEmail = await resBadEmail.json();
    assert(resBadEmail.status === 400, `Bad email returned HTTP 400 (got ${resBadEmail.status})`);
    assert(bodyBadEmail.details?.some(d => d.field === "email"), "Validation error specifically highlights email field");

    // 3c: Short message (< 10 chars)
    const resShortMsg = await fetch(`${BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Test User",
        email: "valid@example.com",
        subject: "Inquiry",
        message: "Hi",
      }),
    });
    const bodyShortMsg = await resShortMsg.json();
    assert(resShortMsg.status === 400, `Short message returned HTTP 400 (got ${resShortMsg.status})`);
    assert(bodyShortMsg.details?.some(d => d.field === "message"), "Validation error highlights message field");

    // 4. Test Honeypot Anti-Spam (Silent drop)
    console.log("\n[4] Testing Honeypot anti-spam protection...");
    const countBeforeHoneypot = await prisma.contactMessage.count();
    const resHoneypot = await fetch(`${BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Bot Spammer",
        email: "spambot@example.com",
        subject: "SEO Services Promotion",
        message: "Buy cheap backlinks to improve your search rank instantly!",
        website: "https://spammer-payload.com", // Populated honeypot
      }),
    });
    const bodyHoneypot = await resHoneypot.json();
    assert(resHoneypot.status === 200, `Honeypot returned fake HTTP 200 to confuse bots (got ${resHoneypot.status})`);
    assert(bodyHoneypot.success === true, "Honeypot response returned success: true");

    const countAfterHoneypot = await prisma.contactMessage.count();
    assert(countAfterHoneypot === countBeforeHoneypot, "Database message count did not increase (silent discard verified)");

    // 5. Test Duplicate Submission Protection (< 60s)
    console.log("\n[5] Testing duplicate submission protection...");
    const duplicateEmail = `duplicate.test.${Date.now()}@example.com`;
    const payload = {
      name: "Duplicate Tester",
      email: duplicateEmail,
      subject: "Test Duplicate Detection",
      message: "This exact message should only be accepted once per 60 seconds.",
      website: "",
    };

    const firstRes = await fetch(`${BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    assert(firstRes.status === 201, "First submission succeeded with HTTP 201");

    const secondRes = await fetch(`${BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const bodySecond = await secondRes.json();
    assert(secondRes.status === 429, `Immediate duplicate submission returned HTTP 429 (got ${secondRes.status})`);
    assert(bodySecond.success === false, "Duplicate response returned success: false");
    assert(bodySecond.error.includes("duplicate"), `Error message mentions duplicate: "${bodySecond.error}"`);

    // 6. Security Check: No Public GET Exposure
    console.log("\n[6] Testing security: Ensure GET /api/contact is not exposed...");
    const resGet = await fetch(`${BASE_URL}/api/contact`);
    assert(resGet.status === 405, `GET /api/contact rejected with HTTP 405 Method Not Allowed (got ${resGet.status})`);

    // 7. Final Table Summary
    console.log("\n[7] Verifying database integrity...");
    const finalCount = await prisma.contactMessage.count();
    assert(finalCount === initialMessageCount + 2, `Exactly 2 valid messages added to DB (initial: ${initialMessageCount}, final: ${finalCount})`);

    console.log("\n==================================================");
    console.log(`TEST SUMMARY: ${passed} PASSED, ${failed} FAILED`);
    console.log("==================================================");

    await prisma.$disconnect();
    if (failed > 0) {
      process.exit(1);
    }
  } catch (err) {
    console.error("Test execution failed with exception:", err);
    await prisma.$disconnect();
    process.exit(1);
  }
}

runTests();
