/**
 * Space Explorer - Phase 11 REST API Automated Test Suite
 * Tests all 8 endpoints, query validation, pagination, filtering, joins, 400s, 404s, and security.
 */

const BASE_URL = process.env.TEST_URL || "http://localhost:3000";

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

async function runTest(name, url, expectedStatus, validator) {
  totalTests++;
  try {
    const fullUrl = `${BASE_URL}${url}`;
    const res = await fetch(fullUrl, {
      headers: { Accept: "application/json" },
    });
    const status = res.status;
    const contentType = res.headers.get("content-type") || "";
    const cacheControl = res.headers.get("cache-control") || "";
    const json = await res.json();

    let failureReason = null;

    if (status !== expectedStatus) {
      failureReason = `Expected HTTP ${expectedStatus}, received ${status}`;
    } else if (!contentType.includes("application/json")) {
      failureReason = `Expected application/json Content-Type, got ${contentType}`;
    } else if (expectedStatus === 200 && !cacheControl.includes("public")) {
      failureReason = `Expected public Cache-Control header on 200, got ${cacheControl}`;
    } else if (validator) {
      const customCheck = validator(json, res);
      if (typeof customCheck === "string") {
        failureReason = customCheck;
      }
    }

    // Security check: ensure no passwords, password hashes, or internal tokens in any payload
    const rawJson = JSON.stringify(json);
    if (
      rawJson.includes("password") ||
      rawJson.includes("passwordHash") ||
      rawJson.includes("$2b$") ||
      rawJson.includes("$argon2")
    ) {
      failureReason = "CRITICAL SECURITY LEAK: Password field detected in response JSON!";
    }

    if (failureReason) {
      failedTests++;
      console.log(`❌ FAIL [${status}] ${name}`);
      console.log(`   URL: ${url}`);
      console.log(`   Reason: ${failureReason}`);
      console.log(`   Body:`, JSON.stringify(json).slice(0, 200));
    } else {
      passedTests++;
      console.log(`✅ PASS [${status}] ${name}`);
    }
  } catch (err) {
    failedTests++;
    console.log(`❌ ERROR ${name}`);
    console.log(`   URL: ${url}`);
    console.log(`   Error:`, err.message);
  }
}

