// TripWindow USA — Multi-Page Hash-Routed Application Controller (Full 10-Language + Bilingual Place Names)
import { SITE_CONFIG } from "./siteConfig.js";
import {
  REGIONS,
  CATEGORIES,
  CITIES,
  NATIONAL_PARKS,
  ALL_DESTINATIONS,
  ALL_ATTRACTIONS,
  getDestinationById,
  getPopularDestinations,
  searchDestinations,
  recordRecentVisit,
  getRecentDestinations
} from "./data/index.js";
import { LANGUAGES, getLang, setLang, t } from "./utils/i18n.js";
import {
  formatBilingualPlaceHtml,
  formatBilingualPlaceText,
  formatBilingualAttrHtml,
  formatBilingualAttrText,
  localizeDestTagline,
  localizeDestOverview,
  localizeSeason,
  localizeUrgency,
  localizeAttractionFields,
  getLocalizedInfoPage
} from "./utils/contentI18n.js";
import { calculateBookingWindow } from "./utils/calculator.js";
import {
  downloadBookingICS,
  getGoogleCalendarUrl,
  getOutlookCalendarUrl
} from "./utils/ics.js";
import { hydrateWikiImages } from "./utils/wikiImages.js";
import { renderUSMap } from "./components/usMap.js";
import {
  getSeasonalGuide,
  getAttractionSeasonalNote,
  getSeasonalLabels
} from "./data/seasonalGuides.js";

const appRoot = document.getElementById("appRoot");
const mainNav = document.getElementById("mainNav");
const langSelect = document.getElementById("langSelect");
const siteFooter = document.getElementById("siteFooter");

const filterState = {
  cityRegion: "all",
  cityCategory: "all",
  cityQuery: "",
  parkRegion: "all",
  parkPermitOnly: false,
  parkQuery: "",
  mapRegion: "all"
};

function init() {
  document.documentElement.lang = getLang();
  renderLanguageDropdown();
  window.addEventListener("hashchange", renderRoute);
  renderRoute();
}

function renderLanguageDropdown() {
  const current = getLang();
  langSelect.innerHTML = LANGUAGES.map(
    (l) => `<option value="${l.code}" ${l.code === current ? "selected" : ""}>${l.native}</option>`
  ).join("");
  langSelect.onchange = (e) => {
    setLang(e.target.value);
    renderRoute();
  };
}

