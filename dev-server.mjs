/* ==========================================================================
   SETAYESH MAISON — Local Dev Server & Edge API Emulator (Zero-Dependency)
   Serves storefront (/), /admin, and local /api/admin/* reading/writing
   public/data/site-content.json and public/uploads/ directly.
   Default local dev credentials (override via env):
     ADMIN_USERNAME=admin   ADMIN_PASSWORD=setayesh
   ========================================================================== */

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const PORT = Number(process.env.PORT || 4173);
const ROOT = path.resolve(".");
const CONTENT_FILE = path.join(ROOT, "public", "data", "site-content.json");
const UPLOAD_DIR = path.join(ROOT, "public", "uploads");
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const ADMIN_USER = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASS_HASH =
  process.env.ADMIN_PASSWORD_SHA256 ||
  crypto.createHash("sha256").update(process.env.ADMIN_PASSWORD || "13851385").digest("hex");
const SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || "local-dev-secret-change-in-production-32chars";
const COOKIE_NAME = "setayesh_admin_session";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

function sendJson(res, data, status = 200, headers = {}) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...headers,
  });
  res.end(JSON.stringify(data));
}

function readBody(req, maxBytes = 5 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on("data", (c) => {
      total += c.length;
      if (total > maxBytes) {
        req.destroy();
        reject(new Error("Payload too large"));
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function sign(payloadB64) {
  return crypto.createHmac("sha256", SESSION_SECRET).update(payloadB64).digest("hex");
}

function safeEqual(a, b) {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return crypto.timingSafeEqual(ab, bb);
}

function makeCookie(username) {
  const exp = Math.floor(Date.now() / 1000) + 86400;
  const payloadB64 = Buffer.from(JSON.stringify({ sub: username, exp })).toString("base64url");
  return `${COOKIE_NAME}=${payloadB64}.${sign(payloadB64)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=86400`;
}

function getSession(req) {
  const raw = req.headers.cookie || "";
  const pair = raw.split(";").map((s) => s.trim()).find((s) => s.startsWith(`${COOKIE_NAME}=`));
  if (!pair) return null;
  const token = pair.slice(COOKIE_NAME.length + 1);
  const idx = token.indexOf(".");
  if (idx <= 0) return null;
  const payloadB64 = token.slice(0, idx);
  const sig = token.slice(idx + 1);
  if (!safeEqual(sig, sign(payloadB64))) return null;
  try {
    const data = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
    if (!data.exp || data.exp < Math.floor(Date.now() / 1000)) return null;
    return data;
  } catch {
    return null;
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://127.0.0.1:${PORT}`);
  const pathname = url.pathname;
  const method = (req.method || "GET").toUpperCase();

  // --- Admin Auth Endpoints ---
  if (pathname === "/api/admin/login" && method === "POST") {
    try {
      const body = JSON.parse((await readBody(req)).toString("utf8"));
      const hash = crypto.createHash("sha256").update(String(body.password || "")).digest("hex");
      if (safeEqual(String(body.username || "").trim(), ADMIN_USER) && safeEqual(hash, ADMIN_PASS_HASH.toLowerCase())) {
        return sendJson(res, { authenticated: true, username: ADMIN_USER }, 200, { "Set-Cookie": makeCookie(ADMIN_USER) });
      }
      return sendJson(res, { error: "نام کاربری یا رمز عبور نادرست است." }, 401);
    } catch {
      return sendJson(res, { error: "درخواست نامعتبر است." }, 400);
    }
  }

  if (pathname === "/api/admin/logout" && method === "POST") {
    return sendJson(res, { ok: true }, 200, { "Set-Cookie": `${COOKIE_NAME}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0` });
  }

  if (pathname === "/api/admin/session" && method === "GET") {
    const s = getSession(req);
    return s ? sendJson(res, { authenticated: true, username: s.sub }) : sendJson(res, { authenticated: false }, 401);
  }

  // --- Protected Admin API ---
  if (pathname.startsWith("/api/admin/")) {
    const s = getSession(req);
    if (!s) return sendJson(res, { error: "نشست شما منقضی شده است." }, 401);

    if (pathname === "/api/admin/content" && method === "GET") {
      const raw = fs.readFileSync(CONTENT_FILE, "utf8");
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
      return res.end(raw);
    }

    if (pathname === "/api/admin/content" && method === "PUT") {
      try {
        const parsed = JSON.parse((await readBody(req)).toString("utf8"));
        if (!parsed.meta || !parsed.collections || !Array.isArray(parsed.collections.items)) {
          return sendJson(res, { error: "ساختار JSON نامعتبر است." }, 400);
        }
        fs.writeFileSync(CONTENT_FILE, JSON.stringify(parsed, null, 2), "utf8");
        return sendJson(res, { ok: true, updatedAt: new Date().toISOString() });
      } catch {
        return sendJson(res, { error: "خطا در ذخیره‌سازی محتوا." }, 400);
      }
    }

    if (pathname === "/api/admin/upload-url" && method === "POST") {
      try {
        const body = JSON.parse((await readBody(req)).toString("utf8"));
        const slug = String(body.fileName || "piece").replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-") || "piece";
        const ext = body.contentType === "image/png" ? "png" : body.contentType === "image/jpeg" ? "jpg" : "webp";
        const fileName = `${Date.now()}-${slug}.${ext}`;
        return sendJson(res, {
          uploadUrl: `/api/admin/local-upload/${encodeURIComponent(fileName)}`,
          publicUrl: `public/uploads/${fileName}`,
          objectKey: `images/pieces/${fileName}`,
        });
      } catch {
        return sendJson(res, { error: "درخواست آپلود نامعتبر است." }, 400);
      }
    }

    if (pathname.startsWith("/api/admin/local-upload/") && method === "PUT") {
      const fileName = path.basename(decodeURIComponent(pathname.replace("/api/admin/local-upload/", "")));
      const buf = await readBody(req, 3 * 1024 * 1024);
      fs.writeFileSync(path.join(UPLOAD_DIR, fileName), buf);
      return sendJson(res, { ok: true, publicUrl: `public/uploads/${fileName}` });
    }

    return sendJson(res, { error: "مسیر یافت نشد." }, 404);
  }

  // --- Static File Serving ---
  let filePath = pathname === "/" ? "/index.html" : pathname === "/admin" ? "/admin/index.html" : pathname === "/admin/" ? "/admin/index.html" : pathname;
  const resolved = path.resolve(ROOT, "." + decodeURIComponent(filePath));
  if (!resolved.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }
  if (!fs.existsSync(resolved) || fs.statSync(resolved).isDirectory()) {
    res.writeHead(404);
    return res.end("Not Found");
  }
  const ext = path.extname(resolved).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
  fs.createReadStream(resolved).pipe(res);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Setayesh Maison local dev server: http://127.0.0.1:${PORT}/`);
  console.log(`Admin Panel (dev login: ${ADMIN_USER} / 13851385): http://127.0.0.1:${PORT}/admin`);
});
