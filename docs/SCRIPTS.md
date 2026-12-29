# مستندات فنی اسکریپت‌ها (Scripts Reference)

تمام اسکریپت‌های این پروژه بدون وابستگی خارجی (`zero-dependency`) نوشته شده‌اند و با استانداردهای مدرن ES Modules / Vanilla JS اجرا می‌شوند.

---

## ۱. `app.js` — موتور تعاملی ویترین و کانسیرژ

فایل اصلی منطق فرانت‌اند که پس از رویداد `DOMContentLoaded` اجرا می‌شود.

### بخش‌های کلیدی
| بخش / تابع | وظیفه |
| :--- | :--- |
| `BRAND_CONFIG` | تنها نقطه تنظیم اطلاعات برند: نام فارسی/لاتین، آدرس، ساعت بازدید، تلفن، شماره واتساپ (`989xxxxxxxxx`)، لینک و هندل اینستاگرام و روبیکا، و لینک نقشه. |
| `CATEGORY_LABELS` | نگاشت کلید دسته‌بندی به برچسب فارسی (`all`, `ring`, `necklace`, `bracelet`, `earrings`, `set`). |
| `PIECES` | آرایه ۸ اثر نمونه شامل `id`, `ref`, `category`, `title`, `karat`, `weight`, `finish`, `stone`, `note`, `image`, `layout`. |
| `buildWhatsAppUrl(message)` | ساخت لینک `https://wa.me/<number>?text=<encoded>` با متن فارسی کدگذاری‌شده. |
| `hydrateBrandDetails()` | تزریق خودکار مقادیر `BRAND_CONFIG` به تمام عناصر دارای `data-brand` و `data-brand-href` و پرکردن لینک واتساپ عمومی. |
| `initHeader()` | کنترل تغییر حالت هدر به شیشه‌ای/فراستد پس از `scrollY > 48` و هایلایت لینک فعال بخش‌ها با `IntersectionObserver`. |
| `initMobileMenu()` | باز/بستن اورلی تمام‌صفحه موبایل، قفل اسکرول بدنه و بستن با کلید `Escape`. |
| `createPieceCard(piece)` | ساخت کارت اثر با دسترسی‌پذیری کیبورد (`tabindex="0"`, `Enter`/`Space`) و افکت Hover. |
| `updateFilterIndicator(activeTab)` | محاسبه عرض و موقعیت افقی `translateX` برای زیرخط لغزان `1px` طلایی زیر تب فعال در حالت RTL. |
| `renderGallery(category)` | فیلتر آثار و نمایش انیمیشن ورود آبشاری (`index * 55ms`). |
| `openPieceDrawer(piece)` / `closePieceDrawer()` | باز و بستن کشوی RTL جزئیات اثر، پرکردن متادیتا، ساخت پیام پیش‌فرض واتساپ حاوی **نام دقیق اثر و کد `REF`**، و بازگرداندن فوکوس به کارت قبلی. |
| `initDrawer()` | فعال‌سازی دکمه بستن، کلیک روی backdrop، کلید `Escape` و قابلیت بزرگ‌نمایی (`is-zoomed`) تصویر اثر. |
| `initScrollReveals()` | فعال‌سازی انیمیشن‌های `.reveal-up` و `.reveal-media` هنگام ورود به viewport با `IntersectionObserver`. |

### نحوه بررسی نحو (Syntax Check)
```bash
node --check app.js
```

---

## ۲. `presentation/capture.mjs` — اسکریپت کپچر زنده (CDP + Headless Edge)

اسکریپتی مستقل برای گرفتن ۶ اسکرین‌شات باکیفیت **Retina (`deviceScaleFactor: 2`)** از وب‌سایت زنده روی `http://127.0.0.1:4173/`.

### پیش‌نیازها
- **Node.js v22+** (برای استفاده از `WebSocket` و `fetch` بومی)
- **Microsoft Edge** در مسیر پیش‌فرض ویندوز:  
  `C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe`
