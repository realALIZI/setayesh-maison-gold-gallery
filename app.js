/* ==========================================================================
   SETAYESH MAISON — Edge-Ready Interactive Showcase Engine (v2.1)
   100% Content-Decoupled: Hydrates from public/data/site-content.json
   with instant fallback for 0ms First Paint & zero blank flicker.
   ========================================================================== */

let BRAND_CONFIG = {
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

const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
function toPersianDigits(num) {
  return String(num).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
}

let PIECES = [
  {
    id: "ring-sepehr",
    ref: "REF. 014",
    category: "ring",
    categoryLabel: "انگشتر",
    title: "انگشتر سولیتیر سِپهر",
    karat: "18K / 750",
    weight: "حدود ۶.۴ گرم",
    stone: "برلیان تراش برلیانت طبیعی",
    note: "اثری برگزیده با خطوط آرام و توازن معماری؛ سنگ مرکزی در نشیمنِ محصورِ طلای ۱۸ عیار جای گرفته تا بی‌هیاهو نور را بازتاب دهد. گزینه‌ای ماندگار در ویترین ستایش.",
    image: "assets/ring-sepehr.jpg",
  },
  {
    id: "set-obsidian",
    ref: "REF. 021",
    category: "set",
    categoryLabel: "سرویس‌های خاص",
    title: "سرویس شبِ آبسیدین",
    karat: "18K / 750",
    weight: "حدود ۳۸.۲ گرم",
    stone: "ترکیب طلای شامپاینی و انیکس مشکی مات",
    note: "گفت‌وگویی میان تاریکیِ عمیقِ سنگ مشکی مات و گرمای آرام طلای شامپاینی. سرویسی خاص برای محافل رسمی و کلکسیون‌داران سلیقهٔ کم‌هیاهو.",
    image: "assets/set-obsidian.jpg",
  },
  {
    id: "necklace-azar",
    ref: "REF. 009",
    category: "necklace",
    categoryLabel: "گردنبند",
    title: "گردنبند زنجیر کلاسیک آذر",
    karat: "18K / 750",
    weight: "حدود ۲۴.۸ گرم",
    stone: "تمام طلا — قفل مخفی",
    note: "تناسب دقیق حلقه‌ها افتادگیِ بی‌نقصی روی گردن می‌آفریند. اصالت یک فرم کلاسیک و به‌روز در خالص‌ترین بیان طلای ۱۸ عیار.",
    image: "assets/necklace-azar.jpg",
  },
  {
    id: "bracelet-hoor",
    ref: "REF. 017",
    category: "bracelet",
    categoryLabel: "دستبند",
    title: "دستبند کافِ مینیمال هور",
    karat: "18K / 750",
    weight: "حدود ۱۹.۵ گرم",
    stone: "بدون سنگ — فرم مجسمه‌ای",
    note: "کافی ساختارمند با لبه‌های زاویه‌دار که بازتابِ خطی و ظریفی در تغییر زاویه نور می‌سازد. سبکیِ حساب‌شده در کنار وزنِ اصیلِ طلای ۷۵۰.",
    image: "assets/bracelet-hoor.jpg",
  },
  {
    id: "earrings-mehr",
    ref: "REF. 012",
    category: "earrings",
    categoryLabel: "گوشواره",
    title: "گوشواره آویز هلالِ مِهر",
    karat: "18K / 750",
    weight: "حدود ۷.۱ گرم",
    stone: "بدون سنگ — انحنای دووجهی",
    note: "الهام‌گرفته از انحنای آرامِ هلال؛ فرم دووجهی آن باعث می‌شود در حرکت، بازیِ لطیفی از سایه و درخشش خلق کند.",
    image: "assets/earrings-mehr.jpg",
  },
  {
    id: "ring-mehrafarin",
    ref: "REF. 024",
    category: "ring",
    categoryLabel: "انگشتر",
    title: "انگشتر سِگنت مَهرآفرین",
    karat: "18K / 750",
    weight: "حدود ۱۱.۳ گرم",
    stone: "سطح تختِ مات با پخِ ظریف",
    note: "بازخوانی معاصرِ انگشترهای سِگنت با تناسبات دقیق و هندسه صریح. انتخابی ماندگار برای استایل مینیمال روزمره یا رسمی.",
    image: "assets/ring-mehrafarin.jpg",
  },
  {
    id: "necklace-dor",
    ref: "REF. 019",
    category: "necklace",
    categoryLabel: "گردنبند",
    title: "گردنبند مدال خورشیدِ دُرّ",
    karat: "18K / 750",
    weight: "حدود ۸.۹ گرم",
    stone: "مدال دایره‌ای با زنجیر ۴۵ سانتی",
    note: "بافت ظریف مدال نور را به جای درخششِ تند، به‌صورت مخملی و گسترده پخش می‌کند. ایده‌آل برای استفاده روزمرهٔ لوکس یا لایه‌بندی.",
    image: "assets/necklace-dor.jpg",
  },
  {
    id: "bracelet-silk",
    ref: "REF. 027",
    category: "bracelet",
    categoryLabel: "دستبند",
    title: "النگوی بافتِ ابریشمِ طلا",
    karat: "18K / 750",
    weight: "حدود ۱۵.۲ گرم",
    stone: "قفل فشاری پنهان با ضامن ایمنی",
    note: "با الهام از لطافت بافتِ ابریشم، سطح بیرونی این النگو دارای خطوط بسیار ظریف است که حسی گرم و آرام بر پوست می‌نشاند.",
    image: "assets/bracelet-silk.jpg",
  },
];

/* ==========================================================================
   Global State
   ========================================================================== */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

let activeCategory = "all";
let activeView = "gallery";
let lastFocusedEl = null;
let currentPiece = null;
let curtainObserver = null;
let parallaxCards = [];

/* ==========================================================================
   Helpers & Brand Hydration
   ========================================================================== */

function buildWhatsAppUrl(message) {
  return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function hydrateBrandDetails() {
  document.querySelectorAll("[data-brand]").forEach((el) => {
    const key = el.dataset.brand;
    if (BRAND_CONFIG[key]) el.textContent = BRAND_CONFIG[key];
  });
  document.querySelectorAll('[data-brand-href="tel"]').forEach((el) => { el.href = BRAND_CONFIG.phoneHref; });
  document.querySelectorAll('[data-brand-href="instagram"]').forEach((el) => { el.href = BRAND_CONFIG.instagramHref; });
  document.querySelectorAll('[data-brand-href="rubika"]').forEach((el) => { el.href = BRAND_CONFIG.rubikaHref; });
  document.querySelectorAll('[data-brand-href="map"]').forEach((el) => { el.href = BRAND_CONFIG.mapHref; });

  const generalUrl = buildWhatsAppUrl(
    `سلام، برای دریافت مشاوره و اطلاعات آثار منتخب ${BRAND_CONFIG.nameFa} پیام می‌دهم.`
  );
  const directWa = document.getElementById("directWhatsappLink");
  const mobileWa = document.getElementById("mobileWhatsappBtn");
  if (directWa) directWa.href = generalUrl;
  if (mobileWa) mobileWa.href = generalUrl;
}

/* ==========================================================================
   Preloader Curtain (~1.1s Total)
   ========================================================================== */

function initPreloader() {
  const preloader = document.getElementById("preloader");
  const hero = document.getElementById("hero");

  if (!preloader || prefersReducedMotion) {
    document.body.classList.remove("is-preloading");
    preloader?.remove();
    hero?.classList.add("is-loaded");
    return;
  }

  setTimeout(() => {
    preloader.classList.add("is-done");
    document.body.classList.remove("is-preloading");
    hero?.classList.add("is-loaded");
  }, 1100);

  setTimeout(() => {
    preloader.remove();
  }, 2050);
}

/* ==========================================================================
   Custom Magnetic Atelier Cursor (Desktop Only)
   ========================================================================== */

function initCustomCursor() {
  if (!isFinePointer || prefersReducedMotion) return;

  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  if (!dot || !ring) return;

  document.body.classList.add("has-custom-cursor");

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let activated = false;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    if (!activated) {
      activated = true;
      ringX = mouseX;
      ringY = mouseY;
      document.body.classList.add("cursor-active");
    }
  }, { passive: true });

  document.addEventListener("mouseleave", () => {
    document.body.classList.remove("cursor-active");
    activated = false;
  });

  const tick = () => {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  // Event delegation for dynamic cards & index rows
  document.addEventListener("mouseover", (e) => {
    const viewTarget = e.target.closest(".piece-card, .index-row");
    const hoverTarget = e.target.closest("a, button, [data-magnetic]");
    document.body.classList.toggle("cursor-view", Boolean(viewTarget));
    document.body.classList.toggle("cursor-hover", !viewTarget && Boolean(hoverTarget));
  });

  // Subtle magnetic pull on links/buttons with [data-magnetic]
  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

/* ==========================================================================
   Scroll-Scrubbed Kinetic Manifesto (Word-by-Word Illumination)
   ========================================================================== */

function initKineticManifesto() {
  const block = document.getElementById("manifestoBlock");
  const textEl = document.getElementById("manifestoText");
  if (!block || !textEl) return;

  const rawText = textEl.textContent.trim();
  const words = rawText.split(/\s+/);
  textEl.innerHTML = words
    .map((w) => `<span class="manifesto-word">${w}</span>`)
    .join(" ");

  const wordEls = Array.from(textEl.querySelectorAll(".manifesto-word"));
  if (prefersReducedMotion) {
    wordEls.forEach((el) => (el.style.color = "#f5f2eb"));
    return;
  }

  // RGB interpolation between #363430 (54,52,48) and #F5F2EB (245,242,235)
  const from = [54, 52, 48];
  const to = [245, 242, 235];

  const update = () => {
    const rect = block.getBoundingClientRect();
    const vh = window.innerHeight;
    const start = vh * 0.88;
    const end = vh * 0.28;
    const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
    const total = wordEls.length;

    wordEls.forEach((el, idx) => {
      const wStart = idx / total;
      const wEnd = (idx + 1.8) / total;
      const local = Math.min(1, Math.max(0, (progress - wStart) / (wEnd - wStart)));
      const r = Math.round(from[0] + (to[0] - from[0]) * local);
      const g = Math.round(from[1] + (to[1] - from[1]) * local);
      const b = Math.round(from[2] + (to[2] - from[2]) * local);
      el.style.color = `rgb(${r}, ${g}, ${b})`;
    });
  };

  let ticking = false;
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    }
  };

  update();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ==========================================================================
   Floating Header & Mobile Navigation
   ========================================================================== */

function initHeader() {
  const header = document.getElementById("siteHeader");
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 48);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const navLinks = Array.from(document.querySelectorAll(".header-nav__link"));
  const sections = navLinks.map((l) => document.querySelector(l.getAttribute("href"))).filter(Boolean);

  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === id));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }
}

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
    if (e.key === "Escape" && overlay.classList.contains("is-open")) setOpen(false);
  });
}

