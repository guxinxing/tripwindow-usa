// High-Definition Wikimedia Commons Batch Image Loader
// Uses MediaWiki batch pageimages API (up to 35 titles per request, 1200px HD)
// with automatic filtering of SVG/logos/maps/seals, Wikimedia Commons photo fallback,
// destination hero fallback, localStorage caching, and clean progressive fade-in.

const CACHE_KEY = "tripwindow_hd_img_v4";
const BAD_IMAGE_RE =
  /\.svg($|\?)|\.gif($|\?)|logo|wordmark|seal_of|coat_of_arms|locator|map_of|flag_of|emblem|diagram|floorplan|route_map|location_map/i;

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

function isGoodPhoto(url, width, height) {
  if (!url || BAD_IMAGE_RE.test(url)) return false;
  if (width && width < 320) return false;
  if (width && height && height > width * 1.45) return false;
  return true;
}

/**
 * Fallback search on Wikimedia Commons for a real landscape JPEG photograph
 * when a Wikipedia article's primary pageimage is missing or is a logo/SVG/map.
 */
async function fetchCommonsPhotoFallback(title) {
  const cleanQuery = title
    .replace(/_/g, " ")
    .replace(/\([^)]*\)/g, "")
    .trim();
  if (!cleanQuery) return null;

  const url =
    `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6` +
    `&gsrlimit=6&prop=imageinfo&iiprop=url|mime|dimensions&iiurlwidth=1200&origin=*&format=json` +
    `&gsrsearch=${encodeURIComponent(cleanQuery)}`;

  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    const pages = Object.values(data?.query?.pages || {});
    for (const p of pages) {
      const info = p?.imageinfo?.[0];
      if (!info) continue;
      if (info.mime !== "image/jpeg" && info.mime !== "image/webp") continue;
      const thumbUrl = info.thumburl || info.url;
      if (isGoodPhoto(thumbUrl, info.thumbwidth || info.width, info.thumbheight || info.height)) {
        return thumbUrl;
      }
    }
  } catch {
    // Ignore transient network errors
  }
  return null;
}

/**
 * Batch fetch HD (1200px) thumbnails from Wikipedia/Wikimedia Commons for an array of article titles.
 */
async function fetchBatch(titles) {
  const unique = [...new Set(titles)].filter((t) => t && memCache[t] === undefined);
  if (unique.length === 0) return;

  const needFallback = [];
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
        const thumb = page?.thumbnail;
        const orig = page?.original;
        let img = null;
        if (thumb?.source && isGoodPhoto(thumb.source, thumb.width, thumb.height)) {
          img = thumb.source;
        } else if (orig?.source && isGoodPhoto(orig.source, orig.width, orig.height)) {
          img = orig.source;
        }
        if (!page.title) return;
        const underscored = page.title.replace(/ /g, "_");
        if (img) {
          memCache[page.title] = img;
          memCache[underscored] = img;
        }

        const rFrom = redirectMap[page.title];
        if (rFrom && img) {
          memCache[rFrom] = img;
          memCache[rFrom.replace(/ /g, "_")] = img;
        }
        const nFrom = normalizedMap[rFrom || page.title];
        if (nFrom && img) {
          memCache[nFrom] = img;
        }
      });

      chunk.forEach((t) => {
        if (!memCache[t]) {
          const spaceKey = t.replace(/_/g, " ");
          if (memCache[spaceKey]) {
            memCache[t] = memCache[spaceKey];
          } else {
            needFallback.push(t);
          }
        }
      });
    } catch {
      // Offline or transient error — keep graceful fallback
    }
  }

  // Run Commons photo fallback for any missing or logo-rejected titles (up to 6 concurrently)
  if (needFallback.length > 0) {
    const concurrency = 6;
    for (let i = 0; i < needFallback.length; i += concurrency) {
      const slice = needFallback.slice(i, i + concurrency);
      await Promise.all(
        slice.map(async (t) => {
          const fallbackUrl = await fetchCommonsPhotoFallback(t);
          memCache[t] = fallbackUrl || null;
          memCache[t.replace(/_/g, " ")] = fallbackUrl || null;
        })
      );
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

  const pendingTitles = [];
  imgs.forEach((img) => {
    const t = img.getAttribute("data-wiki");
    const fb = img.getAttribute("data-wiki-fallback");
    if (t && memCache[t] === undefined) pendingTitles.push(t);
    if (fb && memCache[fb] === undefined) pendingTitles.push(fb);
  });

  if (pendingTitles.length > 0) {
    await fetchBatch(pendingTitles);
  }

  imgs.forEach((img) => {
    const title = img.getAttribute("data-wiki");
    const fb = img.getAttribute("data-wiki-fallback");
    if (!title || img.dataset.loaded === "1") return;
    const url =
      memCache[title] ||
      memCache[title.replace(/_/g, " ")] ||
      (fb ? memCache[fb] || memCache[fb.replace(/_/g, " ")] : null);
    if (url) {
      img.dataset.loaded = "1";
      img.src = url;
      img.onload = () => img.classList.add("is-loaded");
      img.onerror = () => img.classList.remove("is-loaded");
    }
  });
}
