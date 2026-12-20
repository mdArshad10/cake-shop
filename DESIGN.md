---
name: Junaira Bakes
description: Sweet surprises and little joys — a warm keepsake-scrapbook design system for a Darbhanga home bakery.
colors:
  vanilla-paper: "#fffaf5"
  crumb-paper: "#f6eee6"
  icing-hairline: "#e8dbd1"
  warm-vanilla: "#fff9f1"
  cocoa-ink: "#38251f"
  mocha-muted: "#77625a"
  deep-cocoa: "#553225"
  cocoa-scrim: "#2f1d16d9"
  rose-frosting: "#da6c81"
  rose-jam: "#b1425a"
  blush-icing: "#efd0d1"
  blush-wash: "#f5e9e2"
typography:
  display:
    fontFamily: 'Georgia, "Times New Roman", serif'
    fontSize: "clamp(54px, 6.4vw, 88px)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.065em"
  headline:
    fontFamily: 'Georgia, "Times New Roman", serif'
    fontSize: "clamp(38px, 4.2vw, 58px)"
    fontWeight: 400
    lineHeight: 1.03
    letterSpacing: "-0.05em"
  title:
    fontFamily: 'Georgia, "Times New Roman", serif'
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "10px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.16em"
rounded:
  sharp: "2px"
  pill: "999px"
  circle: "50%"
spacing:
  xs: "8px"
  sm: "12px"
  md: "18px"
  lg: "24px"
  xl: "44px"
  section: "104px"
components:
  button-dark:
    backgroundColor: "{colors.deep-cocoa}"
    textColor: "{colors.warm-vanilla}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "52px"
  button-dark-hover:
    backgroundColor: "#70422f"
  button-rose:
    backgroundColor: "{colors.rose-jam}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "52px"
  button-rose-hover:
    backgroundColor: "#a9465d"
  button-cream:
    backgroundColor: "#fff5ea"
    textColor: "{colors.deep-cocoa}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "52px"
  button-small:
    height: "42px"
    padding: "0 17px"
  gallery-more:
    textColor: "{colors.deep-cocoa}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 20px"
    height: "44px"
  gallery-more-hover:
    backgroundColor: "{colors.deep-cocoa}"
    textColor: "{colors.warm-vanilla}"
  lightbox-control:
    backgroundColor: "{colors.vanilla-paper}"
    textColor: "{colors.deep-cocoa}"
    rounded: "{rounded.circle}"
    size: "44px"
  lightbox-control-hover:
    backgroundColor: "{colors.deep-cocoa}"
    textColor: "{colors.warm-vanilla}"
---

# Design System: Junaira Bakes

## Overview

**Creative North Star: "The Keepsake Scrapbook"**

Junaira Bakes' visual language behaves like a family album of celebrations: cream paper pages, pasted cake photographs, small note cards, a tilted round sticker, and serif headlines with a rose pen. The cake is the keepsake, and the page frames it with quiet craft instead of sales furniture.

The mood is warm, handmade, and quietly editorial. Generous whitespace, tonal paper layers, and understated cocoa-and-rose accents keep the surface intimate, while hard-edged photo frames and precise hairline rules keep it composed. The system deliberately rejects glossy e-commerce storefronts, neon discount flyers, clinical bakery templates, bold playful candy graphics, and anything that reads like a generic cart-and-checkout shop.

**Key Characteristics:**
- Cream-paper canvas layered with Crumb Paper and Blush Wash panels
- Georgia serif display paired with Arial/Helvetica labels and body copy
- Deep Cocoa action buttons and surfaces; Rose Frosting italic emphasis and Rose Jam accents
- Paper-flat blocks with 1px Icing Hairline rules; shadows only on keepsake notes, hovered controls, and the lightbox
- Pill-shaped actions, square-edged photo frames, and an arch-topped hero portrait
- Hand-written CSS in `app/globals.css` driven by CSS custom properties on `:root`; no Tailwind utility classes or shadcn components are rendered

## Colors

A warm dessert-table palette of vanilla and crumb papers, cocoa and mocha inks, and two rose accents reserved for emphasis.

### Primary
- **Deep Cocoa** (`#553225`): primary dark action fill, the full-bleed "How to order" section, serif captions, and footer links. Hover darkens to `#70422f`.
- **Cocoa Ink** (`#38251f`): default body and heading text on light paper.

### Secondary
- **Rose Frosting** (`#da6c81`): large italic display emphasis (`h1 em`, `h2 em`), decorative icons, and hairline accents.
- **Rose Jam** (`#b1425a`): rose CTA fill, small italic note text, eyebrow accents, numerals, link hovers, and focus outlines. Hover deepens to `#a9465d`.
- **Blush Icing** (`#efd0d1`): text selection background.

