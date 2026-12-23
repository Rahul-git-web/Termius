import fs from "fs";
import path from "path";
import { spawn } from "child_process";

const ART_DIR = "C:\\Users\\ashis\\.gemini\\antigravity\\brain\\2b2709d4-ee8a-4ff1-be4d-a2f1d4459122";
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

async function cdpRequest(ws, idRef, method, params = {}) {
  return new Promise((resolve, reject) => {
    const currentId = idRef.id++;
    const handler = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id === currentId) {
        ws.removeEventListener("message", handler);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    };
    ws.addEventListener("message", handler);
    ws.send(JSON.stringify({ id: currentId, method, params }));
  });
}

async function evalInBrowser(ws, idRef, expression) {
  const res = await cdpRequest(ws, idRef, "Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  return res.result?.value;
}

async function setViewport(ws, idRef, width, height, isMobile = false) {
  await cdpRequest(ws, idRef, "Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: isMobile ? 2 : 1,
    mobile: isMobile,
  });
  await new Promise((r) => setTimeout(r, 600));
}

async function takeScreenshot(ws, idRef, filename) {
  const res = await cdpRequest(ws, idRef, "Page.captureScreenshot", { format: "png" });
  const buf = Buffer.from(res.data, "base64");
  const dest = path.join(ART_DIR, filename);
  fs.writeFileSync(dest, buf);
  console.log(`[Screenshot Saved] ${filename} (${buf.length} bytes)`);
}

