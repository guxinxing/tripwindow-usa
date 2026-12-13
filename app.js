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
import { downloadBookingICS } from "./utils/ics.js";
import { hydrateWikiImages } from "./utils/wikiImages.js";
import { renderUSMap } from "./components/usMap.js";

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

function renderCoffeeSupport() {
  const { kofiUrl, amounts } = SITE_CONFIG.support;
  return `
    <div class="coffee-card">
      <h3>${t("coffeeTitle")}</h3>
      <p>${t("coffeeSubtitle")}</p>
      <div class="coffee-amounts">
        ${amounts
          .map(
            (amt) =>
              `<a class="coffee-btn ${amt === 5 ? "is-featured" : ""}" href="${kofiUrl}" target="_blank" rel="noopener noreferrer">$${amt}</a>`
          )
          .join("")}
        <a class="coffee-btn" href="${kofiUrl}" target="_blank" rel="noopener noreferrer">${t("coffeeCustom")}</a>
      </div>
      <p class="coffee-note">${t("coffeeNote")}</p>
    </div>
  `;
}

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
              <div class="way-number">${NATIONAL_PARKS.length}</div>
              <h3>${t("wayParksTitle")}</h3>
              <p>${t("wayParksDesc")}</p>
            </div>
            <span class="way-cta">${t("navParks")} &rarr;</span>
          </a>

          <a class="way-card" href="#/cities">
            <div>
              <div class="way-number">${CITIES.length}</div>
              <h3>${t("wayCitiesTitle")}</h3>
              <p>${t("wayCitiesDesc")}</p>
            </div>
            <span class="way-cta">${t("navCities")} &rarr;</span>
          </a>

          <a class="way-card" href="#/map">
            <div>
              <div class="way-number">USA</div>
              <h3>${t("wayMapTitle")}</h3>
              <p>${t("wayMapDesc")}</p>
            </div>
            <span class="way-cta">${t("navMap")} &rarr;</span>
          </a>
        </div>

        <div style="margin-top:32px;">
          <div class="section-header" style="margin-bottom:14px;">
            <h3 style="font-size:1.1rem;">${t("browseByRegion")}</h3>
          </div>
          <div class="pill-row">
            ${REGIONS.filter((r) => r.id !== "all")
              .map(
                (r) =>
                  `<a class="pill-btn" href="#/map?region=${r.id}">${t(r.i18nKey)}</a>`
              )
              .join("")}
          </div>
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

    out.innerHTML = `
      <div class="status-line" style="padding-top:0;margin-bottom:8px;">
        <span class="status-dot dot-${res.status === "open" ? "critical" : res.status === "today" ? "high" : "low"}"></span>
        <span>${statusLabel}</span>
      </div>
      <div style="font-size:1.35rem;font-weight:700;margin-bottom:4px;">${t("alarmTarget")}: ${res.formattedOpenDate}</div>
      <p style="margin:0 0 14px;color:var(--ink-secondary);">${res.detail}</p>
      <div style="display:flex;flex-wrap:wrap;gap:10px;">
        <button type="button" class="btn-primary" id="calcDownloadIcs">${t("downloadIcs")}</button>
        <a href="${attr.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary">${t("officialPortal")} &rarr;</a>
        <a href="#/destination/${attr.destination.id}" class="btn-secondary">${t("fullGuide")} &rarr;</a>
      </div>
    `;

    document.getElementById("calcDownloadIcs").addEventListener("click", () => {
      downloadBookingICS({ attraction: attr, city: attr.destination, calcResult: res });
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

        <!-- Full Editorial Attraction / Facility Cards -->
        ${dest.attractions
          .map((attr) => {
            const loc = localizeAttractionFields(attr, dest);
            return `
          <article class="attraction-block">
            <div class="attraction-photo">
              <img data-wiki="${attr.wikiTitle || dest.wikiTitle}" alt="${attr.name}" loading="lazy" />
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

              <div class="tips-panel">
                <h3>${t("insiderTips")}</h3>
                <ul>
                  ${loc.tips.map((tip) => `<li>${tip}</li>`).join("")}
                </ul>
              </div>

              <div class="calc-strip">
                <label for="date-${attr.id}" style="font-size:0.84rem;font-weight:600;">${t("targetDate")}:</label>
                <input type="date" id="date-${attr.id}" class="date-input" value="${defaultVisitStr}" />
                <button type="button" class="btn-primary" data-ics-id="${attr.id}">${t("downloadIcs")}</button>
                <a href="${attr.officialUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary">${t("officialPortal")} &rarr;</a>
                <div class="calc-output-line" id="calc-out-${attr.id}"></div>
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
    const btn = appRoot.querySelector(`[data-ics-id="${attr.id}"]`);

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
    };

    input.addEventListener("change", updateCalc);
    updateCalc();

    btn.addEventListener("click", () => {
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
