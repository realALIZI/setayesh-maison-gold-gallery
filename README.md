# گالری طلای ستایش | SETAYESH MAISON

> وب‌سایت ویترینی و کانسیرژ دیجیتال (Digital Maison & Private Showcase) برای گالری طلای ۱۸ عیار — مهندسی‌شده بر پایه هویت بصری **Obsidian Vault & Brushed Champagne (Quiet Luxury)**.

این پروژه به‌طور عمدی یک **فروشگاه آنلاین نیست**؛ هیچ سبد خرید، برچسب تخفیف، فرم رزرو شلوغ یا قیمت‌گذاری لحظه‌ای در آن وجود ندارد. هدف ۱۰۰٪ صفحه، حفظ پرستیژ برند و هدایت آرام مخاطب به سمت **استعلام و مشاوره مستقیم (واتساپ / تماس تلفنی / اینستاگرام / روبیکا)** است.

---

## پیش‌نمایش پرسپکتیو (Client Presentation Shots)

| نمای صفحه اصلی | دسکتاپ و موبایل |
| :---: | :---: |
| ![نمای پرسپکتیو صفحه اصلی](presentation/shots/01-hero-perspective.png) | ![نمای دسکتاپ و موبایل](presentation/shots/02-desktop-mobile-duo.png) |

| نمای ایزومتریک صفحات | کشوی جزئیات اثر، تماس و فوتر راشاتک |
| :---: | :---: |
| ![نمای ایزومتریک](presentation/shots/03-isometric-cascade.png) | ![کشوی جزئیات اثر و بخش تماس](presentation/shots/04-drawer-contact-editorial.png) |

---

## ویژگی‌های کلیدی

- **کاملاً راست‌به‌چپ (`dir="rtl"`, `lang="fa"`)** با تایپوگرافی `Vazirmatn` برای متون فارسی و `Cormorant Garamond` برای کدهای مرجع و مُهرهای لاتین (`REF. 014`, `18K / 750`).
- **هدر متقارن دوتایی (Symmetrical Split Header):** ۲ لینک راست (`کالکشن‌ها`، `هنر ساخت`) • لوگوتایپ مرکزی (`گالری طلای ستایش / SETAYESH MAISON`) • ۲ لینک چپ (`تجربه گالری`، `تماس و بازدید`).
- **ویترین فیلترپذیر آثار با زیرخط لغزان طلایی `1px`:** دسته‌بندی‌های `همه آثار`، `انگشتر`، `گردنبند`، `دستبند`، `گوشواره` و `سرویس‌های خاص`.
- **کشوی جزئیات اثر (RTL Slide-Over Drawer):** همراه با بزرگ‌نمایی تصویر، مشخصات فنی (عیار، وزن تقریبی، پرداخت، سنگ)، یادداشت طراحی و دکمه **استعلام و مشاوره در واتساپ** با پیام پیش‌فرض شامل نام دقیق اثر و کد مرجع (`REF`).
- **کانال‌های ارتباطی مونوکروم:** بدون فرم «درخواست هماهنگی» یا دکمه رزرو؛ دارای آیکون‌های خطی هم‌وزن (`stroke-width: 1.35`) برای **اینستاگرام** و **روبیکا** مطابق پالت آبسیدین و شامپاینی (در بخش تماس، کشوی اثر، منوی موبایل و فوتر).
- **نوار دسترسی سریع ثابت در موبایل:** `واتساپ` | `تماس مستقیم` | `مسیریابی` با افکت frosted glass.
- **اسکریپت‌های خودکار کپچر و رندر سه‌بعدی (Zero-Dependency):** با استفاده از Node.js 24 native WebSocket + Chrome DevTools Protocol و Microsoft Edge headless برای تولید خروجی‌های `1920×1200` آماده ارائه به کارفرما.

---

## سیستم طراحی (Design Tokens)

| توکن | مقدار | کاربرد |
| :--- | :--- | :--- |
| `--bg-canvas` | `#08080A` | بوم اصلی مشکی آبسیدین مات |
| `--bg-surface` | `#111114` | سطوح برجسته، کشو و کارت‌ها |
| `--bg-surface-hover` | `#17171C` | وضعیت Hover ملایم |
| `--text-primary` | `#F5F2EB` | متن اصلی (Warm Ivory) |
| `--text-secondary` | `#9A958C` | توضیحات و متادیتا |
| `--text-muted` | `#635F58` | کپشن‌ها و کد مرجع |
| `--accent-gold` | `#C9A96E` | طلایی شامپاینی کم‌اشباع (خطوط `1px`، برچسب‌ها و Hover) |
| `--accent-gold-deep` | `#9E7F47` | برنز صیقلی (Hover دکمه‌ها) |
| `--border-hairline` | `rgba(201, 169, 110, 0.16)` | جداکننده معماری ۱ پیکسلی |
| `--border-subtle` | `rgba(245, 242, 235, 0.08)` | خطوط کم‌کنتراست داخلی |

