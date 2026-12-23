import fs from "fs";
import path from "path";

const ART_DIR = "C:\\Users\\ashis\\.gemini\\antigravity\\brain\\2b2709d4-ee8a-4ff1-be4d-a2f1d4459122";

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

async function main() {
  const versionRes = await fetch("http://localhost:9222/json");
  const tabs = await versionRes.json();
  const pageTab = tabs.find((t) => t.type === "page" && t.url.includes("localhost:3000"));

  if (!pageTab) {
    console.error("Target tab not found");
    process.exit(1);
  }

  const ws = new WebSocket(pageTab.webSocketDebuggerUrl);

  await new Promise((resolve) => {
    ws.onopen = resolve;
  });

  console.log("Connected to Chrome via CDP.");

  let reqId = 1;

  // 1. Projects Catalog (Desktop 1440x900)
  console.log("\n--- [1] Projects Catalog (Desktop 1440x900) ---");
  await cdpRequest(ws, reqId++, "Page.navigate", { url: "http://localhost:3000/projects" });
  await new Promise((r) => setTimeout(r, 1500));
  await cdpRequest(ws, reqId++, "Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await new Promise((r) => setTimeout(r, 500));

  const catalogEval = await cdpRequest(ws, reqId++, "Runtime.evaluate", {
    expression: "({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth, overflow: document.documentElement.scrollWidth > window.innerWidth })",
    returnByValue: true,
  });
  console.log("Catalog Desktop Metrics:", catalogEval.result.value);

  const catalogShot = await cdpRequest(ws, reqId++, "Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(ART_DIR, "phase2_projects_catalog_1440.png"), Buffer.from(catalogShot.data, "base64"));
  console.log("Saved: phase2_projects_catalog_1440.png");

  // 2. Filtered Projects (Click 'Full Stack' filter)
  console.log("\n--- [2] Filtered Projects Test ---");
  const filterClick = await cdpRequest(ws, reqId++, "Runtime.evaluate", {
    expression: `
    (() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const fullStackBtn = buttons.find(b => b.textContent.trim() === 'Full Stack');
      if (fullStackBtn) {
        fullStackBtn.click();
        return { clicked: true };
      }
      return { clicked: false };
    })()
    `,
    returnByValue: true,
  });
  console.log("Full Stack filter clicked:", filterClick.result.value);
  await new Promise((r) => setTimeout(r, 600));

  const filteredShot = await cdpRequest(ws, reqId++, "Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(ART_DIR, "phase2_projects_filtered_1440.png"), Buffer.from(filteredShot.data, "base64"));
  console.log("Saved: phase2_projects_filtered_1440.png");

  // 3. Project Detail: Space Explorer (Desktop 1440x900)
  console.log("\n--- [3] Space Explorer Detail (Desktop 1440x900) ---");
  await cdpRequest(ws, reqId++, "Page.navigate", { url: "http://localhost:3000/projects/space-explorer" });
  await new Promise((r) => setTimeout(r, 1500));

  const detailShot = await cdpRequest(ws, reqId++, "Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(ART_DIR, "phase2_project_detail_1440.png"), Buffer.from(detailShot.data, "base64"));
  console.log("Saved: phase2_project_detail_1440.png");

  // 4. Project Detail: Butterfly World (Corrected Fantasy Realm)
  console.log("\n--- [4] Butterfly World Detail (Fantasy Realm) ---");
  await cdpRequest(ws, reqId++, "Page.navigate", { url: "http://localhost:3000/projects/butterfly-world" });
  await new Promise((r) => setTimeout(r, 1500));

  const butterflyShot = await cdpRequest(ws, reqId++, "Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(ART_DIR, "phase2_project_butterfly_1440.png"), Buffer.from(butterflyShot.data, "base64"));
  console.log("Saved: phase2_project_butterfly_1440.png");

  // 5. Tablet Viewport (768x1024)
  console.log("\n--- [5] Projects Catalog (Tablet 768x1024) ---");
  await cdpRequest(ws, reqId++, "Page.navigate", { url: "http://localhost:3000/projects" });
  await new Promise((r) => setTimeout(r, 1500));
  await cdpRequest(ws, reqId++, "Emulation.setDeviceMetricsOverride", {
    width: 768,
    height: 1024,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await new Promise((r) => setTimeout(r, 500));

  const tabletEval = await cdpRequest(ws, reqId++, "Runtime.evaluate", {
    expression: "({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth, overflow: document.documentElement.scrollWidth > window.innerWidth })",
    returnByValue: true,
  });
  console.log("Tablet Metrics:", tabletEval.result.value);

  const tabletShot = await cdpRequest(ws, reqId++, "Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(ART_DIR, "phase2_projects_tablet_768.png"), Buffer.from(tabletShot.data, "base64"));
  console.log("Saved: phase2_projects_tablet_768.png");

  // 6. Mobile Viewport (375x812)
  console.log("\n--- [6] Projects Catalog (Mobile 375x812) ---");
  await cdpRequest(ws, reqId++, "Emulation.setDeviceMetricsOverride", {
    width: 375,
    height: 812,
    deviceScaleFactor: 2,
    mobile: true,
  });
  await new Promise((r) => setTimeout(r, 500));

  const mobileEval = await cdpRequest(ws, reqId++, "Runtime.evaluate", {
    expression: "({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth, overflow: document.documentElement.scrollWidth > window.innerWidth })",
    returnByValue: true,
  });
  console.log("Mobile Metrics:", mobileEval.result.value);

  const mobileShot = await cdpRequest(ws, reqId++, "Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(path.join(ART_DIR, "phase2_projects_mobile_375.png"), Buffer.from(mobileShot.data, "base64"));
  console.log("Saved: phase2_projects_mobile_375.png");

  ws.close();
  console.log("\nAll Phase 2 responsive CDP screenshots captured successfully!");
}

main().catch((err) => {
  console.error("CDP script error:", err);
  process.exit(1);
});