### Neutral
- **Vanilla Paper** (`#fffaf5`): page background and elevated light surfaces (hero note card, lightbox surface, close button).
- **Crumb Paper** (`#f6eee6`): photo frame/placeholder background (hero photo wrap, gallery tiles, lightbox media).
- **Warm Vanilla** (`#fff9f1`): text and icons on Deep Cocoa surfaces.
- **Mocha Muted** (`#77625a`): secondary body copy and meta labels.
- **Icing Hairline** (`#e8dbd1`): 1px borders, dividers, list rules, and control outlines.
- **Blush Wash** (`#f5e9e2`): full-bleed offer band background.
- **Cocoa Scrim** (`#2f1d16d9`): modal backdrop behind the lightbox.

### Named Rules
**The Rose Is for Emphasis Rule.** Rose never fills a large page surface; it appears as italic display words, numerals, icons, selection, and rose CTAs. Visual mass comes from Vanilla Paper, Crumb Paper, Blush Wash, and Deep Cocoa.

**The Three Papers Rule.** Light surfaces stay within Vanilla Paper, Crumb Paper, and Blush Wash. Dark moments use Deep Cocoa; do not introduce new background tints.

## Typography

**Display / Body / Label Fonts:** Georgia with Times New Roman fallback for display and captions; Arial/Helvetica for labels, body copy, and controls. Headlines carry generous negative tracking for an editorial keepsake feel, while plain humanist sans keeps small text crisp; both are system stacks with no webfont loading.

### Hierarchy
- **Display** (Georgia, 400, `clamp(54px, 6.4vw, 88px)`, line-height 0.98, tracking -0.065em): hero `h1` only; mobile steps up to `clamp(56px, 15vw, 75px)`. Italic `<em>` words take Rose Frosting.
- **Headline** (Georgia, 400, `clamp(38px, 4.2vw, 58px)`; order stops at `clamp(38px, 4.4vw, 59px)`, closing at `clamp(39px, 5.1vw, 67px)`; line-height 1.03, tracking -0.05em): section `h2`s. `<em>` words take Rose Frosting, Rose Jam on Blush Wash, or `#e6a8ac` on cocoa.
- **Title** (Georgia, 400, 14–19px, line-height 1.45): photo captions, hero note, order step headings (`h3` 19px), and lightbox name (17px).
- **Body** (Arial/Helvetica, 400, 13–15px, line-height 1.7–1.8, max-width ~330–400px): hero description, section copy, and order steps.
- **Label** (Arial/Helvetica, 700, 9–12px): uppercase eyebrows at 10px with 0.16em tracking; navigation 12px/0.04em; buttons 12px (11px small) with 0.025em; footer 9px/0.035em; list numerals 9–10px with 0.1–0.13em.

### Named Rules
**The Italic Rose Rule.** Display emphasis is always an italic `<em>` in Rose Frosting (Rose Jam on Blush Wash), never bold or underlined.

## Layout

Single-page layout on a centered 1440px max-width shell. Header and footer use `clamp(22px, 6vw, 88px)` gutters; content sections use `clamp(22px, 8vw, 116px)` (gallery) or `clamp(22px, 12vw, 170px)` (order band). Vertical rhythm is airy: 104px gallery padding, 88–94px band padding, and about 70px on mobile.

- **Hero:** two-column grid `.92fr 1.08fr` with `clamp(28px, 6vw, 84px)` gap and 610px min-height; copy block holds headline, CTA, and location, while the art block holds the arch photo, note card, sticker, and numbered rule. Under 650px it stacks to a single flex column.
- **Offer band:** edge-to-edge two-column split (photo | copy); copy padding is `clamp(48px, 8vw, 105px)` vertical and `clamp(28px, 8vw, 110px)` horizontal. Above 1441px the band's content is constrained back to 1440px.
- **Gallery:** three-column wrapping flex grid with 18px gaps and `.82` portrait crops; two columns under 900px, tighter two columns under 650px. The heading row splits the title left and a 250px note right.
- **Order band:** two-column `.9fr 1.1fr` grid on Deep Cocoa; numbered steps stack on a 40px / 1fr grid.
- **Closing & footer:** centered closing with 94px top / 75px bottom padding; 75px footer row with a 1px top rule.
- **Breakpoints:** 1441px, 900px, and 650px; no other width queries.
- **Spacing rhythm:** 8px (tight control gaps), 12px (card gaps, lightbox control gaps), 18px (gallery gaps), 24px (header gap), 44px (heading-to-content and control heights), 104px (gallery section rhythm).
- **Targets:** interactive links keep at least a 24px hit area; primary nav links, hero and gallery actions use 43–44px tall hit boxes.
- **Implementation note:** all styling is hand-written custom CSS in `app/globals.css` via `:root` custom properties; class names are semantic kebab-case and no Tailwind utility classes or shadcn components are rendered.

## Elevation & Depth

