# CLAUDE.md

Portfolio site: React + TypeScript + rsbuild SPA, deployed to GitHub Pages. Migrated from a 4-file static HTML site (see `legacy-src/` for the originals — useful when double-checking content/behavior parity).

## Structure

- `src/pages/{Home,Personal,TravelStory}/` — one folder per route. `TravelStory` is a **single shared template** (`TravelStoryPage.tsx`) driven by typed data files (`chapters/spiti.data.ts`, `chapters/ladakh.data.ts`) — don't duplicate the template, extend the data shape (`types.ts`) instead.
- `src/components/` — cross-page shared pieces: `ThemeToggle`, `Seo`, `AudioPlayer`, `RouteTransition/`.
- `src/hooks/` — `useTheme`, `useLenis`/`LenisContext` (one global Lenis instance, shared via context — don't instantiate a second one per page).
- Each page owns its own CSS file (`Home.css`, `Personal.css`, `Spiti.css`, `Ladakh.css`), extracted near-verbatim from the original static pages. Don't assume shared class names between pages mean shared styling — each page's CSS is self-contained.

## Key patterns (read before changing)

- **RouteTransition** (`src/components/RouteTransition/`) replaces the old full-page-reload `pagePortal` system. Use `<TransitionLink to="/x" themeKey="...">` or `useRouteTransition().navigateWithTransition()` for any cross-page nav that should show the themed overlay. Plain `<Link>`/`navigate()` skips the animation.
- **`useTravelStoryEngine.ts`** is intentionally one big imperative `useEffect` (map, GSAP ScrollTrigger, chapter switching, ambient effects, cursor, music player, lightbox) rather than decomposed React state — this mirrors how the original vanilla-JS chapter system worked and how GSAP timelines are meant to be used. Full cleanup runs on unmount (kills ScrollTriggers/tweens, removes the Leaflet map, cancels rAF loops). If you touch this file, preserve the cleanup discipline.
- **Cursor hiding** on Home uses a CSS-only rule (`body:has(.home-page) { cursor: none; }` in `Home.css`) — deliberately *not* a JS class toggle on `<body>`, because that leaked once (cursor stayed hidden on other pages after navigating away). Keep it declarative.
- Image/audio/doc paths are root-absolute: `/assets/images/...`, `/assets/audio/...`, `/assets/docs/...` (served from `public/assets/`, not bundled via `import`).

## GitHub Pages gotcha

After merging the original migration PR, the live site 404'd. Root cause: repo **Settings → Pages** was still on legacy "Deploy from a branch" mode, and the custom domain (`cname`) got dropped because the `CNAME` file moved from repo root into `public/CNAME` (correct for the Actions-based build, but legacy branch-mode reads it from the branch root directly). Fixed via:

```bash
gh api -X PUT repos/<owner>/<repo>/pages -f build_type=workflow
gh api -X PUT repos/<owner>/<repo>/pages -f cname=www.ravivarmagottumukkala.com
```

If this ever regresses (e.g. after transferring the repo, or GitHub resets Pages settings), check `gh api repos/<owner>/<repo>/pages` — `build_type` must be `"workflow"` and `cname` must be set.

## Verification notes

- No automated test suite (intentional — solo portfolio, not worth the overhead). Verify by running `npm run build` + `npm run preview` and clicking through all 4 routes.
- If verifying in a sandboxed/headless browser: `document.hidden` may report `true` regardless of focus, which fully suspends `requestAnimationFrame` — GSAP timelines (hero entrance animations, canvas globe/starfield) will appear frozen even though the code is correct. Scroll-triggered and click-triggered behavior (ScrollTrigger chapter switching, map, forms) is unaffected and is the more reliable signal in that environment.

## Commands

```bash
npm run dev       # localhost:3000
npm run build     # -> dist/
npx tsc --noEmit  # type-check
```
