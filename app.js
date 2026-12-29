/* ==========================================================================
   SETAYESH MAISON — Interactive Showcase & Concierge Engine
   Edit BRAND_CONFIG below to customize all brand details in one place.
   ========================================================================== */

const BRAND_CONFIG = {
  nameFa: "گالری طلای ستایش",
  nameEn: "SETAYESH MAISON",
  address: "تهران، خیابان فرشته، پلاک ۲۸، طبقه دوم",
  hours: "همه‌روزه از ۱۱ تا ۲۱ با هماهنگی قبلی",
  phoneHref: "tel:+982122000000",
  phoneDisplay: "۰۲۱ — ۲۲۰۰ ۰۰۰۰",
  whatsappNumber: "989120000000", // Format: 989xxxxxxxxx
  instagramHandle: "@setayesh.maison",
  instagramHref: "https://instagram.com/setayesh.maison",
  rubikaHandle: "@setayesh_maison",
  rubikaHref: "https://rubika.ir/setayesh_maison",
  mapHref: "https://maps.google.com/?q=35.7889,51.4254",
};

const CATEGORY_LABELS = {
  all: "همه آثار",
  ring: "انگشتر",
  necklace: "گردنبند",
  bracelet: "دستبند",
  earrings: "گوشواره",
  set: "سرویس‌های خاص",
};

const PIECES = [
  {
    id: "ring-sepehr",
    ref: "REF. 014",
    category: "ring",
    categoryLabel: "انگشتر",
    title: "انگشتر سولیتیر سِپهر",
    karat: "18K / 750",
    weight: "حدود ۶.۴ گرم",
    finish: "ساتن برس‌خورده دستی",
    stone: "برلیان تراش برلیانت طبیعی",
    note: "طراحی‌شده بر پایهٔ خطوط آرام و توازن معماری؛ سنگ مرکزی در نشیمنِ محصورِ طلای ۱۸ عیار جای گرفته تا بی‌هیاهو نور را بازتاب دهد. گزینه‌ای ماندگار برای همراهی همیشگی.",
    image: "assets/ring-sepehr.jpg",
    layout: "default",
  },
  {
    id: "set-obsidian",
    ref: "REF. 021",
    category: "set",
    categoryLabel: "سرویس‌های خاص",
    title: "سرویس شبِ آبسیدین",
    karat: "18K / 750",
    weight: "حدود ۳۸.۲ گرم",
    finish: "ترکیب مات شامپاینی و لبه صیقلی",
    stone: "مرصع‌کاری سنگ آبسیدین مشکی مات",
    note: "گفت‌وگویی میان تاریکیِ عمیقِ سنگ آبسیدین و گرمای آرام طلای شامپاینی. این سرویس تک‌نسخه، ترکیبی از طوقِ گردن و گوشواره‌های هماهنگ برای محافل ویژه است.",
    image: "assets/set-obsidian.jpg",
    layout: "wide",
  },
  {
    id: "necklace-azar",
    ref: "REF. 009",
    category: "necklace",
    categoryLabel: "گردنبند",
    title: "گردنبند زنجیر دست‌بافت آذر",
    karat: "18K / 750",
    weight: "حدود ۲۴.۸ گرم",
    finish: "پرداخت ابریشمی ریزبافت",
    stone: "تمام طلا — قفل مخفی اختصاصی",
    note: "هر حلقه به‌صورت جداگانه با دست جوشکاری و پرداخت شده تا انعطاف و افتادگیِ بی‌نقصی روی گردن داشته باشد. اصالتِ یک کلاسیکِ مدرن در خالص‌ترین قالب.",
    image: "assets/necklace-azar.jpg",
    layout: "default",
  },
  {
    id: "bracelet-hoor",
    ref: "REF. 017",
    category: "bracelet",
    categoryLabel: "دستبند",
    title: "دستبند کافِ مینیمال هور",
    karat: "18K / 750",
    weight: "حدود ۱۹.۵ گرم",
    finish: "برس‌خورده با پخِ زاویه‌دار",
    stone: "بدون سنگ — فرم مجسمه‌ای یکپارچه",
    note: "کافی ساختارمند با لبه‌های تراش‌خورده که بازتابِ خطی و ظریفی در تغییر زاویه نور می‌سازد. سبکیِ حساب‌شده در کنار وزنِ اصیلِ طلای توپر.",
    image: "assets/bracelet-hoor.jpg",
    layout: "default",
  },
  {
    id: "earrings-mehr",
    ref: "REF. 012",
    category: "earrings",
    categoryLabel: "گوشواره",
    title: "گوشواره آویز هلالِ مِهر",
    karat: "18K / 750",
    weight: "حدود ۷.۱ گرم",
    finish: "ساتن گرم با درونِ آینه‌ای",
    stone: "بدون سنگ — انحنای دووجهی",
    note: "الهام‌گرفته از انحنای آرامِ هلال در شب‌های روشن؛ طراحی دووجهی آن باعث می‌شود در حرکت، بازیِ لطیفی از سایه و درخشش خلق کند.",
    image: "assets/earrings-mehr.jpg",
    layout: "default",
  },
  {
    id: "ring-mehrafarin",
    ref: "REF. 024",
    category: "ring",
    categoryLabel: "انگشتر",
    title: "انگشتر سِگنت مَهرآفرین",
    karat: "18K / 750",
    weight: "حدود ۱۱.۳ گرم",
    finish: "صفحه تختِ مات و کناره‌های پخ‌خورده",
    stone: "قابل سفارش با حکاکی شخصی",
    note: "بازخوانی معاصرِ انگشترهای مُهر سنتی با تناسبات دقیق و هندسه صریح. سطح صاف و مات آن آمادهٔ ماندن به شکل مینیمال یا حکاکی نشان شخصی شماست.",
    image: "assets/ring-mehrafarin.jpg",
    layout: "half",
  },
  {
    id: "necklace-dor",
    ref: "REF. 019",
    category: "necklace",
    categoryLabel: "گردنبند",
    title: "گردنبند مدال خورشیدِ دُرّ",
    karat: "18K / 750",
    weight: "حدود ۸.۹ گرم",
    finish: "بافت چکشی ریز دست‌ساز",
    stone: "مدال دایره‌ای با زنجیر ظریف ۴۵ سانتی",
    note: "مدالی با بافتِ دستیِ چکشی که نور را به جای درخششِ تند، به‌صورت مخملی و گسترده پخش می‌کند. طراحی‌شده برای استفاده روزمرهٔ لوکس یا لایه‌بندی.",
    image: "assets/necklace-dor.jpg",
    layout: "half",
  },
  {
    id: "bracelet-silk",
    ref: "REF. 027",
    category: "bracelet",
    categoryLabel: "دستبند",
    title: "النگوی بافتِ ابریشمِ طلا",
    karat: "18K / 750",
    weight: "حدود ۱۵.۲ گرم",
    finish: "خط‌کشیِ میکروسکوپی ابریشمی",
    stone: "قفل فشاری پنهان با ضامن ایمنی",
    note: "با الهام از لطافت بافتِ پارچه ابریشم، سطح بیرونی این النگو دارای خطوط بسیار ظریفِ دست‌تراش است که حسی گرم و ارگانیک بر پوست می‌نشاند.",
    image: "assets/bracelet-silk.jpg",
    layout: "default",
  },
];

