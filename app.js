/* =====================================================================
   YALLA EAT — Promotional Landing Page Logic
   Snow canvas • Trilingual i18n • Role feature tabs • 10 real screenshots
   Lightbox • Live 15% commission calculator • Interactive Tasbih • FAQ
   ===================================================================== */

(function () {
  "use strict";

  const CFG = window.YALLA_LANDING_CONFIG || {};
  const I18N = window.YALLA_I18N || {};

  let currentLang = localStorage.getItem("yalla_landing_lang") || (CFG.defaults && CFG.defaults.language) || "ar";
  if (!I18N[currentLang]) currentLang = "ar";

  let currentRole = "customer";
  let currentFaqRole = "customer";
  let currentShotFilter = "all";
  let currentLightboxIndex = 0;

  // Tasbih state
  let tasbihCount = 0;
  let tasbihTotal = 0;
  let activeDhikr = "سبحان الله";

  // Snow state
  const storedSnow = localStorage.getItem("yalla_landing_snow");
  let snowEnabled = storedSnow === null ? !!(CFG.defaults && CFG.defaults.winterSnowEnabled) : storedSnow === "1";

  // ==================== APPLY CONFIG LINKS ====================
  function applyConfigLinks() {
    const dl = CFG.downloads || {};
    const contact = CFG.contact || {};
    const ver = CFG.appVersion || "v2.5.0";
    const waUrl = `https://wa.me/${contact.whatsappNumber || "212623422858"}?text=${encodeURIComponent(
      "السلام عليكم، أريد رابط تحميل تطبيق YALLA EAT أو مساعدة في التثبيت."
    )}`;

    const setHref = (id, url) => {
      const el = document.getElementById(id);
      if (el && url) el.href = url;
    };

    setHref("heroCustomerDl", dl.customerDriverApkUrl || "#download");
    setHref("heroPartnerDl", dl.partnerApkUrl || "#download");
    setHref("cardCustomerDl", dl.customerDriverApkUrl || waUrl);
    setHref("cardPartnerDl", dl.partnerApkUrl || waUrl);
    setHref("whatsappSupportBtn", waUrl);
    setHref("footerWhatsapp", waUrl);
    const footerTel = document.getElementById("footerWhatsapp");
    if (footerTel && contact.whatsappDisplay) footerTel.textContent = contact.whatsappDisplay;

    const cMeta = document.getElementById("cardCustomerMeta");
    if (cMeta) cMeta.textContent = `${ver} • ${dl.customerDriverSize || "Android 8.0+"}`;
    const pMeta = document.getElementById("cardPartnerMeta");
    if (pMeta) pMeta.textContent = `${ver} • ${dl.partnerSize || "Android 8.0+"}`;
    const hCMeta = document.getElementById("heroCustomerMeta");
    if (hCMeta) hCMeta.textContent = `APK ${ver} • ${dl.customerDriverSize || "Android 8.0+"}`;
  }

  // ==================== TRANSLATIONS ====================
  function t() {
    return I18N[currentLang] || I18N.ar;
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    localStorage.setItem("yalla_landing_lang", lang);

    const dict = t();
    document.documentElement.lang = lang === "fr" ? "fr" : "ar";
    document.documentElement.dir = dict.dir || "rtl";
    document.title = dict.pageTitle || "YALLA EAT";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        if (dict[key].includes("<")) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      if (dict[key]) el.setAttribute("title", dict[key]);
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
    });

    renderRoleFeatures();
    renderMatrix();
    renderScreenshots();
    renderSecurity();
    renderFaq();
    updateCalculator();
  }

  // ==================== RENDERERS ====================
  function renderRoleFeatures() {
    const host = document.getElementById("rolePanels");
    if (!host) return;
    const list = (t().featuresByRole && t().featuresByRole[currentRole]) || [];
    host.innerHTML = list
      .map(
        (item) => `
      <article class="feat-card">
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.desc)}</p>
      </article>`
      )
      .join("");
  }

  function renderMatrix() {
    const host = document.getElementById("matrixGrid");
    if (!host) return;
    const items = t().matrixItems || [];
    host.innerHTML = items
      .map(
        (txt) => `
      <div class="matrix-item">
        <span class="mi-check" aria-hidden="true">✓</span>
        <span>${escapeHtml(txt)}</span>
      </div>`
      )
      .join("");
  }

  const SHOT_GROUPS = ["customer", "ramadan", "driver", "partner"];

  function renderScreenshots() {
    const host = document.getElementById("screensGrid");
    if (!host) return;
    const dict = t();
    const all = dict.screens || [];
    const roles = currentShotFilter === "all" ? SHOT_GROUPS : [currentShotFilter];

    host.innerHTML = roles
      .map((role) => {
        const items = all
          .map((s, idx) => ({ ...s, idx }))
          .filter((s) => s.role === role);
        if (!items.length) return "";
        const filterKey = "filter" + role.charAt(0).toUpperCase() + role.slice(1);
        const label = String(dict[filterKey] || role).replace(/\s*\(\d+\)\s*$/, "");
        return `
        <section class="shot-group">
          <div class="shot-group-head">
            <h3>${escapeHtml(label)}</h3>
            <span class="shot-group-count" dir="ltr">${items.length}</span>
          </div>
          <div class="shots-row" data-count="${items.length}">
            ${items
              .map(
                (s) => `
            <article class="screen-card" data-screen-idx="${s.idx}" tabindex="0" role="button" aria-label="${escapeHtml(s.title)}">
              <div class="screen-frame">
                <span class="screen-notch" aria-hidden="true"></span>
                <img src="assets/screens/${s.file}" alt="${escapeHtml(s.title)}" loading="lazy" />
                <span class="screen-zoom" aria-hidden="true">⤢</span>
              </div>
              <div class="screen-meta">
                <span class="screen-role-badge">${escapeHtml(s.badge)}</span>
                <h3>${escapeHtml(s.title)}</h3>
              </div>
            </article>`
              )
              .join("")}
          </div>
        </section>`;
      })
      .join("");

    host.querySelectorAll(".screen-card").forEach((card) => {
      const open = () => openLightbox(Number(card.getAttribute("data-screen-idx")));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderSecurity() {
    const host = document.getElementById("secGrid");
    if (!host) return;
    const cards = t().securityCards || [];
    host.innerHTML = cards
      .map(
        (c) => `
      <article class="sec-card">
        <span class="sec-badge">${escapeHtml(c.badge)}</span>
        <h3>${escapeHtml(c.title)}</h3>
        <p>${escapeHtml(c.desc)}</p>
      </article>`
      )
      .join("");
  }

  function renderFaq() {
    const host = document.getElementById("faqList");
    if (!host) return;
    const items = (t().faqs && t().faqs[currentFaqRole]) || [];
    host.innerHTML = items
      .map(
        (f, i) => `
      <div class="faq-item ${i === 0 ? "is-open" : ""}">
        <button type="button" class="faq-q" aria-expanded="${i === 0 ? "true" : "false"}">
          <span>${escapeHtml(f.q)}</span>
          <span class="faq-plus" aria-hidden="true">+</span>
        </button>
        <div class="faq-a">${escapeHtml(f.a)}</div>
      </div>`
      )
      .join("");

    host.querySelectorAll(".faq-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  // ==================== LIGHTBOX ====================
  const lb = document.getElementById("lightbox");
  const lbImage = document.getElementById("lbImage");
  const lbBadge = document.getElementById("lbBadge");
  const lbTitle = document.getElementById("lbTitle");
  const lbDesc = document.getElementById("lbDesc");
  const lbCounter = document.getElementById("lbCounter");

  function openLightbox(idx) {
    const screens = t().screens || [];
    if (!screens.length) return;
    currentLightboxIndex = (idx + screens.length) % screens.length;
    const s = screens[currentLightboxIndex];
    lbImage.src = `assets/screens/${s.file}`;
    lbImage.alt = s.title;
    lbBadge.textContent = s.badge;
    lbTitle.textContent = s.title;
    lbDesc.textContent = s.desc;
    lbCounter.textContent = `${currentLightboxIndex + 1} / ${screens.length}`;
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  // ==================== LIVE COMMISSION CALCULATOR ====================
  const subtotalRange = document.getElementById("subtotalRange");
  const feeRange = document.getElementById("feeRange");

  function updateCalculator() {
    if (!subtotalRange || !feeRange) return;
    const cur = t().currency || "د.م";
    const rate = (CFG.pricing && CFG.pricing.commissionPercent) || 15;
    const minFee = (CFG.pricing && CFG.pricing.minDeliveryFee) || 15;

    const sub = Number(subtotalRange.value);
    const fee = Math.max(minFee, Number(feeRange.value));
    const comm = Math.round(sub * rate) / 100;
    const restNet = sub - comm;
    const total = sub + fee;

    document.getElementById("subtotalOut").textContent = `${sub} ${cur}`;
    document.getElementById("feeOut").textContent = `${fee} ${cur}`;
    document.getElementById("resTotal").textContent = `${total.toFixed(2)} ${cur}`;
    document.getElementById("resRestNet").textContent = `${restNet.toFixed(2)} ${cur}`;
    document.getElementById("resComm").textContent = `${comm.toFixed(2)} ${cur}`;
    document.getElementById("resCommFormula").textContent = `${sub} × ${rate}% = ${comm.toFixed(2)}`;
    document.getElementById("resDriver").textContent = `${fee.toFixed(2)} ${cur}`;

    document.getElementById("barRest").style.width = `${((restNet / total) * 100).toFixed(1)}%`;
    document.getElementById("barDriver").style.width = `${((fee / total) * 100).toFixed(1)}%`;
    document.getElementById("barComm").style.width = `${((comm / total) * 100).toFixed(1)}%`;
  }

  // ==================== INTERACTIVE TASBIH ====================
  function setupTasbih() {
    const tapBtn = document.getElementById("tasbihTapBtn");
    const resetBtn = document.getElementById("tasbihResetBtn");
    const countEl = document.getElementById("tasbihCount");
    const cycleEl = document.getElementById("tasbihCycle");
    const dhikrEl = document.getElementById("tasbihDhikr");
    const totalEl = document.getElementById("tasbihTotal");
    const ringEl = document.getElementById("orbRing");

    if (!tapBtn) return;

    const sync = () => {
      const cycle = tasbihCount % 33;
      countEl.textContent = tasbihCount;
      cycleEl.textContent = `${cycle} / 33`;
      dhikrEl.textContent = activeDhikr;
      totalEl.textContent = tasbihTotal;
      if (ringEl) ringEl.style.transform = `rotate(${tasbihCount * 11}deg)`;
    };

    tapBtn.addEventListener("click", () => {
      tasbihCount += 1;
      tasbihTotal += 1;
      sync();
      if (navigator.vibrate) navigator.vibrate(14);
    });

    resetBtn.addEventListener("click", () => {
      tasbihCount = 0;
      sync();
    });

    document.querySelectorAll(".dhikr-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll(".dhikr-pill").forEach((p) => p.classList.remove("is-active"));
        pill.classList.add("is-active");
        activeDhikr = pill.getAttribute("data-dhikr");
        tasbihCount = 0;
        sync();
      });
    });

    sync();
  }

  // ==================== SUBTLE WINTER SNOW CANVAS ====================
  function setupSnow() {
    const canvas = document.getElementById("snowCanvas");
    const btn = document.getElementById("snowToggleBtn");
    if (!canvas || !btn) return;
    const ctx = canvas.getContext("2d");

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) snowEnabled = false;

    let width = 0;
    let height = 0;
    let flakes = [];
    let rafId = null;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const targetCount = Math.min(58, Math.max(24, Math.floor(width / 26)));
      flakes = Array.from({ length: targetCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.2 + 0.8,
        speed: Math.random() * 0.65 + 0.25,
        drift: (Math.random() - 0.5) * 0.35,
        alpha: Math.random() * 0.45 + 0.18,
      }));
    }

    function tick() {
      if (!snowEnabled) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.y += f.speed;
        f.x += f.drift + Math.sin(f.y * 0.01) * 0.16;
        if (f.y > height + 6) {
          f.y = -6;
          f.x = Math.random() * width;
        }
        if (f.x < -6) f.x = width + 6;
        if (f.x > width + 6) f.x = -6;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(223, 244, 255, ${f.alpha})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(tick);
    }

    function syncSnowUI() {
      canvas.classList.toggle("is-hidden", !snowEnabled);
      btn.classList.toggle("is-active", snowEnabled);
      btn.setAttribute("aria-pressed", String(snowEnabled));
      if (snowEnabled && !rafId) tick();
      if (!snowEnabled && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
        ctx.clearRect(0, 0, width, height);
      }
    }

    btn.addEventListener("click", () => {
      snowEnabled = !snowEnabled;
      localStorage.setItem("yalla_landing_snow", snowEnabled ? "1" : "0");
      syncSnowUI();
    });

    window.addEventListener("resize", resize);
    resize();
    syncSnowUI();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
    });

    document.querySelectorAll(".role-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".role-tab").forEach((x) => {
          x.classList.remove("is-active");
          x.setAttribute("aria-selected", "false");
        });
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");
        currentRole = tab.getAttribute("data-role");
        renderRoleFeatures();
      });
    });

    document.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("is-active"));
        chip.classList.add("is-active");
        currentShotFilter = chip.getAttribute("data-shot-filter");
        renderScreenshots();
      });
    });

    document.querySelectorAll(".faq-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".faq-tab").forEach((x) => x.classList.remove("is-active"));
        tab.classList.add("is-active");
        currentFaqRole = tab.getAttribute("data-faq-role");
        renderFaq();
      });
    });

    document.querySelectorAll("[data-open-screen]").forEach((el) => {
      el.addEventListener("click", () => openLightbox(Number(el.getAttribute("data-open-screen"))));
    });

    if (subtotalRange && feeRange) {
      subtotalRange.addEventListener("input", () => {
        document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("is-active"));
        updateCalculator();
      });
      feeRange.addEventListener("input", () => {
        document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("is-active"));
        updateCalculator();
      });
      document.querySelectorAll(".preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          document.querySelectorAll(".preset-btn").forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          subtotalRange.value = btn.getAttribute("data-sub");
          feeRange.value = btn.getAttribute("data-fee");
          updateCalculator();
        });
      });
    }

    document.getElementById("lbClose")?.addEventListener("click", closeLightbox);
    document.getElementById("lightboxBackdrop")?.addEventListener("click", closeLightbox);
    document.getElementById("lbPrev")?.addEventListener("click", () => openLightbox(currentLightboxIndex - 1));
    document.getElementById("lbNext")?.addEventListener("click", () => openLightbox(currentLightboxIndex + 1));

    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox(document.dir === "rtl" ? currentLightboxIndex + 1 : currentLightboxIndex - 1);
      if (e.key === "ArrowRight") openLightbox(document.dir === "rtl" ? currentLightboxIndex - 1 : currentLightboxIndex + 1);
    });

    const menuBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    if (menuBtn && navLinks) {
      menuBtn.addEventListener("click", () => {
        const open = navLinks.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      navLinks.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          navLinks.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  // Init
  applyConfigLinks();
  applyLanguage(currentLang);
  bindEvents();
  setupTasbih();
  setupSnow();
})();
