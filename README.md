# Jakob Visintin — Basketball Photography Portfolio

An immersive, cinematic personal portfolio for a basketball photographer —
built as an editorial-sports experience blending **action** and **story**.

## Stack

- **Next.js 15** (App Router) + React 19
- **framer-motion** for cinematic page transitions, scroll reveals, hero motion
- **next/font/google** — Anton (display), Inter (text), Instrument Serif (accent)
- Plain global CSS design system (art direction tokens in `app/globals.css`)

## Scripts

```bash
npm run dev              # start dev server
npm run build            # production build
npm run start            # serve production build
npm run generate:placeholders  # regenerate placeholder imagery
```

## On structure

- `app/` — routes: `/` (home), `/the-game`, `/stories`, `/about`, `/contact`, `/selected-works`, `/my-work/[album]`
- `components/` — Intro, Hero, Marquee, Photo, Gallery, Lightbox, Nav (+fullscreen menu), Cursor, SoundToggle, PageTransition, SectionHeading, Footer, Monogram
- `lib/` — site identity / content configuration and portfolio content structure
- `public/photos/` — imagery (placeholders generated into SVG until real photography lands)
- `scripts/` — placeholder asset generator

## Status / placeholders

Content, copy and imagery in `lib/` and `public/photos/` were placeholder assets
during development; they have since been rewired to the photographer's real
photographs (`public/photos/*.jpg`).

All remaining `PLACEHOLDER` copy markers in `lib/` and `lib/site.ts` should be
replaced with the photographer's real details (name, dates, locations, teams,
narratives) before launch.
Replace `/photos/*` sources and the fields in `lib/projects.ts` / `lib/site.ts` —
layouts pick up changes automatically from the content layer.

## Experience notes

- Cinematic intro sequence (auto-advance, skip, reduced-motion aware)
- Full-screen hero with slow zoom + scroll parallax
- Fullscreen image lightbox (keyboard: Esc / ← / →)
- Custom cursor (desktop, pointer-fine only, reduced-motion aware)
- Ambient audio via Web Audio API, opt-in toggle, never forced
- Fullscreen menu overlay (mobile / large screens)
- Scroll reveals via framer-motion, masked type, marquee, serif editorial accents
- Dark / light theme switch (persisted, respects system preference)
- EN / IT / SR translations via language switcher button (persisted)
- SEO: metadata, Open Graph, sitemap, robots
- Responsive from 390px up, reduced-motion aware, touch friendly
