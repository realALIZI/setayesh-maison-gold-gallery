# ArvanCloud Edge Computing Deployment Guide (`SETAYESH MAISON`)

این پروژه کاملاً بدون فریم‌ورک سنگین (`zero-dependency`)، توکنایز‌شده (`src/styles/tokens.css`) و با **جداسازی ۱۰۰٪ محتوا** (`public/data/site-content.json`) برای کمترین مصرف CPU و بیشترین نرخ **Edge Cache Hit** آماده شده است.

## استراتژی کش پیشنهادی در آروان‌کلود

| مسیر | هدر `Cache-Control` | هدف |
| :--- | :--- | :--- |
| `/assets/*` و `/src/styles/*` | `public, max-age=31536000, immutable` | سرو ۱۰۰٪ از لبه CDN بدون درخواست به Origin |
| `/public/data/site-content.json` | `public, max-age=60, stale-while-revalidate=300` | به‌روزرسانی سریع پس از ویرایش در پنل ادمین بدون Build مجدد |
| `/index.html` | `public, max-age=0, must-revalidate` | همواره دریافت آخرین نسخه ارجاعات استاتیک |

## آماده‌سازی برای مرحله دوم (پنل ادمین بدون دیتابیس)

1. اطلاعات ورود تک‌کاربره ادمین (نام کاربری + هش پسورد) در متغیر محیطی `.env` سرور/Worker قرار می‌گیرد.
2. پنل ادمین فقط فایل `public/data/site-content.json` را (مطابق اینترفیس TypeScript در `src/types/content.ts`) می‌خواند و ذخیره می‌کند.
3. پس از ذخیره فایل JSON، می‌توان یک `Purge` روی مسیر `/public/data/site-content.json` در API آروان‌کلود صدا زد تا تغییرات در کمتر از ۱ ثانیه برای همه کاربران زنده شود.