function getRoute() {
  const raw = (window.location.hash || "#/").replace(/^#/, "");
  const [pathPart, queryPart] = raw.split("?");
  const params = new URLSearchParams(queryPart || "");
  return { path: pathPart || "/", params };
}

function renderNav(activePath) {
  const links = [
    { href: "#/", label: t("navHome"), match: "/" },
    { href: "#/parks", label: t("navParks"), match: "/parks" },
    { href: "#/cities", label: t("navCities"), match: "/cities" },
    { href: "#/map", label: t("navMap"), match: "/map" },
    { href: "#/calculator", label: t("navCalc"), match: "/calculator" }
  ];
  mainNav.innerHTML = links
    .map(
      (l) =>
        `<a href="${l.href}" class="nav-link ${activePath === l.match ? "is-active" : ""}">${l.label}</a>`
    )
    .join("");
}

function renderFooter() {
  siteFooter.innerHTML = `
    <div class="container footer-grid">
      <div>
        <div class="footer-brand">
          <img src="./assets/logo.svg" alt="" class="brand-logo" width="22" height="22" />
          <strong style="color:var(--ink)">${SITE_CONFIG.brandName}</strong>
        </div>
        <p style="margin:6px 0 0;max-width:560px;">${t("footerNote")}</p>
      </div>
      <div class="footer-links">
        <a href="#/about">${t("about")}</a>
        <a href="#/privacy">${t("privacy")}</a>
        <a href="#/terms">${t("terms")}</a>
      </div>
    </div>
  `;
}

function renderRoute() {
  const { path, params } = getRoute();
  renderNav(path);
  renderFooter();

  const regionParam = params.get("region");
  if (regionParam) {
    if (path === "/parks") filterState.parkRegion = regionParam;
    if (path === "/cities") filterState.cityRegion = regionParam;
    if (path === "/map") filterState.mapRegion = regionParam;
  }

  window.scrollTo({ top: 0, behavior: "instant" });

  if (path.startsWith("/destination/")) {
    const id = decodeURIComponent(path.replace("/destination/", ""));
    renderDestinationPage(id);
  } else if (path === "/parks") {
    renderParksPage();
  } else if (path === "/cities") {
    renderCitiesPage();
  } else if (path === "/map") {
    renderMapPage();
  } else if (path === "/calculator") {
    renderCalculatorPage();
  } else if (["/about", "/privacy", "/terms"].includes(path)) {
    renderInfoPage(path.slice(1));
  } else {
    renderHomePage();
  }

  hydrateWikiImages(appRoot);
}

/* ======================== SHARED COMPONENTS ======================== */
function renderDestCard(dest) {
  const topAttr = dest.attractions[0];
  const urgency = dest.urgency || topAttr?.urgency || "low";
  const urgencyLabel = localizeUrgency(
    topAttr?.bookingRule,
    urgency,
    dest.urgencyLabel || topAttr?.urgencyLabel || ""
  );
  const countLabel =
    dest.kind === "city"
      ? `${dest.attractions.length} ${t("experiencesCount")}`
      : t("usNationalPark");

  return `
    <a class="dest-card" href="#/destination/${dest.id}">
      <div class="dest-photo-wrap">
        <img data-wiki="${dest.wikiTitle}" alt="${dest.name}" loading="lazy" />
      </div>
      <div class="dest-card-body">
        <div class="dest-meta-row">
          <span>${dest.state}</span>
          <span>${countLabel}</span>
        </div>
        <h3>${formatBilingualPlaceHtml(dest)}</h3>
        <p>${localizeDestTagline(dest)}</p>
        <div class="status-line">
          <span class="status-dot dot-${urgency}"></span>
          <span>${urgencyLabel}</span>
        </div>
      </div>
    </a>
  `;
}

const COFFEE_MODAL_COPY = {
  en: { scanTitle: "Pay faster on your phone", scanDesc: "Scan with your camera to open Ko-fi and pay in seconds with Apple Pay, Google Pay, or PayPal App.", openTab: "Open Ko-fi in new tab", close: "Close" },
  "zh-CN": { scanTitle: "手机扫码秒付（推荐）", scanDesc: "用手机相机扫码直达 Ko-fi，直接唤起 Apple Pay、Google Pay 或 PayPal App 付款，免输卡号。", openTab: "在新标签页打开 Ko-fi", close: "关闭" },
  es: { scanTitle: "Paga más rápido desde tu móvil", scanDesc: "Escanea con tu cámara para pagar en segundos con Apple Pay, Google Pay o PayPal.", openTab: "Abrir Ko-fi en nueva pestaña", close: "Cerrar" },
  ja: { scanTitle: "スマホでQR決済（おすすめ）", scanDesc: "カメラでスキャンして Apple Pay・Google Pay・PayPal アプリから素早く応援できます。", openTab: "新しいタブで Ko-fi を開く", close: "閉じる" },
  pt: { scanTitle: "Pague mais rápido no celular", scanDesc: "Escaneie com a câmera para pagar em segundos com Apple Pay, Google Pay ou PayPal.", openTab: "Abrir Ko-fi em nova aba", close: "Fechar" },
  ko: { scanTitle: "모바일 QR로 간편 결제", scanDesc: "카메라로 스캔하면 Apple Pay, Google Pay 또는 PayPal 앱으로 바로 결제할 수 있습니다.", openTab: "새 탭에서 Ko-fi 열기", close: "닫기" },
  fr: { scanTitle: "Payer plus vite sur mobile", scanDesc: "Scannez avec votre téléphone pour payer en quelques secondes via Apple Pay, Google Pay ou PayPal.", openTab: "Ouvrir Ko-fi dans un nouvel onglet", close: "Fermer" },
  de: { scanTitle: "Schneller per Smartphone zahlen", scanDesc: "Mit der Kamera scannen und sofort per Apple Pay, Google Pay oder PayPal-App unterstützen.", openTab: "Ko-fi in neuem Tab öffnen", close: "Schließen" },
  fil: { scanTitle: "Mas mabilis magbayad sa phone", scanDesc: "I-scan gamit ang camera para magbayad agad gamit ang Apple Pay, Google Pay, o PayPal App.", openTab: "Buksan ang Ko-fi sa bagong tab", close: "Isara" },
  vi: { scanTitle: "Quét mã thanh toán nhanh bằng điện thoại", scanDesc: "Quét bằng camera để thanh toán ngay qua Apple Pay, Google Pay hoặc ứng dụng PayPal.", openTab: "Mở Ko-fi ở tab mới", close: "Đóng" }
};

const ALARM_BAR_LABEL = {
  en: "Add alarm to:",
  "zh-CN": "一键添加提醒：",
  es: "Añadir alerta a:",
  ja: "カレンダーに追加：",
  pt: "Adicionar alerta ao:",
  ko: "캘린더 알림 추가:",
  fr: "Ajouter l'alerte à :",
  de: "Erinnerung hinzufügen:",
  fil: "Idagdag ang alarm sa:",
  vi: "Thêm nhắc lịch vào:"
};

const COFFEE_CTA_LABEL = {
  en: "Support on Ko-fi",
  "zh-CN": "通过 Ko-fi 请我喝杯咖啡",
  es: "Apoyar en Ko-fi",
  ja: "Ko-fi で応援する",
  pt: "Apoiar no Ko-fi",
  ko: "Ko-fi로 후원하기",
  fr: "Soutenir sur Ko-fi",
  de: "Auf Ko-fi unterstützen",
  fil: "Suportahan sa Ko-fi",
  vi: "Ủng hộ trên Ko-fi"
};

function getAlarmBarLabel() {
  return ALARM_BAR_LABEL[getLang()] || ALARM_BAR_LABEL.en;
}

function getCoffeeCtaLabel() {
  return COFFEE_CTA_LABEL[getLang()] || COFFEE_CTA_LABEL.en;
}

function isFutureRelease(calcResult) {
  return Boolean(calcResult && calcResult.openDate && calcResult.openDate.getTime() > Date.now());
}

function isDesktopBrowser() {
  return (
    window.matchMedia("(min-width: 769px)").matches &&
    !window.matchMedia("(pointer: coarse)").matches
  );
}

function openCoffeeModal() {
  closeCoffeeModal();
  const { kofiUrl } = SITE_CONFIG.support;
  const copy = COFFEE_MODAL_COPY[getLang()] || COFFEE_MODAL_COPY.en;
  const embedUrl = `${kofiUrl}/?hidefeed=true&widget=true&embed=true`;

  const backdrop = document.createElement("div");
  backdrop.id = "coffeeModal";
  backdrop.className = "coffee-modal-backdrop";
  backdrop.innerHTML = `
    <div class="coffee-modal" role="dialog" aria-modal="true" aria-label="${t("coffeeTitle")}">
      <div class="coffee-modal-header">
        <div class="footer-brand">
          <img src="./assets/logo.svg" alt="" class="brand-logo" width="24" height="24" />
          <strong>${t("coffeeTitle")}</strong>
        </div>
        <button type="button" class="coffee-modal-close" id="coffeeModalClose" aria-label="${copy.close}">&times;</button>
      </div>
      <div class="coffee-modal-grid">
        <div class="coffee-iframe-wrap">
          <iframe
            src="${embedUrl}"
            title="Ko-fi Tip Panel"
            loading="lazy"
          ></iframe>
        </div>
        <div class="coffee-qr-box">
          <img src="./assets/kofi-qr.svg" alt="Ko-fi QR Code" width="184" height="184" class="coffee-qr-img" />
          <h4>${copy.scanTitle}</h4>
          <p>${copy.scanDesc}</p>
          <a href="${kofiUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary" style="width:100%;">${copy.openTab} &rarr;</a>
        </div>
      </div>
    </div>
  `;

  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeCoffeeModal();
  });
  document.body.appendChild(backdrop);
  document.getElementById("coffeeModalClose").addEventListener("click", closeCoffeeModal);
  document.addEventListener("keydown", handleCoffeeEsc);
}

