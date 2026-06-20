# Island View Lane — Seller's Guide

Seller's guide website for **W344S10664 Island View Lane** near Eagle Springs Lake, WI. Built with Astro + Tailwind, deployed on Vercel.

## Quick start

```bash
cd wisconsin-home-guide
npm install
npm run dev
```

## Site tabs

| Page | Route | Purpose |
|------|-------|---------|
| Overview | `/` | Welcome + Four-Season Basecamp (combined) |
| Explore the Area | `/explore-the-area` | Interactive map with lake, trails, recreation pins |
| Tour the Home | `/tour-the-home` | Interactive floor plan layout tour |
| Photo Gallery | `/photo-gallery` | Photos grouped by room and lifestyle |
| Lake Access | `/lake-access` | Easement, boat launch, expectation-setting |
| Homeowner's Guide | `/homeowners-guide` | Warranty, recent service, systems |
| Future Vision | `/future-possibilities` | Inspiration-only future concepts |

Every page includes a sticky **View on Zillow** banner.

## Customize content

| File | What to edit |
|------|----------------|
| `src/config/site.ts` | Address, headline, MLS URLs |
| `src/config/adventures.ts` | Area map pins, captions, lat/lng |
| `src/config/floorplan.ts` | Floor plan hotspots and room copy |
| `src/config/content.ts` | Overview, seasons, lake access, gallery, warranty, future vision |

Replace placeholder images in `public/images/`.

## Deploy to Vercel

1. Push to its own Git repository
2. Import at [vercel.com/new](https://vercel.com/new) — Astro auto-detected
3. Build: `npm run build` | Output: `dist`

**MLS remarks:**

> Seller's guide with interactive area map, home tour, and lake access details: https://YOUR-PROJECT.vercel.app

**QR code:** Point to your Vercel URL for in-home showings.

## Map pin coordinates

Refine lat/lng in `src/config/adventures.ts` — right-click locations in Google Maps to copy coordinates. Property pin is set near Island View Lane; adjust `propertyPin` and `mapCenter` to match your exact location.

## Tech stack

Astro · Tailwind CSS · Leaflet (OpenStreetMap)
