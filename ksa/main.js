/* ==========================================================================
   Khubra Al Hawa Co. — Multi-Page Corporate Logic & Bilingual RTL Engine
   Supports EN / AR with localStorage persistence across all active pages.
   ========================================================================== */

(function () {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const LANG_KEY = "khubra_lang";

  const REGIONS = {
    central: {
      en: {
        title: "Central Region",
        desc: "Riyadh retail, airport, controlled-access and commercial destinations, plus regional branch networks.",
        cities: ["Riyadh", "Al Kharj", "Al Quwayiyah", "Al Majma’ah", "Diriyah", "Qassim", "Buraydah", "Unaizah"]
      },
      ar: {
        title: "المنطقة الوسطى",
        desc: "وجهات الرياض التجارية والمطارات والمواقع محدودة الدخول وشبكات الفروع الإقليمية.",
        cities: ["الرياض", "الخرج", "القويعية", "المجمعة", "الدرعية", "القصيم", "بريدة", "عنيزة"]
      }
    },
    western: {
      en: {
        title: "Western Region",
        desc: "Jeddah coastal malls, Makkah, Madinah, Taif, Yanbu, KAEC and university campus environments.",
        cities: ["Jeddah", "Makkah", "Madinah", "Taif", "Yanbu", "KAEC", "Thuwal / KAUST"]
      },
      ar: {
        title: "المنطقة الغربية",
        desc: "مجمعات جدة الساحلية ومكة المكرمة والمدينة المنورة والطائف وينبع ومدينة الملك عبدالله الاقتصادية وكاوست.",
        cities: ["جدة", "مكة المكرمة", "المدينة المنورة", "الطائف", "ينبع", "مدينة الملك عبدالله الاقتصادية", "ثول / كاوست"]
      }
    },
    eastern: {
      en: {
        title: "Eastern Region",
        desc: "Major commercial destinations, airports, university campuses and industrial hubs.",
        cities: ["Dammam", "Dhahran", "Al Khobar", "Jubail", "Ras Tanura", "Hafr Al Batin", "Al Khafji"]
      },
      ar: {
        title: "المنطقة الشرقية",
        desc: "الوجهات التجارية الرئيسية والمطارات والجامعات والمدن الصناعية في المنطقة الشرقية.",
        cities: ["الدمام", "الظهران", "الخبر", "جبيل", "رأس تنورة", "حفر الباطن", "الخفجي"]
      }
    },
    southern: {
      en: {
        title: "Southern Region",
        desc: "Multi-branch commercial and retail service coverage across Abha, Khamis Mushait, Jazan and Najran.",
        cities: ["Abha", "Khamis Mushait", "Jazan", "Najran", "Aseer Region"]
      },
      ar: {
        title: "المنطقة الجنوبية",
        desc: "تغطية المجمعات التجارية وشبكات الفروع في أبها وخميس مشيط وجازان ونجران وعسير.",
        cities: ["أبها", "خميس مشيط", "جازان", "نجران", "منطقة عسير"]
      }
    },
    north: {
      en: {
        title: "Northern & North-Western Region",
        desc: "Giga-project and regional commercial service across NEOM area, Tabuk, AlUla and Hail.",
        cities: ["Tabuk", "AlUla", "Hail", "NEOM area"]
      },
      ar: {
        title: "المنطقة الشمالية والشمالية الغربية",
        desc: "دعم المشاريع الكبرى وشبكات الفروع في نيوم وتبوك والعلا وحائل.",
        cities: ["تبوك", "العلا", "حائل", "منطقة نيوم"]
      }
    }
  };

  const I18N_AR = {
    "skip": "الانتقال إلى المحتوى الرئيسي",
    "brand.name": "شركة خبراء الهواء",
    "brand.sub": "لصيانة المعدات",
    "nav.home": "الرئيسية",
    "nav.about": "من نحن",
    "nav.services": "الخدمات",
    "nav.projects": "المشاريع",
    "nav.industries": "القطاعات",
    "nav.coverage": "المواقع",
    "nav.contact": "اتصل بنا",
    "nav.privacy": "سياسة الخصوصية",
    "srv.all": "جميع الخدمات",
    "srv.hvacr": "صيانة التكييف والتبريد HVACR",
    "srv.ppm": "الصيانة الوقائية (PPM)",
    "srv.corrective": "الصيانة التصحيحية والأعطال",
    "srv.install": "التركيب والاستبدال والإصلاح",
    "srv.refrig": "التبريد وغرف التبريد",
    "srv.elec": "التوزيع الكهربائي والتحكم",
    "srv.comm": "الاختبار والتشغيل والتشخيص",
    "srv.insp": "الفحص والتنظيف والتقارير",
    "ch.1": "أنظمة التكييف HVACR",
    "ch.2": "التبريد وغرف التبريد",
    "ch.3": "الكهرباء وأنظمة التحكم",
    "ch.4": "الميكانيكا والتشغيل",
    "cta.discuss": "ناقش مشروعك",
    "cta.explore": "استكشف خدماتنا",
    "cta.quote": "اتصل بنا",
    "cta.contact": "تواصل مع فريقنا",
    "cta.discover": "تعرّف على الشركة",
    "map.badge": "المملكة العربية السعودية · 5 مناطق",
    "map.reset": "إعادة الضبط",
    "hero.eyebrow": "شركة هندسية مسجلة في المملكة العربية السعودية",
    "hero.title": "<span class=\"line-mask\"><span class=\"line-inner\">موثوقية <span class=\"hl\">هندسية.</span></span></span><span class=\"line-mask\"><span class=\"line-inner\">أداء <span class=\"hl\">مستدام.</span></span></span>",
    "hero.desc": "تقدم شركة خبراء الهواء حلولاً متكاملة لصيانة أنظمة التكييف والتبريد والكهرباء وMEP للمنشآت التجارية والمؤسسية في المملكة العربية السعودية.",
    "metric.loc": "موقع عميل تم خدمته حتى تاريخه",
    "metric.work": "طاقة الكوادر الفنية والمساندة",
    "metric.ksa": "تغطية متعددة المناطق في المملكة",
    "sec.about.ey": "عن الشركة",
    "sec.about.t": "شريك صيانة موثوق للمنشآت التشغيلية.",
    "sec.cap.ey": "القدرات الأساسية",
    "sec.cap.t": "أربعة تخصصات فنية متكاملة",
    "sec.maint.ey": "برامج الصيانة",
    "sec.maint.t": "الصيانة الوقائية والتصحيحية",
    "sec.proj.ey": "المشاريع والخبرات",
    "sec.proj.t": "خبرة ميدانية في بيئات تشغيلية عالية المتطلبات.",
    "sec.proc.ey": "منهجية العمل",
    "sec.proc.t": "خمس خطوات منضبطة لتقديم الخدمة",
    "sec.cov.ey": "التغطية الوطنية",
    "sec.cov.t": "نخدم المنشآت في جميع مناطق المملكة.",
    "final.title": "لنجعل منشآتكم تعمل بكفاءة دائمة.",
    "final.desc": "سواء كنتم بحاجة إلى صيانة دورية أو دعم فني أو خدمات هندسية لمشاريع محددة، تواصلوا مع فريقنا لمناقشة متطلباتكم.",
    "foot.company": "الشركة",
    "foot.services": "الخدمات",
    "foot.contact": "التواصل"
  };

  const originalEn = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (!(k in originalEn)) {
      originalEn[k] = k === "hero.title" ? el.innerHTML : el.textContent;
    }
  });

  let currentLang = "en";
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === "ar" || saved === "en") currentLang = saved;
  } catch {
    // ignore storage errors
  }

  let currentRegion = "central";
  const regionTitle = document.getElementById("regionTitle");
  let leafletMap = null;
  let routeLayers = {};
  let cityMarkers = [];

  const REGION_VIEWS = {
    central: { center: [24.71, 46.67], zoom: 6 },
    western: { center: [22.6, 39.5], zoom: 6 },
    eastern: { center: [26.2, 49.6], zoom: 6 },
    southern: { center: [18.1, 43.2], zoom: 6 },
    north: { center: [27.8, 37.8], zoom: 6 }
  };

  const KSA_CITIES = [
    { region: "central", name: "Riyadh HQ", coords: [24.7136, 46.6753], hq: true, hub: true, dir: "right" },
    { region: "central", name: "Al Kharj", coords: [24.1556, 47.3346] },
    { region: "central", name: "Buraydah / Qassim", coords: [26.326, 43.975] },
    { region: "central", name: "Al Majma’ah", coords: [25.9041, 45.3446] },
    { region: "western", name: "Jeddah", coords: [21.4858, 39.1925], hub: true, dir: "left" },
    { region: "western", name: "Makkah", coords: [21.3891, 39.8579] },
    { region: "western", name: "Madinah", coords: [24.5247, 39.5692] },
    { region: "western", name: "Taif", coords: [21.2703, 40.4158] },
    { region: "western", name: "Yanbu", coords: [24.0232, 38.19] },
    { region: "western", name: "KAEC / KAUST", coords: [22.3095, 39.1047] },
    { region: "eastern", name: "Dammam", coords: [26.4207, 50.0888], hub: true, dir: "top" },
    { region: "eastern", name: "Dhahran / Al Khobar", coords: [26.2361, 50.0393] },
    { region: "eastern", name: "Jubail", coords: [27.0112, 49.6583] },
    { region: "eastern", name: "Hafr Al Batin", coords: [28.4328, 45.9708] },
    { region: "southern", name: "Abha / Khamis", coords: [18.2164, 42.5053], hub: true, dir: "bottom" },
    { region: "southern", name: "Jazan", coords: [16.8892, 42.5511] },
    { region: "southern", name: "Najran", coords: [17.4924, 44.1277] },
    { region: "north", name: "Tabuk", coords: [28.3838, 36.555] },
    { region: "north", name: "NEOM area", coords: [28.1, 35.1], hub: true, dir: "bottom" },
    { region: "north", name: "AlUla", coords: [26.6084, 37.9232] },
    { region: "north", name: "Hail", coords: [27.5114, 41.7208] }
  ];

  function renderRegion(key, fly = false) {
    if (!regionTitle || !REGIONS[key]) return;
    currentRegion = key;
    const loc = REGIONS[key][currentLang];
    regionTitle.textContent = loc.title;
    const descEl = document.getElementById("regionDesc");
    if (descEl) descEl.textContent = loc.desc;
    const citiesEl = document.getElementById("regionCities");
    if (citiesEl) {
      citiesEl.innerHTML = "";
      loc.cities.forEach((city) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "city-chip";
        chip.textContent = city;
        chip.addEventListener("click", () => {
          if (!leafletMap) return;
          const lower = city.toLowerCase();
          const match = KSA_CITIES.find((c) => lower.includes(c.name.toLowerCase().split(" /")[0].split(" area")[0].replace(" hq", "")) || c.name.toLowerCase().includes(lower.split(" /")[0]));
          if (match) {
            leafletMap.flyTo(match.coords, 7, { duration: 0.8 });
            const entry = cityMarkers.find((m) => m.name === match.name);
            if (entry) setTimeout(() => entry.marker.openPopup(), 450);
          }
        });
        citiesEl.appendChild(chip);
      });
      if (!prefersReduced && window.gsap) {
        const panel = regionTitle.closest(".region-panel");
        if (panel) {
          gsap.fromTo(panel, { opacity: 0.55, y: 6 }, { opacity: 1, y: 0, duration: 0.28, ease: "power2.out", clearProps: "transform" });
        }
        gsap.fromTo(
          citiesEl.children,
          { opacity: 0, y: 10, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.32, stagger: 0.035, ease: "power2.out", clearProps: "transform" }
        );
      }
    }
    document.querySelectorAll(".region-tab").forEach((b) => b.classList.toggle("is-active", b.dataset.region === key));

    const statusPill = document.getElementById("mapStatusPill");
    if (statusPill) {
      statusPill.textContent = currentLang === "ar"
        ? `${loc.title} · ${loc.cities.length} مدن`
        : `${loc.title} · ${loc.cities.length} cities`;
    }

    if (leafletMap) {
      cityMarkers.forEach(({ marker, region }) => {
        const el = marker.getElement()?.querySelector(".kah-marker");
        if (el) el.classList.toggle("is-active", region === key);
      });
      Object.entries(routeLayers).forEach(([rKey, line]) => {
        line.setStyle({
          color: rKey === key ? "#38b6ff" : "rgba(56,182,255,0.22)",
          weight: rKey === key ? 2.4 : 1.2,
          dashArray: rKey === key ? null : "4 6"
        });
      });
      if (fly && REGION_VIEWS[key]) {
        leafletMap.flyTo(REGION_VIEWS[key].center, REGION_VIEWS[key].zoom, { duration: 0.85 });
      }
    }
  }

  const langToggle = document.getElementById("langToggle");
  function applyLanguage(lang) {
    currentLang = lang;
    const isAr = lang === "ar";
    document.documentElement.lang = isAr ? "ar" : "en";
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    try { localStorage.setItem(LANG_KEY, lang); } catch { /* noop */ }
    if (langToggle) {
      langToggle.textContent = isAr ? "EN" : "العربية";
      langToggle.setAttribute("aria-label", isAr ? "Switch to English" : "التبديل إلى العربية");
    }
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (isAr && I18N_AR[k]) {
        if (k === "hero.title") el.innerHTML = I18N_AR[k];
        else el.textContent = I18N_AR[k];
      } else if (originalEn[k]) {
        if (k === "hero.title") el.innerHTML = originalEn[k];
        else el.textContent = originalEn[k];
      }
    });
    renderRegion(currentRegion);
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => applyLanguage(currentLang === "en" ? "ar" : "en"));
  }
  applyLanguage(currentLang);

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2200);
  }

  // Copy buttons
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(val);
        showToast(currentLang === "ar" ? `تم النسخ: ${val}` : `Copied: ${val}`);
      } catch {
        showToast(val);
      }
    });
  });

  // Accessible Header Services Dropdown (click, Enter/Space, Escape, outside click)
  document.querySelectorAll(".nav-dropdown").forEach((dd) => {
    const btn = dd.querySelector("button");
    if (!btn) return;
    const closeDropdown = (dismiss = false) => {
      dd.classList.remove("is-open");
      if (dismiss) dd.classList.add("is-dismissed");
      btn.setAttribute("aria-expanded", "false");
    };
    dd.addEventListener("mouseleave", () => dd.classList.remove("is-dismissed"));
    dd.addEventListener("focusout", (e) => {
      if (!dd.contains(e.relatedTarget)) dd.classList.remove("is-dismissed");
    });
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      dd.classList.remove("is-dismissed");
      const willOpen = !dd.classList.contains("is-open");
      document.querySelectorAll(".nav-dropdown.is-open").forEach((other) => {
        if (other !== dd) {
          other.classList.remove("is-open");
          other.querySelector("button")?.setAttribute("aria-expanded", "false");
        }
      });
      dd.classList.toggle("is-open", willOpen);
      btn.setAttribute("aria-expanded", String(willOpen));
    });
    dd.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDropdown(true);
        btn.focus();
      }
    });
    document.addEventListener("click", (e) => {
      if (!dd.contains(e.target)) closeDropdown();
    });
  });

  // Mobile drawer
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const siteHeaderEl = document.getElementById("siteHeader");
  if (menuToggle && mobileDrawer) {
    const syncDrawerTop = () => {
      if (siteHeaderEl) {
        const bottom = Math.max(0, Math.round(siteHeaderEl.getBoundingClientRect().bottom));
        mobileDrawer.style.top = `${bottom}px`;
      }
    };
    const closeDrawer = (returnFocus = false) => {
      mobileDrawer.classList.remove("is-open");
      mobileDrawer.setAttribute("aria-hidden", "true");
      menuToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      if (returnFocus) menuToggle.focus();
    };
    menuToggle.addEventListener("click", () => {
      syncDrawerTop();
      const open = mobileDrawer.classList.toggle("is-open");
      mobileDrawer.setAttribute("aria-hidden", String(!open));
      menuToggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
        closeDrawer(true);
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024 && mobileDrawer.classList.contains("is-open")) {
        closeDrawer(false);
      } else if (mobileDrawer.classList.contains("is-open")) {
        syncDrawerTop();
      }
    }, { passive: true });
    mobileDrawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => closeDrawer(false));
    });
  }

  // Helper: Smooth quadratic curve points between two lat/lng coordinates for network arcs
  function buildArc(start, end, curveFactor) {
    const pts = [];
    const midLat = (start[0] + end[0]) / 2 + (end[1] - start[1]) * curveFactor;
    const midLng = (start[1] + end[1]) / 2 - (end[0] - start[0]) * curveFactor;
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const lat = (1 - t) * (1 - t) * start[0] + 2 * (1 - t) * t * midLat + t * t * end[0];
      const lng = (1 - t) * (1 - t) * start[1] + 2 * (1 - t) * t * midLng + t * t * end[1];
      pts.push([lat, lng]);
    }
    return pts;
  }

  // Approximate crisp Kingdom of Saudi Arabia outline polygon for hero highlight
  const KSA_OUTLINE = [
    [32.15, 39.20], [31.50, 37.00], [30.10, 37.90], [29.35, 34.96], [28.05, 35.15],
    [26.20, 36.45], [24.00, 38.05], [21.50, 39.10], [19.50, 40.85], [16.90, 42.65],
    [16.38, 42.90], [17.40, 43.45], [17.45, 44.30], [16.95, 47.00], [19.00, 52.00],
    [21.95, 55.66], [22.90, 55.00], [24.20, 51.60], [24.60, 51.20], [25.95, 50.25],
    [26.85, 49.95], [28.50, 48.55], [29.05, 47.70], [29.30, 46.55], [30.10, 44.80],
    [31.05, 42.20], [32.15, 39.20]
  ];

  // Initialize Real Executive Leaflet Map (Saudi Arabia, Clean Dark Base + Highlight Border + Arcs)
  const mapEl = document.getElementById("ksaLeafletMap");
  if (mapEl && window.L && typeof window.L.map === "function") {
    try {
      leafletMap = window.L.map(mapEl, {
        center: [24.1, 44.6],
        zoom: 5,
        minZoom: 4,
        maxZoom: 12,
        scrollWheelZoom: false
      });

      // Clean base layer ONLY — zero cluttered competing background city/country labels
      window.L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
        attribution: "Tiles &copy; Esri",
        maxZoom: 16
      }).addTo(leafletMap);

      // Highlight Kingdom of Saudi Arabia silhouette with subtle cyan glow halo
      window.L.polygon(KSA_OUTLINE, {
        color: "rgba(56, 182, 255, 0.58)",
        weight: 1.6,
        fillColor: "#0083cd",
        fillOpacity: 0.14,
        interactive: false
      }).addTo(leafletMap);

      const riyadh = [24.7136, 46.6753];
      const hubs = {
        western: { dest: [21.4858, 39.1925], curve: -0.18 },
        eastern: { dest: [26.4207, 50.0888], curve: 0.22 },
        southern: { dest: [18.2164, 42.5053], curve: 0.14 },
        north: { dest: [28.1, 35.1], curve: -0.14 }
      };
      Object.entries(hubs).forEach(([rKey, cfg]) => {
        routeLayers[rKey] = window.L.polyline(buildArc(riyadh, cfg.dest, cfg.curve), {
          color: "rgba(56,182,255,0.38)",
          weight: 1.7,
          dashArray: "4 6"
        }).addTo(leafletMap);
      });

      KSA_CITIES.forEach((city) => {
        const icon = window.L.divIcon({
          className: "",
          html: `<div class="kah-marker${city.hq ? " is-hq" : ""}${city.region === "central" ? " is-active" : ""}"></div>`,
          iconSize: city.hq ? [16, 16] : [11, 11],
          iconAnchor: city.hq ? [8, 8] : [5.5, 5.5]
        });
        const marker = window.L.marker(city.coords, { icon }).addTo(leafletMap);
        marker.bindPopup(`<strong>${city.name}</strong>${REGIONS[city.region].en.title}`);
        marker.bindTooltip(city.name, {
          permanent: Boolean(city.hub),
          direction: city.dir || "top",
          offset: city.dir === "left" ? [-10, 0] : city.dir === "right" ? [10, 0] : city.dir === "bottom" ? [0, 10] : [0, -10],
          className: city.hub ? "kah-map-label" : "kah-map-tooltip"
        });
        marker.on("click", () => renderRegion(city.region, false));
        cityMarkers.push({ marker, region: city.region, name: city.name });
      });

      const resetBtn = document.getElementById("mapResetBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          leafletMap.flyTo([24.1, 44.6], 5, { duration: 0.75 });
        });
      }

      renderRegion(currentRegion, false);
      setTimeout(() => { if (leafletMap) leafletMap.invalidateSize(); }, 400);
    } catch (err) {
      console.error("Leaflet map init failed:", err);
      leafletMap = null;
    }
  }

  // Region tab listeners
  if (regionTitle) {
    document.querySelectorAll(".region-tab").forEach((t) => {
      t.addEventListener("click", () => renderRegion(t.dataset.region, true));
    });
  }

  // Dual-axis Project Filters (service + location)
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const projectCount = document.getElementById("projectsCount");
  if (filterBtns.length && projectCards.length) {
    const state = { service: "all", location: "all" };
    const applyFilter = (animate = false) => {
      let shown = 0;
      const visible = [];
      projectCards.forEach((card) => {
        const sOk = state.service === "all" || (card.dataset.service || "").includes(state.service);
        const lOk = state.location === "all" || (card.dataset.location || "").includes(state.location);
        const show = sOk && lOk;
        card.classList.toggle("is-hidden", !show);
        if (show) {
          shown += 1;
          visible.push(card);
        }
      });
      if (animate && !prefersReduced && window.gsap && visible.length) {
        gsap.fromTo(
          visible,
          { opacity: 0.01, y: 10 },
          { opacity: 1, y: 0, duration: 0.3, stagger: 0.025, ease: "power2.out", clearProps: "transform,opacity" }
        );
      }
      if (projectCount) {
        projectCount.textContent = `Showing ${shown} of ${projectCards.length} documented environments`;
      }
    };
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.dataset.group || "service";
        const val = btn.dataset.filter;
        state[group] = val;
        document.querySelectorAll(`.filter-btn[data-group="${group}"]`).forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        applyFilter(true);
      });
    });
    applyFilter(false);
  }

  // Validated Quotation Form (Connected to SQLite + JSONL Backend /api/quote)
  const quoteForm = document.getElementById("quoteForm");
  if (quoteForm) {
    const params = new URLSearchParams(window.location.search);
    const preset = params.get("service");
    const serviceSel = document.getElementById("qService");
    if (preset && serviceSel) {
      Array.from(serviceSel.options).forEach((o) => {
        if (o.value.toLowerCase().includes(preset.toLowerCase())) serviceSel.value = o.value;
      });
    }

    const feedback = document.getElementById("formFeedback");
    const fieldErrMap = {
      qName: "errName",
      qCompany: "errCompany",
      qEmail: "errEmail",
      qPhone: "errPhone",
      qCity: "errCity",
      qMessage: "errMessage"
    };
    Object.entries(fieldErrMap).forEach(([inputId, errId]) => {
      const inp = document.getElementById(inputId);
      const err = document.getElementById(errId);
      if (inp && err) {
        inp.addEventListener("input", () => {
          inp.classList.remove("is-invalid");
          inp.removeAttribute("aria-invalid");
          err.textContent = "";
          err.classList.remove("is-visible");
        });
      }
    });

    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      // Spam honeypot check
      const hp = document.getElementById("qWebsite");
      if (hp && hp.value.trim() !== "") return;

      const isArForm = (document.documentElement.lang || "en").startsWith("ar");
      const name = document.getElementById("qName").value.trim();
      const company = document.getElementById("qCompany").value.trim();
      const email = document.getElementById("qEmail").value.trim();
      const phone = document.getElementById("qPhone").value.trim();
      const city = document.getElementById("qCity").value.trim();
      const service = serviceSel ? serviceSel.value : "";
      const desc = document.getElementById("qMessage").value.trim();

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
      const phoneOk = !phone || /^[0-9+\-\s()./]{0,40}$/.test(phone);
      const checks = [
        ["qName", "errName", Boolean(name), isArForm ? "يرجى إدخال الاسم الكامل." : "Please enter your full name."],
        ["qCompany", "errCompany", Boolean(company), isArForm ? "يرجى إدخال اسم الشركة." : "Please enter your company name."],
        ["qEmail", "errEmail", emailOk, isArForm ? "يرجى إدخال بريد إلكتروني صحيح." : "Please enter a valid business email."],
        ["qPhone", "errPhone", phoneOk, isArForm ? "يرجى إدخال رقم هاتف صحيح." : "Please enter a valid phone number."],
        ["qCity", "errCity", Boolean(city), isArForm ? "يرجى تحديد المدينة." : "Please specify the city / location."],
        ["qMessage", "errMessage", desc.length >= 3, isArForm ? "يرجى كتابة رسالة مختصرة (3 أحرف على الأقل)." : "Please enter a short message (at least 3 characters)."]
      ];

      let invalid = false;
      let firstInvalidInput = null;
      checks.forEach(([id, errId, ok, msg]) => {
        const input = document.getElementById(id);
        const err = document.getElementById(errId);
        if (!input || !err) return;
        if (!ok) {
          invalid = true;
          if (!firstInvalidInput) firstInvalidInput = input;
          input.classList.add("is-invalid");
          input.setAttribute("aria-invalid", "true");
          err.textContent = msg;
          err.classList.add("is-visible");
        } else {
          input.classList.remove("is-invalid");
          input.removeAttribute("aria-invalid");
          err.textContent = "";
          err.classList.remove("is-visible");
        }
      });

      if (invalid) {
        feedback.className = "form-feedback is-visible";
        feedback.textContent = isArForm
          ? "يرجى إكمال جميع الحقول المطلوبة الموضحة أعلاه."
          : "Please complete all required fields highlighted above.";
        if (firstInvalidInput) firstInvalidInput.focus();
        return;
      }

      const submitBtn = quoteForm.querySelector('button[type="submit"]');
      const prevBtnText = submitBtn ? submitBtn.textContent : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = isArForm ? "جاري الإرسال..." : "Submitting securely...";
      }

      const payload = {
        name,
        company,
        email,
        phone,
        city,
        service,
        message: desc,
        website: hp ? hp.value.trim() : ""
      };

      fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(async (res) => {
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.ok) {
            if (data.fields && typeof data.fields === "object") {
              const map = { name: "errName", company: "errCompany", email: "errEmail", phone: "errPhone", city: "errCity", message: "errMessage" };
              Object.entries(data.fields).forEach(([k, msg]) => {
                const errEl = document.getElementById(map[k]);
                if (errEl) {
                  errEl.textContent = msg;
                  errEl.classList.add("is-visible");
                }
              });
            }
            throw new Error(data.error || (isArForm ? "تعذر إرسال الطلب. يرجى المحاولة مرة أخرى." : "Unable to submit enquiry. Please try again."));
          }
          feedback.className = "form-feedback is-visible is-success";
          feedback.textContent = isArForm
            ? `شكراً لك. تم استلام طلبك بنجاح (رقم المرجع: ${data.id}).`
            : (data.message || `Enquiry ${data.id} received by the server.`);
          quoteForm.reset();
          showToast(isArForm ? `تم الإرسال · ${data.id}` : `Submitted · Ref ${data.id}`);
        })
        .catch((err) => {
          feedback.className = "form-feedback is-visible";
          feedback.textContent = err.message || (isArForm
            ? "تعذر الاتصال بالخادم. يرجى الاتصال على +966 56 316 7899."
            : "Server unreachable. Please call +966 56 316 7899 or email info@airmasters4hvac.com.");
        })
        .finally(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = prevBtnText;
          }
        });
    });
  }

  // Interactive Process Click/Hover Detail Bar (index.html)
  const interactiveProcess = document.getElementById("interactiveProcess");
  if (interactiveProcess) {
    const pSteps = Array.from(interactiveProcess.querySelectorAll(".process-step"));
    const pTitle = document.getElementById("processDetailTitle");
    const pText = document.getElementById("processDetailText");
    const pBar = document.getElementById("processDetailBar");
    const selectStep = (btn) => {
      pSteps.forEach((s) => s.classList.toggle("is-active-step", s === btn));
      if (pTitle && pText) {
        const num = btn.querySelector(".num")?.textContent || "";
        const h3 = btn.querySelector("h3")?.textContent || "";
        pTitle.textContent = `${num} · ${h3}`;
        pText.textContent = btn.dataset.detail || "";
        if (!prefersReduced && window.gsap && pBar) {
          gsap.fromTo(pBar, { opacity: 0.6, y: 6 }, { opacity: 1, y: 0, duration: 0.26, ease: "power2.out", clearProps: "transform" });
        }
      }
    };
    pSteps.forEach((btn) => {
      btn.addEventListener("click", () => selectStep(btn));
      btn.addEventListener("mouseenter", () => selectStep(btn));
    });
  }

  // Interactive floating Scroll-to-Top button
  const scrollTopBtn = document.createElement("button");
  scrollTopBtn.type = "button";
  scrollTopBtn.className = "scroll-top-fab";
  scrollTopBtn.setAttribute("aria-label", "Back to top");
  scrollTopBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>`;
  document.body.appendChild(scrollTopBtn);

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  });

  // Header scroll & progress bar (rAF-throttled + cached scrollHeight to prevent layout thrashing)
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("scrollProgress");
  const hasHero = Boolean(document.getElementById("hero"));
  let scrollMax = 0;
  let scrollTicking = false;
  const updateScrollMax = () => {
    scrollMax = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  };
  const paintScroll = () => {
    scrollTicking = false;
    const y = window.scrollY || window.pageYOffset;
    if (header && hasHero) header.classList.toggle("is-scrolled", y > 40);
    scrollTopBtn.classList.toggle("is-visible", y > 420);
    if (progress) {
      progress.style.transform = `scaleX(${scrollMax > 0 ? Math.min(1, y / scrollMax) : 0})`;
    }
  };
  const onScroll = () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(paintScroll);
    }
  };
  updateScrollMax();
  window.addEventListener("resize", updateScrollMax, { passive: true });
  window.addEventListener("load", updateScrollMax, { once: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  paintScroll();

  // Zero cursor-tracking effects — pure native pointer & scroll/time-based animations

  // =========================================================================
  // Session-Gated 5-Second Cinematic Logo Reveal (Site Entry + First Click)
  // Exact Palette: #FFFFFF | #24262C | #087ACB | #075BBF | #32118D
  // =========================================================================
  const SITE_LOADER_KEY = "kah_site_loader_played_v1";
  const LOGO_INTRO_KEY = "kah_logo_intro_played_v2";
  const PAGE_TX_KEY = "kah_page_tx_in";
  const pathNorm = (window.location.pathname || "/").toLowerCase();
  const isHomePage = pathNorm === "/" || pathNorm.endsWith("/index.html") || pathNorm === "index.html";

  const hasSessionFlag = (key) => {
    try { return sessionStorage.getItem(key) === "1"; } catch { return false; }
  };
  const setSessionFlag = (key) => {
    try { sessionStorage.setItem(key, "1"); } catch { /* noop */ }
  };
  const getSessionValue = (key) => {
    try { return sessionStorage.getItem(key) || ""; } catch { return ""; }
  };
  const removeSessionKey = (key) => {
    try { sessionStorage.removeItem(key); } catch { /* noop */ }
  };
  const hasPendingPageTx = !prefersReduced && Boolean(getSessionValue(PAGE_TX_KEY));
  const shouldAutoPlaySiteLoader = isHomePage && !prefersReduced && !hasSessionFlag(SITE_LOADER_KEY) && !hasPendingPageTx;

  // Smooth hero reveal hook (called immediately when loader is skipped, or right as curtain parts)

  // Projects Reset Filters + Grid / Ledger View Toggle
  const filterResetBtn = document.getElementById("filterResetBtn");
  const projViewToggle = document.getElementById("projViewToggle");
  const projectsGrid = document.getElementById("projectsGrid");
  if (filterResetBtn && filterBtns.length) {
    const syncResetVisibility = () => {
      const activeNonAll = Array.from(filterBtns).some((b) => b.classList.contains("is-active") && b.dataset.filter !== "all");
      filterResetBtn.hidden = !activeNonAll;
    };
    filterBtns.forEach((b) => b.addEventListener("click", syncResetVisibility));
    filterResetBtn.addEventListener("click", () => {
      document.querySelectorAll('.filter-btn[data-filter="all"]').forEach((b) => b.click());
      syncResetVisibility();
    });
  }
  if (projViewToggle && projectsGrid) {
    projViewToggle.querySelectorAll(".view-btn").forEach((vb) => {
      vb.addEventListener("click", () => {
        const isLedger = vb.dataset.view === "ledger";
        projectsGrid.classList.toggle("is-ledger", isLedger);
        projViewToggle.querySelectorAll(".view-btn").forEach((o) => {
          const active = o === vb;
          o.classList.toggle("is-active", active);
          o.setAttribute("aria-pressed", String(active));
        });
      });
    });
  }

  // Industries Interactive Dark Sector Scope Panel (zero images)
  const indRows = document.querySelectorAll(".industry-row");
  const indPanelTitle = document.getElementById("industryPanelTitle");
  const indPanelTag = document.getElementById("industryPanelTag");
  const indPanelDesc = document.getElementById("industryPanelDesc");
  const indPanelScopes = document.getElementById("industryPanelScopes");
  const indPanelLink = document.getElementById("industryPanelLink");
  const indPanelBox = document.getElementById("industryPanelBox");
  if (indRows.length && indPanelTitle) {
    const activateRow = (row) => {
      indRows.forEach((r) => r.classList.toggle("is-active", r === row));
      if (indPanelTag) indPanelTag.textContent = row.dataset.tag || "Sector Scope";
      indPanelTitle.textContent = row.dataset.title || row.querySelector("h3")?.textContent || "";
      if (indPanelDesc) indPanelDesc.textContent = row.dataset.desc || row.querySelector("p")?.textContent || "";
      if (indPanelScopes) {
        const items = (row.dataset.scopes || "").split("|").map((s) => s.trim()).filter(Boolean);
        indPanelScopes.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
      }
      if (indPanelLink && row.getAttribute("href")) {
        indPanelLink.href = row.getAttribute("href");
      }
      if (indPanelBox && !prefersReduced) {
        indPanelBox.classList.remove("is-pulsing");
        void indPanelBox.offsetWidth;
        indPanelBox.classList.add("is-pulsing");
      }
    };
    indRows.forEach((row) => {
      row.addEventListener("mouseenter", () => activateRow(row));
      row.addEventListener("focus", () => activateRow(row));
    });
  }

  // Reusable Interactive Tab Switchers (Home Maintenance, About Inspector, Services Explorer)
  document.querySelectorAll("[data-tab-group]").forEach((groupEl) => {
    const groupId = groupEl.getAttribute("data-tab-group");
    const buttons = Array.from(groupEl.querySelectorAll("[data-tab-btn]"));
    const panels = Array.from(document.querySelectorAll(`[data-tab-panel="${groupId}"] [data-tab-pane]`));
    if (!buttons.length || !panels.length) return;
    const activateTab = (targetKey) => {
      buttons.forEach((b) => {
        const active = b.dataset.tabBtn === targetKey;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      panels.forEach((p) => {
        const active = p.dataset.tabPane === targetKey;
        p.hidden = !active;
        p.classList.toggle("is-active", active);
      });
    };
    buttons.forEach((btn, i) => {
      btn.addEventListener("click", () => activateTab(btn.dataset.tabBtn));
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); const n = (i + 1) % buttons.length; buttons[n].focus(); activateTab(buttons[n].dataset.tabBtn); }
        if (e.key === "ArrowLeft") { e.preventDefault(); const p = (i - 1 + buttons.length) % buttons.length; buttons[p].focus(); activateTab(buttons[p].dataset.tabBtn); }
      });
    });
  });

  // Contact Quick-Topic Chips -> pre-select #qService & smoothly focus form
  const topicChips = document.querySelectorAll(".topic-chip");
  const qServiceSel = document.getElementById("qService");
  if (topicChips.length && qServiceSel) {
    topicChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        topicChips.forEach((c) => c.classList.toggle("is-active", c === chip));
        const svc = chip.dataset.service || "";
        Array.from(qServiceSel.options).forEach((o) => {
          if (o.value.toLowerCase() === svc.toLowerCase() || o.value.toLowerCase().includes(svc.toLowerCase())) {
            qServiceSel.value = o.value;
          }
        });
        const nameField = document.getElementById("qName");
        if (nameField) {
          document.getElementById("enquirySection")?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
          setTimeout(() => nameField.focus({ preventScroll: true }), 260);
        }
      });
    });
  }

  // Coverage Quick-Jump Pills & Interactive Region Cards -> activate & zoom map
  document.querySelectorAll("[data-jump-region]").forEach((el) => {
    el.addEventListener("click", () => {
      const reg = el.getAttribute("data-jump-region");
      const tab = document.querySelector(`.region-tab[data-region="${reg}"]`);
      if (tab) tab.click();
      document.getElementById("mapBox")?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
    });
  });

  // Projects Spotlight Cards -> jump to #projectArchive and filter by region
  document.querySelectorAll("[data-jump-filter-loc]").forEach((el) => {
    el.addEventListener("click", () => {
      const loc = el.getAttribute("data-jump-filter-loc");
      const btn = document.querySelector(`.filter-btn[data-group="location"][data-filter="${loc}"]`);
      if (btn) btn.click();
    });
  });

  // Motion (respects prefers-reduced-motion; pure native 120Hz scrolling — Lenis ticker removed for zero lag)
  if (!prefersReduced && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    // Hero entrance choreographed to fire immediately OR right as logo intro curtain lifts
    window.__playHeroReveal = () => {
      if (!document.getElementById("heroParallax")) return;
      gsap.fromTo(
        ".hero-slides",
        { scale: 1.08 },
        { scale: 1, duration: 1.25, ease: "power3.out", clearProps: "transform" }
      );
      gsap.fromTo(
        ".site-header",
        { y: -18, opacity: 0.01 },
        { y: 0, opacity: 1, duration: 0.72, ease: "power3.out", clearProps: "transform,opacity" }
      );
      gsap.fromTo(
        ".hero-title--cinema .line-inner",
        { yPercent: 108, opacity: 0.01 },
        { yPercent: 0, opacity: 1, duration: 0.92, stagger: 0.11, ease: "power4.out", delay: 0.06, clearProps: "transform,opacity" }
      );
      gsap.fromTo(
        ".hero-kicker, .hero-meta-strip, .hero-actions",
        { y: 20, opacity: 0.01 },
        { y: 0, opacity: 1, duration: 0.68, stagger: 0.08, ease: "power3.out", delay: 0.14, clearProps: "transform,opacity" }
      );
      gsap.fromTo(
        ".hero-chapter-desc",
        { y: 16, opacity: 0.01 },
        { y: 0, opacity: 1, duration: 0.68, ease: "power3.out", delay: 0.24, clearProps: "transform,opacity" }
      );
      gsap.fromTo(
        ".hero-chapter",
        { y: 16, opacity: 0.01 },
        { y: 0, opacity: 1, duration: 0.58, stagger: 0.06, ease: "power3.out", delay: 0.30, clearProps: "transform,opacity" }
      );
    };

    if (document.getElementById("heroParallax")) {
      gsap.to("#heroParallax", {
        yPercent: 14,
        ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true }
      });
      gsap.to(".hero-inner", {
        y: -36,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true }
      });
      // Fire immediately only when the initial site-entry logo loader won't play
      if (!shouldAutoPlaySiteLoader) window.__playHeroReveal();
    }

    // Central dedupe guard so no element can EVER receive two competing GSAP reveals
    const revealedEls = new WeakSet();
    const claimReveal = (el) => {
      if (!el || revealedEls.has(el)) return false;
      revealedEls.add(el);
      return true;
    };

    // Smooth cinematic image unmask & subtle vertical parallax
    document.querySelectorAll(".media-frame img, .service-cat-media img").forEach((img) => {
      if (!claimReveal(img)) return;
      gsap.from(img, {
        scale: 1.08,
        opacity: 0.78,
        duration: 0.85,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: img, start: "top 90%", once: true }
      });
    });

    document.querySelectorAll(".split-2 .media-frame").forEach((frame) => {
      gsap.fromTo(
        frame,
        { y: 18 },
        {
          y: -18,
          ease: "none",
          scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true }
        }
      );
    });

    // KPI metric underline draw + stagger
    document.querySelectorAll(".metric-item").forEach((item, idx) => {
      ScrollTrigger.create({
        trigger: item,
        start: "top 92%",
        once: true,
        onEnter: () => {
          setTimeout(() => item.classList.add("is-revealed"), idx * 120);
        }
      });
    });

    // Staggered checkmark cascades
    document.querySelectorAll(".check-list").forEach((list) => {
      gsap.from(list.children, {
        x: document.documentElement.dir === "rtl" ? 12 : -12,
        opacity: 0,
        duration: 0.42,
        stagger: 0.055,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: list, start: "top 88%", once: true }
      });
    });

    // Helper: never hide elements already visible above the fold (eliminates text-load lag/blink)
    const isAboveFold = (el) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight * 0.96 && r.bottom > 0;
    };

    // Interior Page Hero Entrance (keeps text readable immediately at frame 1)
    const pageHero = document.querySelector(".page-hero");
    if (pageHero) {
      const items = Array.from(pageHero.querySelectorAll(".container > *")).filter(claimReveal);
      if (items.length) {
        gsap.fromTo(
          items,
          { y: 10, opacity: 0.92 },
          { y: 0, opacity: 1, duration: 0.36, stagger: 0.04, ease: "power2.out", clearProps: "transform,opacity" }
        );
      }
    }

    // Batched Cross-Page Scroll Reveals — ONLY animates cards entering from below the fold
    const batchTargets = Array.from(document.querySelectorAll(".card:not(.project-card), .project-card"))
      .filter((el) => !isAboveFold(el) && claimReveal(el));
    if (batchTargets.length) {
      ScrollTrigger.batch(batchTargets, {
        start: "top 94%",
        once: true,
        onEnter: (els) => {
          gsap.fromTo(
            els,
            { y: 14, opacity: 0.12 },
            { y: 0, opacity: 1, duration: 0.44, stagger: 0.035, ease: "power2.out", clearProps: "transform,opacity" }
          );
        }
      });
    }

    // Single unified reveal for below-the-fold standalone cards, notices, map, form & CTA bands
    document.querySelectorAll(".form-card, .notice-bar, .cta-band, .region-card, .coverage-layout, .service-cat, .compare-card, .map-box, .region-panel").forEach((el) => {
      if (isAboveFold(el) || !claimReveal(el)) return;
      gsap.from(el, {
        y: 14,
        opacity: 0.12,
        duration: 0.46,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: el, start: "top 94%", once: true }
      });
    });

    // Single unified footer column subtle rise (stays readable at all times)
    const footerGrid = document.querySelector(".site-footer .footer-grid");
    if (footerGrid) {
      const fCols = Array.from(footerGrid.children).filter(claimReveal);
      if (fCols.length && !isAboveFold(footerGrid)) {
        gsap.from(fCols, {
          y: 12,
          duration: 0.42,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: { trigger: footerGrid, start: "top 98%", once: true }
        });
      }
    }

    // Sequential scroll highlight + live drawing connector line across the 5 Operational Process steps
    const processGrid = document.querySelector(".process-grid");
    const processSteps = gsap.utils.toArray(".process-step");
    if (processSteps.length && processGrid) {
      ScrollTrigger.create({
        trigger: processGrid,
        start: "top 80%",
        end: "bottom 42%",
        scrub: true,
        onUpdate: (self) => {
          processGrid.style.setProperty("--proc-progress", self.progress.toFixed(3));
          const activeIdx = Math.min(processSteps.length, Math.max(1, Math.ceil(self.progress * processSteps.length)));
          processSteps.forEach((step, idx) => step.classList.toggle("is-active-step", idx < activeIdx));
        }
      });
    }

    // Smooth eyebrow hairline draw & gentle parallax depth on map + service rows
    document.querySelectorAll(".section-head").forEach((head) => {
      ScrollTrigger.create({
        trigger: head,
        start: "top 90%",
        once: true,
        onEnter: () => head.classList.add("is-eyebrow-drawn")
      });
    });

    document.querySelectorAll(".srv-panel, .proj-feat-card").forEach((panel, i) => {
      if (isAboveFold(panel)) return;
      gsap.from(panel, {
        y: 34,
        opacity: 0,
        duration: 0.72,
        delay: (i % 2) * 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: panel, start: "top 90%", once: true }
      });
    });

    document.querySelectorAll(".industry-row").forEach((row, i) => {
      if (isAboveFold(row)) return;
      gsap.from(row, {
        x: document.documentElement.dir === "rtl" ? 20 : -20,
        opacity: 0,
        duration: 0.48,
        delay: Math.min(i * 0.04, 0.24),
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: row, start: "top 92%", once: true }
      });
    });

    document.querySelectorAll(".milestone-item, .srv-thumb").forEach((item, i) => {
      if (isAboveFold(item)) return;
      gsap.from(item, {
        y: 24,
        opacity: 0,
        duration: 0.56,
        delay: i * 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: item, start: "top 92%", once: true }
      });
    });

    const heroEl = document.getElementById("hero");

    // Scroll-scrubbed Manifesto Word Reveal
    const manifestoQuote = document.getElementById("manifestoQuote");
    if (manifestoQuote) {
      const words = manifestoQuote.querySelectorAll("span, strong");
      gsap.set(words, { opacity: 0.22 });
      gsap.to(words, {
        opacity: 1,
        stagger: 0.08,
        ease: "none",
        scrollTrigger: {
          trigger: "#manifesto",
          start: "top 75%",
          end: "center 40%",
          scrub: true
        }
      });
    }

    // Architectural Chapter Rail on Homepage (wide desktop >= 1360px)
    if (heroEl && document.getElementById("manifesto")) {
      const chapters = [
        ["hero", "01 HERO"],
        ["manifesto", "02 ETHOS"],
        ["about", "03 ABOUT"],
        ["capabilities", "04 SYSTEMS"],
        ["maintenance", "05 PPM"],
        ["portfolio", "06 SITES"],
        ["process", "07 FLOW"],
        ["coverage", "08 KSA"]
      ];
      const rail = document.createElement("nav");
      rail.className = "chapter-rail";
      rail.setAttribute("aria-label", "Page sections");
      chapters.forEach(([id, label], idx) => {
        const a = document.createElement("a");
        a.href = `#${id}`;
        if (idx === 0) a.className = "is-active";
        a.innerHTML = `<span class="lbl">${label}</span><span class="tick"></span>`;
        rail.appendChild(a);
      });
      document.body.appendChild(rail);

      const railLinks = Array.from(rail.querySelectorAll("a"));
      if ("IntersectionObserver" in window) {
        const chObs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                railLinks.forEach((lnk) =>
                  lnk.classList.toggle("is-active", lnk.getAttribute("href") === `#${entry.target.id}`)
                );
              }
            });
          },
          { rootMargin: "-42% 0px -48% 0px" }
        );
        chapters.forEach(([id]) => {
          const sec = document.getElementById(id);
          if (sec) chObs.observe(sec);
        });
      }
    }

    // Duplicate blocks removed — .compare-card/.notice-bar/.map-box/.region-panel/.form-card,
    // .page-hero, and .footer-grid are handled cleanly above via claimReveal().

    document.querySelectorAll(".section-head").forEach((head) => {
      const els = Array.from(head.querySelectorAll(".eyebrow, .section-title, .section-lead")).filter(claimReveal);
      if (!els.length) return;
      gsap.from(els, {
        y: 16,
        opacity: 0,
        duration: 0.54,
        stagger: 0.065,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: head, start: "top 90%", once: true }
      });
    });

    document.querySelectorAll(".js-count").forEach((el) => {
      const target = parseInt(el.dataset.target, 10);
      const obj = { val: 0 };
      ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        once: true,
        onEnter: () => {
          gsap.to(obj, {
            val: target,
            duration: 1.25,
            ease: "power2.out",
            onUpdate: () => { el.textContent = Math.round(obj.val).toString(); }
          });
        }
      });
    });

    document.querySelectorAll(".js-stagger").forEach((group) => {
      const children = Array.from(group.children).filter(claimReveal);
      if (!children.length) return;
      gsap.from(children, {
        y: 16,
        opacity: 0,
        duration: 0.52,
        stagger: 0.045,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: group, start: "top 90%", once: true }
      });
    });

    // Cinematic clip-path reveal on industry & service hero imagery
    document.querySelectorAll(".industry-card__media, .service-hero-media").forEach((frame) => {
      if (!claimReveal(frame)) return;
      gsap.from(frame, {
        clipPath: "inset(6% 0% 6% 0% round 8px)",
        opacity: 0.72,
        duration: 0.72,
        ease: "power3.out",
        clearProps: "clipPath,opacity",
        scrollTrigger: { trigger: frame, start: "top 90%", once: true }
      });
    });

    // Refresh ScrollTrigger positions once fonts & images finish settling
    window.addEventListener("load", () => {
      setTimeout(() => ScrollTrigger.refresh(), 120);
    }, { once: true });

    // Clean GPU hover zoom + CSS transitions (GSAP 3D rotateX/Y tilt removed to eliminate transform conflicts)
  }

  // Hero Chapter Carousel (Continuous Autoplay, Keyboard Arrows, Touch Swipe & AR Copy)
  const heroCinema = document.querySelector(".hero--cinema");
  const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
  const heroChapterBtns = Array.from(document.querySelectorAll(".hero-chapter"));
  const heroChapterDesc = document.getElementById("heroChapterDesc");
  const heroChapterCta = document.getElementById("heroChapterCta");
  if (heroCinema && heroChapterBtns.length) {
    let slideIdx = 0;
    let slideTimer = null;
    const SLIDE_MS = 6200;

    const restartBar = (btn) => {
      const bar = btn.querySelector(".hero-chapter__bar i");
      if (!bar) return;
      bar.style.animation = "none";
      void bar.offsetWidth;
      bar.style.animation = "";
    };

    const goToSlide = (idx) => {
      slideIdx = (idx + heroChapterBtns.length) % heroChapterBtns.length;
      if (heroSlides.length) {
        heroSlides.forEach((img, i) => {
          if (i === slideIdx) {
            img.classList.remove("is-active");
            void img.offsetWidth;
            img.classList.add("is-active");
          } else {
            img.classList.remove("is-active");
          }
        });
      }
      heroChapterBtns.forEach((btn, i) => {
        const active = i === slideIdx;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
        if (active) restartBar(btn);
      });
      const activeBtn = heroChapterBtns[slideIdx];
      const descText = currentLang === "ar" ? (activeBtn.dataset.descAr || activeBtn.dataset.desc) : activeBtn.dataset.desc;
      if (heroChapterDesc && descText) {
        heroChapterDesc.classList.add("is-swapping");
        setTimeout(() => {
          heroChapterDesc.textContent = descText;
          heroChapterDesc.classList.remove("is-swapping");
        }, 180);
      }
      if (heroChapterCta && activeBtn.dataset.href) {
        heroChapterCta.href = activeBtn.dataset.href;
      }
    };

    const startAuto = () => {
      clearInterval(slideTimer);
      if (prefersReduced) return;
      slideTimer = setInterval(() => goToSlide(slideIdx + 1), SLIDE_MS);
    };

    heroChapterBtns.forEach((btn, i) => {
      btn.addEventListener("click", () => {
        goToSlide(i);
        startAuto();
      });
      btn.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); const n = (i + 1) % heroChapterBtns.length; heroChapterBtns[n].focus(); goToSlide(n); startAuto(); }
        if (e.key === "ArrowLeft") { e.preventDefault(); const p = (i - 1 + heroChapterBtns.length) % heroChapterBtns.length; heroChapterBtns[p].focus(); goToSlide(p); startAuto(); }
      });
    });

    // Touch swipe support on mobile
    let touchStartX = null;
    heroCinema.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
    heroCinema.addEventListener("touchend", (e) => {
      if (touchStartX === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 55) {
        goToSlide(slideIdx + (dx < 0 ? 1 : -1));
        startAuto();
      }
    }, { passive: true });

    window.__startHeroCarousel = () => {
      if (heroChapterBtns[0]) restartBar(heroChapterBtns[0]);
      startAuto();
    };
    if (!shouldAutoPlaySiteLoader) startAuto();
  }

  // =========================================================================
  // One-Time 5-Second Netflix-Inspired Cinematic Logo Reveal (Site Entry & Click)
  // Exact Palette: #FFFFFF | #24262C | #087ACB | #075BBF | #32118D
  // =========================================================================
  let isLogoIntroRunning = false;

  const hasPlayedLogoIntro = () => hasSessionFlag(LOGO_INTRO_KEY);
  const markLogoIntroPlayed = () => setSessionFlag(LOGO_INTRO_KEY);

  function runCinematicLogoIntro(destUrl, instantCanvas = false, flagKey = LOGO_INTRO_KEY) {
    if (isLogoIntroRunning) return;
    isLogoIntroRunning = true;
    setSessionFlag(flagKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const isAr = (document.documentElement.lang || "en").startsWith("ar");
    const overlay = document.createElement("div");
    overlay.className = instantCanvas ? "cinema-logo-overlay is-playing" : "cinema-logo-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Khubra Al Hawa brand reveal");
    overlay.innerHTML = `
      <div class="cinema-logo-halo" aria-hidden="true"></div>
      <div class="cinema-logo-stage">
        <div class="cinema-logo-center">
          <svg class="cinema-logo-geo" viewBox="0 0 360 360" fill="none" aria-hidden="true">
            <circle class="geo-ring geo-ring--outer" cx="180" cy="180" r="148" stroke="#087ACB" stroke-width="1.5" stroke-dasharray="180 285" />
            <circle class="geo-ring geo-ring--mid" cx="180" cy="180" r="126" stroke="#32118D" stroke-width="1.5" stroke-dasharray="120 276" />
            <line class="geo-blade geo-blade--a" x1="20" y1="268" x2="340" y2="92" stroke="#075BBF" stroke-width="2" />
            <line class="geo-blade geo-blade--b" x1="48" y1="286" x2="312" y2="140" stroke="#24262C" stroke-width="1.2" opacity="0.45" />
          </svg>
          <div class="cinema-logo-emblem-wrap">
            <img src="assets/logo.webp" alt="Khubra Al Hawa Co." class="cinema-logo-emblem" decoding="sync" fetchpriority="high" />
            <div class="cinema-logo-sheen" aria-hidden="true"></div>
          </div>
        </div>
        <div class="cinema-logo-wordmark">
          <strong>KHUBRA AL HAWA CO.</strong>
          <span class="cinema-logo-rule" aria-hidden="true"></span>
          <span class="cinema-logo-ar">شركة خبراء الهواء لصيانة المعدات</span>
        </div>
      </div>
      <button type="button" class="cinema-logo-skip" aria-label="${isAr ? "تخطي المقدمة" : "Skip intro"}">${isAr ? "تخطي" : "SKIP"}</button>
    `;
    document.body.appendChild(overlay);

    let finished = false;
    let mainTimer = null;
    let exitTimer = null;

    const finish = (skipImmediate = false) => {
      if (finished) return;
      finished = true;
      clearTimeout(mainTimer);
      clearTimeout(exitTimer);
      document.removeEventListener("keydown", onEscSkip);

      const cleanup = () => {
        overlay.remove();
        document.body.style.overflow = prevOverflow;
        isLogoIntroRunning = false;
        if (destUrl) window.location.href = destUrl;
      };

      if (skipImmediate) {
        if (!destUrl && typeof window.__playHeroReveal === "function") window.__playHeroReveal();
        if (!destUrl && typeof window.__startHeroCarousel === "function") window.__startHeroCarousel();
        cleanup();
      } else {
        overlay.classList.add("is-exiting");
        // Trigger smooth synchronized hero unfolding right as the white curtain starts parting!
        if (!destUrl && typeof window.__playHeroReveal === "function") {
          setTimeout(() => window.__playHeroReveal(), 180);
        }
        if (!destUrl && typeof window.__startHeroCarousel === "function") {
          setTimeout(() => window.__startHeroCarousel(), 600);
        }
        exitTimer = setTimeout(cleanup, 860);
      }
    };

    const skipBtn = overlay.querySelector(".cinema-logo-skip");
    if (skipBtn) skipBtn.addEventListener("click", () => finish(true));

    const onEscSkip = (e) => {
      if (e.key === "Escape") finish(true);
    };
    document.addEventListener("keydown", onEscSkip);

    if (!instantCanvas) {
      requestAnimationFrame(() => {
        overlay.classList.add("is-playing");
      });
    }

    // Hold full reveal until 4.38s, then exit over 0.86s curtain wipe = 5.24s total sequence
    mainTimer = setTimeout(() => finish(false), 4380);
  }

  // =========================================================================
  // Zero-Flash Navigation Rail + Bespoke Engineering SVG Motion Graphics
  // Native @view-transition crossfade handles smooth page swaps with zero white flash
  // =========================================================================
  let isPageTxRunning = false;
  window.addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    document.querySelectorAll(".cinema-logo-overlay, .nav-progress-bar").forEach((el) => el.remove());
    document.body.style.overflow = "";
    isLogoIntroRunning = false;
    isPageTxRunning = false;
  });

  const getNavProgressBar = () => {
    let bar = document.querySelector(".nav-progress-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "nav-progress-bar";
      bar.setAttribute("aria-hidden", "true");
      document.body.appendChild(bar);
    }
    return bar;
  };

  if (hasPendingPageTx) {
    removeSessionKey(PAGE_TX_KEY);
    const bar = getNavProgressBar();
    requestAnimationFrame(() => bar.classList.add("is-done"));
    setTimeout(() => bar.remove(), 420);
  }

  // Never intercept or fade <main> down to white — let native @view-transition dissolve seamlessly
  document.addEventListener("click", (e) => {
    if (prefersReduced || isLogoIntroRunning || isPageTxRunning) return;
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    const link = e.target.closest("a[href]");
    if (!link || link.closest("a.brand") || link.hasAttribute("download")) return;
    const targetAttr = (link.getAttribute("target") || "").toLowerCase();
    if (targetAttr && targetAttr !== "_self") return;

    const rawHref = (link.getAttribute("href") || "").trim();
    if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:") || rawHref.startsWith("javascript:")) return;

    let parsed;
    try { parsed = new URL(rawHref, window.location.href); } catch { return; }
    if (parsed.origin !== window.location.origin) return;
    if (parsed.pathname === window.location.pathname && parsed.search === window.location.search) return;
    if (!parsed.pathname.toLowerCase().endsWith(".html") && parsed.pathname !== "/") return;

    isPageTxRunning = true;
    try { sessionStorage.setItem(PAGE_TX_KEY, "1"); } catch { /* noop */ }
    const bar = getNavProgressBar();
    requestAnimationFrame(() => bar.classList.add("is-active"));
  });

  // Auto-play cinematic loading animation once per tab session when opening the homepage
  if (shouldAutoPlaySiteLoader) {
    try {
      runCinematicLogoIntro(null, true, SITE_LOADER_KEY);
    } catch (err) {
      console.error("Site loader failed; showing hero directly:", err);
      setSessionFlag(SITE_LOADER_KEY);
      isLogoIntroRunning = false;
      document.body.style.overflow = "";
      if (typeof window.__playHeroReveal === "function") window.__playHeroReveal();
    }
  }

  // =========================================================================
  // 60fps Live Flowing Canvas BackgroundPaths (exact 21st.dev 72 cubic Bézier paths)
  // Unmistakable traveling luminous ribbons + interactive pointer parallax
  // Zero SVG stroke-dashoffset repaint lag, pauses automatically offscreen / hidden tab
  // =========================================================================
  // Exact logo-matched palette: Electric Blue #087ACB | Deep Blue #075BBF | Violet #32118D | Silver #B8BEC8
  const PATHS_ACCENTS = {
    cyan: [8, 122, 203],
    ice: [8, 122, 203],
    blue: [7, 91, 191],
    indigo: [50, 17, 141],
    violet: [50, 17, 141]
  };

  const buildPathDefs = (position) => {
    const out = [];
    for (let i = 0; i < 36; i += 1) {
      out.push({
        i,
        x0: -(380 - i * 5 * position),
        y0: -(189 + i * 6),
        x1: -(312 - i * 5 * position),
        y1: 216 - i * 6,
        x2: 152 - i * 5 * position,
        y2: 343 - i * 6,
        x3: 616 - i * 5 * position,
        y3: 470 - i * 6,
        x4: 684 - i * 5 * position,
        y4: 875 - i * 6,
        w: 0.52 + i * 0.026,
        baseAlpha: 0.065 + i * 0.006,
        pulseAlpha: Math.min(0.66, 0.24 + i * 0.012),
        speed: 24 + ((i * 11) % 24),
        dashLen: 165 + ((i * 31) % 160),
        gapLen: 680 + ((i * 47) % 340),
        phase: (i * 137) % 1000
      });
    }
    return out;
  };

  const PATH_DEFS_A = buildPathDefs(1);
  const PATH_DEFS_B = buildPathDefs(-1);

  const pathMounts = document.querySelectorAll("#contactPathsBg, .js-paths-bg");
  if (pathMounts.length) {
    pathMounts.forEach((mount) => {
      if (mount.querySelector("canvas.paths-canvas")) return;
      const canvas = document.createElement("canvas");
      canvas.className = "paths-canvas";
      canvas.setAttribute("aria-hidden", "true");
      mount.appendChild(canvas);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const host = mount.parentElement || mount;
      let width = 1;
      let height = 1;
      let scale = 1;
      let offsetX = 0;
      let offsetY = 0;
      let running = false;
      let inView = true;
      let rafId = 0;
      let startTs = performance.now();
      let pointerX = 0;
      let pointerY = 0;
      let smoothPX = 0;
      let smoothPY = 0;

      const initialKey = mount.dataset.pathsAccent || "cyan";
      let curRGB = [...(PATHS_ACCENTS[initialKey] || PATHS_ACCENTS.cyan)];
      let tgtRGB = [...curRGB];

      mount.__setAccent = (key) => {
        if (PATHS_ACCENTS[key]) {
          tgtRGB = [...PATHS_ACCENTS[key]];
        }
      };

      const resize = () => {
        const rect = host.getBoundingClientRect();
        width = Math.max(1, Math.round(rect.width));
        height = Math.max(1, Math.round(rect.height));
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        // Cover mapping matching SVG viewBox="0 0 696 316" preserveAspectRatio="xMidYMid slice"
        scale = Math.max(width / 696, height / 316);
        offsetX = (width - 696 * scale) * 0.5;
        offsetY = (height - 316 * scale) * 0.5;
      };

      const traceCluster = (defs, shiftX, shiftY, rgbBase, tSec, isAlt) => {
        const [r, g, b] = rgbBase;
        // Pass 1: subtle always-visible base geometry
        for (let k = 0; k < defs.length; k += 1) {
          const d = defs[k];
          ctx.beginPath();
          ctx.moveTo(d.x0 + shiftX, d.y0 + shiftY);
          ctx.bezierCurveTo(d.x0 + shiftX, d.y0 + shiftY, d.x1 + shiftX, d.y1 + shiftY, d.x2 + shiftX, d.y2 + shiftY);
          ctx.bezierCurveTo(d.x3 + shiftX, d.y3 + shiftY, d.x4 + shiftX, d.y4 + shiftY, d.x4 + shiftX, d.y4 + shiftY);
          ctx.lineWidth = d.w;
          ctx.strokeStyle = `rgba(${r},${g},${b},${d.baseAlpha.toFixed(3)})`;
          ctx.setLineDash([]);
          ctx.stroke();
        }
        // Pass 2: unmistakable flowing glowing light pulses along every curve
        if (prefersReduced) return;
        for (let k = 0; k < defs.length; k += 1) {
          const d = defs[k];
          ctx.beginPath();
          ctx.moveTo(d.x0 + shiftX, d.y0 + shiftY);
          ctx.bezierCurveTo(d.x0 + shiftX, d.y0 + shiftY, d.x1 + shiftX, d.y1 + shiftY, d.x2 + shiftX, d.y2 + shiftY);
          ctx.bezierCurveTo(d.x3 + shiftX, d.y3 + shiftY, d.x4 + shiftX, d.y4 + shiftY, d.x4 + shiftX, d.y4 + shiftY);
          ctx.lineWidth = d.w * 1.25;
          ctx.setLineDash([d.dashLen, d.gapLen]);
          ctx.lineDashOffset = (isAlt ? 1 : -1) * (d.phase + tSec * d.speed);
          ctx.strokeStyle = `rgba(${r},${g},${b},${d.pulseAlpha.toFixed(3)})`;
          ctx.stroke();
        }
      };

      const renderFrame = (now) => {
        const tSec = (now - startTs) * 0.001;
        smoothPX += (pointerX - smoothPX) * 0.055;
        smoothPY += (pointerY - smoothPY) * 0.055;
        curRGB[0] += (tgtRGB[0] - curRGB[0]) * 0.04;
        curRGB[1] += (tgtRGB[1] - curRGB[1]) * 0.04;
        curRGB[2] += (tgtRGB[2] - curRGB[2]) * 0.04;

        ctx.clearRect(0, 0, width, height);
        ctx.save();
        ctx.translate(offsetX, offsetY);
        ctx.scale(scale, scale);
        ctx.lineCap = "round";

        const driftX = Math.sin(tSec * 0.35) * 14 + smoothPX * 26;
        const driftY = Math.cos(tSec * 0.28) * 10 + smoothPY * 16;

        traceCluster(PATH_DEFS_A, driftX, driftY, [220, 235, 255], tSec, false);
        traceCluster(PATH_DEFS_B, -driftX * 0.85, -driftY * 0.75, [Math.round(curRGB[0]), Math.round(curRGB[1]), Math.round(curRGB[2])], tSec * 1.12, true);
        ctx.restore();

        if (running && inView && !document.hidden) {
          rafId = requestAnimationFrame(renderFrame);
        } else {
          rafId = 0;
        }
      };

      const startLoop = () => {
        if (prefersReduced) {
          renderFrame(performance.now());
          return;
        }
        if (running && rafId) return;
        running = true;
        if (!rafId && inView && !document.hidden) {
          rafId = requestAnimationFrame(renderFrame);
        }
      };

      const stopLoop = () => {
        running = false;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };

      host.addEventListener("pointermove", (e) => {
        const rect = host.getBoundingClientRect();
        pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
        pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      }, { passive: true });
      host.addEventListener("pointerleave", () => {
        pointerX = 0;
        pointerY = 0;
      }, { passive: true });

      resize();
      window.addEventListener("resize", () => {
        resize();
        if (prefersReduced || !rafId) renderFrame(performance.now());
      }, { passive: true });

      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          inView = entries[0].isIntersecting;
          if (inView) startLoop();
          else stopLoop();
        }, { rootMargin: "120px 0px" });
        io.observe(host);
      }

      document.addEventListener("visibilitychange", () => {
        if (document.hidden) stopLoop();
        else if (inView) startLoop();
      });

      startLoop();
    });
  }

  // Spring-like letter stagger for English BackgroundPaths titles (preserves Arabic word shaping!)
  const pathTitles = document.querySelectorAll("#contactPathsTitle, .js-paths-title");
  if (pathTitles.length && !prefersReduced && (document.documentElement.lang || "en").startsWith("en")) {
    pathTitles.forEach((titleEl) => {
      const rawText = titleEl.textContent.trim();
      const rawWords = rawText.split(/\s+/);
      titleEl.setAttribute("aria-label", rawText);
      titleEl.innerHTML = rawWords
        .map((word, wIdx) => {
          const letters = Array.from(word)
            .map((ch, lIdx) => {
              const delay = (wIdx * 0.06 + lIdx * 0.018).toFixed(3);
              return `<span class="cp-letter" aria-hidden="true" style="animation-delay:${delay}s">${ch}</span>`;
            })
            .join("");
          return `<span class="cp-word">${letters}</span>`;
        })
        .join(" ");

      const sectionHost = titleEl.closest(".contact-paths-hero");
      const rect = (sectionHost || titleEl).getBoundingClientRect();
      if (rect.top >= window.innerHeight * 0.95 && "IntersectionObserver" in window) {
        titleEl.classList.add("is-awaiting-reveal");
        const titleObs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                titleEl.classList.remove("is-awaiting-reveal");
                titleEl.classList.add("is-letters-active");
                titleObs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.2 }
        );
        titleObs.observe(sectionHost || titleEl);
      }
    });
  }

  // Strict once-per-session click playback (Tests 1-8 compliant) + safe error fallback
  document.addEventListener("click", (e) => {
    const brandLink = e.target.closest("a.brand");
    if (!brandLink) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

    const destUrl = brandLink.getAttribute("href") || "index.html";

    // Block overlapping rapid clicks while animation is already running
    if (isLogoIntroRunning) {
      e.preventDefault();
      return;
    }

    // Reduced-motion or already played in this browser tab session -> navigate directly
    if (prefersReduced || hasPlayedLogoIntro()) {
      markLogoIntroPlayed();
      return;
    }

    e.preventDefault();
    try {
      runCinematicLogoIntro(destUrl, false, LOGO_INTRO_KEY);
    } catch (err) {
      console.error("Logo intro failed; navigating directly:", err);
      markLogoIntroPlayed();
      isLogoIntroRunning = false;
      document.body.style.overflow = "";
      window.location.href = destUrl;
    }
  });
})();