Paper-flat with quiet lift. Static sections, cards, photos, and the footer sit flat with 1px Icing Hairline rules and tonal paper shifts. Lift is reserved for three moments: the hero note card that reads as pasted paper, interactive controls on hover, and the lightbox dialog floating above the scrim.

**Shadow Vocabulary**
- `0 10px 35px #4e342113` — hero note card (pasted-paper lift).
- `0 9px 24px #4a281a24` — hovered buttons (shadow grows while the button stays still).
- `0 14px 34px color-mix(in srgb, var(--cocoa) 13%, transparent)` — lightbox dialog.
- No shadow on the header, sections, gallery cards, photos, or footer.

### Named Rules
**The Quiet Lift Rule.** Shadows only signal a keepsake element (hero note or sticker) or a floating/interactive layer (lightbox, hovered button). Static blocks stay flat and rely on hairlines and tonal paper.

## Shapes

- **Pills (`999px`)**: every action — primary buttons, the small header CTA, "Show 3 more cakes", and the outlined gallery button.
- **Circles (`50%`)**: 44px lightbox close/navigation controls, the 86px hero sticker (rotated 9deg), and the 7px eyebrow dot.
- **Arch**: the hero photo wrap is clipped with `border-radius: 46% 46% 12px 12px` (mobile `47% 47% 9px 9px`), the signature keepsake frame.
- **Photo frames**: gallery tiles, offer photo, and hero glow area are hard rectangular crops (0 radius). Only the lightbox frame carries a `2px` corner.
- **Borders**: 1px solid Icing Hairline on the hero note, lightbox bar, section dividers, and footer; 1px Deep Cocoa outline on the gallery "show more" pill; order steps use `#ffffff2d` rules on cocoa. Focus rings are 2px Rose Jam with a 2–3px offset.
- **Image crops**: gallery photos use `aspect-ratio: .82` (mobile `.76`) with `overflow: hidden`; hover and focus scale the image to 1.035.

## Components

### Buttons
Pill CTAs, 52px tall (42px small) with 22px horizontal padding (17px small), 12px/700 labels (11px small), 0.025em tracking, and a 12px icon gap (lucide icons at 15–17px).
- **Dark (`button--dark`)**: Deep Cocoa fill, Warm Vanilla text; hover shifts background to `#70422f`, adds the button shadow without moving the button, and nudges the arrow icon up-right. Used for the header order CTA, hero primary CTA, and closing CTA.
- **Rose (`button--rose`)**: Rose Jam fill, `#ffffff` text; hover shifts to `#a9465d` with the same shadow and arrow nudge. Used for the offer CTA.
- **Cream (`button--cream`)**: `#fff5ea` fill, Deep Cocoa text; hover adds shadow and nudges the arrow without changing fill or moving the button. Used on the cocoa order band.
- **States**: hover keeps the button stationary (stable pointer target), grows the shadow, and nudges the arrow icon (`0.3s cubic-bezier(.16, 1, .3, 1)`); all links and buttons use 2px Rose Jam `:focus-visible` rings (3px offset; Warm Vanilla on the Deep Cocoa order band; 2px offset on lightbox controls); no disabled or error states exist in the incumbent.

### Text Links
- `.text-link` and `.gallery-order-link`: 11px/700 `#745e55` with a 7–9px gap and a lucide icon; hover shifts to Rose Jam.
- Nav links: 12px `#745e55`, 36px gap; hover shifts to Rose Frosting.
- Footer links: 9px, Deep Cocoa, weight 700, icon paired at a 5px gap.

### Eyebrows & Labels
- Uppercase 10px/700 with 0.16em tracking and `#765e53`; the rose variant uses Rose Jam. Usually prefixed by a 14px lucide sparkle or a 7px rose dot; 9px on mobile.

### Offer Band
- Full-bleed split with a photo half and a Blush Wash copy half; serif headline with italic rose emphasis; short description at 400px max-width; occasion list as 11px labels with 9px rose numerals (`01`–`03`); Rose CTA below.
- On entry, the photo panel wipes open left-to-right with a `1.06 → 1` image settle (`0.85s` / `0.95s`), and the occasion labels slide in from `-12px` with a `55ms` stagger (capped at `110ms`).

