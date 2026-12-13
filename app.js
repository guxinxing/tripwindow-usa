// TripWindow USA — Multi-Page Hash-Routed Application Controller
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
import { calculateBookingWindow } from "./utils/calculator.js";
import { downloadBookingICS } from "./utils/ics.js";
import { hydrateWikiImages } from "./utils/wikiImages.js";
import { renderUSMap } from "./components/usMap.js";

const appRoot = document.getElementById("appRoot");
const mainNav = document.getElementById("mainNav");
const langSelect = document.getElementById("langSelect");
const siteFooter = document.getElementById("siteFooter");

// Persistent filter state across directory views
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
        <strong style="color:var(--ink)">${SITE_CONFIG.brandName}</strong>
        <p style="margin:4px 0 0;max-width:560px;">${t("footerNote")}</p>
      </div>
      <div class="footer-links">
        <a href="#/about">${t("about")}</a>
        <a href="#/disclosure">${t("disclosure")}</a>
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

  // Apply URL region param if present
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
  } else if (["/about", "/disclosure", "/privacy", "/terms"].includes(path)) {
    renderInfoPage(path.slice(1));
  } else {
    renderHomePage();
  }

  hydrateWikiImages(appRoot);
}

/* ======================== SHARED CARD BUILDER ======================== */
function renderDestCard(dest) {
  const topAttr = dest.attractions[0];
  const urgency = dest.urgency || topAttr?.urgency || "low";
  const urgencyLabel = dest.urgencyLabel || topAttr?.urgencyLabel || "";
  const countLabel =
    dest.kind === "city"
      ? `${dest.attractions.length} ${t("experiencesCount")}`
      : `US National Park`;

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
        <h3>${dest.name}</h3>
        <p>${dest.tagline}</p>
        <div class="status-line">
          <span class="status-dot dot-${urgency}"></span>
          <span>${urgencyLabel}</span>
        </div>
      </div>
    </a>
  `;
}

function langNoticeHtml() {
  if (getLang() === "en") return "";
  return `<div class="lang-banner">${t("langNote")}</div>`;
}

/* ======================== 1. HOME PAGE (#/) ======================== */
function renderHomePage() {
  const recent = getRecentDestinations();
  const popular = getPopularDestinations();

  appRoot.innerHTML = `
    ${langNoticeHtml()}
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
                <span>${d.name}</span>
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
  `;

  // Wire up Omnibox autocomplete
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
            <strong>${d.name} (${d.state})</strong>
            <small>${d.tagline}</small>
          </div>
          <span class="omnibox-kind">${d.kind === "park" ? "National Park" : "US City"}</span>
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
      return `${p.name} ${p.state} ${p.tagline} ${p.overview}`.toLowerCase().includes(q);
    }
    return true;
  });

  appRoot.innerHTML = `
    ${langNoticeHtml()}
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
            <input type="search" id="parkSearchInput" class="toolbar-search" value="${filterState.parkQuery}" placeholder="Filter parks by name or state..." />
          </div>
        </div>

        <p style="font-size:0.86rem;color:var(--ink-secondary);margin:0 0 18px;">
          Showing <strong>${filtered.length}</strong> of ${NATIONAL_PARKS.length} ${t("parksCount")}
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
      const text = `${c.name} ${c.state} ${c.tagline} ${c.attractions.map((a) => a.name).join(" ")}`.toLowerCase();
      return text.includes(q);
    }
    return true;
  });

  appRoot.innerHTML = `
    ${langNoticeHtml()}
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
          <input type="search" id="citySearchInput" class="toolbar-search" value="${filterState.cityQuery}" placeholder="Filter cities, museums, tours..." />
        </div>

        <div class="pill-row" style="margin-bottom:20px;">
          ${CATEGORIES.filter((c) => c.id !== "national-park").map(
            (c) =>
              `<button type="button" class="pill-btn ${filterState.cityCategory === c.id ? "is-active" : ""}" data-city-cat="${c.id}">${t(c.i18nKey)}</button>`
          ).join("")}
        </div>

        <p style="font-size:0.86rem;color:var(--ink-secondary);margin:0 0 18px;">
          Showing <strong>${filtered.length}</strong> ${t("citiesCount")}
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
    ${langNoticeHtml()}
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
    ${langNoticeHtml()}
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
                <optgroup label="${dest.name} (${dest.state})">
                  ${dest.attractions
                    .map((a) => `<option value="${a.id}">${a.name}</option>`)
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
        <a href="#/destination/${attr.destination.id}" class="btn-secondary">Full Guide &rarr;</a>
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

  const { monetization } = SITE_CONFIG;

  appRoot.innerHTML = `
    ${langNoticeHtml()}
    <section class="section" style="padding-top:24px;">
      <div class="container">
        <div class="breadcrumb">
          <a href="#/">${t("navHome")}</a>
          <span>/</span>
          <a href="${parentHref}">${parentLabel}</a>
          <span>/</span>
          <span>${dest.name}</span>
        </div>

        <div class="detail-hero-photo">
          <img data-wiki="${dest.wikiTitle}" alt="${dest.name}" />
        </div>

        <div class="detail-intro">
          <span class="hero-eyebrow" style="margin-bottom:6px;">${dest.state} • ${dest.kind === "park" ? "US National Park" : "US City Guide"}</span>
          <h1>${dest.name}</h1>
          <p>${dest.overview}</p>
          <div class="detail-meta-bar">
            <span><strong>${t("bestSeason")}:</strong> ${dest.bestSeason}</span>
            <span><strong>${dest.attractions.length}</strong> ${t("experiencesCount")}</span>
            ${dest.npsUrl ? `<a href="${dest.npsUrl}" target="_blank" rel="noopener noreferrer">Official NPS.gov Page &rarr;</a>` : ""}
          </div>
        </div>

        <!-- Full Editorial Attraction / Facility Cards -->
        ${dest.attractions
          .map(
            (attr) => `
          <article class="attraction-block">
            <div class="attraction-photo">
              <img data-wiki="${attr.wikiTitle || dest.wikiTitle}" alt="${attr.name}" loading="lazy" />
            </div>
            <div>
              <div class="attraction-top">
                <h2>${attr.name}</h2>
                <div class="status-line" style="padding-top:0;margin-top:0;">
                  <span class="status-dot dot-${attr.urgency}"></span>
                  <span>${attr.urgencyLabel}</span>
                </div>
              </div>
              <p class="attraction-summary">${attr.summary}</p>

              <div class="facts-grid">
                <div class="fact-cell">
                  <label>${t("bookingWindow")}</label>
                  ${attr.bookingWindow}
                </div>
                <div class="fact-cell">
                  <label>${t("howToBook")}</label>
                  ${attr.bookingMethod}
                </div>
                <div class="fact-cell">
                  <label>${t("openingHours")}</label>
                  ${attr.openingHours}
                </div>
                <div class="fact-cell">
                  <label>${t("typicalCost")}</label>
                  ${attr.priceHint}
                </div>
              </div>

              <div class="tips-panel">
                <h3>${t("insiderTips")}</h3>
                <ul>
                  ${attr.tips.map((tip) => `<li>${tip}</li>`).join("")}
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
          </article>`
          )
          .join("")}

        <!-- Optional Non-AdSense Toolkit & Partner Strip -->
        <div class="toolkit-box" style="margin-top:36px;">
          <div>
            <span class="hero-eyebrow" style="margin-bottom:4px;">${t("toolkitBadge")}</span>
            <h3>${monetization.gumroadProduct.title}</h3>
            <p>${monetization.gumroadProduct.subtitle}</p>
            <div style="display:flex;flex-wrap:wrap;gap:10px;">
              <a href="${monetization.gumroadUrl}" class="btn-primary" target="_blank" rel="noopener noreferrer">${t("toolkitBtn")} (${monetization.gumroadProduct.price})</a>
              <a href="${monetization.kofiUrl}" class="btn-secondary" target="_blank" rel="noopener noreferrer">${t("kofiBtn")}</a>
            </div>
          </div>
          <div>
            <strong style="display:block;font-size:0.9rem;margin-bottom:10px;">${t("partnerTitle")}</strong>
            <div class="partner-stack">
              ${Object.values(monetization.affiliates)
                .map(
                  (p) =>
                    `<a class="partner-row" href="${p.url}" target="_blank" rel="noopener noreferrer sponsored"><span>${p.label}</span><span>&rarr;</span></a>`
                )
                .join("")}
            </div>
            <p style="font-size:0.74rem;color:var(--ink-tertiary);margin:10px 0 0;">${t("disclosureShort")}</p>
          </div>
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

  // Wire per-attraction calculators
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

