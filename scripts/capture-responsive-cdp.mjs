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

  // 1. Desktop 1440x900
  console.log("\n--- Testing Desktop Viewport (1440x900) ---");
  await cdpRequest(ws, reqId++, "Page.navigate", { url: "http://localhost:3000" });
  await new Promise((r) => setTimeout(r, 1500));
  await cdpRequest(ws, reqId++, "Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await new Promise((r) => setTimeout(r, 500));

  const desktopEval = await cdpRequest(ws, reqId++, "Runtime.evaluate", {
    expression: "({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth, overflow: document.documentElement.scrollWidth > window.innerWidth })",
    returnByValue: true,
  });
  console.log("Desktop Metrics:", desktopEval.result.value);

  const desktopShot = await cdpRequest(ws, reqId++, "Page.captureScreenshot", {
    format: "png",
  });
  fs.writeFileSync(path.join(ART_DIR, "portfolio_home_desktop_1440.png"), Buffer.from(desktopShot.data, "base64"));
  console.log("Saved: portfolio_home_desktop_1440.png");

  // 2. Tablet 768x1024
  console.log("\n--- Testing Tablet Viewport (768x1024) ---");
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

  const tabletShot = await cdpRequest(ws, reqId++, "Page.captureScreenshot", {
    format: "png",
  });
  fs.writeFileSync(path.join(ART_DIR, "portfolio_home_tablet_768.png"), Buffer.from(tabletShot.data, "base64"));
  console.log("Saved: portfolio_home_tablet_768.png");

  // 3. Mobile 375x812
  console.log("\n--- Testing Mobile Viewport (375x812) ---");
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

  const mobileShot = await cdpRequest(ws, reqId++, "Page.captureScreenshot", {
    format: "png",
  });
  fs.writeFileSync(path.join(ART_DIR, "portfolio_home_mobile_375.png"), Buffer.from(mobileShot.data, "base64"));
  console.log("Saved: portfolio_home_mobile_375.png");

  // 4. Test Mobile Menu Open
  console.log("\n--- Testing Mobile Menu Navigation Drawer ---");
  const openMenuRes = await cdpRequest(ws, reqId++, "Runtime.evaluate", {
    expression: `
    (() => {
      const btn = document.querySelector('button[aria-label="Open navigation menu"]');
      if (btn) {
        btn.click();
        return { clicked: true };
      }
      return { clicked: false };
    })()
    `,
    returnByValue: true,
  });
  console.log("Open menu clicked:", openMenuRes.result.value);
  await new Promise((r) => setTimeout(r, 600));

  const mobileMenuShot = await cdpRequest(ws, reqId++, "Page.captureScreenshot", {
    format: "png",
  });
  fs.writeFileSync(path.join(ART_DIR, "portfolio_mobile_menu_drawer.png"), Buffer.from(mobileMenuShot.data, "base64"));
  console.log("Saved: portfolio_mobile_menu_drawer.png");

  // 5. Project Detail at 1440x900
  console.log("\n--- Testing Project Detail Page (1440x900) ---");
  await cdpRequest(ws, reqId++, "Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdpRequest(ws, reqId++, "Page.navigate", { url: "http://localhost:3000/projects/space-explorer" });
  await new Promise((r) => setTimeout(r, 1500));

  const detailShot = await cdpRequest(ws, reqId++, "Page.captureScreenshot", {
    format: "png",
  });
  fs.writeFileSync(path.join(ART_DIR, "portfolio_project_detail_1440.png"), Buffer.from(detailShot.data, "base64"));
  console.log("Saved: portfolio_project_detail_1440.png");

  ws.close();
  console.log("\nAll responsive CDP verification tests completed successfully!");
}

main().catch((err) => {
  console.error("CDP Script error:", err);
  process.exit(1);
});