async function main() {
  console.log(`\n==================================================`);
  console.log(`SPACE EXPLORER - PHASE 11 REST API TEST SUITE`);
  console.log(`Target URL: ${BASE_URL}`);
  console.log(`==================================================\n`);

  // --- PLANETS ---
  console.log(`--- [1] PLANETS API TESTS ---`);
  await runTest(
    "GET /api/planets - returns all 8 planets with envelope",
    "/api/planets",
    200,
    (body) => {
      if (!body.success) return "body.success is not true";
      if (!Array.isArray(body.data)) return "body.data is not an array";
      if (body.data.length !== 8) return `Expected 8 planets, got ${body.data.length}`;
      if (!body.pagination || body.pagination.total !== 8) return "Invalid pagination meta";
    }
  );

  await runTest(
    "GET /api/planets?name=Mars - returns Mars",
    "/api/planets?name=Mars",
    200,
    (body) => {
      if (!body.success) return "body.success is not true";
      if (body.data.length !== 1) return `Expected 1 planet, got ${body.data.length}`;
      if (body.data[0].slug !== "mars") return `Expected slug 'mars', got ${body.data[0].slug}`;
    }
  );

  await runTest(
    "GET /api/planets?type=Gas Giant - returns Jupiter and Saturn",
    "/api/planets?type=Gas%20Giant",
    200,
    (body) => {
      if (!body.success) return "body.success is not true";
      if (body.data.length !== 2) return `Expected 2 gas giants, got ${body.data.length}`;
      const names = body.data.map((p) => p.name).sort();
      if (names.join(",") !== "Jupiter,Saturn") return `Expected Jupiter,Saturn; got ${names.join(",")}`;
    }
  );

  await runTest(
    "GET /api/planets?page=1&limit=3 - pagination meta verification",
    "/api/planets?page=1&limit=3",
    200,
    (body) => {
      if (!body.success) return "body.success is not true";
      if (body.data.length !== 3) return `Expected 3 planets, got ${body.data.length}`;
      if (body.pagination.page !== 1 || body.pagination.limit !== 3 || body.pagination.totalPages !== 3) {
        return `Unexpected pagination: ${JSON.stringify(body.pagination)}`;
      }
    }
  );

  await runTest(
    "GET /api/planets/earth - returns Earth single item",
    "/api/planets/earth",
    200,
    (body) => {
      if (!body.success) return "body.success is not true";
      if (body.data.slug !== "earth") return `Expected earth slug, got ${body.data.slug}`;
      if (body.data.name !== "Earth") return `Expected Earth name, got ${body.data.name}`;
      if (typeof body.data.diameter !== "number") return "diameter not a number";
    }
  );

  await runTest(
    "GET /api/planets/pluto - 404 for nonexistent planet",
    "/api/planets/pluto",
    404,
    (body) => {
      if (body.success !== false) return "body.success should be false";
      if (body.error?.code !== "NOT_FOUND") return `Expected NOT_FOUND, got ${body.error?.code}`;
    }
  );

  await runTest(
    "GET /api/planets?invalid=param - 400 for unknown param",
    "/api/planets?invalid=param",
    400,
    (body) => {
      if (body.success !== false) return "body.success should be false";
      if (body.error?.code !== "INVALID_QUERY_PARAMETER") return `Expected INVALID_QUERY_PARAMETER, got ${body.error?.code}`;
    }
  );

  await runTest(
    "GET /api/planets?limit=-5 - 400 for out of bounds limit",
    "/api/planets?limit=-5",
    400,
    (body) => {
      if (body.success !== false) return "body.success should be false";
      if (body.error?.code !== "INVALID_PAGINATION") return `Expected INVALID_PAGINATION, got ${body.error?.code}`;
    }
  );

  await runTest(
    "GET /api/planets?limit=999 - 400 for limit exceeding 50",
    "/api/planets?limit=999",
    400,
    (body) => {
      if (body.success !== false) return "body.success should be false";
      if (body.error?.code !== "INVALID_PAGINATION") return `Expected INVALID_PAGINATION, got ${body.error?.code}`;
    }
  );

  // --- GALAXIES ---
  console.log(`\n--- [2] GALAXIES API TESTS ---`);
  await runTest(
    "GET /api/galaxies - returns all 8 galaxies with envelope",
    "/api/galaxies",
    200,
    (body) => {
      if (!body.success) return "body.success is not true";
      if (body.data.length !== 8) return `Expected 8 galaxies, got ${body.data.length}`;
      if (body.pagination?.total !== 8) return "Invalid pagination total";
    }
  );

  await runTest(
    "GET /api/galaxies?name=Andromeda - returns Andromeda",
    "/api/galaxies?name=Andromeda",
    200,
    (body) => {
      if (!body.success) return "body.success is not true";
      if (body.data.length !== 1) return `Expected 1 galaxy, got ${body.data.length}`;
      if (body.data[0].slug !== "andromeda") return `Expected andromeda slug, got ${body.data[0].slug}`;
    }
  );

  await runTest(
    "GET /api/galaxies?type=Spiral - returns spiral galaxies",
    "/api/galaxies?type=Spiral",
    200,
    (body) => {
      if (!body.success) return "body.success is not true";
      if (body.data.length < 1) return `Expected spiral galaxies, got ${body.data.length}`;
    }
  );

  await runTest(
    "GET /api/galaxies/whirlpool - returns Whirlpool galaxy details",
    "/api/galaxies/whirlpool",
    200,
    (body) => {
      if (!body.success) return "body.success is not true";
      if (body.data.slug !== "whirlpool") return `Expected whirlpool, got ${body.data.slug}`;
      if (!body.data.constellation) return "Missing constellation";
    }
  );

  await runTest(
    "GET /api/galaxies/nonexistent - 404 for nonexistent galaxy",
    "/api/galaxies/nonexistent",
    404,
    (body) => {
      if (body.success !== false) return "body.success should be false";
      if (body.error?.code !== "NOT_FOUND") return `Expected NOT_FOUND, got ${body.error?.code}`;
    }
  );

  // --- MISSIONS ---
  console.log(`\n--- [3] MISSIONS API TESTS ---`);
  await runTest(
    "GET /api/missions - returns default page of 10 missions with total 12",
    "/api/missions",
    200,
    (body) => {
      if (!body.success) return "body.success is not true";
      if (body.data.length !== 10) return `Expected 10 missions on page 1, got ${body.data.length}`;
      if (body.pagination?.total !== 12) return `Expected pagination total 12, got ${body.pagination?.total}`;
      if (body.pagination?.totalPages !== 2) return `Expected 2 totalPages, got ${body.pagination?.totalPages}`;
    }
  );

  await runTest(
    "GET /api/missions?limit=20 - returns all 12 missions with envelope",
    "/api/missions?limit=20",
    200,
    (body) => {
      if (!body.success) return "body.success is not true";
      if (body.data.length !== 12) return `Expected 12 missions, got ${body.data.length}`;
      if (body.pagination?.total !== 12) return "Invalid pagination total";
    }
  );

  await runTest(
    "GET /api/missions?agency=NASA - returns NASA missions",
    "/api/missions?agency=NASA",
    200,
    (body) => {
      if (!body.success) return "body.success is not true";
      if (body.data.length === 0) return "Expected NASA missions, got 0";
      for (const m of body.data) {
        if (!m.agency.includes("NASA")) return `Mission ${m.name} agency does not contain NASA: ${m.agency}`;
      }
    }
  );

  await runTest(
    "GET /api/missions?status=Active - returns active missions",
    "/api/missions?status=Active",
    200,
    (body) => {
      if (!body.success) return "body.success is not true";
      if (body.data.length === 0) return "Expected active missions, got 0";
      for (const m of body.data) {
        if (m.status !== "Active") return `Mission ${m.name} status is ${m.status}, expected Active`;
      }
    }
  );

  await runTest(
    "GET /api/missions/apollo-11 - returns Apollo 11 with astronaut join",
    "/api/missions/apollo-11",
    200,
    (body) => {
      if (!body.success) return "body.success is not true";
      if (body.data.slug !== "apollo-11") return `Expected apollo-11, got ${body.data.slug}`;
      if (!Array.isArray(body.data.astronauts)) return "Expected astronauts array join";
      if (body.data.astronauts.length === 0) return "Expected astronauts assigned to Apollo 11";
      const armstrong = body.data.astronauts.find((a) => a.astronaut.slug === "neil-armstrong");
      if (!armstrong) return "Neil Armstrong not found in Apollo 11 crew join";
    }
  );

  await runTest(
    "GET /api/missions/fake-mission - 404 for invalid mission slug",
    "/api/missions/fake-mission",
    404,
    (body) => {
      if (body.success !== false) return "body.success should be false";
      if (body.error?.code !== "NOT_FOUND") return `Expected NOT_FOUND, got ${body.error?.code}`;
    }
  );

  // --- ASTRONAUTS ---
  console.log(`\n--- [4] ASTRONAUTS API TESTS ---`);
  await runTest(
    "GET /api/astronauts - returns all 10 astronauts with mission joins",
    "/api/astronauts",
    200,
    (body) => {
      if (!body.success) return "body.success is not true";
      if (body.data.length !== 10) return `Expected 10 astronauts, got ${body.data.length}`;
      if (body.pagination?.total !== 10) return "Invalid pagination total";
      if (!Array.isArray(body.data[0].missions)) return "Expected missions array in astronaut profile";
    }
  );

  await runTest(
    "GET /api/astronauts?nationality=American - returns American astronauts",
    "/api/astronauts?nationality=American",
    200,
    (body) => {
      if (!body.success) return "body.success is not true";
      if (body.data.length === 0) return "Expected American astronauts, got 0";
      for (const a of body.data) {
        if (!a.nationality.includes("American")) return `Astronaut ${a.name} nationality: ${a.nationality}`;
      }
    }
  );

  await runTest(
    "GET /api/astronauts?agency=NASA - returns NASA astronauts",
    "/api/astronauts?agency=NASA",
    200,
    (body) => {
      if (!body.success) return "body.success is not true";
      if (body.data.length === 0) return "Expected NASA astronauts, got 0";
      for (const a of body.data) {
        if (!a.agency.includes("NASA")) return `Astronaut ${a.name} agency: ${a.agency}`;
      }
    }
  );

  await runTest(
    "GET /api/astronauts/neil-armstrong - returns Neil Armstrong with Apollo 11 join",
    "/api/astronauts/neil-armstrong",
    200,
    (body) => {
      if (!body.success) return "body.success is not true";
      if (body.data.slug !== "neil-armstrong") return `Expected neil-armstrong, got ${body.data.slug}`;
      if (!Array.isArray(body.data.missions)) return "Expected missions join";
      const apollo = body.data.missions.find((m) => m.mission.slug === "apollo-11");
      if (!apollo) return "Apollo 11 mission not linked to Neil Armstrong";
    }
  );

  await runTest(
    "GET /api/astronauts/nobody - 404 for nonexistent astronaut slug",
    "/api/astronauts/nobody",
    404,
    (body) => {
      if (body.success !== false) return "body.success should be false";
      if (body.error?.code !== "NOT_FOUND") return `Expected NOT_FOUND, got ${body.error?.code}`;
    }
  );

  console.log(`\n==================================================`);
  console.log(`SUMMARY: ${passedTests}/${totalTests} TESTS PASSED (${failedTests} FAILED)`);
  console.log(`==================================================\n`);

  if (failedTests > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error("Fatal test runner error:", err);
  process.exit(1);
});