> **نسخه روشن (Warm Alabaster):** در [styles.css](styles.css) بلوک آماده `html[data-theme="alabaster"]` به‌صورت کامنت‌شده قرار دارد و با افزودن `data-theme="alabaster"` روی تگ `<html>` قابل فعال‌سازی است.

---

## ساختار پروژه

```text
goldGallery/
├── index.html                        # ویترین عمومی RTL (۰ کیلوبایت کد ادمین)
├── styles.css                        # استایل‌ها و ریسپانسیو متصل به tokens.css
├── app.js                            # هیدریشن JSON، فیلتر دوحالته، کشو و واتساپ
├── dev-server.mjs                    # سرور محلی بدون وابستگی (ویترین + /admin + API)
├── src/
│   ├── styles/tokens.css             # منبع واحد دیزاین سیستم (رنگ، فونت، حرکت، z-index)
│   ├── types/content.ts              # اینترفیس‌های TypeScript برای site-content.json
│   └── admin/utils/imageOptimizer.js # بهینه‌ساز WebP سمت مرورگر (createImageBitmap)
├── public/
│   ├── _headers                      # هدرهای Cache-Control آماده آروان‌کلود Edge
│   └── data/site-content.json        # منبع واحد محتوای قابل ویرایش سایت
├── admin/                            # پنل مدیریت خصوصی موبایل‌محور (/admin)
│   ├── index.html
│   ├── admin.css
│   └── admin.js
├── edge/                             # هندلرهای خالص Web Standard برای ArvanCloud Edge
│   ├── auth.ts                       # احراز هویت تک‌کاربره HMAC-SHA256
│   ├── s3-sigv4.ts                   # امضاگر WebCrypto AWS SigV4 برای S3 آروان
│   └── worker.ts                     # API کامل /api/admin/*
├── assets/                           # تصاویر استودیویی تاریک آثار طلا
├── presentation/                     # اسکریپت‌های CDP و شات‌های پرسپکتیو 1920x1200
├── docs/
│   ├── PROJECT_STATE.md              # سامری استیت کامل + فازهای ۰ تا ۸
│   ├── SCRIPTS.md                    # مستندات فنی اسکریپت‌ها
│   └── README-EDGE.md                # راهنمای کش و استقرار Edge
├── README-ADMIN-EDGE.md              # راهنمای متغیرهای محیطی و CORS باکت آروان
└── README.md
```

---

## اجرای سریع (Local Preview)

هیچ پکیج `npm` یا ابزار بیلد خارجی نیاز نیست:

```bash
# 1. اجرای سرور محلی
python -m http.server 4173 --bind 127.0.0.1

# 2. باز کردن در مرورگر
# http://127.0.0.1:4173
```

### بازتولید اسکرین‌شات‌ها و شات‌های پرسپکتیو

```bash
# پیش‌نیاز: Node.js 22+ و Microsoft Edge روی ویندوز، همراه با اجرای سرور روی پورت 4173
node presentation/capture.mjs
node presentation/render-shots.mjs
```

برای جزئیات کامل نحوهٔ عملکرد اسکریپت‌ها، به [docs/SCRIPTS.md](docs/SCRIPTS.md) و برای گزارش کامل وضعیت و فازهای پروژه به [docs/PROJECT_STATE.md](docs/PROJECT_STATE.md) مراجعه کنید.

---

## شخصی‌سازی اطلاعات برند

تمام اطلاعات برند در ابتدای فایل [app.js](app.js) داخل شیء `BRAND_CONFIG` متمرکز شده است:

```js
const BRAND_CONFIG = {
  nameFa: "گالری طلای ستایش",
  nameEn: "SETAYESH MAISON",
  address: "تهران، خیابان فرشته، پلاک ۲۸، طبقه دوم",
  hours: "همه‌روزه از ۱۱ تا ۲۱ با هماهنگی قبلی",
  phoneHref: "tel:+982122000000",
  phoneDisplay: "۰۲۱ — ۲۲۰۰ ۰۰۰۰",
  whatsappNumber: "989120000000",
  instagramHandle: "@setayesh.maison",
  instagramHref: "https://instagram.com/setayesh.maison",
  rubikaHandle: "@setayesh_maison",
  rubikaHref: "https://rubika.ir/setayesh_maison",
  mapHref: "https://maps.google.com/?q=35.7889,51.4254",
};
```

---

## اعتبار و حقوق

© ۱۴۰۵ گالری طلای ستایش — تمامی حقوق محفوظ است.  
طراحی و توسعه توسط **راشاتک**.
