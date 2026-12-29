/* ==========================================================================
   SETAYESH MAISON — Luxury Admin Panel Engine (Zero-Dependency ES Module)
   Works identically with dev-server.mjs locally and ArvanCloud Edge in prod.
   ========================================================================== */

import { optimizeImageForUpload, formatBytesFa } from "/src/admin/utils/imageOptimizer.js";

let content = null;
let isDirty = false;
let activeSection = "pieces";
let activeCatFilter = "all";
let searchQuery = "";
let editingPieceIndex = null;
let pendingUploadUrl = "";
let confirmCallback = null;

const SECTION_TITLES = {
  pieces: "آثار گالری",
  copy: "متن و هویت",
  contact: "تماس و شبکه‌ها",
  settings: "تنظیمات و پشتیبان",
};

/* ==========================================================================
   Toast & Confirm Helpers
   ========================================================================== */

function showToast(message, type = "ok") {
  const stack = document.getElementById("toastStack");
  const el = document.createElement("div");
  el.className = `toast ${type === "error" ? "toast--error" : ""}`.trim();
  el.textContent = message;
  stack.appendChild(el);
  setTimeout(() => el.remove(), 3600);
}

function openConfirm(title, message, onConfirm) {
  confirmCallback = onConfirm;
  document.getElementById("confirmTitle").textContent = title;
  document.getElementById("confirmMessage").textContent = message;
  document.getElementById("confirmModal").classList.remove("is-hidden");
}

function closeConfirm() {
  confirmCallback = null;
  document.getElementById("confirmModal").classList.add("is-hidden");
}

function setDirty(flag) {
  isDirty = flag;
  document.getElementById("dirtyDot")?.classList.toggle("is-hidden", !flag);
  document.getElementById("publishBtnMobile")?.classList.toggle("is-dirty", flag);
}

/* ==========================================================================
   API Calls
   ========================================================================== */

async function apiJson(url, options = {}) {
  const res = await fetch(url, {
    credentials: "same-origin",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "خطا در ارتباط با سرور.");
  return data;
}

async function uploadOptimizedImage(file, maxEdge = 1600, statusEls = null) {
  if (statusEls) {
    statusEls.wrap.classList.remove("is-hidden");
    statusEls.bar.style.width = "25%";
    statusEls.text.textContent = "در حال بهینه‌سازی تصویر...";
  }

  const opt = await optimizeImageForUpload(file, { maxEdge });
  if (statusEls) {
    statusEls.bar.style.width = "60%";
    const extLabel = opt.mimeType === "image/webp" ? "WebP" : "JPEG";
    statusEls.text.textContent = `بهینه‌سازی شد: ${formatBytesFa(opt.originalSize)} ← ${formatBytesFa(opt.optimizedSize)} (${extLabel})`;
  }

  const { uploadUrl, publicUrl } = await apiJson("/api/admin/upload-url", {
    method: "POST",
    body: JSON.stringify({
      fileName: opt.file.name,
      contentType: opt.mimeType,
      fileSize: opt.optimizedSize,
    }),
  });

  const putRes = await fetch(uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": opt.mimeType },
    body: opt.blob,
  });
  if (!putRes.ok) throw new Error("خطا در بارگذاری تصویر.");

  if (statusEls) {
    statusEls.bar.style.width = "100%";
  }
  showToast("تصویر بهینه‌سازی و بارگذاری شد.");
  return { publicUrl, previewUrl: opt.previewUrl };
}

/* ==========================================================================
   Navigation & Auth
   ========================================================================== */

function switchSection(name) {
  activeSection = name;
  document.getElementById("sectionTitle").textContent = SECTION_TITLES[name] || "";
  document.querySelectorAll("[data-section]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.section === name);
  });
  ["pieces", "copy", "contact", "settings"].forEach((s) => {
    document.getElementById(`panel-${s}`).classList.toggle("is-hidden", s !== name);
  });
}

