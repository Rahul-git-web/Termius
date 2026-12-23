/**
 * Diagnostic script connecting to Chrome via CDP to check for horizontal overflow.
 */

async function main() {
  const versionRes = await fetch("http://localhost:9222/json");
  const tabs = await versionRes.json();
  const pageTab = tabs.find((t) => t.type === "page" && t.url.includes("localhost:3000"));

  if (!pageTab) {
    console.error("No tab found matching http://localhost:3000");
    console.log(tabs);
    process.exit(1);
  }

  const ws = new WebSocket(pageTab.webSocketDebuggerUrl);

  ws.onopen = () => {
    ws.send(
      JSON.stringify({
        id: 1,
        method: "Runtime.evaluate",
        params: {
          expression: `
          (() => {
            const docWidth = document.documentElement.scrollWidth;
            const winWidth = window.innerWidth;
            const overflowing = [];

            const all = document.querySelectorAll('*');
            for (const el of all) {
              const rect = el.getBoundingClientRect();
              if (rect.right > winWidth + 1) {
                overflowing.push({
                  tag: el.tagName,
                  className: el.className,
                  right: rect.right,
                  width: rect.width,
                  text: el.innerText ? el.innerText.slice(0, 30) : ''
                });
              }
            }

            return {
              docWidth,
              winWidth,
              isOverflowing: docWidth > winWidth,
              overflowingCount: overflowing.length,
              sampleOverflowing: overflowing.slice(0, 5)
            };
          })()
          `,
          returnByValue: true,
        },
      })
    );
  };

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id === 1) {
      console.log("Evaluation Result:", JSON.stringify(msg.result.result.value, null, 2));
      ws.close();
      process.exit(0);
    }
  };
}

main().catch(console.error);