/* ==========================================================================
   Helpers
   ========================================================================== */

function buildWhatsAppUrl(message) {
  return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function hydrateBrandDetails() {
  document.querySelectorAll("[data-brand]").forEach((el) => {
    const key = el.dataset.brand;
    if (BRAND_CONFIG[key]) {
      el.textContent = BRAND_CONFIG[key];
    }
  });

  document.querySelectorAll('[data-brand-href="tel"]').forEach((el) => {
    el.href = BRAND_CONFIG.phoneHref;
  });

  document.querySelectorAll('[data-brand-href="instagram"]').forEach((el) => {
    el.href = BRAND_CONFIG.instagramHref;
  });

  document.querySelectorAll('[data-brand-href="rubika"]').forEach((el) => {
    el.href = BRAND_CONFIG.rubikaHref;
  });

  document.querySelectorAll('[data-brand-href="map"]').forEach((el) => {
    el.href = BRAND_CONFIG.mapHref;
  });

  const generalMsg = `سلام، برای دریافت مشاوره و اطلاعات آثار ${BRAND_CONFIG.nameFa} پیام می‌دهم.`;
  const generalUrl = buildWhatsAppUrl(generalMsg);

  const directWa = document.getElementById("directWhatsappLink");
  const mobileWa = document.getElementById("mobileWhatsappBtn");
  if (directWa) directWa.href = generalUrl;
  if (mobileWa) mobileWa.href = generalUrl;
}

/* ==========================================================================
   Floating Header & Active Navigation
   ========================================================================== */

function initHeader() {
  const header = document.getElementById("siteHeader");
  const hero = document.getElementById("hero");

  if (hero) {
    requestAnimationFrame(() => hero.classList.add("is-loaded"));
  }

  const onScroll = () => {
    if (window.scrollY > 48) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Active nav highlight based on section intersection
  const navLinks = Array.from(document.querySelectorAll(".header-nav__link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((l) => {
              l.classList.toggle("is-active", l.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }
}

/* ==========================================================================
   Mobile Navigation Overlay
   ========================================================================== */

function initMobileMenu() {
  const toggle = document.getElementById("mobileMenuToggle");
  const closeBtn = document.getElementById("mobileNavClose");
  const overlay = document.getElementById("mobileNavOverlay");
  const links = overlay ? overlay.querySelectorAll("[data-mobile-link]") : [];

  if (!toggle || !overlay) return;

  const setOpen = (open) => {
    overlay.classList.toggle("is-open", open);
    overlay.setAttribute("aria-hidden", String(!open));
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("drawer-open", open);
  };

  toggle.addEventListener("click", () => setOpen(true));
  closeBtn?.addEventListener("click", () => setOpen(false));
  links.forEach((link) => link.addEventListener("click", () => setOpen(false)));

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("is-open")) {
      setOpen(false);
    }
  });
}

/* ==========================================================================
   Gallery Rendering & Sliding Underline Filter
   ========================================================================== */

let activeCategory = "all";
let lastFocusedCard = null;

function createPieceCard(piece) {
  const article = document.createElement("article");
  const layoutClass =
    piece.layout === "wide"
      ? "piece-card--wide"
      : piece.layout === "half"
      ? "piece-card--half"
      : "";

  article.className = `piece-card ${layoutClass}`.trim();
  article.dataset.category = piece.category;
  article.dataset.id = piece.id;
  article.setAttribute("tabindex", "0");
  article.setAttribute("role", "button");
  article.setAttribute("aria-label", `مشاهده جزئیات ${piece.title} (${piece.ref})`);

  article.innerHTML = `
    <div class="piece-card__media">
      <img
        src="${piece.image}"
        alt="${piece.title} — ${piece.categoryLabel} طلای ۱۸ عیار"
        class="piece-card__img"
        loading="lazy"
      />
      <div class="piece-card__overlay">
        <span class="piece-card__cta">
          <span>مشاهده جزئیات اثر</span>
          <svg class="icon" style="width:15px;height:15px;" viewBox="0 0 24 24" aria-hidden="true">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="11 6 5 12 11 18"></polyline>
          </svg>
        </span>
        <span class="piece-card__badge">${piece.karat}</span>
      </div>
    </div>
    <div class="piece-card__info">
      <h3 class="piece-card__title">${piece.title}</h3>
      <div class="piece-card__meta">
        <span>طلای ۱۸ عیار • ${piece.weight}</span>
        <span class="piece-card__ref">${piece.ref}</span>
      </div>
    </div>
  `;

  article.addEventListener("click", () => {
    lastFocusedCard = article;
    openPieceDrawer(piece);
  });

  article.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      lastFocusedCard = article;
      openPieceDrawer(piece);
    }
  });

  return article;
}