function closeCoffeeModal() {
  const existing = document.getElementById("coffeeModal");
  if (existing) existing.remove();
  document.removeEventListener("keydown", handleCoffeeEsc);
}

function handleCoffeeEsc(e) {
  if (e.key === "Escape") closeCoffeeModal();
}

function renderCoffeeSupport() {
  const { kofiUrl } = SITE_CONFIG.support;
  return `
    <div class="coffee-card">
      <h3>${t("coffeeTitle")}</h3>
      <p>${t("coffeeSubtitle")}</p>
      <div class="coffee-amounts">
        <a class="coffee-btn is-featured" data-coffee-trigger="1" href="${kofiUrl}" target="_blank" rel="noopener noreferrer" style="padding:0 26px;">${getCoffeeCtaLabel()} &rarr;</a>
      </div>
      <p class="coffee-note">${t("coffeeNote")}</p>
    </div>
  `;
}

// Desktop: open in-page modal with embedded Ko-fi panel + phone QR code; Mobile: open Ko-fi directly for native Apple Pay / Google Pay / PayPal App
document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-coffee-trigger]");
  if (!trigger) return;
  if (isDesktopBrowser()) {
    e.preventDefault();
    openCoffeeModal();
  }
});

/* ======================== 1. HOME PAGE (#/) ======================== */
function renderHomePage() {
  const recent = getRecentDestinations();
  const popular = getPopularDestinations();

  appRoot.innerHTML = `
    <section class="home-hero">
      <div class="container">
        <span class="hero-eyebrow">${t("heroEyebrow")}</span>
        <h1>${t("heroTitle")}</h1>
        <p>${t("heroSubtitle")}</p>

        <div class="omnibox-wrap">
          <input
            type="search"
            id="homeOmnibox"
            class="omnibox-input"
            placeholder="${t("searchPlaceholder")}"
            autocomplete="off"
          />
          <button type="button" id="homeClearBtn" class="omnibox-clear" hidden>${t("searchClear")}</button>
          <div id="homeOmniResults" class="omnibox-results" hidden></div>
        </div>
      </div>
    </section>

    ${
      recent.length > 0
        ? `
      <section class="section" style="padding-top:8px;padding-bottom:20px;">
        <div class="container">
          <div class="section-header" style="margin-bottom:14px;">
            <h2 style="font-size:1.15rem;">${t("recentTitle")}</h2>
          </div>
          <div class="recent-strip">
            ${recent
              .map(
                (d) => `
              <a class="recent-chip" href="#/destination/${d.id}">
                <img class="recent-thumb" data-wiki="${d.wikiTitle}" alt="" />
                <span>${formatBilingualPlaceText(d)}</span>
              </a>`
              )
              .join("")}
          </div>
        </div>
      </section>`
        : ""
    }

    <!-- Most Popular -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <h2>${t("popularTitle")}</h2>
            <p class="section-sub">${t("popularSub")}</p>
          </div>
          <a href="#/parks" class="section-more">${t("viewAll")} &rarr;</a>
        </div>
        <div class="dest-grid">
          ${popular.map(renderDestCard).join("")}
        </div>
      </div>
    </section>

    <!-- 3 Clean Discovery Gateways -->
    <section class="section section-surface">
      <div class="container">
        <div class="section-header">
          <h2>${t("browseWaysTitle")}</h2>
        </div>
        <div class="ways-grid">
          <a class="way-card" href="#/parks">
            <div>
              <h3>${t("wayParksTitle")}</h3>
              <p>${t("wayParksDesc")}</p>
            </div>
            <span class="way-cta">${t("navParks")} &rarr;</span>
          </a>

          <a class="way-card" href="#/cities">
            <div>
              <h3>${t("wayCitiesTitle")}</h3>
              <p>${t("wayCitiesDesc")}</p>
            </div>
            <span class="way-cta">${t("navCities")} &rarr;</span>
          </a>

          <a class="way-card" href="#/map">
            <div>
              <h3>${t("wayMapTitle")}</h3>
              <p>${t("wayMapDesc")}</p>
            </div>
            <span class="way-cta">${t("navMap")} &rarr;</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Buy Me a Coffee Support Section -->
    <section class="section">
      <div class="container">
        ${renderCoffeeSupport()}
      </div>
    </section>
  `;

  const input = document.getElementById("homeOmnibox");
  const clearBtn = document.getElementById("homeClearBtn");
  const dropdown = document.getElementById("homeOmniResults");

  const runSearch = () => {
    const q = input.value.trim();
    clearBtn.hidden = !q;
    if (!q) {
      dropdown.hidden = true;
      return;
    }
    const matches = searchDestinations(q).slice(0, 8);
    if (matches.length === 0) {
      dropdown.innerHTML = `<div class="omnibox-item"><span>${t("noResults")}</span></div>`;
    } else {
      dropdown.innerHTML = matches
        .map(
          (d) => `
        <a class="omnibox-item" href="#/destination/${d.id}">
          <div>
            <strong>${formatBilingualPlaceHtml(d)} (${d.state})</strong>
            <small>${localizeDestTagline(d)}</small>
          </div>
          <span class="omnibox-kind">${d.kind === "park" ? t("usNationalPark") : t("usCityLabel")}</span>
        </a>`
        )
        .join("");
    }
    dropdown.hidden = false;
  };

  input.addEventListener("input", runSearch);
  clearBtn.addEventListener("click", () => {
    input.value = "";
    runSearch();
    input.focus();
  });
  document.addEventListener(
    "click",
    (e) => {
      if (!e.target.closest(".omnibox-wrap")) dropdown.hidden = true;
    },
    { once: false }
  );
}

