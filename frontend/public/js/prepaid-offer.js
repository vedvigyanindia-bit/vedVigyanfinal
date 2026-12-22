/* Ved Vigyan — 5 Mukhi Nepali Rudraksha (Arun Valley) Prepaid-Only Page Script */
(function () {
  "use strict";

  /**
   * ════════════════════════════════════════════════════════════════
   *  PRODUCT CONFIG — 5 Mukhi Nepali Rudraksha (Arun Valley)
   *  Add product image paths inside `images: []` once ready.
   * ════════════════════════════════════════════════════════════════
   */
  const PRODUCT_CONFIG = {
    id: "vv_5mukhi_arun_valley_499",
    slug: "5-mukhi-nepali-rudraksha-arun-valley",
    name: "5 Mukhi Nepali Rudraksha (Arun Valley)",
    price: 499, // ₹499 Prepaid Only (Free Delivery)
    mrp: 999,
    siddhiPrice: 101,
    rating: "4.9",
    reviewCount: 418,
    sku: "VV-5M-ARUN-499",

    // Top Hero Banner (clean full artwork, no text overlay)
    banner: {
      desktopImg: "/public/images/banner/5-mukhi-arun-valley-banner.jpg",
      mobileImg: "/public/images/banner/5-mukhi-arun-valley-banner-mob.jpg",
      alt: "Ved Vigyan — 5 Mukhi Nepali Rudraksha (Arun Valley), Blessed by the Grace of Hanuman Ji"
    },

    // Product Gallery Photos (all 8 images from Arun Valley 5 mukhi folder)
    images: [
      {
        src: "/public/images/products/5-mukhi-arun-valley/1.jpeg",
        alt: "5 Mukhi Nepali Rudraksha (Arun Valley) on Palm"
      },
      {
        src: "/public/images/products/5-mukhi-arun-valley/2.jpeg",
        alt: "5 Mukhi Nepali Rudraksha (Arun Valley) Close-Up View"
      },
      {
        src: "/public/images/products/5-mukhi-arun-valley/3.png",
        alt: "Gems & Rudraksha Research Lab Test Certificate"
      },
      {
        src: "/public/images/products/5-mukhi-arun-valley/4.jpeg",
        alt: "Benefits of 5 Mukhi Rudraksha"
      },
      {
        src: "/public/images/products/5-mukhi-arun-valley/5.jpeg",
        alt: "5 Mukhi Rudraksha — Powerful Hanuman Mantra"
      },
      {
        src: "/public/images/products/5-mukhi-arun-valley/6.jpeg",
        alt: "5 Mukhi Rudraksha Ruling Deity, Origin & Details"
      },
      {
        src: "/public/images/products/5-mukhi-arun-valley/7.jpeg",
        alt: "Customer Testimonials for 5 Mukhi Rudraksha"
      },
      {
        src: "/public/images/products/5-mukhi-arun-valley/8.jpeg",
        alt: "Real Experiences from Our Users"
      }
    ],

    // Lab Certificate Preview Image
    certificateImg: "/public/images/products/5-mukhi-arun-valley/3.png",

    // Description HTML (exact content provided by user)
    descriptionHtml: `
      <h3 style="font-family: var(--font-display, Georgia, serif); color: #8a1a23; font-size: 24px; margin: 0 0 12px;">5 Mukhi Nepali Rudraksha – Arun Valley</h3>
      <p>Experience the spiritual essence of the Himalayas with the <strong>5 Mukhi Nepali Rudraksha</strong> from Arun Valley, Nepal. Naturally formed and traditionally valued for its divine association with Lord Shiva, this sacred Rudraksha is considered a symbol of peace, wisdom, balance, and spiritual growth.</p>
      <p>Sourced from the renowned Arun Valley region of Nepal, this Rudraksha is cherished for its natural structure and traditional spiritual significance. According to Hindu traditions, 5 Mukhi Rudraksha is associated with <strong>Lord Kalagni Rudra</strong>, a form of Lord Shiva, and is believed to encourage mental clarity, inner calmness, and positive energy.</p>

      <h4 style="color: #5e0c13; font-size: 18px; margin: 22px 0 10px;">Key Features</h4>
      <ul style="margin: 0; padding-left: 20px; line-height: 1.9;">
        <li><strong>Origin:</strong> Arun Valley, Nepal</li>
        <li><strong>Type:</strong> 5 Mukhi Nepali Rudraksha</li>
        <li><strong>Presiding Deity:</strong> Lord Kalagni Rudra</li>
        <li><strong>Ruling Planet:</strong> Jupiter (Guru)</li>
        <li><strong>Spiritual Significance:</strong> Peace, wisdom, meditation, and self-awareness</li>
        <li><strong>Natural Formation:</strong> Naturally grown Rudraksha bead</li>
      </ul>

      <h4 style="color: #5e0c13; font-size: 18px; margin: 22px 0 10px;">Spiritual Significance</h4>
      <p>Traditionally, 5 Mukhi Rudraksha is worn for spiritual development, meditation, and maintaining a balanced lifestyle. It is widely associated with calmness, mindfulness, devotion, and a deeper connection with Lord Shiva.</p>
      <p style="margin-bottom: 6px;">Bring home the divine blessings of Lord Shiva with the <strong>5 Mukhi Nepali Rudraksha from Arun Valley</strong>.</p>
      <p style="color: #8a1a23; font-weight: 700;">Explore authentic spiritual treasures at Ved Vigyan.</p>
    `,

    // Specification rows (aligned with Key Features)
    specs: [
      ["Origin", "Arun Valley, Nepal"],
      ["Type", "5 Mukhi Nepali Rudraksha"],
      ["Presiding Deity", "Lord Kalagni Rudra (a form of Lord Shiva)"],
      ["Ruling Planet", "Jupiter (Guru)"],
      ["Spiritual Significance", "Peace, wisdom, meditation, and self-awareness"],
      ["Natural Formation", "Naturally grown Rudraksha bead"],
      ["Price & Payment Mode", "₹499 — Prepaid Only · Free Delivery (No COD)"]
    ],

    // Benefits cards
    benefits: [
      { icon: "🕊️", title: "Peace & Inner Calmness", text: "Encourages inner calmness, mental clarity, and a balanced spiritual lifestyle." },
      { icon: "🧘", title: "Meditation & Focus", text: "Traditionally cherished for mindfulness, meditation, and deeper spiritual awareness." },
      { icon: "🛡️", title: "Positive Energy & Balance", text: "Associated with Lord Kalagni Rudra, believed to nurture positive vibrations and protection." },
      { icon: "📚", title: "Wisdom & Growth", text: "Ruled by Jupiter (Guru), symbolizing wisdom, devotion, and steady personal growth." }
    ],

    // FAQs (exact 5 FAQs provided by user)
    faqs: [
      {
        q: "1. What is 5 Mukhi Nepali Rudraksha?",
        a: "5 Mukhi Nepali Rudraksha is a sacred bead associated with Lord Kalagni Rudra, a form of Lord Shiva. It is traditionally valued for peace, wisdom, meditation, and spiritual growth."
      },
      {
        q: "2. What is special about Arun Valley 5 Mukhi Rudraksha?",
        a: "Arun Valley in Nepal is known for its Rudraksha cultivation. This Rudraksha is valued for its Nepali origin, natural formation, and traditional spiritual significance."
      },
      {
        q: "3. Which deity is associated with 5 Mukhi Rudraksha?",
        a: "5 Mukhi Rudraksha is associated with Lord Kalagni Rudra, a form of Lord Shiva. It holds an important place in Hindu spiritual traditions."
      },
      {
        q: "4. Can 5 Mukhi Nepali Rudraksha be worn daily?",
        a: "Yes, 5 Mukhi Nepali Rudraksha is traditionally considered suitable for daily wear. It can be worn as a mala or pendant while following personal spiritual practices."
      },
      {
        q: "5. How should I take care of my 5 Mukhi Rudraksha?",
        a: "Keep your Rudraksha clean and dry. Avoid harsh chemicals, perfumes, and excessive moisture. Store it carefully when not in use to maintain its natural condition."
      }
    ],

    // Reviews (used in both the mini slider widget AND the bottom Reviews Wall)
    reviews: [
      {
        name: "Aditya Verma",
        avatar: "/public/images/reviews/aditya-verma.jpg",
        initials: "AV",
        badge: "Verified Prepaid Buyer",
        stars: "★★★★★",
        text: "Arun Valley 5 Mukhi Rudraksha ki quality dekhkar kaafi satisfied hoon. Finish aur packaging dono proper thi aur certificate bhi saath mila."
      },
      {
        name: "Ramesh S.",
        initials: "RS",
        badge: "Verified Prepaid Buyer",
        stars: "★★★★★",
        text: "Authentic Nepali Rudraksha with genuine lab report. Prepaid checkout via UPI was instant and delivery arrived quickly."
      },
      {
        name: "Priya Sharma",
        initials: "PS",
        badge: "Verified Prepaid Buyer",
        stars: "★★★★★",
        text: "Beautiful packaging, quick dispatch, and very peaceful positive energy during daily meditation. 10/10!"
      },
      {
        name: "Vikram K.",
        initials: "VK",
        badge: "Verified Prepaid Buyer",
        stars: "★★★★★",
        text: "QR code lab certificate verified seamlessly online. Completely genuine Arun Valley bead at ₹499 with free delivery."
      }
    ],

    // Bottom Video Section (YouTube video provided by user)
    video: {
      kicker: "Watch In Action",
      title: "5 Mukhi Nepali Rudraksha (Arun Valley) — Video",
      type: "youtube",
      src: "https://youtu.be/1EgGswgyIE0?si=EF4G8zCY5EApqzSb",
      poster: "",
      placeholderTitle: "Product Video Coming Soon",
      placeholderText: "Video will appear here shortly."
    }
  };

  const CUSTOMER_KEY = "ved_vigyan_checkout_customer_v1";
  const ORDER_KEY = "ved_vigyan_orders_v1";

  let activeImageIndex = 0;
  let activeReviewIndex = 0;
  let reviewTimer = null;

  const $ = (id) => document.getElementById(id);

  function formatINR(num) {
    return "₹" + Number(num || 0).toLocaleString("en-IN");
  }

  function getQty() {
    const input = $("pdpQtyInput");
    return Math.max(1, parseInt(input?.value || "1", 10) || 1);
  }

  function isSiddhiSelected() {
    return Boolean($("siddhiChk")?.checked);
  }

  function buildOrderItems() {
    const qty = getQty();
    const items = [
      {
        id: PRODUCT_CONFIG.id,
        name: `${PRODUCT_CONFIG.name} (Prepaid Only)`,
        qty,
        price: PRODUCT_CONFIG.price,
        image: PRODUCT_CONFIG.images[0]?.src || "",
        url: window.location.pathname
      }
    ];
    if (isSiddhiSelected()) {
      items.push({
        id: `${PRODUCT_CONFIG.id}_siddhi`,
        name: "Siddhi · Pran Pratishtha · Energization",
        qty: 1,
        price: PRODUCT_CONFIG.siddhiPrice,
        image: PRODUCT_CONFIG.certificateImg || "",
        url: window.location.pathname
      });
    }
    return items;
  }

  // Special free-delivery prepaid-only pricing for 5 Mukhi Nepali Rudraksha (Arun Valley)
  // Matches backend calculation in server.js, api/_lib/payments.js, and orderService.js
  function calculateServerTotals(items) {
    const subtotal = items.reduce((sum, it) => sum + Number(it.price || 0) * Number(it.qty || 1), 0);
    return { subtotal, prepaidDiscount: 0, shipping: 0, total: subtotal };
  }

  function showToast(msg) {
    if (window.VedVigyanCart?.toast) {
      window.VedVigyanCart.toast(msg);
      return;
    }
    const toast = $("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3200);
  }

  /* ─── 1. Populate Banner & Product Details ─── */
  function renderPageContent() {
    document.title = `${PRODUCT_CONFIG.name} | Ved Vigyan`;

    // Banner (clean artwork, no overlay)
    const b = PRODUCT_CONFIG.banner;
    if ($("poBannerDesktopImg")) {
      $("poBannerDesktopImg").src = b.desktopImg;
      $("poBannerDesktopImg").alt = b.alt;
    }
    if ($("poBannerMobileSource")) $("poBannerMobileSource").srcset = b.mobileImg;

    // Product Title & Price
    if ($("productTitle")) $("productTitle").textContent = PRODUCT_CONFIG.name;
    const discountPct = Math.round(((PRODUCT_CONFIG.mrp - PRODUCT_CONFIG.price) / PRODUCT_CONFIG.mrp) * 100);
    if ($("pdpRating")) {
      $("pdpRating").innerHTML = `<span style="color:#f59e0b; font-size:15px;">★★★★★</span> <strong style="color:#1a1a1a;">${PRODUCT_CONFIG.rating}</strong> <span style="color:#666;">(${PRODUCT_CONFIG.reviewCount} verified reviews)</span>`;
    }
    if ($("productPrice")) {
      $("productPrice").innerHTML = `
        <span class="po-price-now">${formatINR(PRODUCT_CONFIG.price)}</span>
        <span class="po-price-mrp">${formatINR(PRODUCT_CONFIG.mrp)}</span>
        <span class="po-price-save">${discountPct}% OFF</span>
        <span class="po-price-prepaid-tag">Prepaid Only</span>
      `;
    }
    if ($("pdpCertDownloadBtn")) $("pdpCertDownloadBtn").href = PRODUCT_CONFIG.certificateImg;
    if ($("productCertImg")) $("productCertImg").src = PRODUCT_CONFIG.certificateImg;

    // Sticky bar preview
    const stickyImg = $("poStickyImg");
    if (stickyImg) {
      if (PRODUCT_CONFIG.images.length > 0) {
        stickyImg.src = PRODUCT_CONFIG.images[0].src;
        stickyImg.style.display = "block";
      } else {
        stickyImg.style.display = "none";
      }
    }
    if ($("poStickyTitle")) $("poStickyTitle").textContent = PRODUCT_CONFIG.name;
    if ($("poStickyPrice")) $("poStickyPrice").textContent = `${formatINR(PRODUCT_CONFIG.price)} · Free Delivery · Prepaid`;

    // Gallery
    renderGallery();

    // Tabs Content
    if ($("productDesc")) $("productDesc").innerHTML = PRODUCT_CONFIG.descriptionHtml;
    if ($("poSpecBody")) {
      $("poSpecBody").innerHTML = PRODUCT_CONFIG.specs
        .map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`)
        .join("");
    }
    if ($("pdpBenefitsGrid")) {
      $("pdpBenefitsGrid").innerHTML = PRODUCT_CONFIG.benefits
        .map(
          (item) => `
          <div class="pdp-benefit-card">
            <div class="pdp-benefit-icon">${item.icon}</div>
            <h4>${item.title}</h4>
            <p>${item.text}</p>
          </div>`
        )
        .join("");
    }
    if ($("pdpFaqs")) {
      $("pdpFaqs").innerHTML = PRODUCT_CONFIG.faqs
        .map(
          (faq, idx) => `
          <div class="pdp-faq-accordion-item${idx === 0 ? " active" : ""}">
            <div class="pdp-faq-accordion-header" role="button" tabindex="0" aria-expanded="${idx === 0 ? "true" : "false"}">
              <span>${faq.q}</span>
              <span class="pdp-faq-toggle-icon" aria-hidden="true">${idx === 0 ? "−" : "+"}</span>
            </div>
            <div class="pdp-faq-accordion-body">${faq.a}</div>
          </div>`
        )
        .join("");

      $("pdpFaqs")
        .querySelectorAll(".pdp-faq-accordion-header")
        .forEach((header) => {
          const toggle = () => {
            const item = header.closest(".pdp-faq-accordion-item");
            if (!item) return;
            const isOpen = item.classList.toggle("active");
            header.setAttribute("aria-expanded", String(isOpen));
            const icon = header.querySelector(".pdp-faq-toggle-icon");
            if (icon) icon.textContent = isOpen ? "−" : "+";
          };
          header.addEventListener("click", toggle);
          header.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggle();
            }
          });
        });
    }

    // Reviews Wall
    if ($("poReviewsGrid")) {
      $("poReviewsGrid").innerHTML = PRODUCT_CONFIG.reviews
        .map(
          (r) => `
          <div class="vv-user-rev-card">
            <div class="vv-rev-author-row">
              ${
                r.avatar
                  ? `<img src="${r.avatar}" alt="${r.name}" class="lux-review-avatar" />`
                  : `<div class="vv-rev-avatar">${r.initials || "★"}</div>`
              }
              <div>
                <div style="font-weight:700; color:#1a0809">${r.name}</div>
                <div class="vv-verified-badge">✓ ${r.badge}</div>
              </div>
            </div>
            <div class="lux-review-stars">${r.stars}</div>
            <p class="lux-review-text">"${r.text}"</p>
          </div>`
        )
        .join("");
    }

    // Mini Review Slider
    renderMiniReview(0);
    reviewTimer = setInterval(() => changeMiniReview(1), 5000);

    // Video Section
    renderVideoSection();
  }

  function renderGallery() {
    const imgs = PRODUCT_CONFIG.images || [];
    const gallery = $("pdpGallery");
    const strip = $("poThumbStrip");
    if (!gallery) return;

    if (!imgs.length) {
      gallery.className = "po-gallery-empty";
      gallery.innerHTML = `
        <div class="po-gallery-empty-icon" aria-hidden="true">📷</div>
        <h3>Product Photos Coming Soon</h3>
        <p>Images for 5 Mukhi Nepali Rudraksha (Arun Valley) will be added here shortly.</p>
      `;
      if (strip) strip.innerHTML = "";
      return;
    }

    gallery.className = "po-gallery-main";
    const initialImg = imgs[activeImageIndex];
    const isCertImg = (src) => /\/3\.png$/i.test(src);
    gallery.innerHTML = `
      <span class="po-gallery-badge">Prepaid Only</span>
      <img id="productImg" src="${initialImg.src}" alt="${initialImg.alt}" width="600" height="600" style="${isCertImg(initialImg.src) ? "object-fit:contain;background:#fff;padding:12px;" : ""}" />
    `;
    const mainImg = $("productImg");
    mainImg?.addEventListener("click", () => {
      if ($("poLightboxImg")) $("poLightboxImg").src = mainImg.src;
      $("poLightbox")?.classList.add("is-open");
    });

    if (strip) {
      strip.innerHTML = imgs
        .map(
          (img, i) => `
          <button type="button" class="po-thumb-btn${i === activeImageIndex ? " is-active" : ""}" data-idx="${i}" aria-label="View image ${i + 1}">
            <img src="${img.src}" alt="${img.alt}" loading="lazy" style="${isCertImg(img.src) ? "object-fit:contain;background:#fff;" : ""}" />
          </button>`
        )
        .join("");
      strip.querySelectorAll(".po-thumb-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeImageIndex = Number(btn.dataset.idx);
          const selected = imgs[activeImageIndex];
          if (mainImg) {
            mainImg.src = selected.src;
            mainImg.alt = selected.alt;
            if (isCertImg(selected.src)) {
              mainImg.style.objectFit = "contain";
              mainImg.style.background = "#fff";
              mainImg.style.padding = "12px";
            } else {
              mainImg.style.objectFit = "";
              mainImg.style.background = "";
              mainImg.style.padding = "";
            }
          }
          strip.querySelectorAll(".po-thumb-btn").forEach((b, j) => {
            b.classList.toggle("is-active", j === activeImageIndex);
          });
        });
      });
    }
  }

  function renderMiniReview(index) {
    const list = PRODUCT_CONFIG.reviews;
    if (!list.length) return;
    activeReviewIndex = (index + list.length) % list.length;
    const r = list[activeReviewIndex];
    if ($("pdpRevAvatar")) $("pdpRevAvatar").textContent = r.initials || "★";
    if ($("pdpRevName")) $("pdpRevName").textContent = r.name;
    if ($("pdpRevStars")) $("pdpRevStars").textContent = r.stars;
    if ($("pdpRevText")) $("pdpRevText").textContent = r.text;
    if ($("pdpRevCounter")) $("pdpRevCounter").textContent = `${activeReviewIndex + 1} / ${list.length}`;
  }

  function changeMiniReview(delta) {
    clearInterval(reviewTimer);
    renderMiniReview(activeReviewIndex + delta);
    reviewTimer = setInterval(() => changeMiniReview(1), 5000);
  }
  window.changePrepaidReview = changeMiniReview;

  function toYouTubeEmbed(url) {
    if (!url) return "";
    if (url.includes("youtu.be/")) {
      const id = url.split("youtu.be/")[1].split(/[?&]/)[0];
      return `https://www.youtube.com/embed/${id}?rel=0`;
    }
    if (url.includes("youtube.com/watch")) {
      const id = new URLSearchParams(url.split("?")[1] || "").get("v");
      return id ? `https://www.youtube.com/embed/${id}?rel=0` : url;
    }
    return url;
  }

  function renderVideoSection() {
    const v = PRODUCT_CONFIG.video;
    if ($("poVideoKicker")) $("poVideoKicker").textContent = v.kicker;
    if ($("poVideoTitle")) $("poVideoTitle").textContent = v.title;
    const frame = $("poVideoFrame");
    if (!frame) return;

    if (!v.src) {
      frame.innerHTML = `
        <div class="po-video-placeholder">
          <div class="po-video-play-ring" aria-hidden="true">▶</div>
          <h3>${v.placeholderTitle}</h3>
          <p>${v.placeholderText}</p>
        </div>`;
      return;
    }

    if (v.type === "youtube" || /youtube\.com|youtu\.be/i.test(v.src)) {
      frame.innerHTML = `<iframe src="${toYouTubeEmbed(v.src)}" title="${v.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    } else {
      frame.innerHTML = `<video src="${v.src}" poster="${v.poster || ""}" controls playsinline preload="metadata"></video>`;
    }
  }

  /* ─── 2. Tabs ─── */
  window.switchPrepaidTab = function switchPrepaidTab(btn) {
    const targetId = btn.getAttribute("data-tab");
    document.querySelectorAll(".pdp-tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".pdp-tab-panel").forEach((p) => {
      p.classList.remove("active");
    });
    btn.classList.add("active");
    const panel = $(targetId);
    if (panel) {
      panel.classList.add("active");
    }
  };

  /* ─── 3. Countdown Timer ─── */
  function initCountdown() {
    let remaining = 23 * 3600 + 26 * 60 + 55;
    const hEl = document.querySelector("[data-count-h]");
    const mEl = document.querySelector("[data-count-m]");
    const sEl = document.querySelector("[data-count-s]");
    if (!hEl || !mEl || !sEl) return;

    const tick = () => {
      const h = Math.floor(remaining / 3600);
      const m = Math.floor((remaining % 3600) / 60);
      const s = remaining % 60;
      hEl.textContent = String(h).padStart(2, "0");
      mEl.textContent = String(m).padStart(2, "0");
      sEl.textContent = String(s).padStart(2, "0");
      if (remaining > 0) remaining -= 1;
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ─── 4. Prepaid-Only Razorpay Checkout Modal ─── */
  function updateModalSummary() {
    const container = $("poModalSummary");
    if (!container) return;

    const items = buildOrderItems();
    const { total } = calculateServerTotals(items);

    const itemRows = items
      .map(
        (it) => `
        <div class="po-summary-row">
          <span>${it.name} × ${it.qty}</span>
          <strong>${formatINR(it.price * it.qty)}</strong>
        </div>`
      )
      .join("");

    container.innerHTML = `
      ${itemRows}
      <div class="po-summary-row discount">
        <span>Delivery Charges</span>
        <span>FREE (₹0)</span>
      </div>
      <div class="po-summary-row total">
        <span>Payable Online (Prepaid Only)</span>
        <span>${formatINR(total)}</span>
      </div>
    `;

    const submitBtn = $("poPaySubmitBtn");
    if (submitBtn && !submitBtn.disabled) {
      submitBtn.textContent = `Pay ${formatINR(total)} Securely (Prepaid Only)`;
    }
  }

  function prefillCustomerForm() {
    const form = $("poPrepaidForm");
    if (!form) return;
    try {
      const saved = JSON.parse(localStorage.getItem(CUSTOMER_KEY) || "{}");
      ["name", "phone", "email", "address", "city", "state", "pincode"].forEach((key) => {
        if (form.elements[key] && typeof saved[key] === "string") {
          form.elements[key].value = saved[key];
        }
      });
    } catch {
      // Ignore storage errors
    }
  }

  function openCheckoutModal() {
    hideModalError();
    prefillCustomerForm();
    updateModalSummary();
    $("poModalBackdrop")?.classList.add("is-open");
    $("poModalBackdrop")?.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeCheckoutModal() {
    $("poModalBackdrop")?.classList.remove("is-open");
    $("poModalBackdrop")?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function showModalError(msg) {
    const el = $("poModalError");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
  }

  function hideModalError() {
    const el = $("poModalError");
    if (!el) return;
    el.textContent = "";
    el.classList.remove("is-visible");
  }

  async function postJson(url, payload) {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(data.error || data.message || `Server error (${response.status})`);
    }
    return data;
  }

  async function handlePrepaidSubmit(e) {
    e.preventDefault();
    hideModalError();
    const form = e.target;
    const submitBtn = $("poPaySubmitBtn");

    const customer = {
      name: String(form.elements.name?.value || "").trim(),
      phone: String(form.elements.phone?.value || "").trim(),
      email: String(form.elements.email?.value || "").trim(),
      address: String(form.elements.address?.value || "").trim(),
      city: String(form.elements.city?.value || "").trim(),
      state: String(form.elements.state?.value || "").trim(),
      pincode: String(form.elements.pincode?.value || "").trim()
    };

    if (
      !customer.name ||
      !customer.phone ||
      !customer.email ||
      !customer.address ||
      !customer.city ||
      !customer.state ||
      !customer.pincode
    ) {
      showModalError("Please fill in all required delivery details.");
      return;
    }

    if (typeof window.Razorpay !== "function") {
      showModalError("Payment gateway failed to load. Please refresh and try again.");
      return;
    }

    const items = buildOrderItems();
    const totals = calculateServerTotals(items);

    try {
      localStorage.setItem(CUSTOMER_KEY, JSON.stringify(customer));
    } catch {
      // Ignore storage errors
    }

    try {
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Opening Razorpay...";
      }

      const orderData = await postJson("/api/payments/create-order", {
        customer,
        items
      });

      const completedOrder = await new Promise((resolve, reject) => {
        const razorpay = new window.Razorpay({
          key: orderData.keyId,
          amount: orderData.razorpayOrder.amount,
          currency: orderData.razorpayOrder.currency,
          name: "Ved Vigyan",
          description: `${PRODUCT_CONFIG.name} (Prepaid Only)`,
          order_id: orderData.razorpayOrder.id,
          prefill: {
            name: customer.name,
            contact: customer.phone,
            email: customer.email
          },
          notes: {
            payment_mode: "PREPAID_ONLY",
            address: customer.address,
            city: customer.city,
            pincode: customer.pincode
          },
          theme: { color: "#8a1a23" },
          handler: async function (paymentResponse) {
            try {
              const verified = await postJson("/api/payments/verify", {
                customer,
                items,
                payment: paymentResponse
              });
              resolve(verified.order);
            } catch (verifyErr) {
              reject(verifyErr);
            }
          },
          modal: {
            ondismiss: () => reject(new Error("Payment was cancelled."))
          }
        });

        razorpay.on("payment.failed", (event) => {
          reject(new Error(event?.error?.description || "Payment failed. Please try again."));
        });

        razorpay.open();
      });

      const finalOrder = { ...completedOrder, total: totals.total, payment: "razorpay" };
      try {
        const existing = JSON.parse(localStorage.getItem(ORDER_KEY) || "[]");
        localStorage.setItem(ORDER_KEY, JSON.stringify([finalOrder, ...existing].slice(0, 10)));
        sessionStorage.setItem("ved_vigyan_last_order", JSON.stringify(finalOrder));
      } catch {
        // Ignore storage errors
      }

      window.location.href = `/thank-you.html?orderId=${encodeURIComponent(
        finalOrder.orderId || finalOrder.id || ""
      )}`;
    } catch (err) {
      showModalError(err.message || "Unable to complete prepaid payment.");
      showToast(err.message || "Payment cancelled or failed");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        updateModalSummary();
      }
    }
  }

  /* ─── 5. Event Binding ─── */
  function bindEvents() {
    $("pdpQtyDec")?.addEventListener("click", () => {
      const input = $("pdpQtyInput");
      if (input) input.value = Math.max(1, getQty() - 1);
    });
    $("pdpQtyInc")?.addEventListener("click", () => {
      const input = $("pdpQtyInput");
      if (input) input.value = getQty() + 1;
    });

    $("buyNowBtn")?.addEventListener("click", openCheckoutModal);
    $("poStickyBtn")?.addEventListener("click", openCheckoutModal);

    $("poModalClose")?.addEventListener("click", closeCheckoutModal);
    $("poModalBackdrop")?.addEventListener("click", (e) => {
      if (e.target === $("poModalBackdrop")) closeCheckoutModal();
    });

    $("poPrepaidForm")?.addEventListener("submit", handlePrepaidSubmit);

    $("poLightboxClose")?.addEventListener("click", () => {
      $("poLightbox")?.classList.remove("is-open");
    });
    $("poLightbox")?.addEventListener("click", (e) => {
      if (e.target === $("poLightbox")) $("poLightbox")?.classList.remove("is-open");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeCheckoutModal();
        $("poLightbox")?.classList.remove("is-open");
      }
    });

    const stickyBar = $("poStickyBar");
    window.addEventListener(
      "scroll",
      () => {
        if (!stickyBar) return;
        stickyBar.classList.toggle("is-visible", window.scrollY > 560);
      },
      { passive: true }
    );
  }

  function init() {
    renderPageContent();
    initCountdown();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
