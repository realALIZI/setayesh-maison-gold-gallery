/* ==========================================================================
   SETAYESH MAISON — Pure WebCrypto AWS Signature V4 Helper (Zero-Dependency)
   Compatible with ArvanCloud Object Storage & ArvanCloud Edge Computing
   ========================================================================== */

export interface S3Config {
  endpoint: string;       // e.g. https://s3.ir-thr-at1.arvanstorage.ir
  region: string;         // e.g. ir-thr-at1
  bucket: string;         // e.g. setayesh-maison
  accessKey: string;
  secretKey: string;
  publicBaseUrl: string;  // e.g. https://setayesh-maison.s3.ir-thr-at1.arvanstorage.ir
}

const encoder = new TextEncoder();

function toHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function sha256Hex(data: string | Uint8Array): Promise<string> {
  const bytes = typeof data === "string" ? encoder.encode(data) : data;
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return toHex(hash);
}

async function hmacSha256(key: ArrayBuffer | Uint8Array, message: string): Promise<ArrayBuffer> {
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    key,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  return crypto.subtle.sign("HMAC", cryptoKey, encoder.encode(message));
}

async function getSigningKey(secretKey: string, dateStamp: string, region: string, service = "s3"): Promise<ArrayBuffer> {
  const kDate = await hmacSha256(encoder.encode(`AWS4${secretKey}`), dateStamp);
  const kRegion = await hmacSha256(kDate, region);
  const kService = await hmacSha256(kRegion, service);
  return hmacSha256(kService, "aws4_request");
}

function formatAmzDate(date: Date): { amzDate: string; dateStamp: string } {
  const iso = date.toISOString().replace(/[:-]|\.\d{3}/g, "");
  return { amzDate: iso, dateStamp: iso.slice(0, 8) };
}

function encodeS3Path(key: string): string {
  return key
    .split("/")
    .map((seg) => encodeURIComponent(seg))
    .join("/");
}

/**
 * Generate a short-lived (default 120s) Presigned S3 PUT URL for direct browser uploads.
 */
export async function createPresignedPutUrl(
  cfg: S3Config,
  objectKey: string,
  expiresInSec = 120
): Promise<{ uploadUrl: string; publicUrl: string }> {
  const endpointUrl = new URL(cfg.endpoint);
  const host = endpointUrl.host;
  const canonicalUri = `/${cfg.bucket}/${encodeS3Path(objectKey)}`;
  const now = new Date();
  const { amzDate, dateStamp } = formatAmzDate(now);
  const credentialScope = `${dateStamp}/${cfg.region}/s3/aws4_request`;

  const queryParams = new URLSearchParams([
    ["X-Amz-Algorithm", "AWS4-HMAC-SHA256"],
    ["X-Amz-Credential", `${cfg.accessKey}/${credentialScope}`],
    ["X-Amz-Date", amzDate],
    ["X-Amz-Expires", String(Math.min(Math.max(expiresInSec, 30), 600))],
    ["X-Amz-SignedHeaders", "host"],
  ]);
  queryParams.sort();

  const canonicalQuery = queryParams.toString();
  const canonicalHeaders = `host:${host}\n`;
  const canonicalRequest = [
    "PUT",
    canonicalUri,
    canonicalQuery,
    canonicalHeaders,
    "host",
    "UNSIGNED-PAYLOAD",
  ].join("\n");

  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    await sha256Hex(canonicalRequest),
  ].join("\n");

  const signingKey = await getSigningKey(cfg.secretKey, dateStamp, cfg.region);
  const signature = toHex(await hmacSha256(signingKey, stringToSign));

  const uploadUrl = `${endpointUrl.origin}${canonicalUri}?${canonicalQuery}&X-Amz-Signature=${signature}`;
  const publicBase = cfg.publicBaseUrl.replace(/\/+$/, "");
  const publicUrl = `${publicBase}/${encodeS3Path(objectKey)}`;
  return { uploadUrl, publicUrl };
}

/**
 * Signed server-to-S3 request (GET / PUT JSON objects like site-content.json).
 */
export async function signedS3Fetch(
  cfg: S3Config,
  method: "GET" | "PUT",
  objectKey: string,
  body?: string,
  extraHeaders: Record<string, string> = {}
): Promise<Response> {
  const endpointUrl = new URL(cfg.endpoint);
  const host = endpointUrl.host;
  const canonicalUri = `/${cfg.bucket}/${encodeS3Path(objectKey)}`;
  const now = new Date();
  const { amzDate, dateStamp } = formatAmzDate(now);
  const credentialScope = `${dateStamp}/${cfg.region}/s3/aws4_request`;
  const payloadHash = await sha256Hex(body ?? "");

  const headersToSign: Record<string, string> = {
    host,
    "x-amz-content-sha256": payloadHash,
    "x-amz-date": amzDate,
  };
  const sortedKeys = Object.keys(headersToSign).sort();
  const canonicalHeaders = sortedKeys.map((k) => `${k}:${headersToSign[k]}\n`).join("");
  const signedHeaders = sortedKeys.join(";");

  const canonicalRequest = [
    method,
    canonicalUri,
    "",
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join("\n");

  const stringToSign = [
    "AWS4-HMAC-SHA256",
    amzDate,
    credentialScope,
    await sha256Hex(canonicalRequest),
  ].join("\n");

  const signingKey = await getSigningKey(cfg.secretKey, dateStamp, cfg.region);
  const signature = toHex(await hmacSha256(signingKey, stringToSign));
  const authorization =
    `AWS4-HMAC-SHA256 Credential=${cfg.accessKey}/${credentialScope}, ` +
    `SignedHeaders=${signedHeaders}, Signature=${signature}`;

  return fetch(`${endpointUrl.origin}${canonicalUri}`, {
    method,
    headers: {
      Authorization: authorization,
      "x-amz-content-sha256": payloadHash,
      "x-amz-date": amzDate,
      ...extraHeaders,
    },
    body: method === "PUT" ? body : undefined,
  });
}
