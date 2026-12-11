---
name: Prana
description: Landing page for Prana, a Hyrox functional training center
---

# Design System: Prana

> **Actualización (dic 2026):** la paleta pasó a **negro, blanco y gris**, igual que la app. Los tokens de `global.css` ya no son lima/magenta/violeta; las secciones de abajo que los mencionan describen la versión anterior.

## 1. Overview

**Creative North Star: "The Ignition Line"**

Prana lives at the moment before the buzzer — the start line of a Hyrox race, floodlit and charged. The system is built on a near-black foundation that lets a neon-lime lead color do most of the work, with electric magenta and violet kept in reserve as sharp, occasional hits. This is deliberate — roughly 85% of Prana's members are women, and the brand needs to feel powerful and electric without leaning on gym-bro signifiers (camo, blood-red grit, brute-force typography). Think a glow-stick start line at night, not a tactical/military aesthetic.

The voice is grounded in the studio's real identity: an **engraved, high-contrast serif wordmark** — bronze lettering on raw concrete under neon — where the **"A" is rendered as a bare inverted-V peak (Λ)**. That serif is what keeps the brand premium and inclusive rather than macho; the neon is what keeps it intense. The site is in **Mexican Spanish** (the studio is in Xalapa, Veracruz).

The system explicitly rejects: generic corporate SaaS (safe blue-and-white, rounded cards, soft shadows), boutique-wellness softness (pastel, cream, sand minimalism), and macho fitness cliches (camo patterns, aggressive blood-red, brutalist all-caps stencil type used as the *only* voice).

**Key Characteristics:**
- Near-black surfaces as the canvas; color is reserved for energy, not decoration
- A neon-lime lead color carries CTAs and key highlights, with magenta and violet as small, electric hints
- A high-contrast **serif** carries every statement (headlines, hero, the PRΛNA wordmark); a grotesque **sans** carries all functional UI (buttons, labels, nav, stats) — paired on a contrast axis, not two similar sans
- The **Λ peak** is the recurring brand device — the mark, the favicon, and the "A" in the wordmark
- Choreographed motion: the page should feel like it's building toward something, scroll-driven and orchestrated, with each reveal matched to what it reveals

## 2. Colors

**Strategy: Full palette.** A high-contrast neon lime is the lead color — it carries primary CTAs, logo marks, and the boldest highlights. Magenta and violet are kept to small "hint" roles (a label here, a marquee word there, a focus ring) so the page reads as electric and multi-hued without diluting the lime's punch.

### Primary
- **Neon lime** (`oklch(0.88 0.19 128)`, ≈ `#b3ee55`): the lead Prana color. Used for primary CTAs, logo marks, the "drenched" CTA section, and the punchiest highlighted word in the hero. Contrast against near-black: ~15:1. A deeper lime (`oklch(0.70 0.19 126)`) is used for hover/active states on lime buttons.

### Secondary (hints)
- **Electric magenta/pink** (`oklch(0.62 0.19 345)`, ≈ `#d14ba0`): a small recurring hint — coach roles, location details, the hero marquee's alternating words. Contrast against near-black: ~5.1:1.
- **Neon violet** (`oklch(0.68 0.22 295)` bright / `oklch(0.55 0.20 295)` base, ≈ `#a672ff` / `#7e4ed7`): the third hint color — the focus ring and the underline on key highlighted phrases. Contrast against near-black: ~6.6:1 (bright).

### Neutral
- **Near-black** (`oklch(0.10 0 0)`): the dominant background/surface color across the page.
- **Off-white / near-white** (`oklch(0.97 0.012 50)`): primary text color on dark surfaces, ~18:1 contrast against near-black.
- **Mid-gray** (`oklch(0.68 0.02 50)`): secondary/muted text, dividers.