function updateFilterIndicator(activeTab) {
  const bar = document.getElementById("filterBar");
  const indicator = document.getElementById("filterIndicator");
  if (!bar || !indicator || !activeTab) return;

  const barRect = bar.getBoundingClientRect();
  const tabRect = activeTab.getBoundingClientRect();
  const offsetLeft = tabRect.left - barRect.left + bar.scrollLeft;

  indicator.style.width = `${tabRect.width}px`;
  indicator.style.transform = `translateX(${offsetLeft}px)`;
}

function renderGallery(category = "all") {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;

  const filtered =
    category === "all"
      ? PIECES
      : PIECES.filter((piece) => piece.category === category);

  grid.innerHTML = "";

  filtered.forEach((piece, index) => {
    // When filtered to a single category, keep balanced proportions
    const adjustedPiece =
      category === "all"
        ? piece
        : { ...piece, layout: filtered.length === 1 ? "half" : "default" };

    const card = createPieceCard(adjustedPiece);
    card.classList.add("is-entering");
    grid.appendChild(card);

    requestAnimationFrame(() => {
      setTimeout(() => {
        card.classList.remove("is-entering");
      }, index * 55);
    });
  });
}

function initFilters() {
  const tabs = Array.from(document.querySelectorAll(".filter-tab"));
  const bar = document.getElementById("filterBar");
  if (!tabs.length) return;

  renderGallery("all");

  // Position sliding underline after fonts settle
  const syncActiveTab = () => {
    const current = tabs.find((t) => t.classList.contains("is-active")) || tabs[0];
    updateFilterIndicator(current);
  };

  setTimeout(syncActiveTab, 120);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncActiveTab);
  }
  window.addEventListener("resize", syncActiveTab, { passive: true });
  bar?.addEventListener("scroll", syncActiveTab, { passive: true });

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const cat = tab.dataset.category || "all";
      if (cat === activeCategory) return;
      activeCategory = cat;

      tabs.forEach((t) => {
        const selected = t === tab;
        t.classList.toggle("is-active", selected);
        t.setAttribute("aria-selected", String(selected));
      });

      updateFilterIndicator(tab);
      renderGallery(cat);
    });
  });
}

