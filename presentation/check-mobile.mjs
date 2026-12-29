import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const PORT = 9236;
const prof = path.resolve("presentation/.edge-mobcheck");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const edge = spawn(
    EDGE,
    [
      "--headless=new",
      `--remote-debugging-port=${PORT}`,
      `--user-data-dir=${prof}`,
      "--no-first-run",
      "--hide-scrollbars",
      "about:blank",
    ],
    { stdio: "ignore" }
  );

  try {
    let targets;
    for (let i = 0; i < 40; i++) {
      try {
        const r = await fetch(`http://127.0.0.1:${PORT}/json/list`);
        if (r.ok) {
          targets = await r.json();
          break;
        }
      } catch {}
      await sleep(200);
    }
    const pageTarget = targets.find((t) => t.type === "page") || targets[0];
    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((r) => (ws.onopen = r));
    let id = 1;
    const pending = new Map();
    ws.onmessage = (e) => {
      const m = JSON.parse(e.data);
      if (m.id && pending.has(m.id)) {
        pending.get(m.id)(m);
        pending.delete(m.id);
      }
    };
    const send = (method, params = {}) =>
      new Promise((r) => {
        const i = id++;
        pending.set(i, r);
        ws.send(JSON.stringify({ id: i, method, params }));
      });

    await send("Page.enable");
    await send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await send("Page.navigate", { url: "http://127.0.0.1:4173/" });
    await sleep(1500);
    await send("Runtime.evaluate", {
      expression: `
        document.getElementById('preloader')?.remove();
        document.body.classList.remove('is-preloading');
        document.querySelectorAll('.reveal-up,.reveal-curtain').forEach(e=>e.classList.add('is-visible'));
        document.querySelector('.location-card').scrollIntoView({behavior:'instant',block:'center'});
      `,
    });
    await sleep(400);
    const m390 = await send("Runtime.evaluate", {
      expression: `JSON.stringify({
        scrollW: document.documentElement.scrollWidth,
        innerW: window.innerWidth,
        bodyScrollW: document.body.scrollWidth,
        overflowers: Array.from(document.querySelectorAll('*')).map(el => {
          const r = el.getBoundingClientRect();
          if (r.width > 391 || r.left < -1 || r.right > 391) {
            return { tag: el.tagName, cls: el.className?.toString().slice(0,50), l: Math.round(r.left), r: Math.round(r.right), w: Math.round(r.width) };
          }
          return null;
        }).filter(Boolean).slice(0, 20)
      })`,
      returnByValue: true,
    });
    console.log("METRICS 390px:", m390.result.result.value);

    const shot = await send("Page.captureScreenshot", {
      format: "png",
      fromSurface: true,
    });
    fs.writeFileSync(
      "presentation/raw/raw-mobile-social-check.png",
      Buffer.from(shot.result.data, "base64")
    );
    ws.close();
  } finally {
    edge.kill("SIGKILL");
    await sleep(200);
    try {
      fs.rmSync(prof, { recursive: true, force: true });
    } catch {}
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