/* ======================== 2. ALL 63 NATIONAL PARKS PAGE (#/parks) ======================== */
function renderParksPage() {
  const filtered = NATIONAL_PARKS.filter((p) => {
    if (filterState.parkRegion !== "all" && p.region !== filterState.parkRegion) return false;
    if (filterState.parkPermitOnly && !["critical", "high"].includes(p.urgency)) return false;
    if (filterState.parkQuery) {
      const q = filterState.parkQuery.toLowerCase();
      return `${formatBilingualPlaceText(p)} ${p.state} ${p.tagline} ${p.overview}`.toLowerCase().includes(q);
    }
    return true;
  });

  appRoot.innerHTML = `
    <section class="page-header">
      <div class="container">
        <div class="breadcrumb"><a href="#/">${t("navHome")}</a><span>/</span><span>${t("navParks")}</span></div>
        <h1>${t("wayParksTitle")}</h1>
        <p>${t("wayParksDesc")}</p>
      </div>
    </section>

    <section class="section" style="padding-top:10px;">
      <div class="container">
        <div class="toolbar">
          <div class="pill-row">
            ${REGIONS.map(
              (r) =>
                `<button type="button" class="pill-btn ${filterState.parkRegion === r.id ? "is-active" : ""}" data-park-region="${r.id}">${t(r.i18nKey)}</button>`
            ).join("")}
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px;">
            <label class="toggle-label">
              <input type="checkbox" id="parkPermitToggle" ${filterState.parkPermitOnly ? "checked" : ""} />
              ${t("filterPermitOnly")}
            </label>
            <input type="search" id="parkSearchInput" class="toolbar-search" value="${filterState.parkQuery}" placeholder="${t("filterParksPlaceholder")}" />
          </div>
        </div>

        <p style="font-size:0.86rem;color:var(--ink-secondary);margin:0 0 18px;">
          ${t("showingLabel")} <strong>${filtered.length}</strong> ${t("ofLabel")} ${NATIONAL_PARKS.length} ${t("parksCount")}
        </p>

        ${
          filtered.length > 0
            ? `<div class="dest-grid">${filtered.map(renderDestCard).join("")}</div>`
            : `<p>${t("noResults")} <button type="button" class="btn-secondary" id="resetParkFilters">${t("resetFilters")}</button></p>`
        }
      </div>
    </section>
  `;

  appRoot.querySelectorAll("[data-park-region]").forEach((btn) => {
    btn.addEventListener("click", () => {
      filterState.parkRegion = btn.getAttribute("data-park-region");
      renderParksPage();
      hydrateWikiImages(appRoot);
    });
  });

  document.getElementById("parkPermitToggle").addEventListener("change", (e) => {
    filterState.parkPermitOnly = e.target.checked;
    renderParksPage();
    hydrateWikiImages(appRoot);
  });

  const searchInput = document.getElementById("parkSearchInput");
  searchInput.addEventListener("input", (e) => {
    filterState.parkQuery = e.target.value;
    renderParksPage();
    hydrateWikiImages(appRoot);
    const refocus = document.getElementById("parkSearchInput");
    refocus.focus();
    refocus.setSelectionRange(refocus.value.length, refocus.value.length);
  });

  document.getElementById("resetParkFilters")?.addEventListener("click", () => {
    filterState.parkRegion = "all";
    filterState.parkPermitOnly = false;
    filterState.parkQuery = "";
    renderParksPage();
    hydrateWikiImages(appRoot);
  });
}