/* ======================== 7. LEGAL & COMPLIANCE PAGES ======================== */
function renderInfoPage(type) {
  const pages = {
    about: {
      title: "About TripWindow USA",
      body: `<p>TripWindow USA is an independent travel timing directory covering all 63 US National Parks and 20 major American cities. Our mission is simple: help travelers lock in official lodging, campground, timed-entry, and landmark reservations before they sell out.</p>
             <p>Every destination links directly to official government or venue portals and provides a free browser-based .ICS calendar reminder generator.</p>`
    },
    disclosure: {
      title: "FTC Affiliate Disclosure",
      body: `<p>In accordance with Federal Trade Commission guidelines, select partner links to outdoor gear retailers, hotel platforms, or tour marketplaces may earn TripWindow USA a small commission at no extra cost to you.</p>
             <p>Official government and park portals (such as NPS.gov and Recreation.gov) are never affiliate links.</p>`
    },
    privacy: {
      title: "Privacy Policy",
      body: `<p>TripWindow USA is a privacy-first static website. Your travel dates, recently viewed destinations, language preferences, and .ICS calendar files are processed 100% locally in your browser.</p>
             <p>High-resolution destination photos are fetched via Wikipedia's public MediaWiki API (Wikimedia Commons) and cached in localStorage for faster loads.</p>`
    },
    terms: {
      title: "Terms of Use",
      body: `<p>TripWindow USA is provided for informational and trip-planning purposes only. National park timed-entry rules, lottery windows, road closures, and venue hours can change without notice.</p>
             <p>Always confirm final policies and fees directly on the official NPS.gov, Recreation.gov, or venue website before booking travel.</p>`
    }
  };
  const page = pages[type] || pages.about;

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
