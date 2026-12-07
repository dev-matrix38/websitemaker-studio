/* ==========================================================================
   Agency Website — Central Brand Config & Interactive Behavior
   Update BRAND_CONFIG below once you finalize your domain/agency name!
   ========================================================================== */

const BRAND_CONFIG = {
  name: "WebsiteMaker Studio",
  tagline: "Pan-India Web Agency",
  domainText: "websitemaker.co.in",
  founder: "Sachin Kumar",
  whatsappNumber: "919570151834",
  phoneDisplay: "+91 9570151834",
};

(function () {
  // 0. Sync brand placeholders if data-brand attributes are present
  document.querySelectorAll("[data-brand-name]").forEach((el) => {
    el.textContent = BRAND_CONFIG.name;
  });
  document.querySelectorAll("[data-brand-domain]").forEach((el) => {
    el.textContent = BRAND_CONFIG.domainText;
  });

  // 1. Mobile navigation toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("mobile-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 1b. Glassy floating header scroll state + Scroll-Spy active nav links
  const siteHeader = document.querySelector(".site-header");
  if (siteHeader && document.body.classList.contains("home-page")) {
    const syncScroll = () => {
      siteHeader.classList.toggle("scrolled", window.scrollY > 40);
    };
    window.addEventListener("scroll", syncScroll, { passive: true });
    syncScroll();

    const sections = document.querySelectorAll("section[data-nav-section]");
    const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

    if (sections.length && navAnchors.length) {
      const updateActiveNav = () => {
        const scrollPos = window.scrollY + 130;
        let currentId = sections[0].getAttribute("id");

        sections.forEach((sec) => {
          if (sec.offsetTop <= scrollPos) {
            currentId = sec.getAttribute("id");
          }
        });

        navAnchors.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
        });
      };

      window.addEventListener("scroll", updateActiveNav, { passive: true });
      updateActiveNav();

      navAnchors.forEach((a) => {
        a.addEventListener("click", () => {
          if (navLinks && navLinks.classList.contains("mobile-open")) {
            navLinks.classList.remove("mobile-open");
            if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
          }
        });
      });
    }
  }

  // 2. Portfolio category filtering
  const filterBtns = document.querySelectorAll("[data-filter]");
  const portfolioCards = document.querySelectorAll("[data-category]");

  if (filterBtns.length && portfolioCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        portfolioCards.forEach((card) => {
          const cat = card.getAttribute("data-category");
          card.style.display = target === "all" || cat === target ? "flex" : "none";
        });
      });
    });
  }

  // 3. Portfolio detail modal
  const modal = document.getElementById("projectModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalCategory = document.getElementById("modalCategory");
  const modalDesc = document.getElementById("modalDesc");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalLiveLink = document.getElementById("modalLiveLink");
  const modalClose = document.getElementById("modalClose");

  const projectData = {
    "royal-dine": {
      title: "The Royal Dine & Luxury Lounge",
      category: "Hospitality & Restaurant",
      desc: "Designed for an upscale dining venue in Connaught Place, New Delhi, featuring a digital menu, table booking call-to-action, and direct WhatsApp food ordering.",
      highlights: [
        "Zero-commission direct WhatsApp ordering flow",
        "Mobile-first digital menu & luxury gallery",
        "Instant table reservation inquiry",
      ],
      liveUrl: "https://dev-matrix38.github.io/royal-dine-restaurant/",
    },
    "grand-rajwada": {
      title: "The Grand Rajwada Banquet & Wedding Venue",
      category: "Hospitality & Events",
      desc: "Direct wedding & banquet booking portal built to showcase mandap, lawn, AC rooms, and event capacities with WhatsApp availability checks.",
      highlights: [
        "Photo showcase for mandap, lawn, and banquet halls",
        "Direct WhatsApp 'Check Date Availability' flow",
        "Zero third-party listing commission",
      ],
      liveUrl: "",
    },
    "shree-ram-hostel": {
      title: "Shree Ram Hostel (Boys & Girls PG)",
      category: "PG, Hostel & Real Estate",
      desc: "Clean accommodation portal in Greater Noida featuring room categories, amenities, safety highlights, and quick student visit scheduling.",
      highlights: [
        "Clear room & facility breakdown for parents and students",
        "Location & campus proximity highlights",
        "Direct call and WhatsApp inquiry CTA",
      ],
      liveUrl: "",
    },
    "manya-travels": {
      title: "Manya Tour & Travels",
      category: "Travel & Coaching / Services",
      desc: "Tour package showcase website covering Uttarakhand, Kainchi Dham, and Char Dham Yatra 2026 itineraries with instant trip inquiry.",
      highlights: [
        "Structured day-wise yatra & tour packages",
        "Mobile-friendly inquiry and booking buttons",
        "Fast loading on low-bandwidth mobile networks",
      ],
      liveUrl: "",
    },
    "healthq": {
      title: "HealthQ — Doctor Token Booking",
      category: "Healthcare & Clinics",
      desc: "Smart clinic appointment & token booking web interface helping patients reserve their slot before visiting the clinic.",
      highlights: [
        "Simple patient token & slot booking UX",
        "Reduced waiting room crowding",
        "Clean, accessible mobile layout",
      ],
      liveUrl: "",
    },
    "vansh-khari": {
      title: "Vansh Khari — Bespoke Real Estate Advisory",
      category: "Corporate & Advisory",
      desc: "Modern executive advisory website presenting curated properties, client trust metrics, and private consultation scheduling.",
      highlights: [
        "Minimalist corporate design language",
        "High-trust property & advisory presentation",
        "Lead capture & direct consultation CTA",
      ],
      liveUrl: "",
    },
  };

  document.querySelectorAll("[data-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-project");
      const info = projectData[key];
      if (!info || !modal) return;

      modalTitle.textContent = info.title;
      modalCategory.textContent = info.category;
      modalDesc.textContent = info.desc;
      modalHighlights.innerHTML = info.highlights
        .map((item) => `<li>✓ ${item}</li>`)
        .join("");

      if (info.liveUrl) {
        modalLiveLink.href = info.liveUrl;
        modalLiveLink.style.display = "inline-flex";
      } else {
        modalLiveLink.style.display = "none";
      }

      modal.classList.add("open");
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
  }

  // 4. Interactive Website Cost Calculator
  const calcContainer = document.getElementById("costCalculator");
  if (calcContainer) {
    const typeInputs = calcContainer.querySelectorAll('input[name="siteType"]');
    const pageSelect = document.getElementById("calcPages");
    const addonInputs = calcContainer.querySelectorAll('input[name="addon"]');
    const totalEl = document.getElementById("calcTotalPrice");
    const breakdownEl = document.getElementById("calcBreakdown");
    const sendQuoteBtn = document.getElementById("calcWhatsappBtn");

    function updateCalculator() {
      let basePrice = 4999;
      let siteLabel = "Starter Business Website";

      typeInputs.forEach((input) => {
        const label = input.closest(".calc-option");
        if (input.checked) {
          basePrice = Number(input.value);
          siteLabel = input.getAttribute("data-label") || siteLabel;
          if (label) label.classList.add("selected");
        } else if (label) {
          label.classList.remove("selected");
        }
      });

      const pagesCost = pageSelect ? Number(pageSelect.value) : 0;
      const pagesText = pageSelect
        ? pageSelect.options[pageSelect.selectedIndex].text
        : "Up to 5 Pages";

      let addonsCost = 0;
      const selectedAddons = [];
      addonInputs.forEach((input) => {
        const label = input.closest(".calc-option");
        if (input.checked) {
          addonsCost += Number(input.value);
          selectedAddons.push(input.getAttribute("data-label"));
          if (label) label.classList.add("selected");
        } else if (label) {
          label.classList.remove("selected");
        }
      });

      const total = basePrice + pagesCost + addonsCost;
      if (totalEl) {
        totalEl.textContent = "₹" + total.toLocaleString("en-IN");
      }

      if (breakdownEl) {
        breakdownEl.innerHTML = `
          <div><strong>Type:</strong> ${siteLabel}</div>
          <div><strong>Pages:</strong> ${pagesText}</div>
          <div><strong>Add-ons:</strong> ${selectedAddons.length ? selectedAddons.join(", ") : "Standard features"}</div>
        `;
      }

      if (sendQuoteBtn) {
        const msg =
          `Namaste ${BRAND_CONFIG.founder} ji, mujhe website banwani hai.\n` +
          `• Type: ${siteLabel}\n` +
          `• Pages: ${pagesText}\n` +
          `• Add-ons: ${selectedAddons.length ? selectedAddons.join(", ") : "None"}\n` +
          `• Estimated Budget: ₹${total.toLocaleString("en-IN")}`;
        sendQuoteBtn.href = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      }
    }

    typeInputs.forEach((i) => i.addEventListener("change", updateCalculator));
    addonInputs.forEach((i) => i.addEventListener("change", updateCalculator));
    if (pageSelect) pageSelect.addEventListener("change", updateCalculator);
    updateCalculator();
  }

  // 5. FAQ Accordion
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (item) item.classList.toggle("open");
    });
  });

  // 6. Contact / Let's Talk Form -> WhatsApp handoff
  document.querySelectorAll("[data-whatsapp-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector('[name="clientName"]')?.value.trim() || "";
      const phone = form.querySelector('[name="clientPhone"]')?.value.trim() || "";
      const businessType = form.querySelector('[name="businessType"]')?.value || "Business Website";
      const city = form.querySelector('[name="clientCity"]')?.value.trim() || "Not specified";
      const notes = form.querySelector('[name="projectNotes"]')?.value.trim() || "Need a modern website";
      const statusBox = form.querySelector("[data-form-status]");

      const msg =
        `Namaste ${BRAND_CONFIG.name}!\n` +
        `Name: ${name}\n` +
        `Phone: ${phone}\n` +
        `Business: ${businessType}\n` +
        `City: ${city}\n` +
        `Requirement: ${notes}`;

      const waUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      if (statusBox) {
        statusBox.innerHTML =
          `Thank you, <strong>${name}</strong>! Opening WhatsApp (<a href="${waUrl}" target="_blank" rel="noopener" style="color:var(--emerald-bright);text-decoration:underline;">Click here if it didn't open</a>).`;
        statusBox.style.display = "block";
      }
      window.open(waUrl, "_blank", "noopener");
    });
  });

  // 7. Auto-Flowing Dual-Device Showcase Slider (Exact Real-Site Previews)
  const showcaseRoot = document.getElementById("deviceShowcase");
  if (showcaseRoot) {
    const slides = [
      {
        id: "hostel",
        tabLabel: "Shree Ram Hostel (PG)",
        brand: "Shree Ram Hostel",
        brandIconBg: "#E53935",
        navLinks: ["Home", "About Us", "Rooms & Pricing", "Food Menu", "Gallery"],
        ctaText: "Call Now",
        headlinePrefix: "Welcome to ",
        headlineHighlight: "Shree Ram Hostel",
        headlineHighlightColor: "#E53935",
        subTag: "SAFE • CLEAN • COMFORTABLE • BOYS & GIRLS PG (SEPARATE WINGS)",
        photo: "assets/img/demos/shree-ram-intro.webp",
        desc: "Premium paying guest accommodation in Ansal Golf Links, Greater Noida near Knowledge Park colleges. Furnished 3-sharing, 2-sharing & single rooms with 4-time meals, Wi-Fi & 24/7 CCTV.",
        checks: [
          "Friendly & Disciplined Environment",
          "Healthy & Delicious 4-Time Vegetarian Meals",
          "High-Speed Optical Wi-Fi & 24x7 Power Backup",
        ],
        btnPrimary: "Book a Visit / Reserve Room",
        btnSecondary: "Call +91 95407 92121",
        cardMeta: "Ansal Golf Links, Greater Noida • Exact PG Website Layout",
        bg: "#ffffff",
        text: "#1F2937",
        accentBg: "#E53935",
        accentText: "#ffffff",
        liveUrl: "",
      },
      {
        id: "travel",
        tabLabel: "Manya Tour & Travels",
        brand: "Manya Tour & Travels",
        brandIconBg: "#059669",
        navLinks: ["Home", "Char Dham", "Kainchi Dham", "Nainital", "Cabs"],
        ctaText: "Book Yatra",
        headlinePrefix: "Kainchi Dham & ",
        headlineHighlight: "Uttarakhand Yatra 2026",
        headlineHighlightColor: "#059669",
        subTag: "HALDWANI • NAINITAL • CHAR DHAM • VERIFIED FAMILY PACKAGES",
        photo: "assets/img/demos/kainchi-dham.jpg",
        desc: "Trusted Uttarakhand tour & cab operator based in Haldwani offering curated Kainchi Dham darshan, Nainital sightseeing, and Char Dham Yatra packages with experienced hill drivers.",
        checks: [
          "Pickup from Kathgodam, Haldwani & Delhi",
          "Sanitized AC Cabs & Verified Hill Hotels",
          "Zero Middleman Direct WhatsApp Booking",
        ],
        btnPrimary: "Get Yatra Package Quote",
        btnSecondary: "View Cab Tariff",
        cardMeta: "Haldwani & Uttarakhand • Tour & Travel Portal",
        bg: "#ffffff",
        text: "#0f172a",
        accentBg: "#059669",
        accentText: "#ffffff",
        liveUrl: "",
      },
      {
        id: "dine",
        tabLabel: "The Royal Dine",
        brand: "The Royal Dine",
        brandIconBg: "#d97706",
        navLinks: ["Home", "Digital Menu", "Chef Specials", "Gallery", "Reserve"],
        ctaText: "Order Direct",
        headlinePrefix: "Imperial Flavors, ",
        headlineHighlight: "Regal Celebrations.",
        headlineHighlightColor: "#fbbf24",
        subTag: "CONNAUGHT PLACE, NEW DELHI • FINE DINING & DIRECT ORDERING",
        photo: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=720&q=74&fm=webp",
        desc: "Upscale dining experience featuring an interactive QR digital menu, chef specials gallery, instant table reservations, and direct WhatsApp ordering without 25–30% aggregator commissions.",
        checks: [
          "0% Commission Direct WhatsApp Orders",
          "Interactive Mobile Digital QR Menu",
          "Instant Table & Party Reservation Flow",
        ],
        btnPrimary: "View Digital Menu",
        btnSecondary: "Reserve a Table",
        cardMeta: "Connaught Place, New Delhi • Live Restaurant Demo",
        bg: "#0f172a",
        text: "#f8fafc",
        accentBg: "#f59e0b",
        accentText: "#0f172a",
        liveUrl: "https://dev-matrix38.github.io/royal-dine-restaurant/",
      },
      {
        id: "rajwada",
        tabLabel: "The Grand Rajwada",
        brand: "The Grand Rajwada",
        brandIconBg: "#991b1b",
        navLinks: ["Home", "Mandap & Lawn", "AC Rooms", "Gallery", "Contact"],
        ctaText: "Check Dates",
        headlinePrefix: "Welcome to ",
        headlineHighlight: "The Grand Rajwada",
        headlineHighlightColor: "#b91c1c",
        subTag: "LUXURY WEDDING VENUE • MANDAP • LAWN • AC GUEST ROOMS",
        photo: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=720&q=74&fm=webp",
        desc: "Built for wedding venues & banquet halls so families can inspect mandap, lawn, stage decor, and AC rooms on their phone and check available shaadi dates straight on WhatsApp.",
        checks: [
          "HD Mandap, Lawn & Room Showcase",
          "One-Tap WhatsApp Date Availability Check",
          "Zero Third-Party Listing Commissions",
        ],
        btnPrimary: "Check Wedding Dates",
        btnSecondary: "Explore Venue Photos",
        cardMeta: "Luxury Marriage Resort & Banquet Booking Portal",
        bg: "#fffdf7",
        text: "#291515",
        accentBg: "#991b1b",
        accentText: "#ffffff",
        liveUrl: "",
      },
      {
        id: "healthq",
        tabLabel: "HealthQ Clinic",
        brand: "HealthQ",
        brandIconBg: "#0d9488",
        navLinks: ["Home", "Doctors", "Book Token", "Timings", "Contact"],
        ctaText: "Book Token",
        headlinePrefix: "Book Your ",
        headlineHighlight: "Doctor Token Online",
        headlineHighlightColor: "#0d9488",
        subTag: "SMART CLINIC QUEUE • ZERO WAITING CROWD • MOBILE FIRST",
        photo: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=720&q=74&fm=webp",
        desc: "Smart clinic token & OPD scheduling portal allowing patients to check live doctor timings and reserve their consultation token before leaving home.",
        checks: [
          "10-Second Patient Token Reservation",
          "Clear OPD Timings & Clinic Google Map",
          "WhatsApp Confirmation & Reminders",
        ],
        btnPrimary: "Reserve OPD Token",
        btnSecondary: "Check Clinic Timings",
        cardMeta: "Healthcare & Clinic Appointment Portal",
        bg: "#ffffff",
        text: "#0f172a",
        accentBg: "#0d9488",
        accentText: "#ffffff",
        liveUrl: "",
      },
    ];

    const tabsEl = document.getElementById("showcaseTabs");
    const tabletEl = document.getElementById("tabletViewport");
    const phoneEl = document.getElementById("phoneViewport");
    const captionTitle = document.getElementById("showcaseActiveTitle");
    const captionSub = document.getElementById("showcaseActiveSub");
    const liveBtn = document.getElementById("showcaseLiveBtn");
    const prevBtn = document.getElementById("showcasePrev");
    const nextBtn = document.getElementById("showcaseNext");

    let currentIdx = 0;
    let timer = null;

    function renderSlide(idx) {
      currentIdx = (idx + slides.length) % slides.length;
      const s = slides[currentIdx];

      if (tabsEl) {
        tabsEl.querySelectorAll(".showcase-tab").forEach((t, i) => {
          t.classList.toggle("active", i === currentIdx);
        });
      }

      if (tabletEl) {
        tabletEl.style.background = s.bg;
        tabletEl.style.color = s.text;
        tabletEl.innerHTML = `
          <div class="mini-nav">
            <div class="mini-brand">
              <span style="width:20px;height:20px;border-radius:5px;background:${s.brandIconBg};color:#fff;display:inline-grid;place-items:center;font-size:10px;">${s.brand.charAt(0)}</span>
              ${s.brand}
            </div>
            <div class="mini-nav-links">${s.navLinks.map((l) => `<span>${l}</span>`).join("")}</div>
            <div class="mini-nav-cta" style="background:${s.accentBg};color:${s.accentText};">${s.ctaText}</div>
          </div>
          <div class="real-site-head">
            <h4>${s.headlinePrefix}<span style="color:${s.headlineHighlightColor};">${s.headlineHighlight}</span></h4>
            <div class="real-site-sub">${s.subTag}</div>
          </div>
          <div class="real-site-split">
            <img class="real-site-photo" src="${s.photo}" alt="${s.brand}" decoding="async" />
            <div class="real-site-copy">
              <p>${s.desc}</p>
              <ul class="real-site-checks">
                ${s.checks.map((c) => `<li><span>✓</span> ${c}</li>`).join("")}
              </ul>
              <div class="mini-btn-row" style="margin-bottom:0;">
                <span class="mini-btn" style="background:${s.accentBg};color:${s.accentText};">${s.btnPrimary}</span>
                <span class="mini-btn" style="border:1px solid rgba(100,116,139,0.4);">${s.btnSecondary}</span>
              </div>
            </div>
          </div>
        `;
      }

      if (phoneEl) {
        phoneEl.style.background = s.bg;
        phoneEl.style.color = s.text;
        phoneEl.innerHTML = `
          <div class="m-top">
            <span style="display:flex;align-items:center;gap:5px;">
              <span style="width:16px;height:16px;border-radius:4px;background:${s.brandIconBg};color:#fff;display:inline-grid;place-items:center;font-size:9px;">${s.brand.charAt(0)}</span>
              ${s.brand}
            </span>
            <span style="font-size:11px;">📞 ☰</span>
          </div>
          <div class="m-body">
            <div>
              <div class="m-headline">
                ${s.headlinePrefix}<span style="color:${s.headlineHighlightColor};">${s.headlineHighlight}</span>
              </div>
              <img class="m-photo" src="${s.photo}" alt="${s.brand} mobile" />
              <div class="m-checks">
                ${s.checks.slice(0, 2).map((c) => `✓ ${c}`).join("<br/>")}
              </div>
            </div>
            <div>
              <span class="m-cta" style="background:${s.accentBg};color:${s.accentText};">${s.btnPrimary}</span>
              <span class="m-cta-outline">${s.btnSecondary}</span>
            </div>
            <div class="m-wa-badge">WhatsApp</div>
          </div>
        `;
      }

      if (captionTitle) captionTitle.textContent = s.tabLabel;
      if (captionSub) captionSub.textContent = s.cardMeta;
      if (liveBtn) {
        if (s.liveUrl) {
          liveBtn.href = s.liveUrl;
          liveBtn.style.display = "inline-flex";
        } else {
          liveBtn.style.display = "none";
        }
      }
    }

    if (tabsEl) {
      tabsEl.innerHTML = slides
        .map(
          (s, i) =>
            `<button type="button" class="showcase-tab ${i === 0 ? "active" : ""}" data-slide="${i}">${s.tabLabel}</button>`
        )
        .join("");

      tabsEl.querySelectorAll(".showcase-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          renderSlide(Number(btn.getAttribute("data-slide")));
          restartAuto();
        });
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        renderSlide(currentIdx - 1);
        restartAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        renderSlide(currentIdx + 1);
        restartAuto();
      });
    }

    function startAuto() {
      timer = setInterval(() => {
        renderSlide(currentIdx + 1);
      }, 3800);
    }

    function restartAuto() {
      clearInterval(timer);
      startAuto();
    }

    showcaseRoot.addEventListener("mouseenter", () => clearInterval(timer));
    showcaseRoot.addEventListener("mouseleave", startAuto);

    // Preload all showcase slide images so slide transitions never flash blank
    slides.forEach((s) => {
      const preloadImg = new Image();
      preloadImg.src = s.photo;
    });

    renderSlide(0);
    startAuto();
  }

  // 8. 7-Image Smooth Crossfade Background Flow (Instant Local First + Sequential Preload)
  const heroSlideshow = document.getElementById("heroBgSlideshow");
  if (heroSlideshow) {
    const heroBgUrls = [
      "assets/img/hero-bg.jpg",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1280&q=72&fm=webp",
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1280&q=72&fm=webp",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1280&q=72&fm=webp",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1280&q=72&fm=webp",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1280&q=72&fm=webp",
      "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1280&q=72&fm=webp",
    ];

    heroSlideshow.innerHTML =
      `<div class="hero-bg-slide active" style="background-image:url('${heroBgUrls[0]}');"></div>` +
      `<div class="hero-bg-slide"></div>`;

    const layers = heroSlideshow.querySelectorAll(".hero-bg-slide");
    let activeLayer = 0;
    let bgIdx = 0;
    const loadedSet = new Set([heroBgUrls[0]]);

    function preloadNext(url, cb) {
      if (loadedSet.has(url)) {
        if (cb) cb(true);
        return;
      }
      const img = new Image();
      img.onload = () => {
        loadedSet.add(url);
        if (cb) cb(true);
      };
      img.onerror = () => {
        if (cb) cb(false);
      };
      img.src = url;
    }

    // Start preloading slide #2 gently after initial render settles
    setTimeout(() => {
      preloadNext(heroBgUrls[1]);
      setInterval(() => {
        const nextIdx = (bgIdx + 1) % heroBgUrls.length;
        const nextUrl = heroBgUrls[nextIdx];
        preloadNext(nextUrl, (ok) => {
          if (!ok) return;
          const nextLayer = 1 - activeLayer;
          layers[nextLayer].style.backgroundImage = `url('${nextUrl}')`;
          layers[nextLayer].classList.add("active");
          layers[activeLayer].classList.remove("active");
          activeLayer = nextLayer;
          bgIdx = nextIdx;
          // Warm up the following image one step ahead
          preloadNext(heroBgUrls[(nextIdx + 1) % heroBgUrls.length]);
        });
      }, 4500);
    }, 1200);
  }
})();