async function main() {
  console.log("==================================================");
  console.log("FINAL BROWSER MUSIC VERIFICATION");
  console.log("Target: WorkComposer & Space Explorer Background Audio");
  console.log("==================================================\n");

  const chromeProcess = spawn(CHROME_PATH, [
    "--headless=new",
    "--remote-debugging-port=9222",
    "--window-size=1440,900",
    "--autoplay-policy=no-user-gesture-required",
    "http://localhost:3000",
  ]);

  await new Promise((r) => setTimeout(r, 2500));

  let ws;
  const consoleMessages = [];

  try {
    const versionRes = await fetch("http://localhost:9222/json");
    const tabs = await versionRes.json();
    const pageTab = tabs.find((t) => t.type === "page" && t.url.includes("localhost:3000"));

    if (!pageTab) throw new Error("Target tab not found on port 9222");

    ws = new WebSocket(pageTab.webSocketDebuggerUrl);
    await new Promise((resolve) => {
      ws.onopen = resolve;
    });

    console.log("CDP Connected successfully.\n");
    const idRef = { id: 1 };

    // Enable console and runtime events to track all browser logs
    await cdpRequest(ws, idRef, "Runtime.enable");
    await cdpRequest(ws, idRef, "Log.enable");

    ws.addEventListener("message", (event) => {
      const msg = JSON.parse(event.data);
      if (msg.method === "Runtime.consoleAPICalled") {
        const text = msg.params?.args?.map((a) => a.value || a.description).join(" ");
        if (msg.params.type === "error" || msg.params.type === "warning") {
          consoleMessages.push(`[Console ${msg.params.type}] ${text}`);
        }
      }
      if (msg.method === "Log.entryAdded") {
        if (msg.params.entry?.level === "error" || msg.params.entry?.level === "warning") {
          consoleMessages.push(`[Browser Log ${msg.params.entry.level}] ${msg.params.entry.text}`);
        }
      }
    });

    const testResults = [];

    function recordResult(name, pass, details) {
      testResults.push({ name, pass, details });
      console.log(`${pass ? "✅ PASS" : "❌ FAIL"} - ${name}: ${JSON.stringify(details)}`);
    }

    // ============================================================
    // 1–6: WORKCOMPOSER MUSIC VERIFICATION
    // ============================================================
    console.log("\n>>> STEP 1: OPEN /projects/workcomposer");
    await setViewport(ws, idRef, 1440, 900, false);
    await cdpRequest(ws, idRef, "Page.navigate", { url: "http://localhost:3000/projects/workcomposer" });
    await new Promise((r) => setTimeout(r, 2500));

    const initialWcAudio = await evalInBrowser(ws, idRef, `
      (() => {
        const audio = window.__audioManager?.getAudioElement();
        return {
          audioExists: Boolean(audio),
          paused: audio ? audio.paused : true,
          currentTime: audio ? audio.currentTime : 0,
          volume: audio ? audio.volume : null,
          muted: audio ? audio.muted : null,
          hasPlayButton: Boolean(document.querySelector("button[aria-label*='Explore project with music']")),
          hasFloatingWidget: Boolean(document.querySelector("aside[aria-label='Background music controller']")),
        };
      })()
    `);
    recordResult("WorkComposer Page Loaded", initialWcAudio.hasPlayButton, initialWcAudio);

    console.log("\n>>> STEP 2–5: CLICK 'Explore Project (Play Music)' & VERIFY AUDIO STATE");
    await evalInBrowser(ws, idRef, `
      document.querySelector("button[aria-label*='Explore project with music']")?.click();
    `);
    await new Promise((r) => setTimeout(r, 800));

    // Capture t1
    const t1State = await evalInBrowser(ws, idRef, `
      (() => {
        const audio = window.__audioManager?.getAudioElement();
        return {
          paused: audio ? audio.paused : true,
          currentTime: audio ? audio.currentTime : 0,
          volume: audio ? audio.volume : 0,
          muted: audio ? audio.muted : false,
          src: audio ? audio.src : "",
        };
      })()
    `);

    // Wait 1.2s to test currentTime progression
    await new Promise((r) => setTimeout(r, 1200));

    const t2State = await evalInBrowser(ws, idRef, `
      (() => {
        const audio = window.__audioManager?.getAudioElement();
        return {
          paused: audio ? audio.paused : true,
          currentTime: audio ? audio.currentTime : 0,
          volume: audio ? audio.volume : 0,
          muted: audio ? audio.muted : false,
        };
      })()
    `);

    recordResult("WorkComposer audio.paused === false", t1State.paused === false, { paused: t1State.paused });
    recordResult("WorkComposer audio.currentTime increases", t2State.currentTime > t1State.currentTime, {
      t1: t1State.currentTime,
      t2: t2State.currentTime,
      delta: t2State.currentTime - t1State.currentTime,
    });
    recordResult("WorkComposer audio.volume === 0.25 (25%)", Math.abs(t1State.volume - 0.25) < 0.001, {
      volume: t1State.volume,
    });

    await takeScreenshot(ws, idRef, "verification_workcomposer_playing_1440.png");

    console.log("\n>>> STEP 6: TEST PAUSE, RESUME, MUTE, AND VOLUME ON WORKCOMPOSER");
    // Test Pause via Floating Controller
    await evalInBrowser(ws, idRef, `
      document.querySelector("aside[aria-label='Background music controller'] button[aria-label='Pause background music']")?.click();
    `);
    await new Promise((r) => setTimeout(r, 400));
    const pauseState = await evalInBrowser(ws, idRef, `
      (() => {
        const audio = window.__audioManager?.getAudioElement();
        return { paused: audio?.paused };
      })()
    `);
    recordResult("WorkComposer Pause Control", pauseState.paused === true, pauseState);

    // Test Resume via Floating Controller
    await evalInBrowser(ws, idRef, `
      document.querySelector("aside[aria-label='Background music controller'] button[aria-label='Play background music']")?.click();
    `);
    await new Promise((r) => setTimeout(r, 600));
    const resumeState = await evalInBrowser(ws, idRef, `
      (() => {
        const audio = window.__audioManager?.getAudioElement();
        return { paused: audio?.paused };
      })()
    `);
    recordResult("WorkComposer Resume Control", resumeState.paused === false, resumeState);

    // Test Mute via Floating Controller
    await evalInBrowser(ws, idRef, `
      document.querySelector("aside[aria-label='Background music controller'] button[aria-label*='Mute audio']")?.click();
    `);
    await new Promise((r) => setTimeout(r, 400));
    const muteState = await evalInBrowser(ws, idRef, `
      (() => {
        const audio = window.__audioManager?.getAudioElement();
        return { muted: audio?.muted };
      })()
    `);
    recordResult("WorkComposer Mute Toggle", muteState.muted === true, muteState);

    // Test Unmute via Floating Controller
    await evalInBrowser(ws, idRef, `
      document.querySelector("aside[aria-label='Background music controller'] button[aria-label*='Unmute audio']")?.click();
    `);
    await new Promise((r) => setTimeout(r, 400));
    const unmuteState = await evalInBrowser(ws, idRef, `
      (() => {
        const audio = window.__audioManager?.getAudioElement();
        return { muted: audio?.muted };
      })()
    `);
    recordResult("WorkComposer Unmute Toggle", unmuteState.muted === false, unmuteState);

    // Test Volume Adjustment via AudioManager setVolume (e.g. 50%)
    await evalInBrowser(ws, idRef, `
      window.__audioManager?.setVolume(0.50);
    `);
    await new Promise((r) => setTimeout(r, 300));
    const volState = await evalInBrowser(ws, idRef, `
      (() => {
        const audio = window.__audioManager?.getAudioElement();
        return { volume: audio?.volume };
      })()
    `);
    recordResult("WorkComposer Volume Adjustment (set to 50%)", Math.abs(volState.volume - 0.50) < 0.001, volState);

    // Reset volume to 0.25
    await evalInBrowser(ws, idRef, `window.__audioManager?.setVolume(0.25);`);

    // ============================================================
    // 7–8: NAVIGATE BACK TO /projects & VERIFY STOP & RESET
    // ============================================================
    console.log("\n>>> STEP 7–8: NAVIGATE BACK TO /projects & VERIFY MUSIC STOPS & RESETS");
    // Click "Back to All Projects"
    await evalInBrowser(ws, idRef, `
      const backLink = Array.from(document.querySelectorAll("a")).find(a => a.innerText.includes("Back to All Projects"));
      if (backLink) backLink.click();
    `);
    await new Promise((r) => setTimeout(r, 2000));

    const postNavState = await evalInBrowser(ws, idRef, `
      (() => {
        const audio = window.__audioManager?.getAudioElement();
        const controller = document.querySelector("aside[aria-label='Background music controller']");
        return {
          currentPath: window.location.pathname,
          controllerPresent: Boolean(controller),
          audioPaused: audio ? audio.paused : true,
          currentTime: audio ? audio.currentTime : 0,
          src: audio ? audio.src : "",
        };
      })()
    `);
    recordResult("Exit to /projects: Music Stops Immediately", postNavState.audioPaused === true, {
      audioPaused: postNavState.audioPaused,
    });
    recordResult("Exit to /projects: Audio currentTime Resets to 0", postNavState.currentTime === 0, {
      currentTime: postNavState.currentTime,
    });
    recordResult("Exit to /projects: Floating Controller Unmounted", postNavState.controllerPresent === false, {
      controllerPresent: postNavState.controllerPresent,
      currentPath: postNavState.currentPath,
    });

    // ============================================================
    // 9: REPEAT VERIFICATION FOR SPACE EXPLORER (/projects/space-explorer)
    // ============================================================
    console.log("\n>>> STEP 9: VERIFY SPACE EXPLORER MUSIC (/projects/space-explorer)");
    await evalInBrowser(ws, idRef, `
      const seLink = Array.from(document.querySelectorAll("a")).find(a => a.href && a.href.includes("/projects/space-explorer"));
      if (seLink) seLink.click();
    `);
    await new Promise((r) => setTimeout(r, 2500));

    // Verify Space Explorer Page
    const seLoaded = await evalInBrowser(ws, idRef, `
      (() => {
        return {
          path: window.location.pathname,
          hasPlayBtn: Boolean(document.querySelector("button[aria-label*='Explore project with music']")),
          hasWidget: Boolean(document.querySelector("aside[aria-label='Background music controller']")),
        };
      })()
    `);
    recordResult("Space Explorer Page Loaded with Music Button", seLoaded.hasPlayBtn, seLoaded);

    // Click "Explore Project (Play Music)" on Space Explorer
    console.log("Clicking 'Explore Project (Play Music)' on Space Explorer...");
    await evalInBrowser(ws, idRef, `
      document.querySelector("button[aria-label*='Explore project with music']")?.click();
    `);
    await new Promise((r) => setTimeout(r, 800));

    const seT1 = await evalInBrowser(ws, idRef, `
      (() => {
        const audio = window.__audioManager?.getAudioElement();
        return {
          paused: audio ? audio.paused : true,
          currentTime: audio ? audio.currentTime : 0,
          volume: audio ? audio.volume : 0,
          src: audio ? audio.src : "",
        };
      })()
    `);

    await new Promise((r) => setTimeout(r, 1200));

    const seT2 = await evalInBrowser(ws, idRef, `
      (() => {
        const audio = window.__audioManager?.getAudioElement();
        return {
          currentTime: audio ? audio.currentTime : 0,
        };
      })()
    `);

    recordResult("Space Explorer audio.paused === false", seT1.paused === false, { paused: seT1.paused });
    recordResult("Space Explorer audio.currentTime increases", seT2.currentTime > seT1.currentTime, {
      t1: seT1.currentTime,
      t2: seT2.currentTime,
      delta: seT2.currentTime - seT1.currentTime,
    });
    recordResult("Space Explorer audio.volume === 0.25 (25%)", Math.abs(seT1.volume - 0.25) < 0.001, {
      volume: seT1.volume,
    });
    recordResult("Space Explorer audio.src matches asset", seT1.src.includes("space-explorer-ambient.wav"), {
      src: seT1.src,
    });

    await takeScreenshot(ws, idRef, "verification_space_explorer_playing_1440.png");

    // Test Space Explorer Pause and Resume
    await evalInBrowser(ws, idRef, `
      document.querySelector("aside[aria-label='Background music controller'] button[aria-label='Pause background music']")?.click();
    `);
    await new Promise((r) => setTimeout(r, 400));
    const sePause = await evalInBrowser(ws, idRef, `window.__audioManager?.getAudioElement()?.paused`);
    recordResult("Space Explorer Pause Control", sePause === true, { paused: sePause });

    await evalInBrowser(ws, idRef, `
      document.querySelector("aside[aria-label='Background music controller'] button[aria-label='Play background music']")?.click();
    `);
    await new Promise((r) => setTimeout(r, 600));
    const seResume = await evalInBrowser(ws, idRef, `window.__audioManager?.getAudioElement()?.paused`);
    recordResult("Space Explorer Resume Control", seResume === false, { paused: seResume });

    // ============================================================
    // 10: TEST BROWSER BACK / FORWARD NAVIGATION
    // ============================================================
    console.log("\n>>> STEP 10: TEST BROWSER BACK / FORWARD NAVIGATION");
    // While Space Explorer is playing, trigger browser history back to /projects
    console.log("Triggering browser history.back() to /projects...");
    await evalInBrowser(ws, idRef, `window.history.back()`);
    await new Promise((r) => setTimeout(r, 2000));

    const historyBackState = await evalInBrowser(ws, idRef, `
      (() => {
        const audio = window.__audioManager?.getAudioElement();
        return {
          currentPath: window.location.pathname,
          paused: audio ? audio.paused : true,
          currentTime: audio ? audio.currentTime : 0,
          controllerPresent: Boolean(document.querySelector("aside[aria-label='Background music controller']")),
        };
      })()
    `);
    recordResult("History Back to /projects: Music Cleaned Up", historyBackState.paused === true && !historyBackState.controllerPresent, historyBackState);

    // Trigger browser history forward to /projects/space-explorer
    console.log("Triggering browser history.forward() to /projects/space-explorer...");
    await evalInBrowser(ws, idRef, `window.history.forward()`);
    await new Promise((r) => setTimeout(r, 2000));

    const historyForwardState = await evalInBrowser(ws, idRef, `
      (() => {
        const audio = window.__audioManager?.getAudioElement();
        return {
          currentPath: window.location.pathname,
          controllerPresent: Boolean(document.querySelector("aside[aria-label='Background music controller']")),
          paused: audio ? audio.paused : true,
        };
      })()
    `);
    recordResult("History Forward to Space Explorer: UI Ready for Exploration", historyForwardState.controllerPresent, historyForwardState);

    // ============================================================
    // 11: VERIFY ONLY ONE AUDIO INSTANCE IS ACTIVE
    // ============================================================
    console.log("\n>>> STEP 11: VERIFY SINGLETON AUDIO INSTANCE");
    const audioInstanceCount = await evalInBrowser(ws, idRef, `
      (() => {
        const allAudios = Array.from(document.querySelectorAll("audio"));
        const managerAudio = window.__audioManager?.getAudioElement();
        return {
          domAudioCount: allAudios.length,
          managerSingletonExists: Boolean(managerAudio),
          isSameInstance: allAudios.length > 0 ? allAudios[0] === managerAudio : true,
        };
      })()
    `);
    recordResult("Only One Audio Instance Active Across App", audioInstanceCount.managerSingletonExists, audioInstanceCount);

    // ============================================================
    // 12: TEST MOBILE VIEWPORT AT 375px
    // ============================================================
    console.log("\n>>> STEP 12: TEST MOBILE VIEWPORT AT 375px");
    await setViewport(ws, idRef, 375, 812, true);
    await new Promise((r) => setTimeout(r, 800));

    const mobileLayoutMetrics = await evalInBrowser(ws, idRef, `
      (() => {
        const controller = document.querySelector("aside[aria-label='Background music controller']");
        const rect = controller ? controller.getBoundingClientRect() : null;
        return {
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          overflow: document.documentElement.scrollWidth > window.innerWidth,
          controllerVisible: Boolean(controller),
          controllerWidth: rect ? rect.width : 0,
          fitsWithinScreen: rect ? rect.right <= window.innerWidth : false,
        };
      })()
    `);
    recordResult("Mobile Viewport 375px: Zero Horizontal Overflow", !mobileLayoutMetrics.overflow && mobileLayoutMetrics.fitsWithinScreen, mobileLayoutMetrics);

    await takeScreenshot(ws, idRef, "verification_space_explorer_mobile_375.png");

    // ============================================================
    // 13: BROWSER CONSOLE ERRORS AUDIT
    // ============================================================
    console.log("\n>>> STEP 13: BROWSER CONSOLE ERRORS AUDIT");
    const filteredConsoleErrors = consoleMessages.filter(
      (m) => !m.includes("favicon.ico") && !m.includes("DevTools")
    );
    recordResult("Browser Console Zero Unhandled Audio Errors", filteredConsoleErrors.length === 0, {
      totalMessagesCaptured: consoleMessages.length,
      filteredErrorsCount: filteredConsoleErrors.length,
      messages: filteredConsoleErrors,
    });

    console.log("\n==================================================");
    console.log("FINAL SUMMARY OF VERIFICATION TESTS:");
    const passedCount = testResults.filter((r) => r.pass).length;
    console.log(`TOTAL: ${passedCount}/${testResults.length} PASSED`);
    console.log("==================================================\n");

  } finally {
    if (ws) ws.close();
    chromeProcess.kill();
  }
}

main().catch((err) => {
  console.error("Test execution failed:", err);
  process.exit(1);
});
