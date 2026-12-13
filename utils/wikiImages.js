// High-Definition Wikimedia Commons Batch Image Loader
// Uses MediaWiki batch pageimages API (up to 40 titles per single request, 1200px HD)
// with localStorage caching and clean progressive fade-in.

const CACHE_KEY = "tripwindow_hd_img_v2";
let memCache = {};

try {
  const saved = localStorage.getItem(CACHE_KEY);
  if (saved) memCache = JSON.parse(saved);
} catch {
  memCache = {};
}

function saveCache() {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(memCache));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Batch fetch HD (1200px) thumbnails from Wikipedia/Wikimedia Commons for an array of article titles.
 */
async function fetchBatch(titles) {
  const unique = [...new Set(titles)].filter((t) => t && memCache[t] === undefined);
  if (unique.length === 0) return;

  // MediaWiki allows up to 50 titles per query; use chunks of 35 to stay well under URL length limits
  const chunkSize = 35;
  for (let i = 0; i < unique.length; i += chunkSize) {
    const chunk = unique.slice(i, i + chunkSize);
    const param = encodeURIComponent(chunk.map((t) => t.replace(/ /g, "_")).join("|"));
    const url =
      `https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&piprop=thumbnail|original` +
      `&pithumbsize=1200&redirects=1&origin=*&format=json&titles=${param}`;

    try {
      const res = await fetch(url);
      if (!res.ok) continue;
      const data = await res.json();
      const pages = data?.query?.pages || {};
      const normalizedMap = {};
      (data?.query?.normalized || []).forEach((n) => {
        normalizedMap[n.to] = n.from;
      });
      const redirectMap = {};
      (data?.query?.redirects || []).forEach((r) => {
        redirectMap[r.to] = r.from;
      });

      Object.values(pages).forEach((page) => {
        const img = page?.thumbnail?.source || page?.original?.source || null;
        if (!page.title) return;
        const underscored = page.title.replace(/ /g, "_");
        memCache[page.title] = img;
        memCache[underscored] = img;

        // Also map back through redirect / normalization so lookups match original requested title
        const rFrom = redirectMap[page.title];
        if (rFrom) {
          memCache[rFrom] = img;
          memCache[rFrom.replace(/ /g, "_")] = img;
        }
        const nFrom = normalizedMap[rFrom || page.title];
        if (nFrom) {
          memCache[nFrom] = img;
        }
      });

      // Mark any unresolved titles as null to avoid hammering
      chunk.forEach((t) => {
        if (memCache[t] === undefined) {
          memCache[t] = memCache[t.replace(/_/g, " ")] ?? null;
        }
      });
    } catch {
      // Offline or transient error — keep graceful fallback
    }
  }
  saveCache();
}

/**
 * Hydrate all <img data-wiki="..."> elements inside root using batched HD fetches.
 */
export async function hydrateWikiImages(root = document) {
  const imgs = Array.from(root.querySelectorAll("img[data-wiki]"));
  if (imgs.length === 0) return;

  const pendingTitles = imgs
    .map((img) => img.getAttribute("data-wiki"))
    .filter((t) => t && memCache[t] === undefined);

  if (pendingTitles.length > 0) {
    await fetchBatch(pendingTitles);
  }

  imgs.forEach((img) => {
    const title = img.getAttribute("data-wiki");
    if (!title || img.dataset.loaded === "1") return;
    const url = memCache[title] || memCache[title.replace(/_/g, " ")];
    if (url) {
      img.dataset.loaded = "1";
      img.src = url;
      img.onload = () => img.classList.add("is-loaded");
      img.onerror = () => img.classList.remove("is-loaded");
    }
  });
}