/* ======================== 3. US CITIES DIRECTORY PAGE (#/cities) ======================== */
function renderCitiesPage() {
  const filtered = CITIES.filter((c) => {
    if (filterState.cityRegion !== "all" && c.region !== filterState.cityRegion) return false;
    if (filterState.cityCategory !== "all") {
      if (!c.attractions.some((a) => a.category === filterState.cityCategory)) return false;
    }
    if (filterState.cityQuery) {
      const q = filterState.cityQuery.toLowerCase();
      const text = `${formatBilingualPlaceText(c)} ${c.state} ${c.tagline} ${c.attractions.map((a) => formatBilingualAttrText(a, c)).join(" ")}`.toLowerCase();
      return text.includes(q);
    }
    return true;
  });

  appRoot.innerHTML = `
    <section class="page-header">
      <div class="container">
        <div class="breadcrumb"><a href="#/">${t("navHome")}</a><span>/</span><span>${t("navCities")}</span></div>
        <h1>${t("wayCitiesTitle")}</h1>
        <p>${t("wayCitiesDesc")}</p>
      </div>
    </section>

    <section class="section" style="padding-top:10px;">
      <div class="container">
        <div class="toolbar">
          <div class="pill-row">
            ${REGIONS.map(
              (r) =>
                `<button type="button" class="pill-btn ${filterState.cityRegion === r.id ? "is-active" : ""}" data-city-region="${r.id}">${t(r.i18nKey)}</button>`
            ).join("")}
          </div>
          <input type="search" id="citySearchInput" class="toolbar-search" value="${filterState.cityQuery}" placeholder="${t("filterCitiesPlaceholder")}" />
        </div>

        <div class="pill-row" style="margin-bottom:20px;">
          ${CATEGORIES.filter((c) => c.id !== "national-park").map(
            (c) =>
              `<button type="button" class="pill-btn ${filterState.cityCategory === c.id ? "is-active" : ""}" data-city-cat="${c.id}">${t(c.i18nKey)}</button>`
          ).join("")}
        </div>

        <p style="font-size:0.86rem;color:var(--ink-secondary);margin:0 0 18px;">
          ${t("showingLabel")} <strong>${filtered.length}</strong> ${t("citiesCount")}
        </p>

        ${
          filtered.length > 0
            ? `<div class="dest-grid">${filtered.map(renderDestCard).join("")}</div>`
            : `<p>${t("noResults")} <button type="button" class="btn-secondary" id="resetCityFilters">${t("resetFilters")}</button></p>`
        }
      </div>
    </section>
  `;

  appRoot.querySelectorAll("[data-city-region]").forEach((btn) => {
    btn.addEventListener("click", () => {
      filterState.cityRegion = btn.getAttribute("data-city-region");
      renderCitiesPage();
      hydrateWikiImages(appRoot);
    });
  });

  appRoot.querySelectorAll("[data-city-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      filterState.cityCategory = btn.getAttribute("data-city-cat");
      renderCitiesPage();
      hydrateWikiImages(appRoot);
    });
  });

  const searchInput = document.getElementById("citySearchInput");
  searchInput.addEventListener("input", (e) => {
    filterState.cityQuery = e.target.value;
    renderCitiesPage();
    hydrateWikiImages(appRoot);
    const refocus = document.getElementById("citySearchInput");
    refocus.focus();
    refocus.setSelectionRange(refocus.value.length, refocus.value.length);
  });

  document.getElementById("resetCityFilters")?.addEventListener("click", () => {
    filterState.cityRegion = "all";
    filterState.cityCategory = "all";
    filterState.cityQuery = "";
    renderCitiesPage();
    hydrateWikiImages(appRoot);
  });
}

