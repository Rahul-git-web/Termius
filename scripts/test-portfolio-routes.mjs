/**
 * Portfolio and Existing Routes Verification Script
 */

const BASE_URL = process.env.TEST_URL || "http://localhost:3000";

const routesToTest = [
  // Portfolio Routes
  { path: "/", expected: 200, label: "Portfolio Home" },
  { path: "/about", expected: 200, label: "About Page" },
  { path: "/skills", expected: 200, label: "Skills Page" },
  { path: "/projects", expected: 200, label: "Projects Catalog Page" },
  { path: "/projects/workcomposer", expected: 200, label: "Project: WorkComposer" },
  { path: "/projects/space-explorer", expected: 404, label: "Removed Project: Space Explorer 404" },
  { path: "/projects/heygen-video-ai", expected: 200, label: "Project: HeyGen / Video AI" },
  { path: "/projects/butterfly-world", expected: 200, label: "Project: Butterfly World" },
  { path: "/projects/notes-app", expected: 200, label: "Project: Notes App" },
  { path: "/projects/notepad-app", expected: 200, label: "Project: Notepad App" },
  { path: "/projects/sahayak-ai", expected: 200, label: "Project: Sahayak AI" },
  { path: "/projects/non-existent-project", expected: 404, label: "Invalid Project Slug 404" },
  { path: "/experience", expected: 200, label: "Experience & Timeline Page" },
  { path: "/contact", expected: 200, label: "Contact Page" },

  // Preserved Space Explorer Routes
  { path: "/planets", expected: 200, label: "Preserved /planets" },
  { path: "/galaxies", expected: 200, label: "Preserved /galaxies" },
  { path: "/missions", expected: 200, label: "Preserved /missions" },
  { path: "/astronauts", expected: 200, label: "Preserved /astronauts" },

  // Preserved REST APIs
  { path: "/api/planets", expected: 200, label: "Preserved /api/planets" },
  { path: "/api/galaxies", expected: 200, label: "Preserved /api/galaxies" },
  { path: "/api/missions", expected: 200, label: "Preserved /api/missions" },
  { path: "/api/astronauts", expected: 200, label: "Preserved /api/astronauts" },
];

async function main() {
  console.log(`\n==================================================`);
  console.log(`PORTFOLIO & SPACE EXPLORER ROUTE INTEGRITY CHECK`);
  console.log(`Base URL: ${BASE_URL}`);
  console.log(`==================================================\n`);

  let passed = 0;
  let failed = 0;

  for (const r of routesToTest) {
    try {
      const res = await fetch(`${BASE_URL}${r.path}`);
      let isMatch = res.status === r.expected;

      // In Next.js PPR / streaming Suspense mode, notFound() within a streaming boundary
      // streams the Not Found UI within an instant shell.
      if (!isMatch && r.expected === 404 && res.status === 200) {
        const bodyText = await res.text();
        if (
          bodyText.includes("404") ||
          bodyText.includes("could not be found") ||
          bodyText.includes("Not Found")
        ) {
          isMatch = true;
        }
      }

      if (isMatch) {
        console.log(`✅ PASS [HTTP ${res.status}] ${r.label} (${r.path})`);
        passed++;
      } else {
        console.log(`❌ FAIL [HTTP ${res.status} != ${r.expected}] ${r.label} (${r.path})`);
        failed++;
      }
    } catch (err) {
      console.log(`❌ ERROR ${r.label} (${r.path}): ${err.message}`);
      failed++;
    }
  }

  console.log(`\n==================================================`);
  console.log(`SUMMARY: ${passed}/${routesToTest.length} ROUTES VERIFIED (${failed} FAILED)`);
  console.log(`==================================================\n`);

  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error("Test runner failed:", err);
  process.exit(1);
});