/* ==========================================================================
   Dual-Mode Collections (Gallery Parallax Grid | Runway Index)
   ========================================================================== */

function getFilteredPieces() {
  return activeCategory === "all"
    ? PIECES
    : PIECES.filter((p) => p.category === activeCategory);
}

function updateCounter(count) {
  const counter = document.getElementById("pieceCounter");
  if (!counter) return;
  const padded = String(count).padStart(2, "0");
  counter.textContent = `${padded} ${count === 1 ? "PIECE" : "PIECES"}`;
}

function createGalleryCard(piece, index, total) {
  const article = document.createElement("article");
  // Editorial span: featured pieces receive prominent 7-col slot when available
  let spanClass = "piece-card--span6";
  let offsetClass = "";
  let parallaxDir = 0;

  if (total >= 3) {
    const row = Math.floor(index / 2);
    const isFirstInRow = index % 2 === 0;
    const isEvenRow = row % 2 === 0;
    if (piece.featured) {
      spanClass = "piece-card--span7";
      offsetClass = "";
      parallaxDir = -1;
    } else if (isEvenRow) {
      spanClass = isFirstInRow ? "piece-card--span7" : "piece-card--span5";
      offsetClass = isFirstInRow ? "" : "piece-card--offset";
      parallaxDir = isFirstInRow ? -1 : 1;
    } else {
      spanClass = isFirstInRow ? "piece-card--span5" : "piece-card--span7";
      offsetClass = isFirstInRow ? "piece-card--offset" : "";
      parallaxDir = isFirstInRow ? 1 : -1;
    }
  } else {
    spanClass = total === 1 ? "piece-card--span7" : "piece-card--span6";
  }

  article.className = `piece-card ${spanClass} ${offsetClass}`.trim();
  article.dataset.parallax = String(parallaxDir);
  article.setAttribute("tabindex", "0");
  article.setAttribute("role", "button");
  article.setAttribute("aria-label", `مشاهده جزئیات ${piece.title} (${piece.ref})`);

  article.innerHTML = `
    <div class="piece-card__media reveal-curtain">
      <span class="corner-bracket corner-bracket--tl" aria-hidden="true"></span>
      <span class="corner-bracket corner-bracket--tr" aria-hidden="true"></span>
      <span class="corner-bracket corner-bracket--bl" aria-hidden="true"></span>
      <span class="corner-bracket corner-bracket--br" aria-hidden="true"></span>
      <img
        src="${piece.image}"
        alt="${piece.title} — ${piece.categoryLabel} طلای ۱۸ عیار"
        class="piece-card__img"
        loading="lazy"
        decoding="async"
      />
      <div class="piece-card__overlay">
        <span class="piece-card__badge">${piece.karat}</span>
      </div>
    </div>
    <div class="piece-card__info">
      <div class="piece-card__title-row">
        <h3 class="piece-card__title">${piece.title}</h3>
        <svg class="piece-card__arrow" viewBox="0 0 24 24" aria-hidden="true">
          <line x1="19" y1="12" x2="5" y2="12"></line>
          <polyline points="11 6 5 12 11 18"></polyline>
        </svg>
      </div>
      <div class="piece-card__meta">
        <span>${piece.categoryLabel} • ${piece.weight}</span>
        <span class="piece-card__ref">${piece.ref}</span>
      </div>
    </div>
  `;

  article.addEventListener("click", () => {
    lastFocusedEl = article;
    openPieceDrawer(piece);
  });
  article.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      lastFocusedEl = article;
      openPieceDrawer(piece);
    }
  });

  return article;
}

