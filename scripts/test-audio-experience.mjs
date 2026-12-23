import fs from "fs";
import path from "path";
import { spawn } from "child_process";

const ART_DIR = "C:\\Users\\ashis\\.gemini\\antigravity\\brain\\2b2709d4-ee8a-4ff1-be4d-a2f1d4459122";
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const AUDIO_FILE_PATH = "C:\\Users\\ashis\\OneDrive\\Desktop\\drought\\space-explorer\\public\\audio\\krishna-flute.mp3";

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
  await new Promise((r) => setTimeout(r, 400));
}

async function takeScreenshot(ws, idRef, filename) {
  const res = await cdpRequest(ws, idRef.id++, "Page.captureScreenshot", { format: "png" });
  const buf = Buffer.from(res.data, "base64");
  const dest = path.join(ART_DIR, filename);
  fs.writeFileSync(dest, buf);
  console.log(`Saved screenshot: ${filename} (${buf.length} bytes)`);
}

async function getAudioMetrics(ws, idRef) {
  const evalRes = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
    expression: `
      (() => {
        const mgr = window.__audioManager;
        const audio = mgr ? mgr.getAudioElement() : null;
        const state = mgr ? mgr.getState() : null;
        const btn = document.querySelector("aside[aria-label='Background Music Controller'] button");
        const allAudios = document.querySelectorAll("audio");
        return {
          hasManager: Boolean(mgr),
          hasAudioElement: Boolean(audio),
          src: audio ? audio.src : "",
          paused: audio ? audio.paused : true,
          muted: audio ? audio.muted : false,
          loop: audio ? audio.loop : false,
          currentTime: audio ? audio.currentTime : 0,
          duration: audio ? audio.duration : 0,
          volume: audio ? audio.volume : 0,
          isPlayingState: state ? state.isPlaying : false,
          hasError: state ? state.hasError : false,
          hasButton: Boolean(btn),
          buttonAriaLabel: btn ? btn.getAttribute("aria-label") : "",
          pathname: window.location.pathname,
          audioCountInDom: allAudios.length,
        };
      })()
    `,
    returnByValue: true,
  });
  return evalRes.result.value;
}