/* ======================== 4. INTERACTIVE US MAP PAGE (#/map) ======================== */
function renderMapPage() {
  const regionDests = ALL_DESTINATIONS.filter(
    (d) => filterState.mapRegion === "all" || d.region === filterState.mapRegion
  );

  appRoot.innerHTML = `
    <section class="page-header">
      <div class="container">
        <div class="breadcrumb"><a href="#/">${t("navHome")}</a><span>/</span><span>${t("navMap")}</span></div>
        <h1>${t("wayMapTitle")}</h1>
        <p>${t("wayMapDesc")}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div id="mapMount"></div>

        <div style="margin-top:34px;">
          <div class="section-header">
            <h2>${
              filterState.mapRegion === "all"
                ? `${t("allRegions")} (${regionDests.length})`
                : `${t(REGIONS.find((r) => r.id === filterState.mapRegion)?.i18nKey || "allRegions")} (${regionDests.length})`
            }</h2>
          </div>
          <div class="dest-grid">
            ${regionDests.slice(0, 24).map(renderDestCard).join("")}
          </div>
        </div>
      </div>
    </section>
  `;

  renderUSMap(document.getElementById("mapMount"), {
    destinations: ALL_DESTINATIONS,
    activeRegion: filterState.mapRegion,
    onSelectRegion: (rId) => {
      filterState.mapRegion = rId;
      renderMapPage();
      hydrateWikiImages(appRoot);
    },
    onSelectDestination: (destId) => {
      window.location.hash = `#/destination/${destId}`;
    }
  });
}

/* ======================== 5. STANDALONE CALCULATOR PAGE (#/calculator) ======================== */
function renderCalculatorPage() {
  const defaultDate = new Date();
  defaultDate.setMonth(defaultDate.getMonth() + 6);
  const defaultDateStr = defaultDate.toISOString().slice(0, 10);

  appRoot.innerHTML = `
    <section class="page-header">
      <div class="container">
        <div class="breadcrumb"><a href="#/">${t("navHome")}</a><span>/</span><span>${t("navCalc")}</span></div>
        <h1>${t("calcTitle")}</h1>
        <p>${t("calcDesc")}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="calc-card">
          <div class="calc-field">
            <label for="calcSelect">${t("pickExperience")}</label>
            <select id="calcSelect">
              ${ALL_DESTINATIONS.map(
                (dest) => `
                <optgroup label="${formatBilingualPlaceText(dest)} (${dest.state})">
                  ${dest.attractions
                    .map((a) => `<option value="${a.id}">${formatBilingualAttrText(a, dest)}</option>`)
                    .join("")}
                </optgroup>`
              ).join("")}
            </select>
          </div>

          <div class="calc-field">
            <label for="calcDate">${t("targetDate")}</label>
            <input type="date" id="calcDate" value="${defaultDateStr}" />
          </div>

          <div id="calcOutput" class="calc-output-line"></div>
        </div>
      </div>
    </section>
  `;

  const sel = document.getElementById("calcSelect");
  const dateInput = document.getElementById("calcDate");
  const out = document.getElementById("calcOutput");

  const update = () => {
    const attr = ALL_ATTRACTIONS.find((a) => a.id === sel.value);
    const res = calculateBookingWindow(dateInput.value, attr?.bookingRule);
    if (!attr || !res) return;

    const statusLabel =
      res.status === "open"
        ? t("statusOpen")
        : res.status === "today"
        ? t("statusToday")
        : t("statusUpcoming");

    const calPayload = { attraction: attr, city: attr.destination, calcResult: res };
    const showAlarms = isFutureRelease(res);
    const googleUrl = showAlarms ? getGoogleCalendarUrl(calPayload) : "#";
    const outlookUrl = showAlarms ? getOutlookCalendarUrl(calPayload) : "#";

    out.innerHTML = `
      <div class="status-line" style="padding-top:0;margin-bottom:8px;">
        <span class="status-dot dot-${res.status === "open" ? "critical" : res.status === "today" ? "high" : "low"}"></span>
        <span>${statusLabel}</span>
      </div>
      <div style="font-size:1.35rem;font-weight:700;margin-bottom:4px;">${t("alarmTarget")}: ${res.formattedOpenDate}</div>
      <p style="margin:0 0 14px;color:var(--ink-secondary);">${res.detail}</p>
      ${
        showAlarms
          ? `<div class="alarm-actions">
              <span class="alarm-label">${getAlarmBarLabel()}</span>
              <a href="${googleUrl}" target="_blank" rel="noopener noreferrer" class="btn-cal btn-cal-google">Google Calendar</a>
              <button type="button" class="btn-cal btn-cal-apple" id="calcDownloadIcs">Apple Calendar (.ics)</button>
              <a href="${outlookUrl}" target="_blank" rel="noopener noreferrer" class="btn-cal btn-cal-outlook">Outlook Calendar</a>
            </div>`
          : ""
      }
      <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:12px;">
        <a href="${attr.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary">${t("officialPortal")} &rarr;</a>
        <a href="#/destination/${attr.destination.id}" class="btn-secondary">${t("fullGuide")} &rarr;</a>
      </div>
    `;

    document.getElementById("calcDownloadIcs")?.addEventListener("click", () => {
      downloadBookingICS(calPayload);
    });
  };

  sel.addEventListener("change", update);
  dateInput.addEventListener("change", update);
  update();
}