async function enterAdmin() {
  content = await apiJson("/api/admin/content");
  document.getElementById("loginGate").classList.add("is-hidden");
  document.getElementById("adminShell").classList.remove("is-hidden");
  setDirty(false);
  renderAll();
}

async function logout() {
  await fetch("/api/admin/logout", { method: "POST", credentials: "same-origin" });
  setDirty(false);
  content = null;
  document.getElementById("adminShell").classList.add("is-hidden");
  document.getElementById("loginGate").classList.remove("is-hidden");
  document.getElementById("loginPass").value = "";
}

async function publishChanges() {
  if (!content) return;
  try {
    await apiJson("/api/admin/content", {
      method: "PUT",
      body: JSON.stringify(content),
    });
    setDirty(false);
    showToast("تغییرات با موفقیت در سایت منتشر شد.");
  } catch (err) {
    showToast(err.message, "error");
  }
}

/* ==========================================================================
   Module 2: Pieces & Categories Manager
   ========================================================================== */

function getCategoryLabel(catId) {
  return content.collections.categories.find((c) => c.id === catId)?.label || catId;
}

function renderPieces() {
  const pillsEl = document.getElementById("adminCategoryPills");
  const gridEl = document.getElementById("adminPiecesGrid");

  pillsEl.innerHTML = "";
  content.collections.categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `cat-pill ${activeCatFilter === cat.id ? "is-active" : ""}`;
    btn.textContent = cat.label;
    btn.addEventListener("click", () => {
      activeCatFilter = cat.id;
      renderPieces();
    });
    pillsEl.appendChild(btn);
  });

  const q = searchQuery.trim().toLowerCase();
  const visibleItems = content.collections.items
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => {
      const catOk = activeCatFilter === "all" || item.categoryId === activeCatFilter;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.refCode.toLowerCase().includes(q);
      return catOk && qOk;
    });

  gridEl.innerHTML = "";
  if (!visibleItems.length) {
    gridEl.innerHTML = `<p class="card-desc">هیچ اثری با این فیلتر پیدا نشد.</p>`;
    return;
  }

  visibleItems.forEach(({ item, idx }) => {
    const card = document.createElement("article");
    card.className = `admin-piece-card ${item.visible === false ? "is-hidden-piece" : ""}`;
    const imgSrc = item.imageUrl.startsWith("http") || item.imageUrl.startsWith("/")
      ? item.imageUrl
      : `/${item.imageUrl}`;

    card.innerHTML = `
      <div class="admin-piece-card__top">
        <img src="${imgSrc}" alt="${item.name}" class="admin-piece-card__thumb" loading="lazy" />
        <div class="admin-piece-card__meta">
          <h3 class="admin-piece-card__title">${item.name}</h3>
          <span class="admin-piece-card__ref">${item.refCode}</span>
          <span class="admin-piece-card__sub">${getCategoryLabel(item.categoryId)} • ${item.weight}</span>
          ${item.visible === false ? `<span class="hidden-badge">مخفی از ویترین</span>` : ""}
        </div>
      </div>
      <div class="admin-piece-card__controls">
        <label class="switch-label" title="نمایش یا مخفی کردن در ویترین">
          <input type="checkbox" data-act="toggle-vis" ${item.visible !== false ? "checked" : ""} />
          <span class="switch-track"></span>
          <span>${item.visible !== false ? "در ویترین" : "مخفی"}</span>
        </label>
        <div class="mini-btn-group">
          <button type="button" class="mini-btn ${item.featured ? "is-featured" : ""}" data-act="toggle-feat" title="اثر ویژه">◆</button>
          <button type="button" class="mini-btn" data-act="up" ${idx === 0 ? "disabled" : ""} title="بالا">↑</button>
          <button type="button" class="mini-btn" data-act="down" ${idx === content.collections.items.length - 1 ? "disabled" : ""} title="پایین">↓</button>
          <button type="button" class="mini-btn" data-act="edit">ویرایش</button>
          <button type="button" class="mini-btn mini-btn--danger" data-act="delete">حذف</button>
        </div>
      </div>
    `;

    card.querySelector('[data-act="toggle-vis"]').addEventListener("change", (e) => {
      content.collections.items[idx].visible = e.target.checked;
      setDirty(true);
      renderPieces();
    });

    card.querySelector('[data-act="toggle-feat"]').addEventListener("click", () => {
      content.collections.items[idx].featured = !content.collections.items[idx].featured;
      setDirty(true);
      renderPieces();
    });

    card.querySelector('[data-act="up"]').addEventListener("click", () => {
      if (idx === 0) return;
      const arr = content.collections.items;
      [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
      setDirty(true);
      renderPieces();
    });

    card.querySelector('[data-act="down"]').addEventListener("click", () => {
      const arr = content.collections.items;
      if (idx >= arr.length - 1) return;
      [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
      setDirty(true);
      renderPieces();
    });

    card.querySelector('[data-act="edit"]').addEventListener("click", () => openPieceDrawer(idx));

    card.querySelector('[data-act="delete"]').addEventListener("click", () => {
      openConfirm(
        "حذف اثر از گالری",
        `آیا از حذف «${item.name} (${item.refCode})» اطمینان دارید؟`,
        () => {
          content.collections.items.splice(idx, 1);
          setDirty(true);
          renderPieces();
          showToast("اثر حذف شد. برای اعمال نهایی روی دکمه ذخیره بزنید.");
        }
      );
    });

    gridEl.appendChild(card);
  });
}

function populateCategorySelect() {
  const select = document.getElementById("pieceCategory");
  select.innerHTML = "";
  content.collections.categories
    .filter((c) => c.id !== "all")
    .forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat.id;
      opt.textContent = cat.label;
      select.appendChild(opt);
    });
}

