# Jakob Visintin — Basketball Photography Portfolio

An immersive, cinematic personal portfolio for a basketball photographer —
built as an editorial-sports experience blending **action** and **story**.

## Stack

- **Next.js 15** (App Router) + React 19, static export (`output: "export"`)
- **framer-motion** for page transitions, scroll reveals and hero motion
- **next/font/google** — Anton (display), Inter (text), Instrument Serif (accent)
- Plain global CSS design system (art direction tokens in `app/globals.css`)

## Scripts

```bash
npm run dev              # start dev server
npm run build            # production build (static export to out/)
npm run start            # serve the production build
npm run lint             # lint
```

## On structure

- `app/` — routes: `/` (home), `/the-game`, `/stories`, `/about`, `/contact`, `/selected-works`, `/my-work/[album]`
- `components/` — Hero, Photo, Gallery, Lightbox, Nav (+fullscreen menu), PageTransition, SectionHeading, Footer, Monogram, LanguageSwitcher, AlbumShowcase, ScreenshotGuard, Slideshow, WordBackground
- `lib/` — site identity, i18n (EN / SL / IT), asset base path and portfolio content
- `public/photos/` — the photographer's photographs, grouped in `Buducnost/`, `Dom/` and `Jadran/`

## Content

Photographs live in `public/photos/<album>/`; album pages read every image in
their folder at build time. Copy is translated in `lib/i18n.ts` and site
identity lives in `lib/site.ts`.

## Experience notes

- Full-screen hero with slow zoom + scroll parallax
- Hover-activated album slideshows, three images at a time
- Album galleries with a screenshot warning and copy/save protections
- Fullscreen image lightbox (keyboard: Esc / ← / →)
- Fullscreen menu overlay (mobile / large screens)
- Scroll-reactive display titles
- EN / SL / IT translations via language switcher (persisted)
- SEO: metadata, Open Graph, sitemap, robots
- Responsive from 320px up, reduced-motion aware, touch friendly

## Deployment

Deployed to GitHub Pages on every push to `main` via
`.github/workflows/deploy.yml`. The workflow sets
`NEXT_PUBLIC_BASE_PATH=/photography-portfolio`, which is applied both by
`next.config.ts` (basePath) and by `lib/asset.ts` for public image paths.

Live: https://jakobvisintin.github.io/photography-portfolio/
