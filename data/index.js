// Unified Data Access Layer — 20 US Cities + All 63 US National Parks
import { CITIES } from "./cities.js";
import { PARKS_A_TO_M } from "./parksAtoM.js";
import { PARKS_N_TO_Z } from "./parksNtoZ.js";

function normalizePark(p) {
  const defaultUrl = p.officialUrl || "https://www.recreation.gov/";
  const attractions = Array.isArray(p.attractions) && p.attractions.length > 0
    ? p.attractions
    : [
        {
          id: `${p.id}-main`,
          name: `${p.name} — Entry, Permits & Lodging`,
          category: "national-park",
          urgency: p.urgency || "medium",
          urgencyLabel: p.urgencyLabel || "Check Booking Window",
          wikiTitle: p.wikiTitle,
          summary: p.overview,
          bookingMethod: p.bookingMethod || "Recreation.gov / NPS.gov",
          officialUrl: defaultUrl,
          bookingWindow: p.bookingWindow || "Check official park portal for seasonal release dates.",
          openingHours: p.openingHours || "Open 24 hours daily (seasonal road & visitor center hours apply)",
          priceHint: p.priceHint || "$30–$35/vehicle (or $80 America the Beautiful Pass)",
          bookingRule: p.bookingRule || { type: "walkup" },
          tips: p.tips || []
        }
      ];

  return {
    ...p,
    kind: "park",
    shortName: p.shortName || p.name.replace(" National Park & Preserve", "").replace(" National Park", ""),
    attractions
  };
}

export const NATIONAL_PARKS = [...PARKS_A_TO_M, ...PARKS_N_TO_Z].map(normalizePark);

export const REGIONS = [
  { id: "all", i18nKey: "allRegions" },
  { id: "west-coast", i18nKey: "regionWest" },
  { id: "mountain-west", i18nKey: "regionMountain" },
  { id: "southwest", i18nKey: "regionSouthwest" },
  { id: "midwest", i18nKey: "regionMidwest" },
  { id: "northeast", i18nKey: "regionNortheast" },
  { id: "south", i18nKey: "regionSouth" },
  { id: "islands", i18nKey: "regionIslands" }
];

export const CATEGORIES = [
  { id: "all", i18nKey: "catAll" },
  { id: "national-park", i18nKey: "catPark" },
  { id: "landmark", i18nKey: "catLandmark" },
  { id: "museum", i18nKey: "catMuseum" },
  { id: "aquarium", i18nKey: "catAquarium" },
  { id: "tour", i18nKey: "catTour" }
];

export { CITIES };

export const ALL_DESTINATIONS = [...CITIES, ...NATIONAL_PARKS];

export const ALL_ATTRACTIONS = ALL_DESTINATIONS.flatMap((dest) =>
  dest.attractions.map((attr) => ({ ...attr, destination: dest }))
);

export function getDestinationById(id) {
  return ALL_DESTINATIONS.find((d) => d.id === id) || null;
}

export function getPopularDestinations() {
  // Curated mix of top US cities + flagship parks for Home
  const featuredIds = [
    "yellowstone",
    "new-york-city",
    "antelope-canyon",
    "yosemite",
    "chicago",
    "grand-canyon",
    "seattle",
    "honolulu"
  ];
  return featuredIds.map(getDestinationById).filter(Boolean);
}

import { DEST_NAMES } from "./placeNames.js";

export function searchDestinations(query) {
  const q = (query || "").trim().toLowerCase();
  if (!q) return [];
  return ALL_DESTINATIONS.filter((dest) => {
    const locNames = DEST_NAMES[dest.id] ? Object.values(DEST_NAMES[dest.id]).join(" ") : "";
    const base = `${dest.name} ${locNames} ${dest.state} ${dest.tagline} ${dest.overview}`.toLowerCase();
    if (base.includes(q)) return true;
    return dest.attractions.some((a) =>
      `${a.name} ${a.summary} ${a.bookingWindow} ${a.bookingMethod}`.toLowerCase().includes(q)
    );
  });
}

// Recently Viewed (localStorage)
const RECENT_KEY = "tripwindow_recent_v2";

export function recordRecentVisit(destId) {
  try {
    const list = getRecentVisitIds().filter((id) => id !== destId);
    list.unshift(destId);
    localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 6)));
  } catch {
    // ignore
  }
}

export function getRecentVisitIds() {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function getRecentDestinations() {
  return getRecentVisitIds().map(getDestinationById).filter(Boolean);
}
