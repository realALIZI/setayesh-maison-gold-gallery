/* ==========================================================================
   SETAYESH MAISON — Browser-Side Image Optimizer (Zero Dependencies)
   Uses native createImageBitmap + offscreen <canvas>:
     - Resizes proportionally (max 1600px, or 1920px for Hero)
     - Converts to image/webp @ 0.82 (auto-fallback to JPEG if unsupported)
     - Steps quality down to 0.72 automatically if output > 450 KB
   ========================================================================== */

export async function optimizeImageForUpload(file, options = {}) {
  const maxEdge = options.maxEdge || 1600;
  const maxBytes = options.maxBytes || 450 * 1024;
  const initialQuality = options.quality || 0.82;

  const originalSize = file.size;
  const bitmap = await createImageBitmap(file);

  let width = bitmap.width;
  let height = bitmap.height;
  if (Math.max(width, height) > maxEdge) {
    const scale = maxEdge / Math.max(width, height);
    width = Math.round(width * scale);
    height = Math.round(height * scale);
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close?.();

  const encode = (mime, quality) =>
    new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), mime, quality));

  let mimeType = "image/webp";
  let blob = await encode(mimeType, initialQuality);

  // Fallback to JPEG if WebP encoding isn't supported in the browser
  if (!blob || blob.type !== "image/webp") {
    mimeType = "image/jpeg";
    blob = await encode(mimeType, initialQuality);
  }

  // Step down quality once if still over 450 KB
  if (blob && blob.size > maxBytes) {
    const stepped = await encode(mimeType, 0.72);
    if (stepped) blob = stepped;
  }

  const ext = mimeType === "image/webp" ? "webp" : "jpg";
  const safeBase = file.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-") || "piece";
  const optimizedFile = new File([blob], `${safeBase}.${ext}`, { type: mimeType });

  return {
    file: optimizedFile,
    blob,
    mimeType,
    originalSize,
    optimizedSize: blob.size,
    width,
    height,
    previewUrl: URL.createObjectURL(blob),
  };
}

export function formatBytesFa(bytes) {
  const toFa = (s) => String(s).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
  if (bytes < 1024) return `${toFa(bytes)} بایت`;
  if (bytes < 1024 * 1024) return `${toFa(Math.round(bytes / 1024))} کیلوبایت`;
  return `${toFa((bytes / (1024 * 1024)).toFixed(1))} مگابایت`;
}
