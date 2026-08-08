# Portfolio

Personal portfolio + travel-story site, built with React + [rsbuild](https://rsbuild.dev). Deployed to GitHub Pages at [www.ravivarmagottumukkala.com](https://www.ravivarmagottumukkala.com).

## Stack

- React 18 + TypeScript, React Router (client-side SPA)
- rsbuild (Rspack-based bundler)
- GSAP + ScrollTrigger, Lenis (smooth scroll), Leaflet (maps)
- Plain CSS per page/component (no Tailwind/CSS-in-JS)

## Routes

| Path | Page |
|---|---|
| `/` | Home — résumé/portfolio |
| `/personal` | "Beyond Code" — bikes, mountains, audio player |
| `/spiti` | Spiti Valley trip — scrollytelling + map |
| `/ladakh` | Ladakh trip — scrollytelling + map (same template as Spiti) |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # outputs to dist/
npm run preview  # serve the production build locally
```

## Deploy

Push to `main` → `.github/workflows/static.yml` builds and deploys `dist/` to GitHub Pages via `actions/deploy-pages`. Pages settings must have **Build and deployment → Source = GitHub Actions** and the custom domain configured (see `CLAUDE.md` for how these get out of sync and how to fix it).

## History

This was originally 4 static HTML files with everything inline. It was migrated to this React app; the original files are kept for reference in `legacy-src/`. See `CLAUDE.md` for details on the migration and the patterns it left behind.
