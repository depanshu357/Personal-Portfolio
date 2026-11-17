---
name: Atelier Canvas
colors:
  surface: '#fcf9f4'
  surface-dim: '#dcdad5'
  surface-bright: '#fcf9f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3ee'
  surface-container: '#f0ede8'
  surface-container-high: '#ebe8e3'
  surface-container-highest: '#e5e2dd'
  on-surface: '#1c1c19'
  on-surface-variant: '#4e453e'
  inverse-surface: '#31302d'
  inverse-on-surface: '#f3f0eb'
  outline: '#80756d'
  outline-variant: '#d2c4bb'
  surface-tint: '#705a49'
  primary: '#322214'
  on-primary: '#ffffff'
  primary-container: '#4a3728'
  on-primary-container: '#bba08c'
  inverse-primary: '#dec1ac'
  secondary: '#725a39'
  on-secondary: '#ffffff'
  secondary-container: '#fbdbb0'
  on-secondary-container: '#765f3d'
  tertiary: '#372000'
  on-tertiary: '#ffffff'
  tertiary-container: '#50350f'
  on-tertiary-container: '#c59e6f'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#fbddc7'
  primary-fixed-dim: '#dec1ac'
  on-primary-fixed: '#28180b'
  on-primary-fixed-variant: '#574333'
  secondary-fixed: '#feddb3'
  secondary-fixed-dim: '#e1c299'
  on-secondary-fixed: '#281801'
  on-secondary-fixed-variant: '#584324'
  tertiary-fixed: '#ffddb7'
  tertiary-fixed-dim: '#eabf8d'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#5e411a'
  background: '#fcf9f4'
  on-background: '#1c1c19'
  surface-variant: '#e5e2dd'
typography:
  h1:
    fontFamily: Newsreader
    fontSize: 4rem
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  h2:
    fontFamily: Newsreader
    fontSize: 2.75rem
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  h3:
    fontFamily: Newsreader
    fontSize: 2rem
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Manrope
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: '1.7'
  body-md:
    fontFamily: Manrope
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Manrope
    fontSize: 0.75rem
    fontWeight: '700'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-page: 5vw
  section-gap: 120px
---

## Brand & Style

The design system is rooted in the concept of a physical atelier—a space that is both a workshop and a gallery. It targets a sophisticated audience that values craft, intentionality, and the "human touch" in a digital landscape. The brand personality is intellectual yet approachable, professional yet deeply expressive.

The visual style is **Tactile Minimalism**. It moves away from the sterile flatness of modern web design by introducing subtle paper-like textures and organic forms that suggest a physical presence. The emotional response should be one of calm focus and appreciation for detail, much like leafing through a high-end independent magazine or visiting a curated studio.

**Key Stylistic Pillars:**
- **Materiality:** Every surface has a perceived weight and grain.
- **Asymmetry:** Layouts avoid rigid blocks in favor of expressive, editorial compositions.
- **Warmth:** A departure from "tech blues" and "stark whites" into a grounded, earth-toned spectrum.

## Colors

The color palette for this design system is inspired by natural fibers and raw materials. It prioritizes low-eye-strain backgrounds with high-contrast, legible content.

- **Surface & Backgrounds:** Use a gradient or noise-textured overlay of `#D2B48C` and `#C19A6B` to create depth. The secondary and tertiary browns should never feel flat; they represent the "canvas" or "paper."
- **Typography:** `#4A3728` (Dark Brown) serves as the primary ink. It is softer than pure black, maintaining the sophisticated, organic aesthetic.
- **Accents:** Warm Gold (`#D4AF37`) is used sparingly for highlights, active states, and call-to-action elements to provide a sense of premium quality.
- **Neutral:** A lighter cream (`#F5F2ED`) is used for nested containers to provide contrast against the darker textured background.

## Typography

This design system utilizes a high-contrast typographic pairing to balance editorial flair with modern usability.

- **Headlines:** `Newsreader` provides a literary, authoritative character. It features varying stroke widths that mimic traditional serif printing. Use larger sizes and tight letter-spacing for a bold, expressive impact.
- **Body & Interface:** `Manrope` offers a clean, geometric counterpoint. Its high x-height ensures excellent readability on textured backgrounds.
- **Styling Note:** For pull-quotes or decorative text, use `Newsreader` in italics to emphasize the personal, "handwritten" nature of the portfolio.

## Layout & Spacing

The layout philosophy follows a **Fixed-Fluid Hybrid** model. While the central content is bound to a maximum width for readability, elements should frequently "break the grid" to create an expressive, non-linear flow.

- **The Grid:** A 12-column system is used, but content is often offset by 1 or 2 columns to create white space and asymmetrical balance.
- **Rhythm:** Use large vertical gaps (`section-gap`) to allow the work and the background texture to "breathe." 
- **Organic Placement:** Images and cards should not always align perfectly; subtle shifts in Y-axis positioning (e.g., +/- 20px) enhance the "hand-placed" feel of the portfolio.

## Elevation & Depth

This design system avoids heavy shadows and floating elements typical of Material Design. Instead, it uses **Tonal Layers** and **Physical Stacking**.

- **Subtle Inner Shadows:** Instead of drop shadows, use very soft inner shadows or "press" effects to make elements look like they are debossed into the paper background.
- **Layering:** Depth is achieved by overlapping elements (e.g., an image overlapping a text block). 
- **Backdrop Filters:** When using overlays, apply a subtle blur and a grain texture to maintain the "canvas" feel across all layers.
- **Borders:** Use low-contrast outlines (`#4A3728` at 10% opacity) rather than shadows to define container boundaries.

## Shapes

The shape language is defined by **Organic Curves**. Avoid harsh 90-degree corners, but also avoid perfect circles which feel too "tech."

- **Containers:** Use `rounded-lg` (1rem) for most cards and sections.
- **Organic Masks:** Portfolio images should use irregular, pebble-like shapes or soft "squircle" masks to reinforce the personal, non-corporate vibe.
- **Interaction States:** Buttons and interactive elements should transition into slightly more rounded states when hovered, suggesting a soft, tactile response.

## Components

**Buttons:** 
- Primary: Solid `#4A3728` with `#F5F2ED` text. Softly rounded.
- Secondary: Outlined with a 1.5px stroke of the primary color.
- Use a slight "lift" on hover with a warm gold underline.

**Cards:**
- Backgrounds should be a slightly lighter or darker version of the page background to create a subtle contrast. 
- No heavy shadows; use a 1px border that is just a shade off the background color.

**Input Fields:**
- Minimalist design. Only a bottom border in the primary text color. 
- Labels use `label-caps` typography style, positioned above the line.

**Chips/Tags:**
- Small, organic shapes with a light gold background (`#D4AF37` at 15% opacity).
- Use `Manrope` at small sizes for the text.

**Additional Component - The "Artifact":**
- A specific component for the portfolio: a decorative, floating organic shape (SVGs with grain texture) used as a background element to anchor text blocks or highlight specific achievements.