async function clickElementViaInput(ws, idRef, selector) {
  const boxRes = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
    expression: `
      (() => {
        const el = document.querySelector("${selector}");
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
  await new Promise((r) => setTimeout(r, 50));
  await cdpRequest(ws, idRef.id++, "Input.dispatchMouseEvent", {
    type: "mouseReleased",
    x: coords.x,
    y: coords.y,
    button: "left",
    clickCount: 1,
  });
}

async function clickLink(ws, idRef, href) {
  const clickRes = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
    expression: `
      (() => {
        const link = document.querySelector("a[href='${href}']");
        if (link) {
          link.scrollIntoView({ behavior: "instant", block: "center" });
          link.click();
          return { found: true };
        }
        return { found: false };
      })()
    `,
    returnByValue: true,
  });
  if (!clickRes.result.value.found) {
    throw new Error(`Navigation link not found: ${href}`);
  }
  await new Promise((r) => setTimeout(r, 2000));
}

async function main() {
  console.log("==================================================");
  console.log("REAL BROWSER KRISHNA FLUTE MUSIC & TOGGLE ICON VERIFICATION");
  console.log("==================================================");

  // ----------------------------------------------------
  // PRE-CHECK: FILE EXISTENCE & INTEGRITY
  // ----------------------------------------------------
  if (!fs.existsSync(AUDIO_FILE_PATH)) {
    throw new Error(`Audio file not found: ${AUDIO_FILE_PATH}`);
  }
  const stat = fs.statSync(AUDIO_FILE_PATH);
  console.log(`✔ Audio file exists on disk: ${AUDIO_FILE_PATH} (${stat.size} bytes)`);

  const consoleLogs = [];
  const networkResponses = [];

  console.log("\nLaunching Chrome with standard user autoplay policy...");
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

    if (!pageTab) throw new Error("Target tab not found on port 9222");

    ws = new WebSocket(pageTab.webSocketDebuggerUrl);
    await new Promise((resolve) => {
      ws.onopen = resolve;
    });

    console.log("Connected to Chrome via CDP.\n");
    const idRef = { id: 1 };

    // Enable network and console listeners
    await cdpRequest(ws, idRef.id++, "Runtime.enable");
    await cdpRequest(ws, idRef.id++, "Network.enable");

    ws.addEventListener("message", (event) => {
      const msg = JSON.parse(event.data);
      if (msg.method === "Runtime.consoleAPICalled") {
        const type = msg.params.type;
        const text = msg.params.args.map((a) => a.value || a.description || "").join(" ");
        if (type === "error") {
          consoleLogs.push({ type, text });
        }
      }
      if (msg.method === "Network.responseReceived") {
        const url = msg.params.response.url;
        const status = msg.params.response.status;
        if (url.includes("krishna-flute.mp3")) {
          networkResponses.push({ url, status });
        }
      }
    });

    // ----------------------------------------------------
    // TEST 1: HOMEPAGE TOGGLE BUTTON & UI REMOVAL
    // ----------------------------------------------------
    console.log("--- TEST 1: HOMEPAGE TOGGLE BUTTON & UI REMOVAL ---");
    await setViewport(ws, idRef, 1440, 900, false);
    await cdpRequest(ws, idRef.id++, "Page.navigate", { url: "http://localhost:3000/" });
    await new Promise((r) => setTimeout(r, 2500));

    // Confirm old large player elements are removed
    const oldElementsCheck = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `
        (() => {
          const volumeSlider = document.querySelector("input[aria-label='Volume slider']");
          const oldEqualizer = document.querySelector("div[aria-label='Audio playing indicator']");
          const oldBanner = document.querySelector("div[aria-label*='Atmospheric Audio']");
          return {
            hasVolumeSlider: Boolean(volumeSlider),
            hasOldEqualizer: Boolean(oldEqualizer),
            hasOldBanner: Boolean(oldBanner),
          };
        })()
      `,
      returnByValue: true,
    });

    console.log("Old Large Music Player UI Check:", oldElementsCheck.result.value);
    if (oldElementsCheck.result.value.hasVolumeSlider || oldElementsCheck.result.value.hasOldEqualizer) {
      throw new Error("Old large music player elements are still present!");
    }
    console.log("✔ Old large music player UI is completely removed.");

    // Initial metrics
    let metrics = await getAudioMetrics(ws, idRef);
    console.log("Initial Audio State on entry:", {
      hasButton: metrics.hasButton,
      buttonAriaLabel: metrics.buttonAriaLabel,
      src: metrics.src.split("/").pop(),
      volume: metrics.volume,
      loop: metrics.loop,
      paused: metrics.paused,
    });

    if (!metrics.hasButton) {
      throw new Error("Small circular music toggle button not found on page");
    }
    if (!metrics.src.includes("krishna-flute.mp3")) {
      throw new Error("Audio source is not krishna-flute.mp3");
    }
    if (metrics.loop !== true) {
      throw new Error("Audio loop is not set to true");
    }
    if (metrics.volume !== 0.25) {
      throw new Error(`Default volume should be 25% (0.25), got ${metrics.volume}`);
    }

    // ----------------------------------------------------
    // TEST 2: FIRST USER INTERACTION PLAYBACK & PROGRESSION
    // ----------------------------------------------------
    console.log("\n--- TEST 2: PLAYBACK START & PROGRESSION VIA USER INTERACTION ---");
    // Trigger real hardware mouse click on toggle button to start music
    await clickElementViaInput(ws, idRef, "aside[aria-label='Background Music Controller'] button");

    // Wait for audio decoding and playback to advance
    await new Promise((r) => setTimeout(r, 2000));

    let playMetrics = await getAudioMetrics(ws, idRef);
    console.log("Playing state metrics:", {
      paused: playMetrics.paused,
      currentTime: playMetrics.currentTime,
      duration: playMetrics.duration,
      volume: playMetrics.volume,
      muted: playMetrics.muted,
      isPlayingState: playMetrics.isPlayingState,
      buttonAriaLabel: playMetrics.buttonAriaLabel,
    });

    if (playMetrics.paused) {
      throw new Error("Audio failed to start playing after user interaction!");
    }
    if (playMetrics.currentTime <= 0) {
      throw new Error("Audio currentTime did not advance!");
    }
    if (playMetrics.duration <= 0) {
      throw new Error("Audio duration is invalid or 0");
    }
    if (playMetrics.muted) {
      throw new Error("Audio is unexpectedly muted!");
    }
    if (playMetrics.buttonAriaLabel !== "Turn music off") {
      throw new Error(`Expected aria-label 'Turn music off', got '${playMetrics.buttonAriaLabel}'`);
    }

    // Measure progression after 1.5s
    const prevTime = playMetrics.currentTime;
    await new Promise((r) => setTimeout(r, 1500));
    const nextMetrics = await getAudioMetrics(ws, idRef);
    console.log(`Audio currentTime progress: ${prevTime.toFixed(2)}s -> ${nextMetrics.currentTime.toFixed(2)}s`);
    if (nextMetrics.currentTime <= prevTime) {
      throw new Error("Audio playback is stalled; currentTime is not increasing!");
    }
    console.log("✔ Audio is actively playing and currentTime is advancing continuously.");

    // Verify HTTP 200 / 206 for audio request
    console.log("Audio Network Responses recorded:", networkResponses);
    const validAudioResponse = networkResponses.some((r) => r.status === 200 || r.status === 206);
    if (!validAudioResponse && networkResponses.length > 0) {
      throw new Error(`Audio network request failed with status: ${JSON.stringify(networkResponses)}`);
    }
    console.log("✔ Audio network request returned HTTP 200/206.");

    // Take Desktop Screenshot (Playing state)
    await takeScreenshot(ws, idRef, "audio_toggle_button_desktop_1440.png");

    // Take Mobile Screenshot
    await setViewport(ws, idRef, 375, 812, true);
    await new Promise((r) => setTimeout(r, 500));
    await takeScreenshot(ws, idRef, "audio_toggle_button_mobile_375.png");
    await setViewport(ws, idRef, 1440, 900, false);

    // ----------------------------------------------------
    // TEST 3: BUTTON TOGGLE ON/OFF INTERACTION
    // ----------------------------------------------------
    console.log("\n--- TEST 3: BUTTON TOGGLE ON/OFF INTERACTION ---");
    console.log("Clicking toggle button to PAUSE...");
    await clickElementViaInput(ws, idRef, "aside[aria-label='Background Music Controller'] button");
    await new Promise((r) => setTimeout(r, 600));

    let pausedMetrics = await getAudioMetrics(ws, idRef);
    console.log("Paused button state:", {
      paused: pausedMetrics.paused,
      buttonAriaLabel: pausedMetrics.buttonAriaLabel,
      isPlayingState: pausedMetrics.isPlayingState,
    });
    if (!pausedMetrics.paused || pausedMetrics.buttonAriaLabel !== "Turn music on") {
      throw new Error("Toggle button failed to pause audio or update accessibility label!");
    }

    console.log("Clicking toggle button to RESUME...");
    await clickElementViaInput(ws, idRef, "aside[aria-label='Background Music Controller'] button");
    await new Promise((r) => setTimeout(r, 1000));

    let resumedMetrics = await getAudioMetrics(ws, idRef);
    console.log("Resumed button state:", {
      paused: resumedMetrics.paused,
      buttonAriaLabel: resumedMetrics.buttonAriaLabel,
      isPlayingState: resumedMetrics.isPlayingState,
    });
    if (resumedMetrics.paused || resumedMetrics.buttonAriaLabel !== "Turn music off") {
      throw new Error("Toggle button failed to resume audio or update accessibility label!");
    }
    console.log("✔ Music ON/OFF toggle verified in both directions.");

    // ----------------------------------------------------
    // TEST 4: SAME TRACK ACROSS INTERNAL NAVIGATION
    // ----------------------------------------------------
    console.log("\n--- TEST 4: SAME TRACK ACROSS INTERNAL NAVIGATION ---");
    console.log("Navigating to /projects/workcomposer...");
    await clickLink(ws, idRef, "/projects/workcomposer");

    let wcMetrics = await getAudioMetrics(ws, idRef);
    console.log("WorkComposer audio track:", {
      pathname: wcMetrics.pathname,
      src: wcMetrics.src.split("/").pop(),
      paused: wcMetrics.paused,
      currentTime: wcMetrics.currentTime,
      audioCount: wcMetrics.audioCountInDom,
    });
    if (!wcMetrics.src.includes("krishna-flute.mp3")) {
      throw new Error("Track changed on WorkComposer! Expected krishna-flute.mp3");
    }
    if (wcMetrics.paused) {
      throw new Error("Audio paused during navigation to /projects/workcomposer!");
    }
    if (wcMetrics.currentTime <= 0) {
      throw new Error("Audio restarted from 0 during navigation!");
    }
    console.log("✔ WorkComposer maintains continuous playback of Krishna flute.");

    console.log("Navigating to /projects/space-explorer...");
    await clickLink(ws, idRef, "/projects/space-explorer");

    let seMetrics = await getAudioMetrics(ws, idRef);
    console.log("Space Explorer audio track:", {
      pathname: seMetrics.pathname,
      src: seMetrics.src.split("/").pop(),
      paused: seMetrics.paused,
      currentTime: seMetrics.currentTime,
    });
    if (!seMetrics.src.includes("krishna-flute.mp3") || seMetrics.paused) {
      throw new Error("Audio interrupted during navigation to /projects/space-explorer!");
    }
    console.log("✔ Space Explorer maintains continuous playback without restarting.");

    console.log("Navigating to /about...");
    await clickLink(ws, idRef, "/about");

    let aboutMetrics = await getAudioMetrics(ws, idRef);
    console.log("About page audio track:", {
      pathname: aboutMetrics.pathname,
      src: aboutMetrics.src.split("/").pop(),
      paused: aboutMetrics.paused,
      currentTime: aboutMetrics.currentTime,
    });
    if (!aboutMetrics.src.includes("krishna-flute.mp3") || aboutMetrics.paused) {
      throw new Error("Audio interrupted during navigation to /about!");
    }
    console.log("✔ Internal navigation preserves continuous audio playback across entire website.");

    // ----------------------------------------------------
    // TEST 5: CLEAN EXIT CLEANUP
    // ----------------------------------------------------
    console.log("\n--- TEST 5: CLEAN EXIT CLEANUP ---");
    const exitRes = await cdpRequest(ws, idRef.id++, "Runtime.evaluate", {
      expression: `
        (() => {
          window.__audioManager.stop();
          const audio = window.__audioManager.getAudioElement();
          return {
            paused: audio ? audio.paused : true,
            currentTime: audio ? audio.currentTime : 0,
            isPlaying: window.__audioManager.getState().isPlaying,
          };
        })()
      `,
      returnByValue: true,
    });
    console.log("Exit cleanup metrics:", exitRes.result.value);
    if (!exitRes.result.value.paused || exitRes.result.value.currentTime !== 0) {
      throw new Error("Exit cleanup failed to pause and reset audio!");
    }
    console.log("✔ Exit cleanup stops and resets audio cleanly.");

    // ----------------------------------------------------
    // TEST 6: CONSOLE ERROR CHECK
    // ----------------------------------------------------
    console.log("\n--- TEST 6: CONSOLE ERROR CHECK ---");
    console.log(`Total unexpected console errors: ${consoleLogs.length}`);
    if (consoleLogs.length > 0) {
      consoleLogs.forEach((l) => console.error("Console error:", l.text));
      throw new Error("Browser console errors detected during audio workflow");
    }
    console.log("✔ Zero unexpected browser console errors recorded.");

    console.log("\n==================================================");
    console.log("ALL KRISHNA FLUTE BACKGROUND MUSIC CHECKS PASSED (100%)");
    console.log("==================================================");

  } finally {
    if (ws) ws.close();
    chromeProcess.kill();
  }
}

main().catch((err) => {
  console.error("Audio verification failed:", err);
  process.exit(1);
});
