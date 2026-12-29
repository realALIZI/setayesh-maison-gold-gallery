/* ==========================================================================
   SETAYESH MAISON — ArvanCloud Edge Computing Handler (Zero-DB, Web Standards)
   Routes:
     POST /api/admin/login
     POST /api/admin/logout
     GET  /api/admin/session
     GET  /api/admin/content
     PUT  /api/admin/content
     POST /api/admin/upload-url
   ========================================================================== */

import {
  clearSessionCookie,
  createSessionCookie,
  sha256Hex,
  timingSafeEqual,
  verifySession,
} from "./auth";
import { createPresignedPutUrl, S3Config, signedS3Fetch } from "./s3-sigv4";

export interface EdgeEnv {
  ADMIN_USERNAME: string;
  ADMIN_PASSWORD_SHA256: string;
  ADMIN_SESSION_SECRET: string;
  S3_ENDPOINT: string;
  S3_REGION: string;
  S3_BUCKET: string;
  S3_ACCESS_KEY: string;
  S3_SECRET_KEY: string;
  S3_PUBLIC_BASE_URL: string;
  CONTENT_OBJECT_KEY?: string; // defaults to "data/site-content.json"
}

const ALLOWED_TYPES = new Set(["image/webp", "image/jpeg", "image/png"]);
const MAX_UPLOAD_BYTES = 2 * 1024 * 1024; // 2 MB strict limit

function jsonResponse(data: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...headers,
    },
  });
}

function getS3Config(env: EdgeEnv): S3Config {
  return {
    endpoint: env.S3_ENDPOINT,
    region: env.S3_REGION,
    bucket: env.S3_BUCKET,
    accessKey: env.S3_ACCESS_KEY,
    secretKey: env.S3_SECRET_KEY,
    publicBaseUrl: env.S3_PUBLIC_BASE_URL,
  };
}

function slugifyFileName(name: string): string {
  const base = name.replace(/\.[^.]+$/, "").toLowerCase();
  return base.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48) || "piece";
}

function validateSiteContent(payload: unknown): payload is Record<string, unknown> {
  if (!payload || typeof payload !== "object") return false;
  const obj = payload as Record<string, unknown>;
  return Boolean(
    obj.meta &&
      typeof obj.meta === "object" &&
      obj.collections &&
      typeof obj.collections === "object" &&
      Array.isArray((obj.collections as Record<string, unknown>).items) &&
      Array.isArray((obj.collections as Record<string, unknown>).categories) &&
      obj.contact &&
      typeof obj.contact === "object" &&
      obj.footer &&
      typeof obj.footer === "object"
  );
}

export async function handleAdminRequest(request: Request, env: EdgeEnv): Promise<Response> {
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method.toUpperCase();
  const contentKey = env.CONTENT_OBJECT_KEY || "data/site-content.json";

  // 1. POST /api/admin/login
  if (path === "/api/admin/login" && method === "POST") {
    let body: { username?: string; password?: string };
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ error: "درخواست نامعتبر است." }, 400);
    }

    const inputUser = String(body.username || "").trim();
    const inputPass = String(body.password || "");
    const inputPassHash = await sha256Hex(inputPass);

    const userOk = timingSafeEqual(inputUser, env.ADMIN_USERNAME);
    const passOk = timingSafeEqual(inputPassHash, env.ADMIN_PASSWORD_SHA256.toLowerCase());

    if (!userOk || !passOk) {
      return jsonResponse({ error: "نام کاربری یا رمز عبور نادرست است." }, 401);
    }

    const cookie = await createSessionCookie(inputUser, env.ADMIN_SESSION_SECRET, url.protocol === "https:");
    return jsonResponse({ authenticated: true, username: inputUser }, 200, { "Set-Cookie": cookie });
  }

  // 2. POST /api/admin/logout
  if (path === "/api/admin/logout" && method === "POST") {
    const cookie = clearSessionCookie(url.protocol === "https:");
    return jsonResponse({ ok: true }, 200, { "Set-Cookie": cookie });
  }

  // 3. GET /api/admin/session
  if (path === "/api/admin/session" && method === "GET") {
    const session = await verifySession(request, env.ADMIN_SESSION_SECRET);
    if (!session.authenticated) {
      return jsonResponse({ authenticated: false }, 401);
    }
    return jsonResponse(session, 200);
  }

  // --- Protected Endpoints Guard ---
  const session = await verifySession(request, env.ADMIN_SESSION_SECRET);
  if (!session.authenticated) {
    return jsonResponse({ error: "نشست شما منقضی شده است. لطفاً دوباره وارد شوید." }, 401);
  }

  const s3 = getS3Config(env);

  // 4. GET /api/admin/content
  if (path === "/api/admin/content" && method === "GET") {
    const s3Res = await signedS3Fetch(s3, "GET", contentKey);
    if (!s3Res.ok) {
      return jsonResponse({ error: "خطا در دریافت محتوا از فضای ذخیره‌سازی." }, 502);
    }
    const text = await s3Res.text();
    return new Response(text, {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  // 5. PUT /api/admin/content
  if (path === "/api/admin/content" && method === "PUT") {
    let payload: unknown;
    try {
      payload = await request.json();
    } catch {
      return jsonResponse({ error: "ساختار JSON نامعتبر است." }, 400);
    }
    if (!validateSiteContent(payload)) {
      return jsonResponse({ error: "ساختار محتوا با الگوی استاندارد مطابقت ندارد." }, 400);
    }

    const serialized = JSON.stringify(payload, null, 2);
    const putRes = await signedS3Fetch(s3, "PUT", contentKey, serialized, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=60, stale-while-revalidate=300",
    });

    if (!putRes.ok) {
      return jsonResponse({ error: "خطا در ذخیره‌سازی محتوا روی فضای ابری." }, 502);
    }

    return jsonResponse({ ok: true, updatedAt: new Date().toISOString() }, 200);
  }

  // 6. POST /api/admin/upload-url
  if (path === "/api/admin/upload-url" && method === "POST") {
    let body: { fileName?: string; contentType?: string; fileSize?: number };
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ error: "درخواست آپلود نامعتبر است." }, 400);
    }

    const contentType = String(body.contentType || "");
    const fileSize = Number(body.fileSize || 0);
    if (!ALLOWED_TYPES.has(contentType)) {
      return jsonResponse({ error: "فرمت تصویر فقط باید WebP، JPEG یا PNG باشد." }, 400);
    }
    if (fileSize <= 0 || fileSize > MAX_UPLOAD_BYTES) {
      return jsonResponse({ error: "حجم فایل نباید بیشتر از ۲ مگابایت باشد." }, 400);
    }

    const slug = slugifyFileName(String(body.fileName || "piece"));
    const ext = contentType === "image/webp" ? "webp" : contentType === "image/png" ? "png" : "jpg";
    const objectKey = `images/pieces/${Date.now()}-${slug}.${ext}`;

    const { uploadUrl, publicUrl } = await createPresignedPutUrl(s3, objectKey, 120);
    return jsonResponse({ uploadUrl, publicUrl, objectKey }, 200);
  }

  return jsonResponse({ error: "مسیر یافت نشد." }, 404);
}
