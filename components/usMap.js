// Minimalist Apple/Google-Inspired Interactive US Map
// Continental US + Alaska & Hawaii Insets, crisp light-gray geography & high-contrast pins.

export function renderUSMap(container, { destinations, activeRegion, onSelectDestination, onSelectRegion }) {
  const regions = [
    {
      id: "west-coast",
      label: "West Coast",
      d: "M 92,48 L 192,58 L 184,152 L 154,205 L 178,318 L 136,340 L 106,305 L 78,220 L 82,132 Z"
    },
    {
      id: "mountain-west",
      label: "Mountain West",
      d: "M 192,58 L 395,72 L 405,235 L 285,238 L 184,152 Z"
    },
    {
      id: "southwest",
      label: "Southwest",
      d: "M 184,152 L 285,238 L 405,235 L 435,388 L 352,418 L 280,375 L 178,318 L 154,205 Z"
    },
    {
      id: "midwest",
      label: "Midwest",
      d: "M 395,72 L 568,85 L 675,135 L 705,222 L 598,275 L 430,275 L 405,235 Z"
    },
    {
      id: "northeast",
      label: "Northeast",
      d: "M 675,135 L 800,115 L 875,65 L 912,118 L 852,218 L 788,272 L 705,222 Z"
    },
    {
      id: "south",
      label: "South & Southeast",
      d: "M 430,275 L 598,275 L 705,222 L 788,272 L 765,372 L 782,455 L 742,462 L 692,388 L 535,392 L 460,445 L 415,388 Z"
    }
  ];

  // Show pins for destinations with explicit map coordinates
  const pinned = destinations.filter((d) => typeof d.mapX === "number" && typeof d.mapY === "number");

  const pinsHtml = pinned
    .map((dest) => {
      const isDimmed = activeRegion !== "all" && dest.region !== activeRegion;
      const isPark = dest.kind === "park";
      return `
        <g class="map-pin ${isPark ? "pin-park" : "pin-city"} ${isDimmed ? "is-dimmed" : ""}"
           data-dest-id="${dest.id}"
           transform="translate(${dest.mapX}, ${dest.mapY})"
           tabindex="0"
           role="button"
           aria-label="Open ${dest.name}">
          <circle class="pin-ring" r="11"></circle>
          <circle class="pin-dot" r="5.5"></circle>
          <g class="pin-tooltip" transform="translate(0, -14)">
            <rect class="pin-label-bg" x="-56" y="-17" width="112" height="20" rx="10"></rect>
            <text class="pin-label-text" text-anchor="middle" y="-4">${dest.shortName || dest.name}</text>
          </g>
        </g>
      `;
    })
    .join("");

  container.innerHTML = `
    <div class="apple-map-card">
      <div class="map-topbar">
        <div class="map-key">
          <span class="key-item"><span class="key-dot key-city"></span>US Cities</span>
          <span class="key-item"><span class="key-dot key-park"></span>Flagship National Parks</span>
        </div>
        <div class="map-region-pills">
          <button type="button" class="pill-btn ${activeRegion === "all" ? "is-active" : ""}" data-region-btn="all">All</button>
          ${regions
            .map(
              (r) =>
                `<button type="button" class="pill-btn ${activeRegion === r.id ? "is-active" : ""}" data-region-btn="${r.id}">${r.label}</button>`
            )
            .join("")}
          <button type="button" class="pill-btn ${activeRegion === "islands" ? "is-active" : ""}" data-region-btn="islands">Alaska &amp; Islands</button>
        </div>
      </div>

      <svg class="us-map-svg" viewBox="0 0 960 530" role="img" aria-label="Interactive Map of the United States">
        <rect x="0" y="0" width="960" height="530" rx="16" fill="#F5F5F7" />

        <g class="map-regions-layer">
          ${regions
            .map(
              (r) => `
              <path
                class="map-region ${activeRegion === r.id ? "is-selected" : ""} ${activeRegion !== "all" && activeRegion !== r.id ? "is-muted" : ""}"
                d="${r.d}"
                data-region="${r.id}"
              ><title>${r.label}</title></path>`
            )
            .join("")}
        </g>

        <!-- Alaska Inset -->
        <g class="map-inset">
          <rect x="28" y="395" width="136" height="106" rx="12" fill="#FFFFFF" stroke="#E5E5EA" stroke-width="1" />
          <text x="40" y="413" class="inset-label">ALASKA</text>
          <path d="M 55,442 L 92,430 L 116,445 L 122,472 L 104,480 L 76,472 L 54,482 L 46,462 Z"
                class="map-region ${activeRegion === "islands" ? "is-selected" : ""} ${activeRegion !== "all" && activeRegion !== "islands" ? "is-muted" : ""}"
                data-region="islands" />
        </g>

        <!-- Hawaii & Pacific Inset -->
        <g class="map-inset">
          <rect x="178" y="425" width="142" height="76" rx="12" fill="#FFFFFF" stroke="#E5E5EA" stroke-width="1" />
          <text x="190" y="443" class="inset-label">HAWAII</text>
          <path d="M 205,468 L 217,464 L 222,472 L 210,476 Z M 228,472 L 240,468 L 248,478 L 234,482 Z M 256,474 L 278,472 L 286,488 L 262,492 Z"
                class="map-region ${activeRegion === "islands" ? "is-selected" : ""} ${activeRegion !== "all" && activeRegion !== "islands" ? "is-muted" : ""}"
                data-region="islands" />
        </g>

        <g class="map-pins-layer">${pinsHtml}</g>
      </svg>
    </div>
  `;

  container.querySelectorAll("[data-region], [data-region-btn]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      const regionId = el.getAttribute("data-region") || el.getAttribute("data-region-btn");
      onSelectRegion(regionId === activeRegion && regionId !== "all" ? "all" : regionId);
    });
  });

  container.querySelectorAll(".map-pin").forEach((pin) => {
    const go = (e) => {
      e.stopPropagation();
      onSelectDestination(pin.getAttribute("data-dest-id"));
    };
    pin.addEventListener("click", go);
    pin.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        go(e);
      }
    });
  });
}