### Named Rules
**The Lead-and-Hints Rule.** Color is never decorative filler. Neon lime leads every high-energy moment (CTAs, key stats, the boldest highlighted word, active states); magenta and violet are reserved for small, occasional hits — never a whole section, never competing with lime for the same element. Everything else stays near-black/white.

## 3. Typography

**Pairing on a contrast axis** — a high-contrast serif for voice, a grotesque sans for utility. This mirrors the real signage (engraved serif wordmark) and keeps the brand premium-not-macho.

**Display Font:** **Fraunces Variable** (`--font-display`) — a high-contrast "old-style" serif run at a high optical size (`opsz` 144) for dramatic thick/thin stroke modulation. Weight ~600 for headlines; `WONK 0` / `SOFT 0` to stay classic, not quirky. Carries the hero, all section headings, coach pull-quotes, and the PRΛNA wordmark.

**Body / UI Font:** **Archivo Variable** (`--font-body`) — a clean grotesque sans for body copy, buttons, nav, tags, stat labels, the station marquee, and numeric indices. Everything functional.

**The split is the rule:** serif = statements, sans = controls. Never set a button or label in the serif; never set a headline in the sans.

### Hierarchy
- **Display** (serif, ~600, large clamp scale ≤ 6rem, line-height ~0.98, uppercase in the hero): the page's main statements of intent.
- **Headline** (serif, ~600): section headers.
- **Title** (serif or sans by role): card/feature titles, sub-sections.
- **Body** (Archivo, regular, 65-75ch max line length): supporting copy, descriptions.
- **Label** (Archivo, semibold, small, slight letter-spacing): buttons, tags, nav items, indices — used sparingly, not as a default eyebrow on every section.

## 4. Elevation

Layered, not flat — choreographed motion calls for a sense of depth. Surfaces lift subtly on scroll-reveal and interaction; glow effects (soft color bleed from the lime/magenta/violet accents) substitute for traditional drop shadows in places, reinforcing the "floodlit" feel. At rest, the page reads as near-flat; depth appears as a response to motion and interaction.

### Named Rules
**The Floodlight Rule.** Where depth is needed, prefer a soft glow in the brand's neon colors over a neutral gray drop shadow — depth should feel like light, not like paper stacking.

## 5. Components

Built as Astro components in `src/components/`. Notable brand pieces:
- **`BrandMark.astro`** — the Λ peak as inline SVG (`currentColor`, so callers tint it). Used as the favicon and inside the wordmark.
- **`Wordmark.astro`** — the PRΛNA lockup: serif caps with two Λ marks standing in for the "A"s. Used in the nav and footer.

Other sections: `Hero`, `AboutHyrox`, `Programs` (alternating media/copy rows), `Coaches`, `Location` (real studio signage backdrop + address/hours/contact), `CTA` (drenched lime), `Nav` (with mobile overlay menu), `Footer`.

## 6. Do's and Don'ts

### Do:
- **Do** keep the canvas near-black and let neon lime lead, with magenta and violet as small hints.
- **Do** pair the high-contrast serif (statements) with the grotesque sans (controls); keep them on separate jobs.
- **Do** thread the Λ peak through the identity — mark, favicon, and the "A" in PRΛNA.
- **Do** use choreographed, scroll-driven motion with intentional sequencing — the page should feel like it's building momentum.
- **Do** make the brand feel powerful and electric in a way that's inclusive and aspirational for a predominantly female audience.

### Don't:
- **Don't** default to a generic corporate SaaS look — no safe blue-and-white palettes, no soft rounded cards with light gray shadows.
- **Don't** use boutique-wellness softness — no pastel palettes, cream/sand backgrounds, or yoga-retreat visual language.
- **Don't** lean on macho fitness cliches — no camo patterns, no aggressive blood-red as the dominant color, no brutalist all-caps stencil type as the only voice.
- **Don't** use a tiny uppercase tracked "eyebrow" label above every section, or numbered section markers (01/02/03) as default scaffolding.
- **Don't** use gradient text or side-stripe colored borders as accents.
