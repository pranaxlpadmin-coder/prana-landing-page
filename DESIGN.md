<!-- SEED: re-run /impeccable document once there's code to capture the actual tokens and components. -->

---
name: Prana
description: Landing page for Prana, a Hyrox functional training center
---

# Design System: Prana

## 1. Overview

**Creative North Star: "The Ignition Line"**

Prana lives at the moment before the buzzer — the start line of a Hyrox race, floodlit and charged. The system is built on a near-black foundation that lets two hot, saturated colors do the work: a fire-orange that reads as energy and effort, and a vibrant magenta/pink that keeps the intensity sharp and modern rather than macho. This is deliberate — roughly 85% of Prana's members are women, and the brand needs to feel powerful and electric without leaning on gym-bro signifiers (camo, blood-red grit, brute-force typography). Think Orangetheory's energetic orange-on-black, not a tactical/military aesthetic.

The system explicitly rejects: generic corporate SaaS (safe blue-and-white, rounded cards, soft shadows), boutique-wellness softness (pastel, cream, sand minimalism), and macho fitness cliches (camo patterns, aggressive blood-red, brutalist all-caps stencil type used as the *only* voice).

**Key Characteristics:**
- Near-black surfaces as the canvas; color is reserved for energy, not decoration
- Two hot accents (fire-orange + vibrant magenta/pink) carry brand identity and intensity
- Bold, geometric sans-serif typography — confident, not aggressive
- Choreographed motion: the page should feel like it's building toward something, scroll-driven and orchestrated

## 2. Colors

**Strategy: Committed.** One saturated color (fire-orange) carries real visual weight against a near-black field; a second saturated color (magenta/pink) provides contrast and energy without softening the intensity.

### Primary
- **Fire orange** (anchor: OKLCH hue ~50°, vibrant and saturated — *to be resolved during implementation*): the signature Prana color. Used for primary CTAs, key headlines or highlighted words, and high-energy accents. This is the "afterburn" color — energetic, hot, but not aggressive-red.

### Secondary
- **Electric magenta/pink** (anchor: OKLCH hue ~340-350°, saturated — *to be resolved during implementation*): the second brand color. Used for secondary highlights, hover states, badges, and to keep the orange from reading as a single-note "danger" color. This is what signals "intense but not macho."

### Neutral
- **Near-black** (anchor: OKLCH L ~0.08-0.12, chroma 0 — *to be resolved during implementation*): the dominant background/surface color across the page.
- **Off-white / near-white** (anchor: OKLCH L ~0.95+, slight warm tint — *to be resolved during implementation*): primary text color on dark surfaces, must hit ≥7:1 contrast against near-black.
- **Mid-gray** (*to be resolved during implementation*): secondary/muted text, dividers.

### Named Rules
**The Two-Hot-Colors Rule.** Color is never decorative filler. Fire-orange and magenta/pink are reserved for moments that should feel like energy: CTAs, key stats, highlighted words, active states. Everything else stays near-black/white.

## 3. Typography

**Display Font:** [single bold geometric sans — to be chosen at implementation]
**Body Font:** [same family, lighter weight — to be chosen at implementation]

**Character:** One confident geometric sans carrying the whole system across weights — bold and condensed-leaning for headlines, regular weight for body. Confident, not shouty.

### Hierarchy
- **Display** (bold/black weight, large clamp scale, tight line-height): hero headlines, the page's main statements of intent.
- **Headline** (bold, large): section headers.
- **Title** (semibold, medium): card/feature titles, sub-sections.
- **Body** (regular, readable size, 65-75ch max line length): supporting copy, descriptions.
- **Label** (medium/semibold, small, slight letter-spacing): buttons, tags, nav items — used sparingly, not as a default eyebrow on every section.

## 4. Elevation

Layered, not flat — choreographed motion calls for a sense of depth. Surfaces lift subtly on scroll-reveal and interaction; glow effects (soft color bleed from the orange/magenta accents) substitute for traditional drop shadows in places, reinforcing the "floodlit" feel. At rest, the page reads as near-flat; depth appears as a response to motion and interaction.

### Named Rules
**The Floodlight Rule.** Where depth is needed, prefer a soft glow in the brand's hot colors over a neutral gray drop shadow — depth should feel like light, not like paper stacking.

## 5. Components

*(No components exist yet — to be defined during implementation, following the principles above.)*

## 6. Do's and Don'ts

### Do:
- **Do** keep the canvas near-black and let fire-orange and magenta/pink carry the energy.
- **Do** use a single bold geometric sans across the whole system, varying by weight.
- **Do** use choreographed, scroll-driven motion with intentional sequencing — the page should feel like it's building momentum.
- **Do** make the brand feel powerful and electric in a way that's inclusive and aspirational for a predominantly female audience.

### Don't:
- **Don't** default to a generic corporate SaaS look — no safe blue-and-white palettes, no soft rounded cards with light gray shadows.
- **Don't** use boutique-wellness softness — no pastel palettes, cream/sand backgrounds, or yoga-retreat visual language.
- **Don't** lean on macho fitness cliches — no camo patterns, no aggressive blood-red as the dominant color, no brutalist all-caps stencil type as the only voice.
- **Don't** use a tiny uppercase tracked "eyebrow" label above every section, or numbered section markers (01/02/03) as default scaffolding.
- **Don't** use gradient text or side-stripe colored borders as accents.