function setDrawerOpen(id, open) {
  const backdrop = document.getElementById("adminBackdrop");
  const drawer = document.getElementById(id);
  backdrop.classList.toggle("is-open", open);
  drawer.classList.toggle("is-open", open);
  drawer.setAttribute("aria-hidden", String(!open));
}

function openPieceDrawer(idx = null) {
  editingPieceIndex = idx;
  populateCategorySelect();
  document.getElementById("pieceDrawerTitle").textContent =
    idx === null ? "افزودن اثر جدید" : "ویرایش اثر";

  const statusWrap = document.getElementById("pieceOptimizeStatus");
  statusWrap.classList.add("is-hidden");

  const previewImg = document.getElementById("piecePreviewImg");
  const placeholder = document.getElementById("piecePreviewPlaceholder");

  if (idx === null) {
    pendingUploadUrl = "";
    document.getElementById("pieceForm").reset();
    document.getElementById("pieceKarat").value = "18K / 750";
    document.getElementById("pieceVisible").checked = true;
    document.getElementById("pieceFeatured").checked = false;
    previewImg.classList.add("is-hidden");
    placeholder.classList.remove("is-hidden");
  } else {
    const p = content.collections.items[idx];
    pendingUploadUrl = p.imageUrl;
    document.getElementById("pieceName").value = p.name;
    document.getElementById("pieceRef").value = p.refCode;
    document.getElementById("pieceCategory").value = p.categoryId;
    document.getElementById("pieceKarat").value = p.karat;
    document.getElementById("pieceWeight").value = p.weight;
    document.getElementById("pieceStone").value = p.stone || "";
    document.getElementById("pieceDesc").value = p.description || "";
    document.getElementById("pieceVisible").checked = p.visible !== false;
    document.getElementById("pieceFeatured").checked = Boolean(p.featured);
    document.getElementById("pieceImageUrlInput").value = p.imageUrl;
    previewImg.src = p.imageUrl.startsWith("http") || p.imageUrl.startsWith("/") ? p.imageUrl : `/${p.imageUrl}`;
    previewImg.classList.remove("is-hidden");
    placeholder.classList.add("is-hidden");
  }

  setDrawerOpen("pieceDrawer", true);
}

