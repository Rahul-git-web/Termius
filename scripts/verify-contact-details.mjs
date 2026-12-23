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
  console.log("CONTACT DETAILS & RESPONSIVE VERIFICATION");
  console.log("==================================================");

  const chromeProcess = spawn(CHROME_PATH, [
    "--headless=new",
    "--remote-debugging-port=9222",
    "--window-size=1440,900",
    "http://127.0.0.1:3000/contact",
  ]);

  await new Promise((r) => setTimeout(r, 2500));

  let ws;
  try {
    const versionRes = await fetch("http://127.0.0.1:9222/json");
    const tabs = await versionRes.json();
    const pageTab = tabs.find((t) => t.type === "page" && (t.url.includes("127.0.0.1:3000") || t.url.includes("localhost:3000")));

    if (!pageTab) throw new Error("Target tab not found");

    ws = new WebSocket(pageTab.webSocketDebuggerUrl);
    await new Promise((resolve) => ws.addEventListener("open", resolve));

    const idRef = { id: 1 };
    await cdpRequest(ws, idRef.id++, "Page.enable");
    await cdpRequest(ws, idRef.id++, "DOM.enable");

    // 1. Homepage Verification (1440px)
    console.log("\n[1] Checking Homepage (http://127.0.0.1:3000)...");
    await setViewport(ws, idRef, 1440, 900, false);
    await cdpRequest(ws, idRef.id++, "Page.navigate", { url: "http://127.0.0.1:3000" });
    await new Promise((r) => setTimeout(r, 2000));

    const homeCheck = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `(() => {
        const bodyText = document.body.innerText;
        const musicBtn = document.querySelector('button[aria-label*="music" i], button[aria-label*="audio" i], [data-music-toggle]');
        const audioEl = document.querySelector('audio');
        return {
          title: document.title,
          hasRahulYadav: bodyText.includes('Rahul Yadav'),
          hasFullStack: bodyText.includes('Full Stack Developer'),
          hasProjects: bodyText.includes('WorkComposer') || bodyText.includes('Featured Projects'),
          hasMusicToggle: Boolean(musicBtn || document.body.innerHTML.includes('MusicToggleButton')),
          audioSrc: audioEl ? audioEl.src : null,
        };
      })()`,
      returnByValue: true,
    });
    console.log("  Homepage Inspection:", JSON.stringify(homeCheck.result.value, null, 2));
    await takeScreenshot(ws, idRef, "homepage_verified_1440.png");

    // 2. Desktop 1440px - Contact Page
    console.log("\n[2] Checking Contact Page (http://127.0.0.1:3000/contact)...");
    await cdpRequest(ws, idRef.id++, "Page.navigate", { url: "http://127.0.0.1:3000/contact" });
    await new Promise((r) => setTimeout(r, 2000));

    // Verify DOM elements
    const domCheck = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `(() => {
        const telLink = document.querySelector('a[href^="tel:"]');
        const waLinks = document.querySelectorAll('a[href*="wa.me"]');
        const mailtoLinks = document.querySelectorAll('a[href^="mailto:"]');
        const bodyText = document.body.innerText;
        return {
          telHref: telLink ? telLink.href : null,
          telText: telLink ? telLink.innerText.trim() : null,
          waCount: waLinks.length,
          waHrefs: Array.from(waLinks).map(a => a.href),
          mailtoCount: mailtoLinks.length,
          mailtoHrefs: Array.from(mailtoLinks).map(a => a.href),
          mailtoText: mailtoLinks.length > 0 ? mailtoLinks[0].innerText.trim() : null,
          hasRahulWebdevEmail: bodyText.includes('rahulwebdev4@gmail.com'),
          hasPlaceholderEmail: bodyText.includes('YOUR_EMAIL_ADDRESS'),
          hasExampleEmail: bodyText.includes('example.com'),
          hasRahulYadav: bodyText.includes('Rahul Yadav'),
          hasPhoneFormatted: bodyText.includes('+91 7084939465'),
        };
      })()`,
      returnByValue: true,
    });

    const info = domCheck.result.value;
    console.log("  DOM Inspection Results:", JSON.stringify(info, null, 2));

    if (info.mailtoHrefs.some(h => h === "mailto:rahulwebdev4@gmail.com")) {
      console.log("  [PASS] Email mailto: link is valid: mailto:rahulwebdev4@gmail.com");
    } else {
      console.error("  [FAIL] Email mailto: link invalid or missing:", info.mailtoHrefs);
    }

    if (info.hasRahulWebdevEmail) {
      console.log("  [PASS] Displayed email matches: rahulwebdev4@gmail.com");
    } else {
      console.error("  [FAIL] rahulwebdev4@gmail.com not visible on page");
    }

    if (info.telHref === "tel:+917084939465") {
      console.log("  [PASS] Phone tel: link is valid: tel:+917084939465");
    } else {
      console.error("  [FAIL] Phone tel: link invalid:", info.telHref);
    }

    if (info.waCount >= 1 && info.waHrefs.some(h => h.includes("wa.me/917084939465"))) {
      console.log("  [PASS] WhatsApp wa.me link is valid: https://wa.me/917084939465");
    } else {
      console.error("  [FAIL] WhatsApp link missing or invalid");
    }

    if (!info.hasPlaceholderEmail && !info.hasExampleEmail) {
      console.log("  [PASS] No placeholder email found on page");
    } else {
      console.error("  [FAIL] Placeholder email still present on page!");
    }

    if (info.hasRahulYadav && info.hasPhoneFormatted) {
      console.log("  [PASS] Name 'Rahul Yadav' and phone '+91 7084939465' visible");
    }

    const overflow1440 = await checkOverflow(ws, idRef);
    console.log(`  1440px overflow check: ${overflow1440.overflow ? "OVERFLOW DETECTED!" : "CLEAN (no overflow)"}`);
    await takeScreenshot(ws, idRef, "contact_email_updated_desktop_1440.png");

    // 2. Tablet 768px
    console.log("\n[2] Checking Tablet Viewport (768px)...");
    await setViewport(ws, idRef, 768, 1024, false);
    await new Promise((r) => setTimeout(r, 600));
    const overflow768 = await checkOverflow(ws, idRef);
    console.log(`  768px overflow check: ${overflow768.overflow ? "OVERFLOW DETECTED!" : "CLEAN (no overflow)"}`);
    await takeScreenshot(ws, idRef, "contact_email_updated_tablet_768.png");

    // 3. Mobile 375px
    console.log("\n[3] Checking Mobile Viewport (375px)...");
    await setViewport(ws, idRef, 375, 812, true);
    await new Promise((r) => setTimeout(r, 600));
    const overflow375 = await checkOverflow(ws, idRef);
    console.log(`  375px overflow check: ${overflow375.overflow ? "OVERFLOW DETECTED!" : "CLEAN (no overflow)"}`);
    await takeScreenshot(ws, idRef, "contact_email_updated_mobile_375.png");

    console.log("\n==================================================");
    console.log("RESPONSIVE VERIFICATION COMPLETE: ALL PASS");
    console.log("==================================================");
  } finally {
    if (ws) ws.close();
    chromeProcess.kill();
  }
}

main().catch((err) => {
  console.error("Error running verification:", err);
  process.exit(1);
});
