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

async function clickElementViaInput(ws, idRef, selector) {
  const boxRes = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
    expression: `
      (() => {
        const el = document.querySelector(${JSON.stringify(selector)});
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return {
          x: Math.round(rect.left + rect.width / 2),
          y: Math.round(rect.top + rect.height / 2),
        };
      })()
    `,
    returnByValue: true,
  });
  const coords = boxRes.result.value;
  if (!coords) throw new Error(`Element not found for clicking: ${selector}`);

  await cdpRequest(ws, idRef.id++, "Input.dispatchMouseEvent", {
    type: "mousePressed",
    x: coords.x,
    y: coords.y,
    button: "left",
    clickCount: 1,
  });
  await new Promise((r) => setTimeout(r, 60));
  await cdpRequest(ws, idRef.id++, "Input.dispatchMouseEvent", {
    type: "mouseReleased",
    x: coords.x,
    y: coords.y,
    button: "left",
    clickCount: 1,
  });
}

async function main() {
  console.log("==================================================");
  console.log("THEME SYSTEM VERIFICATION: DARK & LIGHT MODES");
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

  const chromeProcess = spawn(CHROME_PATH, [
    "--headless=new",
    "--remote-debugging-port=9222",
    "--window-size=1440,900",
    "http://localhost:3000",
  ]);

  await new Promise((r) => setTimeout(r, 3000));

  let ws;
  try {
    const versionRes = await fetch("http://localhost:9222/json");
    const tabs = await versionRes.json();
    const pageTab = tabs.find((t) => t.type === "page" && t.url.includes("localhost:3000"));

    if (!pageTab) throw new Error("Target tab not found on port 9222");

    ws = new WebSocket(pageTab.webSocketDebuggerUrl);
    await new Promise((resolve) => ws.addEventListener("open", resolve));

    const idRef = { id: 1 };
    await cdpRequest(ws, idRef.id++, "Page.enable");
    await cdpRequest(ws, idRef.id++, "DOM.enable");
    await cdpRequest(ws, idRef.id++, "Runtime.enable");

    // Track console errors
    const consoleErrors = [];
    ws.addEventListener("message", (event) => {
      const msg = JSON.parse(event.data);
      if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
        consoleErrors.push(msg.params.args.map((a) => a.value || a.description).join(" "));
      }
    });

    // Reset localStorage to ensure clean default state test
    await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `localStorage.removeItem('portfolio-theme')`,
    });
    await cdpRequest(ws, idRef.id++, "Page.navigate", { url: "http://localhost:3000" });
    await new Promise((r) => setTimeout(r, 2000));

    // 1. Initial State: Dark Mode by default
    console.log("\n[1] Verifying Default Dark Mode on initial entry...");
    await setViewport(ws, idRef, 1440, 900, false);
    await new Promise((r) => setTimeout(r, 800));

    const initialThemeState = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `(() => {
        const root = document.documentElement;
        const toggleBtn = document.querySelector('header button[aria-label*="theme" i]');
        const sunIcon = toggleBtn ? toggleBtn.querySelector('svg.lucide-sun') : null;
        return {
          hasDarkClass: root.classList.contains('dark'),
          hasLightClass: root.classList.contains('light'),
          dataTheme: root.getAttribute('data-theme'),
          buttonLabel: toggleBtn ? toggleBtn.getAttribute('aria-label') : null,
          hasSunIcon: Boolean(sunIcon),
          localStorageVal: localStorage.getItem('portfolio-theme'),
        };
      })()`,
      returnByValue: true,
    });

    console.log("  Initial Dark Mode State:", JSON.stringify(initialThemeState.result.value, null, 2));
    assert(initialThemeState.result.value.hasDarkClass, "document.documentElement has 'dark' class by default");
    assert(initialThemeState.result.value.buttonLabel === "Switch to light theme", "Toggle button label is 'Switch to light theme'");
    assert(initialThemeState.result.value.hasSunIcon, "Toggle button renders Sun icon in Dark Mode");

    await takeScreenshot(ws, idRef, "theme_dark_desktop_1440.png");

    // Check overflow in Dark Mode
    const overflowDark1440 = await checkOverflow(ws, idRef);
    assert(!overflowDark1440.overflow, "Dark Mode 1440px has no horizontal overflow");

    // 2. Toggle to Light Mode via real input click
    console.log("\n[2] Switching from Dark Mode to Light Mode...");
    await clickElementViaInput(ws, idRef, 'header button[aria-label*="theme" i]');
    await new Promise((r) => setTimeout(r, 1000));

    const lightState = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `(() => {
        const root = document.documentElement;
        const toggleBtn = document.querySelector('header button[aria-label*="theme" i]');
        const moonIcon = toggleBtn ? toggleBtn.querySelector('svg.lucide-moon') : null;
        return {
          hasDarkClass: root.classList.contains('dark'),
          hasLightClass: root.classList.contains('light'),
          dataTheme: root.getAttribute('data-theme'),
          buttonLabel: toggleBtn ? toggleBtn.getAttribute('aria-label') : null,
          hasMoonIcon: Boolean(moonIcon),
          localStorageVal: localStorage.getItem('portfolio-theme'),
        };
      })()`,
      returnByValue: true,
    });

    console.log("  Light Mode State:", JSON.stringify(lightState.result.value, null, 2));
    assert(lightState.result.value.hasLightClass, "document.documentElement has 'light' class after toggle");
    assert(!lightState.result.value.hasDarkClass, "'dark' class removed from document.documentElement");
    assert(lightState.result.value.dataTheme === "light", "data-theme attribute updated to 'light'");
    assert(lightState.result.value.localStorageVal === "light", "localStorage saved 'portfolio-theme' as 'light'");
    assert(lightState.result.value.buttonLabel === "Switch to dark theme", "Toggle button label updated to 'Switch to dark theme'");
    assert(lightState.result.value.hasMoonIcon, "Toggle button renders Moon icon in Light Mode");

    await takeScreenshot(ws, idRef, "theme_light_desktop_1440.png");

    const overflowLight1440 = await checkOverflow(ws, idRef);
    assert(!overflowLight1440.overflow, "Light Mode 1440px has no horizontal overflow");

    // 3. Test Theme Persistence on Reload
    console.log("\n[3] Testing Theme Persistence after page reload...");
    await cdpRequest(ws, idRef.id++, "Page.reload");
    await new Promise((r) => setTimeout(r, 2000));

    const reloadedState = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `(() => {
        const root = document.documentElement;
        return {
          hasLightClass: root.classList.contains('light'),
          dataTheme: root.getAttribute('data-theme'),
          localStorageVal: localStorage.getItem('portfolio-theme'),
        };
      })()`,
      returnByValue: true,
    });
    console.log("  State after Reload:", JSON.stringify(reloadedState.result.value, null, 2));
    assert(reloadedState.result.value.hasLightClass, "Theme persisted as 'light' after full page reload");
    assert(reloadedState.result.value.localStorageVal === "light", "localStorage remains 'light' after reload");

    // 4. Test Internal Navigation Persistence
    console.log("\n[4] Testing Theme Persistence during internal navigation (/contact)...");
    await cdpRequest(ws, idRef.id++, "Page.navigate", { url: "http://localhost:3000/contact" });
    await new Promise((r) => setTimeout(r, 2000));

    const contactThemeState = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `(() => {
        const root = document.documentElement;
        return {
          pathname: window.location.pathname,
          hasLightClass: root.classList.contains('light'),
          dataTheme: root.getAttribute('data-theme'),
          hasEmail: document.body.innerText.includes('rahulwebdev4@gmail.com'),
          hasPhone: document.body.innerText.includes('+91 7084939465'),
          hasWhatsApp: document.querySelector('a[href*="wa.me/917084939465"]') !== null,
        };
      })()`,
      returnByValue: true,
    });
    console.log("  Contact Page in Light Mode:", JSON.stringify(contactThemeState.result.value, null, 2));
    assert(contactThemeState.result.value.hasLightClass, "Contact page preserved 'light' theme");
    assert(contactThemeState.result.value.hasEmail, "Email 'rahulwebdev4@gmail.com' visible on Contact page");
    assert(contactThemeState.result.value.hasPhone, "Phone '+91 7084939465' visible on Contact page");
    assert(contactThemeState.result.value.hasWhatsApp, "WhatsApp contact link active on Contact page");

    await takeScreenshot(ws, idRef, "contact_light_desktop_1440.png");

    // 5. Responsive Verification (Tablet 768px & Mobile 375px) in Light Mode
    console.log("\n[5] Verifying Light Mode on Tablet (768px) and Mobile (375px)...");
    await setViewport(ws, idRef, 768, 1024, false);
    await new Promise((r) => setTimeout(r, 600));
    const overflowLight768 = await checkOverflow(ws, idRef);
    assert(!overflowLight768.overflow, "Light Mode 768px has no horizontal overflow");
    await takeScreenshot(ws, idRef, "theme_light_tablet_768.png");

    await setViewport(ws, idRef, 375, 812, true);
    await new Promise((r) => setTimeout(r, 600));
    const overflowLight375 = await checkOverflow(ws, idRef);
    assert(!overflowLight375.overflow, "Light Mode 375px has no horizontal overflow");
    await takeScreenshot(ws, idRef, "theme_light_mobile_375.png");

    // 6. Switch back to Dark Mode
    console.log("\n[6] Switching back to Dark Mode & Verifying Responsive Views...");
    await setViewport(ws, idRef, 1440, 900, false);
    await cdpRequest(ws, idRef.id++, "Page.navigate", { url: "http://localhost:3000" });
    await new Promise((r) => setTimeout(r, 1500));

    await clickElementViaInput(ws, idRef, 'header button[aria-label*="theme" i]');
    await new Promise((r) => setTimeout(r, 800));

    const revertedDarkState = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `(() => {
        const root = document.documentElement;
        return {
          hasDarkClass: root.classList.contains('dark'),
          localStorageVal: localStorage.getItem('portfolio-theme'),
        };
      })()`,
      returnByValue: true,
    });
    assert(revertedDarkState.result.value.hasDarkClass, "Successfully reverted back to Dark Mode");
    assert(revertedDarkState.result.value.localStorageVal === "dark", "localStorage updated back to 'dark'");

    await setViewport(ws, idRef, 768, 1024, false);
    await new Promise((r) => setTimeout(r, 500));
    await takeScreenshot(ws, idRef, "theme_dark_tablet_768.png");

    await setViewport(ws, idRef, 375, 812, true);
    await new Promise((r) => setTimeout(r, 500));
    await takeScreenshot(ws, idRef, "theme_dark_mobile_375.png");

    // 7. Verify Console Errors
    console.log("\n[7] Verifying Browser Console Errors...");
    const filteredErrors = consoleErrors.filter(
      (err) => !err.includes("favicon") && !err.includes("DevTools")
    );
    assert(filteredErrors.length === 0, `Zero unexpected console errors (found: ${filteredErrors.length})`);

    console.log("\n==================================================");
    console.log(`THEME SYSTEM VERIFICATION SUMMARY: ${passed} PASSED, ${failed} FAILED`);
    console.log("==================================================");

    if (failed > 0) {
      process.exit(1);
    }
  } finally {
    if (ws) ws.close();
    chromeProcess.kill();
  }
}

main().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
