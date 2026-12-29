# راهنمای استقرار پنل ادمین روی ArvanCloud Edge + Object Storage

پنل ادمین **گالری طلای ستایش (`SETAYESH MAISON`)** در مسیر خصوصی `/admin` کاملاً بدون دیتابیس، بدون وابستگی Node و با **Web Standard APIs** (`Request`, `Response`, `fetch`, `crypto.subtle`) پیاده‌سازی شده است.

---

## ۱. متغیرهای محیطی مورد نیاز (ArvanCloud Edge Environment Variables)

```env
# Single-Admin Stateless Auth
ADMIN_USERNAME=admin
ADMIN_PASSWORD_SHA256=<64-char-hex-sha256-of-password>
ADMIN_SESSION_SECRET=<random-32+-char-signing-secret>

# ArvanCloud Object Storage (S3-Compatible)
S3_ENDPOINT=https://s3.ir-thr-at1.arvanstorage.ir
S3_REGION=ir-thr-at1
S3_BUCKET=setayesh-maison
S3_ACCESS_KEY=<your-arvan-s3-access-key>
S3_SECRET_KEY=<your-arvan-s3-secret-key>
S3_PUBLIC_BASE_URL=https://setayesh-maison.s3.ir-thr-at1.arvanstorage.ir
CONTENT_OBJECT_KEY=data/site-content.json
```

### دستور ساخت `ADMIN_PASSWORD_SHA256` (یک خطی)

```bash
# Node.js (Windows / macOS / Linux)
node -e "console.log(require('crypto').createHash('sha256').update('YOUR_STRONG_PASSWORD').digest('hex'))"

# OpenSSL (Linux / macOS)
printf '%s' 'YOUR_STRONG_PASSWORD' | openssl dgst -sha256
```

---

## ۲. قانون CORS در Bucket آبجکت استوریج آروان

برای اینکه مرورگر ادمین بتواند تصاویر بهینه‌شده (WebP) را **مستقیماً** با Presigned PUT URL روی Object Storage آپلود کند، این JSON را در تنظیمات CORS باکت قرار دهید:

```json
[
  {
    "AllowedOrigins": [
      "https://setayeshmaison.ir",
      "https://www.setayeshmaison.ir",
      "http://127.0.0.1:4173"
    ],
    "AllowedMethods": ["GET", "PUT", "HEAD"],
    "AllowedHeaders": ["*"],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 3600
  }
]
```

---

## ۳. اجرای محلی (Out-of-the-Box Local Mode)

```bash
node dev-server.mjs
```

- **ویترین عمومی:** `http://127.0.0.1:4173/`
- **پنل مدیریت:** `http://127.0.0.1:4173/admin`
- **ورود پیش‌فرض محیط توسعه:** نام کاربری `admin` / رمز عبور `setayesh` (قابل تغییر از طریق متغیرهای محیطی `ADMIN_USERNAME` و `ADMIN_PASSWORD`).

تمام تغییرات در محیط محلی مستقیماً داخل `public/data/site-content.json` و تصاویر داخل `public/uploads/` ذخیره می‌شوند.