/* Floating Preview State for Index Mode */
const previewState = {
  targetX: 0,
  targetY: 0,
  curX: 0,
  curY: 0,
  activeLayer: "A",
  currentId: null,
  running: false,
};

function showFloatingPreview(piece, e) {
  if (!isFinePointer || prefersReducedMotion) return;
  const box = document.getElementById("floatingPreview");
  const imgA = document.getElementById("floatingPreviewImgA");
  const imgB = document.getElementById("floatingPreviewImgB");
  const ref = document.getElementById("floatingPreviewRef");
  if (!box || !imgA || !imgB) return;

  previewState.targetX = e.clientX + 40;
  previewState.targetY = e.clientY;
  if (!box.classList.contains("is-visible")) {
    previewState.curX = previewState.targetX;
    previewState.curY = previewState.targetY;
  }

  if (previewState.currentId !== piece.id) {
    previewState.currentId = piece.id;
    ref.textContent = piece.ref;
    if (previewState.activeLayer === "A") {
      imgB.src = piece.image;
      imgB.alt = piece.title;
      imgB.classList.add("is-showing");
      imgA.classList.remove("is-showing");
      previewState.activeLayer = "B";
    } else {
      imgA.src = piece.image;
      imgA.alt = piece.title;
      imgA.classList.add("is-showing");
      imgB.classList.remove("is-showing");
      previewState.activeLayer = "A";
    }
  }

  box.classList.add("is-visible");
  if (!previewState.running) {
    previewState.running = true;
    const loop = () => {
      if (!box.classList.contains("is-visible")) {
        previewState.running = false;
        return;
      }
      previewState.curX += (previewState.targetX - previewState.curX) * 0.14;
      previewState.curY += (previewState.targetY - previewState.curY) * 0.14;
      box.style.transform = `translate3d(${previewState.curX.toFixed(1)}px, ${previewState.curY.toFixed(1)}px, 0) translate(-50%, -50%) scale(1)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}

function hideFloatingPreview() {
  const box = document.getElementById("floatingPreview");
  box?.classList.remove("is-visible");
}

function createIndexRow(piece, index) {
  const row = document.createElement("article");
  row.className = "index-row";
  row.setAttribute("tabindex", "0");
  row.setAttribute("role", "button");
  row.setAttribute("aria-label", `مشاهده جزئیات ${piece.title} (${piece.ref})`);

  const num = toPersianDigits(String(index + 1).padStart(2, "0"));
  row.innerHTML = `
    <span class="index-row__num">${num}</span>
    <h3 class="index-row__title">${piece.title}</h3>
    <span class="index-row__cat">${piece.categoryLabel}</span>
    <span class="index-row__weight">${piece.weight}</span>
    <span class="index-row__karat">${piece.karat}</span>
    <span class="index-row__ref">${piece.ref}</span>
  `;

  row.addEventListener("mouseenter", (e) => showFloatingPreview(piece, e));
  row.addEventListener("mousemove", (e) => showFloatingPreview(piece, e));
  row.addEventListener("mouseleave", hideFloatingPreview);

  row.addEventListener("click", () => {
    hideFloatingPreview();
    lastFocusedEl = row;
    openPieceDrawer(piece);
  });
  row.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      hideFloatingPreview();
      lastFocusedEl = row;
      openPieceDrawer(piece);
    }
  });

  return row;
}

function setupCurtainObserver() {
  if (curtainObserver) curtainObserver.disconnect();
  const curtains = document.querySelectorAll(".reveal-curtain");
  if (!("IntersectionObserver" in window) || prefersReducedMotion) {
    curtains.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  curtainObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
  );
  curtains.forEach((el) => curtainObserver.observe(el));
}

function updateParallax() {
  if (prefersReducedMotion || window.innerWidth <= 1080 || activeView !== "gallery") {
    parallaxCards.forEach((card) => (card.style.transform = ""));
    return;
  }
  const vh = window.innerHeight;
  parallaxCards.forEach((card) => {
    const dir = Number(card.dataset.parallax || 0);
    if (!dir) return;
    const rect = card.getBoundingClientRect();
    const center = rect.top + rect.height / 2;
    const normalized = Math.max(-1, Math.min(1, (center - vh / 2) / vh));
    const offset = normalized * 24 * dir;
    card.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
  });
}

function renderCollections() {
  const grid = document.getElementById("galleryGrid");
  const indexEl = document.getElementById("runwayIndex");
  if (!grid || !indexEl) return;

  const filtered = getFilteredPieces();
  updateCounter(filtered.length);
  hideFloatingPreview();

  grid.classList.toggle("is-hidden", activeView !== "gallery");
  indexEl.classList.toggle("is-hidden", activeView !== "index");

  if (activeView === "gallery") {
    grid.innerHTML = "";
    filtered.forEach((piece, i) => {
      grid.appendChild(createGalleryCard(piece, i, filtered.length));
    });
    parallaxCards = Array.from(grid.querySelectorAll(".piece-card"));
    setupCurtainObserver();
    requestAnimationFrame(updateParallax);
  } else {
    indexEl.innerHTML = "";
    filtered.forEach((piece, i) => {
      indexEl.appendChild(createIndexRow(piece, i));
    });
  }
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

function initCollectionsControls() {
  const tabs = Array.from(document.querySelectorAll(".filter-tab"));
  const viewBtns = Array.from(document.querySelectorAll(".view-toggle__btn"));
  const bar = document.getElementById("filterBar");

  renderCollections();

  const syncUnderline = () => {
    const active = tabs.find((t) => t.classList.contains("is-active")) || tabs[0];
    updateFilterIndicator(active);
  };
  setTimeout(syncUnderline, 140);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncUnderline);
  }
  window.addEventListener("resize", () => {
    syncUnderline();
    updateParallax();
  }, { passive: true });
  bar?.addEventListener("scroll", syncUnderline, { passive: true });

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
      renderCollections();
    });
  });

  viewBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.dataset.view;
      if (!view || view === activeView) return;
      activeView = view;
      viewBtns.forEach((b) => {
        const selected = b === btn;
        b.classList.toggle("is-active", selected);
        b.setAttribute("aria-pressed", String(selected));
      });
      renderCollections();
    });
  });

  let parallaxTick = false;
  window.addEventListener("scroll", () => {
    if (!parallaxTick) {
      parallaxTick = true;
      requestAnimationFrame(() => {
        updateParallax();
        parallaxTick = false;
      });
    }
  }, { passive: true });
}

/* ==========================================================================
   Cinematic Piece Detail Slide-Over Drawer
   ========================================================================== */

function openPieceDrawer(piece) {
  currentPiece = piece;
  const backdrop = document.getElementById("drawerBackdrop");
  const drawer = document.getElementById("pieceDrawer");
  const media = document.getElementById("drawerMedia");
  const img = document.getElementById("drawerImg");

  media.classList.remove("is-zoomed");
  img.src = piece.image;
  img.alt = `${piece.title} — ${piece.ref}`;
  document.getElementById("drawerRefLabel").textContent = piece.ref;
  document.getElementById("drawerCategory").textContent = `${piece.categoryLabel} • کالکشن منتخب`;
  document.getElementById("drawerTitle").textContent = piece.title;
  document.getElementById("drawerNote").textContent = piece.note;
  document.getElementById("drawerKarat").textContent = piece.karat;
  document.getElementById("drawerWeight").textContent = piece.weight;
  document.getElementById("drawerCode").textContent = piece.ref;
  document.getElementById("drawerStone").textContent = piece.stone;

  const message = `سلام، درباره اثر «${piece.title}» با کد ${piece.ref} از ${BRAND_CONFIG.nameFa} نیاز به مشاوره و استعلام دارم.`;
  document.getElementById("drawerWhatsappBtn").href = buildWhatsAppUrl(message);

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
  lastFocusedEl?.focus();
}

function initDrawer() {
  const backdrop = document.getElementById("drawerBackdrop");
  const closeBtn = document.getElementById("drawerClose");
  const media = document.getElementById("drawerMedia");
  const drawer = document.getElementById("pieceDrawer");

  backdrop?.addEventListener("click", closePieceDrawer);
  closeBtn?.addEventListener("click", closePieceDrawer);

  const toggleZoom = () => media.classList.toggle("is-zoomed");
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
   Scroll Reveals (Generic .reveal-up)
   ========================================================================== */

function initScrollReveals() {
  const targets = document.querySelectorAll(".reveal-up");
  if (!("IntersectionObserver" in window) || prefersReducedMotion) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const obs = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
  );
  targets.forEach((el) => obs.observe(el));
}

/* ==========================================================================
   Dynamic JSON Content Loader (Zero-DB Admin Panel Ready)
   ========================================================================== */

async function loadExternalSiteContent() {
  try {
    const res = await fetch("public/data/site-content.json", { cache: "default" });
    if (!res.ok) return;
    const data = await res.json();

    if (data.meta) {
      if (data.meta.pageTitle) document.title = data.meta.pageTitle;
      if (data.meta.brandNameFa) BRAND_CONFIG.nameFa = data.meta.brandNameFa;
      if (data.meta.brandNameEn) BRAND_CONFIG.nameEn = data.meta.brandNameEn;
    }

    if (data.contact) {
      BRAND_CONFIG.address = data.contact.address || BRAND_CONFIG.address;
      BRAND_CONFIG.hours = data.contact.workingHours || BRAND_CONFIG.hours;
      BRAND_CONFIG.phoneDisplay = data.contact.phone || BRAND_CONFIG.phoneDisplay;
      BRAND_CONFIG.phoneHref = data.contact.phoneHref || BRAND_CONFIG.phoneHref;
      BRAND_CONFIG.whatsappNumber = data.contact.whatsappNumber || BRAND_CONFIG.whatsappNumber;
      BRAND_CONFIG.mapHref = data.contact.mapUrl || BRAND_CONFIG.mapHref;
      if (data.contact.socials?.instagram) {
        BRAND_CONFIG.instagramHandle = data.contact.socials.instagram.handle;
        BRAND_CONFIG.instagramHref = data.contact.socials.instagram.url;
      }
      if (data.contact.socials?.rubika) {
        BRAND_CONFIG.rubikaHandle = data.contact.socials.rubika.handle;
        BRAND_CONFIG.rubikaHref = data.contact.socials.rubika.url;
      }
      hydrateBrandDetails();
    }

    if (data.collections?.items && Array.isArray(data.collections.items)) {
      const catMap = new Map(
        (data.collections.categories || []).map((c) => [c.id, c.label])
      );
      PIECES = data.collections.items
        .filter((item) => item.visible !== false)
        .map((item) => ({
          id: item.id,
          ref: item.refCode,
          category: item.categoryId,
          categoryLabel: catMap.get(item.categoryId) || item.categoryId,
          title: item.name,
          karat: item.karat,
          weight: item.weight,
          stone: item.stone || "طلای ۱۸ عیار منتخب",
          note: item.description,
          image: item.imageUrl,
          featured: Boolean(item.featured),
        }));
      renderCollections();
    }
  } catch {
    // Graceful silent fallback to bundled data — 0ms flicker preserved
  }
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initPreloader();
  hydrateBrandDetails();
  initHeader();
  initMobileMenu();
  initKineticManifesto();
  initCollectionsControls();
  initDrawer();
  initScrollReveals();
  initCustomCursor();
  loadExternalSiteContent();
});