/* ==========================================================================
   Piece Detail Slide-Over Drawer
   ========================================================================== */

let currentPiece = null;

function openPieceDrawer(piece) {
  currentPiece = piece;

  const backdrop = document.getElementById("drawerBackdrop");
  const drawer = document.getElementById("pieceDrawer");
  const media = document.getElementById("drawerMedia");
  const img = document.getElementById("drawerImg");
  const refLabel = document.getElementById("drawerRefLabel");
  const category = document.getElementById("drawerCategory");
  const title = document.getElementById("drawerTitle");
  const note = document.getElementById("drawerNote");
  const karat = document.getElementById("drawerKarat");
  const weight = document.getElementById("drawerWeight");
  const finish = document.getElementById("drawerFinish");
  const stone = document.getElementById("drawerStone");
  const waBtn = document.getElementById("drawerWhatsappBtn");

  media.classList.remove("is-zoomed");
  img.src = piece.image;
  img.alt = `${piece.title} — ${piece.ref}`;
  refLabel.textContent = piece.ref;
  category.textContent = `${piece.categoryLabel} • کالکشن منتخب`;
  title.textContent = piece.title;
  note.textContent = piece.note;
  karat.textContent = piece.karat;
  weight.textContent = piece.weight;
  finish.textContent = piece.finish;
  stone.textContent = piece.stone;

  const message = `سلام، درباره اثر «${piece.title}» با کد ${piece.ref} از ${BRAND_CONFIG.nameFa} نیاز به مشاوره و استعلام دارم.`;
  waBtn.href = buildWhatsAppUrl(message);

  backdrop.classList.add("is-open");
  backdrop.setAttribute("aria-hidden", "false");
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  drawer.scrollTop = 0;
  document.body.classList.add("drawer-open");

  document.getElementById("drawerClose")?.focus();
}

function closePieceDrawer() {
  const backdrop = document.getElementById("drawerBackdrop");
  const drawer = document.getElementById("pieceDrawer");
  const media = document.getElementById("drawerMedia");

  backdrop.classList.remove("is-open");
  backdrop.setAttribute("aria-hidden", "true");
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  media.classList.remove("is-zoomed");
  document.body.classList.remove("drawer-open");

  if (lastFocusedCard) {
    lastFocusedCard.focus();
  }
}

function initDrawer() {
  const backdrop = document.getElementById("drawerBackdrop");
  const closeBtn = document.getElementById("drawerClose");
  const media = document.getElementById("drawerMedia");
  const drawer = document.getElementById("pieceDrawer");

  backdrop?.addEventListener("click", closePieceDrawer);
  closeBtn?.addEventListener("click", closePieceDrawer);

  // Subtle image zoom toggle
  const toggleZoom = () => {
    media.classList.toggle("is-zoomed");
  };
  media?.addEventListener("click", toggleZoom);
  media?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleZoom();
    }
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      closePieceDrawer();
    }
  });
}

/* ==========================================================================
   Scroll Reveals (IntersectionObserver)
   ========================================================================== */

function initScrollReveals() {
  const targets = document.querySelectorAll(".reveal-up, .reveal-media");
  if (!targets.length) return;

  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  hydrateBrandDetails();
  initHeader();
  initMobileMenu();
  initFilters();
  initDrawer();
  initScrollReveals();
});
