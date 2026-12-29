/* ==========================================================================
   SETAYESH MAISON — Stateless Single-Admin Auth (Pure Web Crypto API)
   HMAC-SHA256 signed HttpOnly cookie, 24h expiry, constant-time compare.
   ========================================================================== */

export const SESSION_COOKIE_NAME = "setayesh_admin_session";
const SESSION_TTL_SEC = 60 * 60 * 24; // 24 hours
const encoder = new TextEncoder();

function toHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function toBase64Url(input: string): string {
  const bytes = encoder.encode(input);
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(b64u: string): string {
  const padded = b64u.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(padded + "=".repeat((4 - (padded.length % 4)) % 4));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

/**
 * Constant-time string comparison to prevent timing side-channel attacks.
 */
export function timingSafeEqual(a: string, b: string): boolean {
  const ab = encoder.encode(a);
  const bb = encoder.encode(b);
  const maxLen = Math.max(ab.length, bb.length);
  let diff = ab.length ^ bb.length;
  for (let i = 0; i < maxLen; i++) {
    diff |= (ab[i] ?? 0) ^ (bb[i] ?? 0);
  }
  return diff === 0;
}

export async function sha256Hex(plain: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(plain));
  return toHex(digest);
}

async function signPayload(payloadB64: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(payloadB64));
  return toHex(sig);
}

export async function createSessionCookie(
  username: string,
  secret: string,
  secure = true
): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SEC;
  const payloadB64 = toBase64Url(JSON.stringify({ sub: username, exp }));
  const sig = await signPayload(payloadB64, secret);
  const token = `${payloadB64}.${sig}`;
  const attrs = [
    `${SESSION_COOKIE_NAME}=${token}`,
    "HttpOnly",
    "SameSite=Strict",
    "Path=/",
    `Max-Age=${SESSION_TTL_SEC}`,
  ];
  if (secure) attrs.push("Secure");
  return attrs.join("; ");
}

export function clearSessionCookie(secure = true): string {
  const attrs = [
    `${SESSION_COOKIE_NAME}=`,
    "HttpOnly",
    "SameSite=Strict",
    "Path=/",
    "Max-Age=0",
  ];
  if (secure) attrs.push("Secure");
  return attrs.join("; ");
}

function getCookie(req: Request, name: string): string | null {
  const header = req.headers.get("cookie");
  if (!header) return null;
  for (const part of header.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === name) return rest.join("=");
  }
  return null;
}

export async function verifySession(
  req: Request,
  secret: string
): Promise<{ authenticated: boolean; username?: string }> {
  const token = getCookie(req, SESSION_COOKIE_NAME);
  if (!token || !secret) return { authenticated: false };

  const dotIdx = token.indexOf(".");
  if (dotIdx <= 0) return { authenticated: false };

  const payloadB64 = token.slice(0, dotIdx);
  const providedSig = token.slice(dotIdx + 1);
  const expectedSig = await signPayload(payloadB64, secret);

  if (!timingSafeEqual(providedSig, expectedSig)) {
    return { authenticated: false };
  }

  try {
    const parsed = JSON.parse(fromBase64Url(payloadB64)) as { sub?: string; exp?: number };
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return { authenticated: false };
    }
    return { authenticated: true, username: parsed.sub };
  } catch {
    return { authenticated: false };
  }
}