function renderCategoriesDrawer() {
  const list = document.getElementById("adminCategoryList");
  list.innerHTML = "";
  content.collections.categories.forEach((cat, idx) => {
    const row = document.createElement("div");
    row.className = "cat-item";
    const isAll = cat.id === "all";
    row.innerHTML = `
      <input type="text" value="${cat.label}" ${isAll ? "disabled" : ""} />
      ${isAll ? `<span class="gold-badge">ثابت</span>` : `
        <button type="button" class="mini-btn" data-act="up">↑</button>
        <button type="button" class="mini-btn" data-act="down">↓</button>
        <button type="button" class="mini-btn mini-btn--danger" data-act="del">حذف</button>
      `}
    `;

    if (!isAll) {
      row.querySelector("input").addEventListener("input", (e) => {
        content.collections.categories[idx].label = e.target.value;
        setDirty(true);
      });
      row.querySelector('[data-act="up"]').addEventListener("click", () => {
        if (idx <= 1) return;
        const arr = content.collections.categories;
        [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
        setDirty(true);
        renderCategoriesDrawer();
        renderPieces();
      });
      row.querySelector('[data-act="down"]').addEventListener("click", () => {
        const arr = content.collections.categories;
        if (idx >= arr.length - 1) return;
        [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
        setDirty(true);
        renderCategoriesDrawer();
        renderPieces();
      });
      row.querySelector('[data-act="del"]').addEventListener("click", () => {
        const assigned = content.collections.items.filter((i) => i.categoryId === cat.id).length;
        const msg = assigned > 0
          ? `این دسته‌بندی به ${assigned} اثر متصل است. مطمئن هستید که حذف شود؟`
          : `دسته‌بندی «${cat.label}» حذف شود؟`;
        openConfirm("حذف دسته‌بندی", msg, () => {
          content.collections.categories.splice(idx, 1);
          setDirty(true);
          renderCategoriesDrawer();
          renderPieces();
        });
      });
    }
    list.appendChild(row);
  });
}

/* ==========================================================================
   Module 3: Brand Identity & Page Copy Accordions
   ========================================================================== */

function makeField(label, value, onInput, multiline = false, ltr = false) {
  const wrap = document.createElement("div");
  wrap.className = "field";
  wrap.innerHTML = `<label class="field__label">${label}</label>`;
  const input = document.createElement(multiline ? "textarea" : "input");
  input.className = `field__input ${multiline ? "field__textarea" : ""} ${ltr ? "ltr-input" : ""}`.trim();
  input.value = value ?? "";
  input.addEventListener("input", (e) => {
    onInput(e.target.value);
    setDirty(true);
  });
  wrap.appendChild(input);
  return wrap;
}

function makeAccordion(title, openByDefault, buildBody) {
  const acc = document.createElement("div");
  acc.className = "accordion";
  const head = document.createElement("button");
  head.type = "button";
  head.className = "accordion__head";
  head.innerHTML = `<span>${title}</span><span>${openByDefault ? "−" : "+"}</span>`;
  const body = document.createElement("div");
  body.className = `accordion__body ${openByDefault ? "" : "is-hidden"}`;
  buildBody(body);
  head.addEventListener("click", () => {
    const isOpen = !body.classList.contains("is-hidden");
    body.classList.toggle("is-hidden", isOpen);
    head.lastElementChild.textContent = isOpen ? "+" : "−";
  });
  acc.append(head, body);
  return acc;
}

function renderCopyAccordions() {
  const root = document.getElementById("copyAccordions");
  root.innerHTML = "";

  // 1. Identity & SEO
  root.appendChild(makeAccordion("هویت و سئو", true, (b) => {
    b.appendChild(makeField("عنوان تب مرورگر (Title)", content.meta.pageTitle, (v) => (content.meta.pageTitle = v)));
    b.appendChild(makeField("توضیحات سئو (Meta Description)", content.meta.metaDescription, (v) => (content.meta.metaDescription = v), true));
    b.appendChild(makeField("نام فارسی برند", content.meta.brandNameFa, (v) => (content.meta.brandNameFa = v)));
    b.appendChild(makeField("زیرعنوان لاتین برند", content.meta.brandNameEn, (v) => (content.meta.brandNameEn = v), false, true));
  }));

  // 2. Hero
  root.appendChild(makeAccordion("بخش اول (هیرو)", false, (b) => {
    b.appendChild(makeField("برچسب طلایی بالا", content.hero.eyebrow, (v) => (content.hero.eyebrow = v)));
    b.appendChild(makeField("تیتر اصلی", content.hero.headline, (v) => (content.hero.headline = v)));
    b.appendChild(makeField("زیرتیتر", content.hero.subheadline, (v) => (content.hero.subheadline = v), true));
    b.appendChild(makeField("متن دکمه اصلی", content.hero.primaryCta, (v) => (content.hero.primaryCta = v)));
    b.appendChild(makeField("متن لینک دوم", content.hero.secondaryCta, (v) => (content.hero.secondaryCta = v)));
    b.appendChild(makeField("آدرس تصویر هیرو", content.hero.imageUrl, (v) => (content.hero.imageUrl = v), false, true));
  }));

  // 3. Curation
  root.appendChild(makeAccordion("بخش اصالت و گزینش", false, (b) => {
    b.appendChild(makeField("عنوان برچسب بخش", content.curation.eyebrow, (v) => (content.curation.eyebrow = v)));
    b.appendChild(makeField("متن مانیفست اسکرول", content.curation.manifesto, (v) => (content.curation.manifesto = v), true));
    b.appendChild(makeField("آدرس تصویر بخش", content.curation.imageUrl, (v) => (content.curation.imageUrl = v), false, true));
    content.curation.pillars.forEach((p, i) => {
      b.appendChild(makeField(`عنوان ستون ${p.index}`, p.title, (v) => (content.curation.pillars[i].title = v)));
      b.appendChild(makeField(`توضیح ستون ${p.index}`, p.description, (v) => (content.curation.pillars[i].description = v), true));
    });
  }));

  // 4. Experience
  root.appendChild(makeAccordion("بخش تجربه گالری", false, (b) => {
    b.appendChild(makeField("عنوان بخش", content.experience.title, (v) => (content.experience.title = v)));
    content.experience.steps.forEach((s, i) => {
      b.appendChild(makeField(`عنوان مرحله ${s.index}`, s.title, (v) => (content.experience.steps[i].title = v)));
      b.appendChild(makeField(`توضیح مرحله ${s.index}`, s.description, (v) => (content.experience.steps[i].description = v), true));
    });
  }));

  // 5. Footer
  root.appendChild(makeAccordion("فوتر و کپی‌رایت", false, (b) => {
    b.appendChild(makeField("متن کپی‌رایت", content.footer.copyright, (v) => (content.footer.copyright = v)));
    b.appendChild(makeField("پیشوند امضای طراح", content.footer.creditPrefix, (v) => (content.footer.creditPrefix = v)));
    b.appendChild(makeField("نام طراح (طلایی)", content.footer.creditBrand, (v) => (content.footer.creditBrand = v)));
    b.appendChild(makeField("لینک طراح", content.footer.creditUrl, (v) => (content.footer.creditUrl = v), false, true));
  }));
}

/* ==========================================================================
   Module 4: Contact & Social Channels
   ========================================================================== */

function renderContact() {
  const root = document.getElementById("contactFormWrap");
  root.innerHTML = "";
  const c = content.contact;

  root.appendChild(makeField("آدرس گالری", c.address, (v) => (c.address = v)));
  root.appendChild(makeField("ساعات پاسخگویی و بازدید", c.workingHours, (v) => (c.workingHours = v)));
  root.appendChild(makeField("شماره تماس نمایشی", c.phone, (v) => (c.phone = v)));
  root.appendChild(makeField("لینک تماس (tel:...)", c.phoneHref, (v) => (c.phoneHref = v), false, true));
  root.appendChild(makeField("شماره واتساپ (با فرمت 989...)", c.whatsappNumber, (v) => (c.whatsappNumber = v), false, true));
  root.appendChild(makeField("لینک مسیریابی نقشه", c.mapUrl, (v) => (c.mapUrl = v), false, true));

  const igCard = document.createElement("div");
  igCard.className = "social-edit-card";
  igCard.innerHTML = `<div class="social-edit-head"><strong>اینستاگرام</strong></div>`;
  igCard.appendChild(makeField("آیدی اینستاگرام", c.socials.instagram.handle, (v) => (c.socials.instagram.handle = v), false, true));
  igCard.appendChild(makeField("لینک صفحه اینستاگرام", c.socials.instagram.url, (v) => (c.socials.instagram.url = v), false, true));
  root.appendChild(igCard);

  const rbCard = document.createElement("div");
  rbCard.className = "social-edit-card";
  rbCard.innerHTML = `<div class="social-edit-head"><strong>روبیکا</strong></div>`;
  rbCard.appendChild(makeField("آیدی روبیکا", c.socials.rubika.handle, (v) => (c.socials.rubika.handle = v), false, true));
  rbCard.appendChild(makeField("لینک کانال/صفحه روبیکا", c.socials.rubika.url, (v) => (c.socials.rubika.url = v), false, true));
  root.appendChild(rbCard);
}

function renderAll() {
  renderPieces();
  renderCopyAccordions();
  renderContact();
}

/* ==========================================================================
   Bootstrap & Event Wiring
   ========================================================================== */

document.addEventListener("DOMContentLoaded", async () => {
  // Login password show/hide
  document.getElementById("passwordToggle").addEventListener("click", () => {
    const inp = document.getElementById("loginPass");
    inp.type = inp.type === "password" ? "text" : "password";
  });

  // Login submit
  document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const errEl = document.getElementById("loginError");
    errEl.textContent = "";
    try {
      await apiJson("/api/admin/login", {
        method: "POST",
        body: JSON.stringify({
          username: document.getElementById("loginUser").value.trim(),
          password: document.getElementById("loginPass").value,
        }),
      });
      await enterAdmin();
    } catch (err) {
      errEl.textContent = err.message;
    }
  });

  // Section switches (sidebar + bottom nav)
  document.querySelectorAll("[data-section]").forEach((btn) => {
    btn.addEventListener("click", () => switchSection(btn.dataset.section));
  });

  // Publish / Logout
  document.getElementById("publishBtn").addEventListener("click", publishChanges);
  document.getElementById("publishBtnMobile").addEventListener("click", publishChanges);
  document.getElementById("desktopLogoutBtn").addEventListener("click", logout);
  document.getElementById("settingsLogoutBtn").addEventListener("click", logout);

  // Search & Drawer triggers
  document.getElementById("pieceSearch").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderPieces();
  });
  document.getElementById("addPieceBtn").addEventListener("click", () => openPieceDrawer(null));
  document.getElementById("openCategoriesBtn").addEventListener("click", () => {
    renderCategoriesDrawer();
    setDrawerOpen("categoryDrawer", true);
  });

  document.getElementById("closePieceDrawer").addEventListener("click", () => setDrawerOpen("pieceDrawer", false));
  document.getElementById("closeCategoryDrawer").addEventListener("click", () => setDrawerOpen("categoryDrawer", false));
  document.getElementById("adminBackdrop").addEventListener("click", () => {
    setDrawerOpen("pieceDrawer", false);
    setDrawerOpen("categoryDrawer", false);
  });

  // Uploader tabs
  document.querySelectorAll("[data-upload-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const mode = tab.dataset.uploadTab;
      document.querySelectorAll("[data-upload-tab]").forEach((t) => t.classList.toggle("is-active", t === tab));
      document.getElementById("uploadTabDevice").classList.toggle("is-hidden", mode !== "device");
      document.getElementById("uploadTabUrl").classList.toggle("is-hidden", mode !== "url");
    });
  });

  // Client-side WebP optimize + upload
  document.getElementById("pieceImageInput").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { publicUrl, previewUrl } = await uploadOptimizedImage(file, 1600, {
        wrap: document.getElementById("pieceOptimizeStatus"),
        bar: document.getElementById("pieceOptimizeBar"),
        text: document.getElementById("pieceOptimizeText"),
      });
      pendingUploadUrl = publicUrl;
      document.getElementById("pieceImageUrlInput").value = publicUrl;
      const img = document.getElementById("piecePreviewImg");
      img.src = previewUrl;
      img.classList.remove("is-hidden");
      document.getElementById("piecePreviewPlaceholder").classList.add("is-hidden");
    } catch (err) {
      showToast(err.message, "error");
    }
  });

  // Save piece form
  document.getElementById("pieceForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("pieceName").value.trim();
    const refCode = document.getElementById("pieceRef").value.trim();
    const urlInput = document.getElementById("pieceImageUrlInput").value.trim();
    if (!name || !refCode) {
      showToast("نام اثر و کد اثر الزامی است.", "error");
      return;
    }

    const pieceObj = {
      id: editingPieceIndex === null
        ? `piece-${Date.now()}`
        : content.collections.items[editingPieceIndex].id,
      refCode,
      name,
      categoryId: document.getElementById("pieceCategory").value,
      karat: document.getElementById("pieceKarat").value.trim() || "18K / 750",
      weight: document.getElementById("pieceWeight").value.trim(),
      stone: document.getElementById("pieceStone").value.trim(),
      description: document.getElementById("pieceDesc").value.trim(),
      imageUrl: pendingUploadUrl || urlInput || "assets/ring-sepehr.jpg",
      featured: document.getElementById("pieceFeatured").checked,
      visible: document.getElementById("pieceVisible").checked,
    };

    if (editingPieceIndex === null) {
      content.collections.items.unshift(pieceObj);
    } else {
      content.collections.items[editingPieceIndex] = pieceObj;
    }
    setDirty(true);
    setDrawerOpen("pieceDrawer", false);
    renderPieces();
    showToast("اثر در لیست ثبت شد. برای انتشار نهایی روی ذخیره بزنید.");
  });

  // Add category
  document.getElementById("addCatBtn").addEventListener("click", () => {
    const inp = document.getElementById("newCatLabel");
    const label = inp.value.trim();
    if (!label) return;
    content.collections.categories.push({ id: `cat-${Date.now()}`, label });
    inp.value = "";
    setDirty(true);
    renderCategoriesDrawer();
    renderPieces();
  });

  // Confirm modal
  document.getElementById("confirmCancel").addEventListener("click", closeConfirm);
  document.getElementById("confirmOk").addEventListener("click", () => {
    if (confirmCallback) confirmCallback();
    closeConfirm();
  });

  // Backup export / import
  document.getElementById("exportJsonBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `site-content-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    showToast("فایل پشتیبان دانلود شد.");
  });

  document.getElementById("importJsonInput").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (!parsed.meta || !parsed.collections || !Array.isArray(parsed.collections.items)) {
        throw new Error("ساختار فایل پشتیبان معتبر نیست.");
      }
      content = parsed;
      setDirty(true);
      renderAll();
      showToast("فایل پشتیبان بازیابی شد. برای انتشار نهایی ذخیره کنید.");
    } catch (err) {
      showToast(err.message, "error");
    }
  });

  // Unsaved changes guard
  window.addEventListener("beforeunload", (e) => {
    if (isDirty) {
      e.preventDefault();
      e.returnValue = "";
    }
  });

  // Check existing session
  try {
    await apiJson("/api/admin/session");
    await enterAdmin();
  } catch {
    // Stay on login gate
  }
});
