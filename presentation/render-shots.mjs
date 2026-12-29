import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const EDGE_PATH = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const CDP_PORT = 9231;
const RAW_DIR = path.resolve("presentation/raw");
const OUT_DIR = path.resolve("presentation/shots");
fs.mkdirSync(OUT_DIR, { recursive: true });

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function toFileUrl(p) {
  return "file:///" + p.replace(/\\/g, "/");
}

const baseCss = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Vazirmatn:wght@300;400;500&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1920px;
    height: 1200px;
    overflow: hidden;
    background: #050507;
    color: #F5F2EB;
    font-family: 'Vazirmatn', sans-serif;
  }
  .stage {
    position: relative;
    width: 1920px;
    height: 1200px;
    overflow: hidden;
    background:
      radial-gradient(ellipse 70% 55% at 50% 42%, rgba(201, 169, 110, 0.11) 0%, rgba(16, 15, 18, 0.45) 45%, #050507 82%),
      linear-gradient(160deg, #0b0b0e 0%, #050507 58%, #09080a 100%);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .studio-grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(201, 169, 110, 0.03) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(201, 169, 110, 0.03) 1px, transparent 1px);
    background-size: 96px 96px;
    mask-image: radial-gradient(ellipse 72% 72% at 50% 50%, black 20%, transparent 90%);
    pointer-events: none;
  }
  .frame-meta {
    position: absolute;
    inset-inline: 72px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    z-index: 30;
    pointer-events: none;
  }
  .frame-meta--top { top: 48px; }
  .frame-meta--bottom { bottom: 44px; }
  .meta-latin {
    font-family: 'Cormorant Garamond', serif;
    font-size: 16px;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: rgba(201, 169, 110, 0.78);
  }
  .meta-fa {
    font-size: 14px;
    font-weight: 300;
    color: rgba(245, 242, 235, 0.56);
    direction: rtl;
  }
  .browser-frame {
    position: relative;
    background: #0c0c0f;
    border: 1px solid rgba(201, 169, 110, 0.26);
    border-radius: 6px;
    overflow: hidden;
    box-shadow:
      0 55px 120px rgba(0, 0, 0, 0.85),
      0 20px 45px rgba(0, 0, 0, 0.65),
      0 0 0 1px rgba(245, 242, 235, 0.04) inset,
      0 -1px 0 rgba(201, 169, 110, 0.25) inset;
  }
  .browser-bar {
    height: 28px;
    background: linear-gradient(180deg, #16161b 0%, #101014 100%);
    border-bottom: 1px solid rgba(201, 169, 110, 0.14);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 14px;
  }
  .browser-dots { display: flex; gap: 6px; }
  .browser-dots span {
    width: 7px; height: 7px; border-radius: 50%;
    background: rgba(245, 242, 235, 0.16);
  }
  .browser-dots span:first-child { background: rgba(201, 169, 110, 0.55); }
  .browser-url {
    font-family: 'Cormorant Garamond', serif;
    font-size: 11px;
    letter-spacing: 0.2em;
    color: rgba(154, 149, 140, 0.72);
    text-transform: uppercase;
  }
  .browser-frame img {
    display: block;
    width: 100%;
    height: auto;
  }
  .phone-frame {
    position: relative;
    width: 310px;
    padding: 10px;
    background: linear-gradient(145deg, #23211e 0%, #0e0e11 45%, #1c1915 100%);
    border-radius: 38px;
    border: 1px solid rgba(201, 169, 110, 0.42);
    box-shadow:
      0 50px 100px rgba(0, 0, 0, 0.9),
      0 18px 36px rgba(0, 0, 0, 0.7),
      inset 0 0 0 1px rgba(245, 242, 235, 0.08);
  }
  .phone-screen {
    border-radius: 29px;
    overflow: hidden;
    background: #08080a;
    border: 1px solid rgba(0, 0, 0, 0.6);
  }
  .phone-screen img {
    display: block;
    width: 100%;
    height: auto;
  }
  .floor-glow {
    position: absolute;
    width: 1100px;
    height: 220px;
    bottom: 80px;
    left: 50%;
    transform: translateX(-50%);
    background: radial-gradient(ellipse at center, rgba(201, 169, 110, 0.14) 0%, transparent 72%);
    filter: blur(28px);
    pointer-events: none;
  }
`;

const shots = [
  {
    name: "01-hero-perspective.png",
    html: `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${baseCss}
      .scene { perspective: 2200px; }
      .hero-card {
        width: 1280px;
        transform: rotateY(-14deg) rotateX(8deg) rotateZ(0.8deg) translateY(8px);
        transform-style: preserve-3d;
      }
      .hero-reflection {
        position: absolute;
        inset: 0;
        background: linear-gradient(118deg, rgba(255,255,255,0.06) 0%, transparent 32%, transparent 68%, rgba(201,169,110,0.04) 100%);
        pointer-events: none;
      }
    </style></head><body><div class="stage">
      <div class="studio-grid"></div>
      <div class="floor-glow"></div>
      <div class="frame-meta frame-meta--top">
        <span class="meta-latin">SETAYESH MAISON — NO. 01</span>
        <span class="meta-fa">نمایش پرسپکتیو صفحه اصلی • تم Obsidian & Champagne</span>
      </div>
      <div class="scene">
        <div class="browser-frame hero-card">
          <div class="browser-bar">
            <div class="browser-dots"><span></span><span></span><span></span></div>
            <div class="browser-url">setayeshmaison.ir</div>
            <div style="width:36px"></div>
          </div>
          <img src="${toFileUrl(path.join(RAW_DIR, "raw-hero.png"))}" />
          <div class="hero-reflection"></div>
        </div>
      </div>
      <div class="frame-meta frame-meta--bottom">
        <span class="meta-fa">هدر متقارن دوتایی بدون فرم رزرو • RTL</span>
        <span class="meta-latin">CLIENT PRESENTATION</span>
      </div>
    </div></body></html>`,
  },
  {
    name: "02-desktop-mobile-duo.png",
    html: `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${baseCss}
      .duo {
        position: relative;
        width: 1580px;
        height: 820px;
        perspective: 2200px;
      }
      .desktop-wrap {
        position: absolute;
        right: 30px;
        top: 52px;
        width: 1180px;
        transform: rotateY(-16deg) rotateX(6deg) rotateZ(0.5deg);
      }
      .mobile-wrap {
        position: absolute;
        left: 90px;
        bottom: 18px;
        transform: rotateY(14deg) rotateX(4deg) rotateZ(-2.5deg);
        z-index: 10;
      }
    </style></head><body><div class="stage">
      <div class="studio-grid"></div>
      <div class="floor-glow" style="left:45%;"></div>
      <div class="frame-meta frame-meta--top">
        <span class="meta-latin">SETAYESH MAISON — NO. 02</span>
        <span class="meta-fa">نمای ریسپانسیو دسکتاپ و موبایل (Dual-Device Showcase)</span>
      </div>
      <div class="duo">
        <div class="browser-frame desktop-wrap">
          <div class="browser-bar">
            <div class="browser-dots"><span></span><span></span><span></span></div>
            <div class="browser-url">setayeshmaison.ir / collections</div>
            <div style="width:36px"></div>
          </div>
          <img src="${toFileUrl(path.join(RAW_DIR, "raw-collections.png"))}" />
        </div>
        <div class="phone-frame mobile-wrap">
          <div class="phone-screen">
            <img src="${toFileUrl(path.join(RAW_DIR, "raw-mobile.png"))}" />
          </div>
        </div>
      </div>
      <div class="frame-meta frame-meta--bottom">
        <span class="meta-fa">ویترین آثار با فیلتر زیرخطی طلایی + نوار تماس ثابت موبایل</span>
        <span class="meta-latin">DESKTOP & MOBILE</span>
      </div>
    </div></body></html>`,
  },
  {
    name: "03-isometric-cascade.png",
    html: `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${baseCss}
      .iso-stage {
        position: relative;
        width: 1700px;
        height: 920px;
        perspective: 2600px;
      }
      .tile {
        position: absolute;
        width: 820px;
        transform: rotateX(48deg) rotateZ(-32deg);
        border-color: rgba(201, 169, 110, 0.3);
        box-shadow:
          -28px 36px 85px rgba(0, 0, 0, 0.9),
          -8px 10px 26px rgba(0, 0, 0, 0.72),
          0 0 0 1px rgba(201, 169, 110, 0.16) inset;
      }
      .tile-1 { top: -20px; right: 90px; z-index: 3; }
      .tile-2 { top: 210px; left: 420px; z-index: 2; }
      .tile-3 { top: 430px; left: 60px; z-index: 1; }
    </style></head><body><div class="stage">
      <div class="studio-grid"></div>
      <div class="frame-meta frame-meta--top">
        <span class="meta-latin">SETAYESH MAISON — NO. 03</span>
        <span class="meta-fa">نمای ایزومتریک لایه‌بندی صفحات (Isometric Case Study View)</span>
      </div>
      <div class="iso-stage">
        <div class="browser-frame tile tile-3">
          <div class="browser-bar">
            <div class="browser-dots"><span></span><span></span><span></span></div>
            <div class="browser-url">collections</div>
            <div style="width:24px"></div>
          </div>
          <img src="${toFileUrl(path.join(RAW_DIR, "raw-collections.png"))}" />
        </div>
        <div class="browser-frame tile tile-2">
          <div class="browser-bar">
            <div class="browser-dots"><span></span><span></span><span></span></div>
            <div class="browser-url">craftsmanship</div>
            <div style="width:24px"></div>
          </div>
          <img src="${toFileUrl(path.join(RAW_DIR, "raw-craft.png"))}" />
        </div>
        <div class="browser-frame tile tile-1">
          <div class="browser-bar">
            <div class="browser-dots"><span></span><span></span><span></span></div>
            <div class="browser-url">setayeshmaison.ir</div>
            <div style="width:24px"></div>
          </div>
          <img src="${toFileUrl(path.join(RAW_DIR, "raw-hero.png"))}" />
        </div>
      </div>
      <div class="frame-meta frame-meta--bottom">
        <span class="meta-fa">روایت یکپارچه از هیرو تا هنر ساخت و ویترین آثار</span>
        <span class="meta-latin">ISOMETRIC FLOW</span>
      </div>
    </div></body></html>`,
  },
  {
    name: "04-drawer-contact-editorial.png",
    html: `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${baseCss}
      .split-3d {
        position: relative;
        width: 1760px;
        height: 820px;
        perspective: 2200px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 24px;
        gap: 36px;
      }
      .card-left {
        width: 820px;
        transform: rotateY(12deg) rotateX(5deg) rotateZ(-0.4deg);
        flex-shrink: 0;
      }
      .card-right {
        width: 820px;
        transform: rotateY(-12deg) rotateX(5deg) rotateZ(0.4deg);
        flex-shrink: 0;
      }
    </style></head><body><div class="stage">
      <div class="studio-grid"></div>
      <div class="floor-glow"></div>
      <div class="frame-meta frame-meta--top">
        <span class="meta-latin">SETAYESH MAISON — NO. 04</span>
        <span class="meta-fa">کشوی جزئیات اثر (REF. 014) + تماس، اینستاگرام، روبیکا و فوتر راشاتک</span>
      </div>
      <div class="split-3d">
        <div class="browser-frame card-left">
          <div class="browser-bar">
            <div class="browser-dots"><span></span><span></span><span></span></div>
            <div class="browser-url">piece detail drawer — ref. 014</div>
            <div style="width:28px"></div>
          </div>
          <img src="${toFileUrl(path.join(RAW_DIR, "raw-drawer.png"))}" />
        </div>
        <div class="browser-frame card-right">
          <div class="browser-bar">
            <div class="browser-dots"><span></span><span></span><span></span></div>
            <div class="browser-url">contact & footer — setayesh maison</div>
            <div style="width:28px"></div>
          </div>
          <img src="${toFileUrl(path.join(RAW_DIR, "raw-contact-footer.png"))}" />
        </div>
      </div>
      <div class="frame-meta frame-meta--bottom">
        <span class="meta-fa">استعلام مستقیم واتساپ • آیکون‌های مونوکروم اینستاگرام و روبیکا • کریدیت راشاتک</span>
        <span class="meta-latin">CONCIERGE & SOCIAL</span>
      </div>
    </div></body></html>`,
  },
];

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
  async screenshot(filename) {
    const { data } = await this.send("Page.captureScreenshot", {
      format: "png",
      fromSurface: true,
    });
    const outPath = path.join(OUT_DIR, filename);
    fs.writeFileSync(outPath, Buffer.from(data, "base64"));
    console.log("Rendered:", outPath);
  }
  close() {
    this.ws.close();
  }
}

async function main() {
  const userDataDir = path.resolve("presentation/.edge-shots");
  const edge = spawn(
    EDGE_PATH,
    [
      "--headless=new",
      `--remote-debugging-port=${CDP_PORT}`,
      `--user-data-dir=${userDataDir}`,
      "--allow-file-access-from-files",
      "--disable-gpu-sandbox",
      "--no-first-run",
      "--no-default-browser-check",
      "--hide-scrollbars",
      "--window-size=1920,1200",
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
      width: 1920,
      height: 1200,
      deviceScaleFactor: 1,
      mobile: false,
    });

    for (const shot of shots) {
      const htmlPath = path.join(OUT_DIR, shot.name.replace(".png", ".html"));
      fs.writeFileSync(htmlPath, shot.html, "utf8");
      await client.send("Page.navigate", { url: toFileUrl(htmlPath) });
      await sleep(1400);
      await client.send("Runtime.evaluate", {
        expression: `(async () => {
          if (document.fonts && document.fonts.ready) await document.fonts.ready;
          const imgs = Array.from(document.querySelectorAll('img'));
          await Promise.all(imgs.map(i => i.complete ? Promise.resolve() : new Promise(r => { i.onload = r; i.onerror = r; })));
        })()`,
        awaitPromise: true,
      });
      await sleep(300);
      await client.screenshot(shot.name);
      fs.unlinkSync(htmlPath);
    }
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
