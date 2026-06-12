# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project status

Single-page **Astro** marketing site for Prana Training Studio (Hyrox gym in Xalapa, Veracruz). Static output, no backend, no tests yet. Content is in **Mexican Spanish**.

## Commands

- `npm run dev` — local dev server (http://localhost:4321)
- `npm run build` — production build to `dist/` (this is the source-of-truth check; must stay green)
- `npm run preview` — serve the built site
- `npx astro check` — type-check. Note: a few `ts(2769)` errors on the hero `animate()` calls in `src/pages/index.astro` are a **known non-blocking artifact** of motion/framer-motion 12.x's `ObjectTarget<Element>` types (`opacity`/`transform` literal overload). They do not affect `npm run build`; don't chase them.

There is no lint step or test suite configured.

## Architecture

- `src/pages/index.astro` — the only page; composes the section components and holds the inline **motion script** (hero entrance + per-section scroll reveals via `motion`'s `animate`/`inView`, gated on `prefers-reduced-motion`).
- `src/layouts/Layout.astro` — `<html lang="es-MX">`, head/meta, and the synchronous `js-reveal` class toggle that hides `[data-reveal]` elements only when motion is enabled (content is visible by default — never gate visibility on a class transition).
- `src/components/` — `Nav` (with mobile overlay menu), `Hero`, `AboutHyrox`, `Programs`, `Coaches`, `Location`, `CTA`, `Footer`, plus brand primitives `BrandMark.astro` (the Λ peak SVG) and `Wordmark.astro` (the PRΛNA lockup).
- `src/styles/global.css` — all design tokens (OKLCH colors, type scale, spacing, motion, z-index) + base/element/button styles. Component styles live in each `.astro` file's scoped `<style>`.
- `public/` — `favicon.svg` (Λ mark) and `signage-*.jpg` (real studio wall photos).
- `resources/` — source brand assets and reference material (not served); see `oficial-image-sources-and-data.txt` for real address, IG, and Maps data.

Many photos are still Unsplash placeholders — real class/training shots from Instagram (@pranaxl) should replace them. WhatsApp number in `Location.astro`/`CTA.astro` is a placeholder.

## Design Context

- **PRODUCT.md**: strategic brief — Prana is a Hyrox functional training center; landing page register is `brand`; ~85% of customers are women, so the intense/hardcore brand personality must read as powerful and inclusive, not macho.
- **DESIGN.md**: the live visual system — near-black canvas; **neon-lime lead** color with magenta + violet hints (the studio's real neon); **high-contrast serif (Fraunces) for statements + grotesque sans (Archivo) for UI**; the **Λ peak** brand device; choreographed scroll motion. Re-run `/impeccable document` after major visual changes to keep it current.
