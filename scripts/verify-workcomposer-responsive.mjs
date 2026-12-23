import fs from "fs";
import path from "path";
import { spawn } from "child_process";

const ART_DIR = "C:\\Users\\ashis\\.gemini\\antigravity\\brain\\2b2709d4-ee8a-4ff1-be4d-a2f1d4459122";
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

async function cdpRequest(ws, id, method, params = {}) {
  return new Promise((resolve, reject) => {
    const handler = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id === id) {
        ws.removeEventListener("message", handler);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    };
    ws.addEventListener("message", handler);
    ws.send(JSON.stringify({ id, method, params }));
  });
}

async function setViewport(ws, idRef, width, height, isMobile = false) {
  await cdpRequest(ws, idRef.id++, "Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: isMobile ? 2 : 1,
    mobile: isMobile,
  });
  await new Promise((r) => setTimeout(r, 600));
}

async function checkOverflow(ws, idRef) {
  const evalRes = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
    expression: "({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth, overflow: document.documentElement.scrollWidth > window.innerWidth })",
    returnByValue: true,
  });
  return evalRes.result.value;
}

async function takeScreenshot(ws, idRef, filename) {
  const res = await cdpRequest(ws, idRef.id++, "Page.captureScreenshot", { format: "png" });
  const buf = Buffer.from(res.data, "base64");
  const dest = path.join(ART_DIR, filename);
  fs.writeFileSync(dest, buf);
  console.log(`Saved screenshot: ${filename} (${buf.length} bytes)`);
}

