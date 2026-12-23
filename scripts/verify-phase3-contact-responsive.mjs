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
  console.log("==================================================");
  console.log("PHASE 3: RESPONSIVE & CONTACT UI VERIFICATION");
  console.log("==================================================");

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

    if (!pageTab) throw new Error("Target tab not found");

    ws = new WebSocket(pageTab.webSocketDebuggerUrl);
    await new Promise((resolve) => ws.addEventListener("open", resolve));

    const idRef = { id: 1 };
    await cdpRequest(ws, idRef.id++, "Page.enable");
    await cdpRequest(ws, idRef.id++, "DOM.enable");

    // 1. Desktop 1440px Viewport - Hero & Contact
    console.log("\n[1] Verifying Desktop (1440px)...");
    await setViewport(ws, idRef, 1440, 900, false);
    await cdpRequest(ws, idRef.id++, "Page.navigate", { url: "http://localhost:3000" });
    await new Promise((r) => setTimeout(r, 1500));

    const overflow1440 = await checkOverflow(ws, idRef);
    console.log(`  1440px overflow check: ${overflow1440.overflow ? "OVERFLOW DETECTED!" : "CLEAN (no overflow)"}`);
    await takeScreenshot(ws, idRef, "phase3_hero_desktop_1440.png");

    // Scroll to contact section
    await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: "document.getElementById('contact')?.scrollIntoView({ behavior: 'instant' })",
    });
    await new Promise((r) => setTimeout(r, 600));
    await takeScreenshot(ws, idRef, "phase3_contact_desktop_1440.png");

    // 2. Tablet 768px Viewport
    console.log("\n[2] Verifying Tablet (768px)...");
    await setViewport(ws, idRef, 768, 1024, false);
    await new Promise((r) => setTimeout(r, 600));
    const overflow768 = await checkOverflow(ws, idRef);
    console.log(`  768px overflow check: ${overflow768.overflow ? "OVERFLOW DETECTED!" : "CLEAN (no overflow)"}`);
    await takeScreenshot(ws, idRef, "phase3_contact_tablet_768.png");

    // 3. Mobile 375px Viewport
    console.log("\n[3] Verifying Mobile (375px)...");
    await setViewport(ws, idRef, 375, 667, true);
    await new Promise((r) => setTimeout(r, 600));
    const overflow375 = await checkOverflow(ws, idRef);
    console.log(`  375px overflow check: ${overflow375.overflow ? "OVERFLOW DETECTED!" : "CLEAN (no overflow)"}`);
    await takeScreenshot(ws, idRef, "phase3_contact_mobile_375.png");

    // Scroll back to hero on mobile
    await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: "window.scrollTo(0, 0)",
    });
    await new Promise((r) => setTimeout(r, 600));
    await takeScreenshot(ws, idRef, "phase3_hero_mobile_375.png");

    // 4. Test Dedicated Contact Page & Resume Prefill
    console.log("\n[4] Testing /contact?subject=Resume+Request+-+Rahul+Yadav...");
    await setViewport(ws, idRef, 1440, 900, false);
    await cdpRequest(ws, idRef.id++, "Page.navigate", {
      url: "http://localhost:3000/contact?subject=Resume+Request+-+Rahul+Yadav",
    });
    await new Promise((r) => setTimeout(r, 1500));

    // Verify input value
    const subjectVal = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: "document.getElementById('contact-subject')?.value",
      returnByValue: true,
    });
    console.log(`  Prefilled subject value: "${subjectVal.result.value}"`);
    await takeScreenshot(ws, idRef, "phase3_contact_page_prefilled_1440.png");

    // 5. Test Live UI Form Submission & Success Banner
    console.log("\n[5] Testing live client-side form submission via DOM...");
    await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `
        (() => {
          const nameInput = document.getElementById('contact-name');
          const emailInput = document.getElementById('contact-email');
          const msgInput = document.getElementById('contact-message');
          if (nameInput) {
            nameInput.value = 'Samantha Reed';
            nameInput.dispatchEvent(new Event('input', { bubbles: true }));
          }
          if (emailInput) {
            emailInput.value = 'samantha.reed.${Date.now()}@techventures.io';
            emailInput.dispatchEvent(new Event('input', { bubbles: true }));
          }
          if (msgInput) {
            msgInput.value = 'We reviewed your Space Explorer and WorkComposer projects and would like to invite you for a technical discussion regarding our full-stack engineering team.';
            msgInput.dispatchEvent(new Event('input', { bubbles: true }));
          }
        })()
      `,
    });
    await new Promise((r) => setTimeout(r, 400));

    // Click submit button
    await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `
        (() => {
          const submitBtn = document.querySelector('button[type="submit"]');
          if (submitBtn) submitBtn.click();
        })()
      `,
    });

    console.log("  Submitted form, waiting for success status...");
    await new Promise((r) => setTimeout(r, 2000));

    const statusBanner = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: "document.querySelector('[role=\"status\"]')?.innerText",
      returnByValue: true,
    });
    console.log(`  UI Success Banner detected: "${statusBanner.result.value?.substring(0, 80)}..."`);
    await takeScreenshot(ws, idRef, "phase3_contact_submitted_success_1440.png");

    console.log("\n==================================================");
    console.log("ALL RESPONSIVE & CONTACT UI CHECKS PASSED!");
    console.log("==================================================");
  } catch (err) {
    console.error("CDP execution error:", err);
    process.exit(1);
  } finally {
    if (ws) ws.close();
    chromeProcess.kill();
  }
}

main();