/* ======================== 6. DEDICATED FULL DESTINATION PAGE (#/destination/:id) ======================== */
function renderDestinationPage(destId) {
  const dest = getDestinationById(destId);
  if (!dest) {
    renderHomePage();
    return;
  }

  recordRecentVisit(dest.id);

  const parentHref = dest.kind === "park" ? "#/parks" : "#/cities";
  const parentLabel = dest.kind === "park" ? t("navParks") : t("navCities");
  const defaultVisit = new Date();
  defaultVisit.setMonth(defaultVisit.getMonth() + 6);
  const defaultVisitStr = defaultVisit.toISOString().slice(0, 10);

  const related = ALL_DESTINATIONS.filter(
    (d) => d.region === dest.region && d.id !== dest.id
  ).slice(0, 4);

  const lang = getLang();
  const seasonal = getSeasonalGuide(dest, lang);
  const sLabels = getSeasonalLabels(lang);

  appRoot.innerHTML = `
    <section class="section" style="padding-top:24px;">
      <div class="container">
        <div class="breadcrumb">
          <a href="#/">${t("navHome")}</a>
          <span>/</span>
          <a href="${parentHref}">${parentLabel}</a>
          <span>/</span>
          <span>${formatBilingualPlaceText(dest)}</span>
        </div>

        <div class="detail-hero-photo">
          <img data-wiki="${dest.wikiTitle}" alt="${dest.name}" />
        </div>

        <div class="detail-intro">
          <span class="hero-eyebrow" style="margin-bottom:6px;">${dest.state} • ${dest.kind === "park" ? t("usNationalPark") : t("usCityGuide")}</span>
          <h1>${formatBilingualPlaceHtml(dest)}</h1>
          <p>${localizeDestOverview(dest)}</p>
          <div class="detail-meta-bar">
            <span><strong>${t("bestSeason")}:</strong> ${localizeSeason(dest.bestSeason)}</span>
            <span><strong>${dest.attractions.length}</strong> ${t("experiencesCount")}</span>
          </div>
        </div>

        <!-- Recommended Visit Dates & Severe Weather Alerts -->
        ${
          seasonal
            ? `
        <section class="seasonal-guide-card" aria-label="${sLabels.sectionTitle}">
          <h2 class="seasonal-guide-title">${sLabels.sectionTitle}</h2>
          <div class="seasonal-grid">
            <div class="seasonal-cell">
              <label>${sLabels.bestDates}</label>
              <p>${seasonal.bestDates}</p>
            </div>
            <div class="seasonal-cell">
              <label>${sLabels.bySeason}</label>
              <p>${seasonal.bySeason}</p>
            </div>
            <div class="seasonal-cell">
              <label>${sLabels.specialEvents}</label>
              <p>${seasonal.specialEvents}</p>
            </div>
            <div class="seasonal-cell seasonal-cell-hazard">
              <label>${sLabels.weatherHazards}</label>
              <p>${seasonal.weatherHazards}</p>
            </div>
          </div>
        </section>`
            : ""
        }

        <!-- Full Editorial Attraction / Facility Cards -->
        ${dest.attractions
          .map((attr) => {
            const loc = localizeAttractionFields(attr, dest);
            const attrSeasonalNote = getAttractionSeasonalNote(attr.id, lang);
            return `
          <article class="attraction-block">
            <div class="attraction-photo">
              <img data-wiki="${attr.wikiTitle || dest.wikiTitle}" data-wiki-fallback="${dest.wikiTitle}" alt="${attr.name}" loading="lazy" />
            </div>
            <div>
              <div class="attraction-top">
                <h2>${formatBilingualAttrHtml(attr, dest)}</h2>
                <div class="status-line" style="padding-top:0;margin-top:0;">
                  <span class="status-dot dot-${attr.urgency}"></span>
                  <span>${loc.urgencyLabel}</span>
                </div>
              </div>
              <p class="attraction-summary">${loc.summary}</p>

              <div class="facts-grid">
                <div class="fact-cell">
                  <label>${t("bookingWindow")}</label>
                  ${loc.bookingWindow}
                </div>
                <div class="fact-cell">
                  <label>${t("howToBook")}</label>
                  ${loc.bookingMethod}
                </div>
                <div class="fact-cell">
                  <label>${t("openingHours")}</label>
                  ${loc.openingHours}
                </div>
                <div class="fact-cell">
                  <label>${t("typicalCost")}</label>
                  ${loc.priceHint}
                </div>
              </div>

              ${
                attrSeasonalNote
                  ? `<div class="attr-seasonal-note"><strong>${sLabels.attrNoteLabel}:</strong> ${attrSeasonalNote}</div>`
                  : ""
              }

              <div class="tips-panel">
                <h3>${t("insiderTips")}</h3>
                <ul>
                  ${loc.tips.map((tip) => `<li>${tip}</li>`).join("")}
                </ul>
              </div>

              <div class="calc-strip">
                <label for="date-${attr.id}" style="font-size:0.84rem;font-weight:600;">${t("targetDate")}:</label>
                <input type="date" id="date-${attr.id}" class="date-input" value="${defaultVisitStr}" />
                <a href="${attr.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary">${t("officialPortal")} &rarr;</a>
                <div class="calc-output-line" id="calc-out-${attr.id}"></div>
                <div class="alarm-actions" id="alarm-row-${attr.id}" hidden>
                  <span class="alarm-label">${getAlarmBarLabel()}</span>
                  <a href="#" target="_blank" rel="noopener noreferrer" class="btn-cal btn-cal-google" data-gcal-id="${attr.id}">Google Calendar</a>
                  <button type="button" class="btn-cal btn-cal-apple" data-ics-id="${attr.id}">Apple Calendar (.ics)</button>
                  <a href="#" target="_blank" rel="noopener noreferrer" class="btn-cal btn-cal-outlook" data-outlook-id="${attr.id}">Outlook Calendar</a>
                </div>
              </div>
            </div>
          </article>`;
          })
          .join("")}

        <!-- Buy Me a Coffee Support Section -->
        <div style="margin-top:36px;">
          ${renderCoffeeSupport()}
        </div>

        <!-- Related Destinations in Same Region -->
        ${
          related.length > 0
            ? `
          <div style="margin-top:44px;">
            <div class="section-header">
              <h2>${t("relatedNearby")}</h2>
            </div>
            <div class="dest-grid">
              ${related.map(renderDestCard).join("")}
            </div>
          </div>`
            : ""
        }
      </div>
    </section>
  `;

  dest.attractions.forEach((attr) => {
    const input = document.getElementById(`date-${attr.id}`);
    const out = document.getElementById(`calc-out-${attr.id}`);
    const alarmRow = document.getElementById(`alarm-row-${attr.id}`);
    const gcalLink = appRoot.querySelector(`[data-gcal-id="${attr.id}"]`);
    const appleBtn = appRoot.querySelector(`[data-ics-id="${attr.id}"]`);
    const outlookLink = appRoot.querySelector(`[data-outlook-id="${attr.id}"]`);

    const updateCalc = () => {
      const res = calculateBookingWindow(input.value, attr.bookingRule);
      if (!res) return;
      const statusLabel =
        res.status === "open"
          ? t("statusOpen")
          : res.status === "today"
          ? t("statusToday")
          : t("statusUpcoming");
      out.innerHTML = `
        <strong>${statusLabel}</strong> — ${t("alarmTarget")}: <strong>${res.formattedOpenDate}</strong>. ${res.detail}
      `;
      const showAlarms = isFutureRelease(res);
      alarmRow.hidden = !showAlarms;
      if (showAlarms) {
        const payload = { attraction: attr, city: dest, calcResult: res };
        gcalLink.href = getGoogleCalendarUrl(payload);
        outlookLink.href = getOutlookCalendarUrl(payload);
      }
    };

    input.addEventListener("change", updateCalc);
    updateCalc();

    appleBtn.addEventListener("click", () => {
      const res = calculateBookingWindow(input.value, attr.bookingRule);
      if (res) downloadBookingICS({ attraction: attr, city: dest, calcResult: res });
    });
  });
}

/* ======================== 7. LOCALIZED INFO PAGES ======================== */
function renderInfoPage(type) {
  const page = getLocalizedInfoPage(type);
  appRoot.innerHTML = `
    <div class="container">
      <div class="prose-page">
        <div class="breadcrumb"><a href="#/">${t("navHome")}</a><span>/</span><span>${page.title}</span></div>
        <h1>${page.title}</h1>
        ${page.body}
      </div>
    </div>
  `;
}

init();