### Gallery & Lightbox (Signature)
- Progressive reveal shows 5 cakes, then 3 at a time via the outlined pill (`Show N more cakes`) with a live count (`5 / 15 cakes`) and an animated card entrance (`gallery-reveal`, 0.28s, `cubic-bezier(.22, .61, .36, 1)`, 30ms stagger); focus moves to the first new card and an `aria-live` region announces the count.
- Each card is a square-cornered photo button (`aspect-ratio .82`, Crumb Paper backing, zoom-in cursor, hover/focus scale 1.035) with a figcaption pairing a 9px Rose Jam two-digit numeral and a 14px Georgia name (12px mobile). Hover or keyboard focus within the card draws a 1px Rose Frosting hairline beneath the caption and nudges the numeral 2px right while the card stays still.
- The lightbox is a native `<dialog>` at `min(560px, 94vw)` with a Cocoa Scrim backdrop, `2px` corner, Vanilla Paper surface, and a fixed Crumb Paper media stage (`min(66vh, 560px)`, mobile `min(58vh, 440px)`) so slide changes never resize the dialog; close/nav controls are 44px circles (1px Icing Hairline border, Vanilla Paper fill) that fill Deep Cocoa on hover; supports arrow keys, backdrop click, and `Escape` via the native dialog; open animation `lightbox-in` 0.24s from `translateY(8px) scale(.99)` runs only under `prefers-reduced-motion: no-preference`.
- Navigating between cakes slides the loaded image in from ±14px at full opacity (`lightbox-slide-prev` / `lightbox-slide-next`, 0.24s, `cubic-bezier(.16, 1, .3, 1)`); the animation begins when the image reports loaded (`is-loaded`), so the media stage never paints empty. Reduced motion swaps the image instantly with no spatial movement.
- Reduced motion: all transitions and animations are disabled, smooth scrolling collapses to auto, and spatial hover transforms are removed while hover colors, focus rings, and the caption rule remain.

### Hero Keepsake
- Arch photo wrap (`46% 46% 12px 12px`), cover-fit hero image, pasted note card (Vanilla Paper, 1px Icing Hairline, 17×20px padding, 15px Georgia, note shadow, italic Rose Jam second line), an 86px tilted sticker (`#e9b7b5` fill, `#633c30` text, `#7e3342` italic), and a 9px numbered rule (`01 / BAKED FOR YOUR MOMENTS / ✳`) along the bottom.
- On load, the arch photo unfurls downward (`clip-path` 0.9s) while the photo settles from scale 1.07 (1.15s), the note card slides in from the left (0.72s, 0.14s delay), and the sticker stamps down (0.6s, 0.34s delay). On fine-pointer devices, the photo, note, and sticker shift on separate translate depths (4px / 8px / 12px) tuned by a 0.45s eased `--tilt-x` / `--tilt-y` response. Reduced motion keeps the hero static.

### Header & Footer
- Header: 88px row, 46px-tall logo, desktop nav plus a small dark order pill; under 650px the nav collapses, the row shrinks to 72px, and the logo to 34px.
- Footer: 75px row, 1px Icing Hairline top border, 9px meta text; wraps and centers on mobile while the tagline is hidden.

### Order Band & Steps
- Deep Cocoa band with a Warm Vanilla headline, `#dfc9bc` body copy, `#e6a8ac` italic emphasis, and a Cream CTA; steps sit on a 40px / 1fr grid with 20px vertical padding and `#ffffff2d` horizontal rules.
- Steps rise 14px into view with a 90ms stagger when observed, and the numeral scales to 1.1 on row hover while the row stays still. The closing mark turns from `-35deg` / `0.7` scale into place over 0.8s when observed.

### No Forms
No inputs, selects, chips, or validation states exist in the incumbent; orders leave the page through WhatsApp links.

## Do's and Don'ts

### Do:
- **Do** keep light surfaces on Vanilla Paper (`#fffaf5`), Crumb Paper (`#f6eee6`), or Blush Wash (`#f5e9e2`); use Deep Cocoa (`#553225`) for dark bands.
- **Do** set display emphasis with italic `<em>` in Rose Frosting (`#da6c81`, or Rose Jam on Blush Wash) — or `#e6a8ac` on cocoa.
- **Do** use pill actions (`999px` radius) at 52px height (42px small) and square-cropped photos.
- **Do** reserve the arch frame (`46% 46% 12px 12px`) for hero-style portrait imagery and `50%` circles for stickers and controls.
- **Do** keep shadows to the three recorded lifts (hero note, hovered buttons, lightbox) and separate static blocks with 1px Icing Hairline rules.
- **Do** pair a two-digit Rose Jam numeral with a Georgia caption for gallery items.
- **Do** preserve the explicit `:focus-visible` rings (2px Rose Jam, 2–3px offset) and the `prefers-reduced-motion` overrides.

### Don't:
- **Don't** introduce glossy e-commerce styling, neon discount-flyer colors, or clinical bakery templates.
- **Don't** use rose as a large background fill; keep it to italics, numerals, icons, selection, and rose CTAs.
- **Don't** add background tints outside Vanilla Paper, Crumb Paper, Blush Wash, and Deep Cocoa.
- **Don't** round gallery or offer photos into cards; keep hard square crops (0 radius) and save `2px` for the lightbox.
- **Don't** bold or underline display emphasis; italic rose `<em>` is the only established pattern.
- **Don't** use stock imagery or invent visual proof; the gallery relies on real delivered cake photographs.