- سرور محلی فعال روی `http://127.0.0.1:4173`

### نحوه کارکرد
1. Edge را در حالت `--headless=new` با پورت دیباگ `9229` و پروفایل موقت `presentation/.edge-profile` اجرا می‌کند.
2. منتظر آماده شدن endpoint دیباگ CDP (`/json/list`) می‌ماند.
3. ابعاد صفحه را روی `1440×900` با `deviceScaleFactor: 2` تنظیم می‌کند.
4. منتظر بارگذاری فونت‌ها (`document.fonts.ready`) و تمام تصاویر (`img.loading = 'eager'`) می‌ماند و کلاس `.is-visible` را روی تمام عناصر `.reveal-up` و `.reveal-media` فعال می‌کند.
5. تصاویر زیر را در `presentation/raw/` ذخیره می‌کند:
   - `raw-hero.png` — بالای صفحه (هیرو و هدر متقارن)
   - `raw-craft.png` — بخش هنر ساخت (`#craft`)
   - `raw-collections.png` — بخش کالکشن‌ها (`#collections`)
   - `raw-drawer.png` — کلیک خودکار روی اولین کارت و ثبت کشوی `REF. 014`
   - `raw-contact-footer.png` — اسکرول به پایین صفحه (تماس، اینستاگرام، روبیکا و فوتر راشاتک)
   - `raw-mobile.png` — تغییر viewport به `390×844 @2x` برای ثبت نمای موبایل
6. در بلوک `finally` پروسه Edge را بسته و پروفایل موقت را پاک می‌کند.

### اجرا
```bash
# ترمینال اول:
python -m http.server 4173 --bind 127.0.0.1

# ترمینال دوم:
node presentation/capture.mjs
```

---

## ۳. `presentation/render-shots.mjs` — تولید شات‌های پرسپکتیو سه‌بعدی

این اسکریپت ۴ فایل HTML موقت با صحنه‌های استودیویی `1920×1200` می‌سازد، تصاویر خام `presentation/raw/` را با تبدیل‌های سه‌بعدی CSS (`perspective`, `rotateX`, `rotateY`, `rotateZ`) داخل قاب‌های شیشه‌ای/فلزی Obsidian & Champagne قرار می‌دهد و خروجی نهایی PNG را در `presentation/shots/` ذخیره می‌کند.

### چرا این روش به‌جای AI Image Generation؟
- **دقت ۱۰۰٪ تایپوگرافی فارسی:** تمام متون فارسی، کدهای `REF` و امضای «راشاتک» پیکسل‌به‌پیکسل از خروجی واقعی سایت می‌آیند.
- **قابلیت تکرارپذیری:** پس از هر تغییر UI، کافی است دو دستور `capture.mjs` و `render-shots.mjs` را اجرا کنید تا پکیج جدید آماده شود.

### خروجی‌ها
| فایل | زاویه / ترکیب |
| :--- | :--- |
| `01-hero-perspective.png` | قاب دسکتاپ شناور با زاویه `rotateY(-14deg) rotateX(8deg)` |
| `02-desktop-mobile-duo.png` | ترکیب دودستگاهی دسکتاپ (کالکشن‌ها) + گوشی موبایل (هیرو و نوار کانسیرژ) |
| `03-isometric-cascade.png` | چینش آبشاری ایزومتریک ۳لایه (`rotateX(48deg) rotateZ(-32deg)`) |
| `04-drawer-contact-editorial.png` | نمای دوتایی بدون هم‌پوشانی کشوی `REF. 014` و بخش تماس + فوتر راشاتک |

### اجرا
```bash
node presentation/render-shots.mjs
```

> فایل‌های HTML موقت هر شات پس از ثبت اسکرین‌شات به‌صورت خودکار حذف می‌شوند و پروفایل موقت `presentation/.edge-shots` پاک‌سازی می‌شود.