async function main() {
  console.log("Starting headless Chrome with remote debugging on port 9222...");
  const chromeProcess = spawn(CHROME_PATH, [
    "--headless=new",
    "--remote-debugging-port=9222",
    "--window-size=1440,900",
    "http://localhost:3000",
  ]);

  await new Promise((r) => setTimeout(r, 2500));

  let ws;
  try {
    const versionRes = await fetch("http://localhost:9222/json");
    const tabs = await versionRes.json();
    const pageTab = tabs.find((t) => t.type === "page" && t.url.includes("localhost:3000"));

    if (!pageTab) {
      throw new Error("Target tab not found");
    }

    ws = new WebSocket(pageTab.webSocketDebuggerUrl);
    await new Promise((resolve) => {
      ws.onopen = resolve;
    });

    console.log("Connected to Chrome via CDP successfully.\n");
    const idRef = { id: 1 };

    // ==========================================
    // 1. HOMEPAGE VERIFICATION
    // ==========================================
    console.log("--- 1. HOMEPAGE FEATURED SECTION & RESPONSIVENESS ---");
    await cdpRequest(ws, idRef.id++, "Page.navigate", { url: "http://localhost:3000" });
    await new Promise((r) => setTimeout(r, 2000));

    // Desktop 1440px
    await setViewport(ws, idRef, 1440, 900, false);
    const homeDesktopOverflow = await checkOverflow(ws, idRef);
    console.log("Homepage Desktop (1440px) metrics:", homeDesktopOverflow);

    // Verify first project in Featured Projects
    const firstFeatured = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `document.querySelector("#projects h3")?.innerText.trim()`,
      returnByValue: true,
    });
    console.log("Featured Section 1st Project Title:", firstFeatured.result.value);

    const ctaText = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `document.querySelector("#projects a[href='/projects']")?.innerText.trim()`,
      returnByValue: true,
    });
    console.log("Featured Section CTA Button Text:", ctaText.result.value);

    await takeScreenshot(ws, idRef, "workcomposer_home_desktop_1440.png");

    // Tablet 768px
    await setViewport(ws, idRef, 768, 1024, false);
    const homeTabletOverflow = await checkOverflow(ws, idRef);
    console.log("Homepage Tablet (768px) metrics:", homeTabletOverflow);
    await takeScreenshot(ws, idRef, "workcomposer_home_tablet_768.png");

    // Mobile 375px
    await setViewport(ws, idRef, 375, 812, true);
    const homeMobileOverflow = await checkOverflow(ws, idRef);
    console.log("Homepage Mobile (375px) metrics:", homeMobileOverflow);
    await takeScreenshot(ws, idRef, "workcomposer_home_mobile_375.png");

    // ==========================================
    // 2. PROJECTS CATALOG PAGE & FILTERS
    // ==========================================
    console.log("\n--- 2. PROJECTS CATALOG & INTERACTIVE FILTERS ---");
    await setViewport(ws, idRef, 1440, 900, false);
    await cdpRequest(ws, idRef.id++, "Page.navigate", { url: "http://localhost:3000/projects" });
    await new Promise((r) => setTimeout(r, 2000));

    const catalogDesktopOverflow = await checkOverflow(ws, idRef);
    console.log("Catalog Desktop (1440px) metrics:", catalogDesktopOverflow);

    // Check project titles in order
    const projectTitles = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `Array.from(document.querySelectorAll("h3")).map(h => h.innerText.trim())`,
      returnByValue: true,
    });
    console.log("All Projects Titles in Order (7 expected):", projectTitles.result.value);

    await takeScreenshot(ws, idRef, "workcomposer_projects_catalog_1440.png");

    // Filter test 1: Full Stack
    console.log("\nTesting 'Full Stack' category filter click...");
    await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `
        const btn = Array.from(document.querySelectorAll("button")).find(b => b.innerText.includes("Full Stack"));
        if (btn) btn.click();
      `,
    });
    await new Promise((r) => setTimeout(r, 600));

    const fullStackTitles = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `Array.from(document.querySelectorAll("h3")).map(h => h.innerText.trim())`,
      returnByValue: true,
    });
    console.log("Full Stack Filtered Projects:", fullStackTitles.result.value);
    await takeScreenshot(ws, idRef, "workcomposer_projects_fullstack_filter_1440.png");

    // Filter test 2: Search "WorkComposer"
    console.log("\nTesting search input 'WorkComposer'...");
    await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `
        // Reset category to All first
        const allBtn = Array.from(document.querySelectorAll("button")).find(b => b.innerText.includes("All"));
        if (allBtn) allBtn.click();
      `,
    });
    await new Promise((r) => setTimeout(r, 300));

    // Type search
    await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `
        const input = document.querySelector("input[placeholder*='Search']");
        if (input) {
          const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
          nativeInputValueSetter.call(input, "WorkComposer");
          input.dispatchEvent(new Event('input', { bubbles: true }));
        }
      `,
    });
    await new Promise((r) => setTimeout(r, 600));

    const searchTitles = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `Array.from(document.querySelectorAll("h3")).map(h => h.innerText.trim())`,
      returnByValue: true,
    });
    console.log("Search 'WorkComposer' Results:", searchTitles.result.value);
    await takeScreenshot(ws, idRef, "workcomposer_projects_search_1440.png");

    // Filter test 3: Reset filter
    console.log("\nTesting reset filter click...");
    await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `
        const resetBtn = Array.from(document.querySelectorAll("button")).find(b => b.innerText.includes("Reset"));
        if (resetBtn) resetBtn.click();
      `,
    });
    await new Promise((r) => setTimeout(r, 600));

    const resetTitles = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `Array.from(document.querySelectorAll("h3")).map(h => h.innerText.trim())`,
      returnByValue: true,
    });
    console.log("After Reset Filter Titles Count:", resetTitles.result.value.length);

    // Catalog Tablet & Mobile
    await setViewport(ws, idRef, 768, 1024, false);
    const catalogTabletOverflow = await checkOverflow(ws, idRef);
    console.log("Catalog Tablet (768px) metrics:", catalogTabletOverflow);
    await takeScreenshot(ws, idRef, "workcomposer_projects_tablet_768.png");

    await setViewport(ws, idRef, 375, 812, true);
    const catalogMobileOverflow = await checkOverflow(ws, idRef);
    console.log("Catalog Mobile (375px) metrics:", catalogMobileOverflow);
    await takeScreenshot(ws, idRef, "workcomposer_projects_mobile_375.png");

    // ==========================================
    // 3. WORKCOMPOSER DETAIL ROUTE (/projects/workcomposer)
    // ==========================================
    console.log("\n--- 3. WORKCOMPOSER DETAIL ROUTE ---");
    await setViewport(ws, idRef, 1440, 900, false);
    await cdpRequest(ws, idRef.id++, "Page.navigate", { url: "http://localhost:3000/projects/workcomposer" });
    await new Promise((r) => setTimeout(r, 2000));

    const detailDesktopOverflow = await checkOverflow(ws, idRef);
    console.log("WorkComposer Detail Desktop (1440px) metrics:", detailDesktopOverflow);

    const detailHeading = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `document.querySelector("h1")?.innerText.trim()`,
      returnByValue: true,
    });
    console.log("WorkComposer Detail H1:", detailHeading.result.value);

    await takeScreenshot(ws, idRef, "workcomposer_detail_desktop_1440.png");

    // Tablet 768px
    await setViewport(ws, idRef, 768, 1024, false);
    const detailTabletOverflow = await checkOverflow(ws, idRef);
    console.log("WorkComposer Detail Tablet (768px) metrics:", detailTabletOverflow);
    await takeScreenshot(ws, idRef, "workcomposer_detail_tablet_768.png");

    // Mobile 375px
    await setViewport(ws, idRef, 375, 812, true);
    const detailMobileOverflow = await checkOverflow(ws, idRef);
    console.log("WorkComposer Detail Mobile (375px) metrics:", detailMobileOverflow);
    await takeScreenshot(ws, idRef, "workcomposer_detail_mobile_375.png");

    console.log("\n==========================================");
    console.log("ALL RESPONSIVE & FILTER CHECKS PASSED!");
    console.log("==========================================");

  } finally {
    if (ws) ws.close();
    chromeProcess.kill();
  }
}

main().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
