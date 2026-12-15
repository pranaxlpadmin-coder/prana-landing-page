# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project status

Single-page **Astro** marketing site for PRANA Training Studio (coach-led Hybrid Training studio in Xalapa, Veracruz). Static output, no backend, no tests yet. Content is in **Mexican Spanish**.

## Commands

- `npm run dev` — local dev server (http://localhost:4321)
- `npm run build` — production build to `dist/` (this is the source-of-truth check; must stay green)
- `npm run preview` — serve the built site
- `npx astro check` — type-check. Note: a few `ts(2769)` errors on the hero `animate()` calls in `src/pages/index.astro` are a **known non-blocking artifact** of motion/framer-motion 12.x's `ObjectTarget<Element>` types (`opacity`/`transform` literal overload). They do not affect `npm run build`; don't chase them.

There is no lint step or test suite configured.

## Architecture

- `src/pages/index.astro` — the only page; composes the section components and holds the inline **motion script** (hero entrance + per-section scroll reveals via `motion`'s `animate`/`inView`, gated on `prefers-reduced-motion`).
- `src/layouts/Layout.astro` — `<html lang="es-MX">`, head/meta, and the synchronous `js-reveal` class toggle that hides `[data-reveal]` elements only when motion is enabled (content is visible by default — never gate visibility on a class transition).
- `src/data/contenido.json` — **fuente única del contenido** (marca, clases, horarios, planes, PR Club, FAQ). Los componentes lo leen; edítalo ahí. `src/data/site.ts` guarda Instagram y dirección.
- `src/components/` — `Nav`, `Hero`, `QueEs`, `Clases`, `Schedule` (horarios por rotación semanal), `Pricing`, `FirstSession` (cómo empezar), `PRClub`, `FAQ`, `Location`, `CTA`, `Footer`, más `BrandMark` y `Wordmark`.
- `src/styles/global.css` — all design tokens (OKLCH colors, type scale, spacing, motion, z-index) + base/element/button styles. Component styles live in each `.astro` file's scoped `<style>`.
- `public/` — `favicon.svg` (Λ mark) and `signage-*.jpg` (real studio wall photos).
- `resources/` — source brand assets and reference material (not served); see `oficial-image-sources-and-data.txt` for real address, IG, and Maps data.

The hero and `QueEs` photos are still Unsplash placeholders; real studio shots (@pranaxl) should replace them. Contact is Instagram only (no WhatsApp, phone or form).

## Design Context

- **PRODUCT.md**: strategic brief — coach-led Hybrid Training studio; the page's one goal is booking the free trial class; ~85% of customers are women, so the brand must read as strong and inclusive, not macho.
- **DESIGN.md**: the live visual system — **black, white and gray only** (same as the app); **Anton for statements + Barlow for UI**; the **Λ peak** brand device; choreographed scroll motion. Re-run `/impeccable document` after major visual changes to keep it current.
