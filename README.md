# TripWindow USA — Deployment & Monetization Guide

A zero-build-step, \$0-hosting static web app helping travelers never miss US National Park permits, in-park lodges, landmark tickets, museum timed passes, and iconic city tours.

## 1. Local Preview on Your Mac

Open Terminal and run:

```bash
cd /Users/xinxing/Documents/Business/tripwindow-usa
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
*(Because the app uses native ES Modules, preview it through a local server rather than opening `index.html` directly via `file://`.)*

## 2. Free Commercial Hosting via GitHub + Cloudflare Pages (\$0/month)

Cloudflare Pages Free permits commercial static websites with unlimited static bandwidth and automatic HTTPS.

1. **Create a GitHub repository** (e.g., `tripwindow-usa`) and push this folder:
   ```bash
   cd /Users/xinxing/Documents/Business/tripwindow-usa
   git init
   git add .
   git commit -m "Initial launch of TripWindow USA"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```
2. **Connect to Cloudflare Pages**:
   - Open Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
   - Select your `tripwindow-usa` repository.
   - **Framework preset**: `None`
   - **Build command**: *(leave blank)*
   - **Build output directory**: `/`
   - Click **Save and Deploy** — your live `*.pages.dev` HTTPS site will be online in under a minute.

## 3. Enabling Non-AdSense Monetization

Open `siteConfig.js` and replace the `#` placeholder values with your real links:

- `kofiUrl`: Your Ko-fi or Buy Me a Coffee profile link (works immediately on `.pages.dev`).
- `gumroadUrl`: Your Gumroad or Lemon Squeezy digital cheat-sheet product link.
- `affiliates`: Your approved Amazon Associates, REI (AvantLink), tour, or hotel partner links.

Push your updated `siteConfig.js` to GitHub and Cloudflare Pages will automatically redeploy.

## 4. Expanding Cities & Attractions

All destination content lives in `data/destinations.js`. Add new US cities or attractions with their `wikiTitle` (for automatic Wikimedia Commons photos), `mapX`/`mapY` coordinates, and `bookingRule`—the interactive US map, region filters, search bar, and `.ics` calendar alarm generator update automatically.
