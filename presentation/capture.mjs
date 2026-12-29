import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const EDGE_PATH = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const CDP_PORT = 9229;
const URL = "http://127.0.0.1:4173/";
const OUT_DIR = path.resolve("presentation/raw");
fs.mkdirSync(OUT_DIR, { recursive: true });

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForCDP(port, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) return await res.json();
    } catch {}
    await sleep(250);
  }
  throw new Error("Timed out waiting for Edge CDP");
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 1;
    this.pending = new Map();
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve);
      this.ws.addEventListener("error", reject);
    });
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    });
  }

  send(method, params = {}) {
    const id = this.id++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.text || "Evaluation failed");
    }
    return res.result?.value;
  }

  async screenshot(filename) {
    const { data } = await this.send("Page.captureScreenshot", {
      format: "png",
      fromSurface: true,
    });
    const outPath = path.join(OUT_DIR, filename);
    fs.writeFileSync(outPath, Buffer.from(data, "base64"));
    console.log("Captured:", outPath);
  }

  close() {
    this.ws.close();
  }
}

async function main() {
  const userDataDir = path.resolve("presentation/.edge-profile");
  const edge = spawn(
    EDGE_PATH,
    [
      "--headless=new",
      `--remote-debugging-port=${CDP_PORT}`,
      `--user-data-dir=${userDataDir}`,
      "--disable-gpu-sandbox",
      "--no-first-run",
      "--no-default-browser-check",
      "--hide-scrollbars",
      "--window-size=1440,900",
      "about:blank",
    ],
    { stdio: "ignore" }
  );

  try {
    const targets = await waitForCDP(CDP_PORT);
    const pageTarget = targets.find((t) => t.type === "page") || targets[0];
    const client = new CDPClient(pageTarget.webSocketDebuggerUrl);
    await client.ready;

    await client.send("Page.enable");
    await client.send("Runtime.enable");
    await client.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 2,
      mobile: false,
    });

    await client.send("Page.navigate", { url: URL });
    await sleep(1800);

    // Wait for preloader curtain to finish and fonts/images to settle
    await sleep(1600);
    await client.eval(`(async () => {
      document.getElementById('preloader')?.remove();
      document.body.classList.remove('is-preloading');
      document.getElementById('hero')?.classList.add('is-loaded');
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      const imgs = Array.from(document.querySelectorAll('img'));
      imgs.forEach(img => { img.loading = 'eager'; });
      await Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(res => {
        img.addEventListener('load', res, { once: true });
        img.addEventListener('error', res, { once: true });
        setTimeout(res, 4000);
      })));
      document.querySelectorAll('.reveal-up, .reveal-curtain').forEach(el => el.classList.add('is-visible'));
    })()`);
    await sleep(600);

    // 1. Desktop Hero
    await client.screenshot("raw-hero.png");

    // 2. Curation & Manifesto section
    await client.eval(`document.getElementById('curation').scrollIntoView({ behavior: 'instant', block: 'start' });`);
    await sleep(700);
    await client.eval(`document.querySelectorAll('.manifesto-word').forEach(el => el.style.color = 'rgb(245, 242, 235)');`);
    await sleep(300);
    await client.screenshot("raw-craft.png");

    // 3. Collections Gallery (Mode 1)
    await client.eval(`document.getElementById('collections').scrollIntoView({ behavior: 'instant', block: 'start' });`);
    await sleep(700);
    await client.eval(`document.querySelectorAll('.reveal-curtain').forEach(el => el.classList.add('is-visible'));`);
    await sleep(500);
    await client.screenshot("raw-collections.png");

    // 3b. Collections Runway Index (Mode 2)
    await client.eval(`document.querySelector('[data-view="index"]')?.click();`);
    await sleep(500);
    await client.screenshot("raw-index.png");

    // Switch back to gallery for drawer capture
    await client.eval(`document.querySelector('[data-view="gallery"]')?.click();`);
    await sleep(400);
    await client.eval(`document.querySelectorAll('.reveal-curtain').forEach(el => el.classList.add('is-visible'));`);

    // 4. Piece Detail Slide-Over Drawer Open (REF. 014)
    await client.eval(`document.querySelector('.piece-card')?.click();`);
    await sleep(900);
    await client.screenshot("raw-drawer.png");

    // Close drawer
    await client.eval(`document.getElementById('drawerClose')?.click();`);
    await sleep(600);

    // 5. Contact & Footer
    await client.eval(`window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });`);
    await sleep(900);
    await client.screenshot("raw-contact-footer.png");

    // 6. Mobile Hero (390x844 @2x)
    await client.send("Emulation.setDeviceMetricsOverride", {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await client.eval(`window.scrollTo({ top: 0, behavior: 'instant' });`);
    await sleep(900);
    await client.screenshot("raw-mobile.png");

    client.close();
  } finally {
    edge.kill("SIGKILL");
    await sleep(300);
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {}
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
