---
name: Roman's view of the sky
description: Notes on Roman's first pictures, compared to older data; a field manual for looking.
colors:
  signal-blue: "#1f2bff"
  signal-blue-hover: "#3440ff"
  blue-ink: "#8f96ff"
  remark-blue: "#aab2ff"
  on-blue-soft: "#d6d9ff"
  photo-black: "#050608"
  stage-black: "#000000"
  ink: "#eef0f4"
  body: "#c9cdd8"
  caption: "#b8bdc9"
  mute: "#9aa0ae"
  label-grey: "#8a90a0"
  rule: "#262a36"
  remark-rule: "#3a4060"
  plate: "#0b0d12"
  graph-paper: "#eef0ea"
  paper-ink: "#14161c"
  paper-rule: "rgba(31,43,255,.13)"
  paper-link-hover: "#0a14b8"
typography:
  display:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(34px, 4.6vw, 56px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "clamp(26px, 3vw, 34px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  brand:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  body-small:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0em"
  remark:
    fontFamily: "Schibsted Grotesk, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.45
  measure:
    fontFamily: "Red Hat Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "tnum"
rounded:
  none: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "40px"
  gutter: "clamp(16px, 3.2vw, 40px)"
  wrap: "1240px"
  paper-grid: "16px"
components:
  button-primary:
    backgroundColor: "{colors.signal-blue}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.signal-blue-hover}"
  field-thumb:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 10px 9px"
  field-thumb-active:
    backgroundColor: "{colors.signal-blue}"
    textColor: "#ffffff"
  view-tab:
    textColor: "{colors.caption}"
    rounded: "{rounded.none}"
    padding: "8px 14px"
    height: "44px"
  view-tab-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.photo-black}"
  observatory-row:
    textColor: "{colors.ink}"
    padding: "9px 12px"
    height: "56px"
  observatory-row-active:
    backgroundColor: "{colors.signal-blue}"
    textColor: "#ffffff"
  stage-tag-left:
    backgroundColor: "{colors.stage-black}"
    textColor: "#ffffff"
    padding: "4px 8px"
  stage-tag-right:
    backgroundColor: "{colors.signal-blue}"
    textColor: "#ffffff"
    padding: "4px 8px"
  zoom-button:
    backgroundColor: "rgba(5,6,8,.85)"
    textColor: "#ffffff"
    size: "44px"
  copy-button:
    textColor: "{colors.ink}"
    padding: "8px 14px"
    height: "44px"
  header:
    backgroundColor: "{colors.signal-blue}"
    textColor: "#ffffff"
    height: "64px"
  graph-paper-sheet:
    backgroundColor: "{colors.graph-paper}"
    textColor: "{colors.paper-ink}"
---

# Design System: Roman's view of the sky

## Overview

**Creative North Star: "The Field Manual for Looking"**

The site is a working field manual, not a space gallery. Every comparison is a numbered figure (Fig. 1, Fig. 3.2) printed on black photo stock, set inside a strict two-column manual grid, and bracketed by solid signal-blue bands: the header, the footer, and every selected state. Method and caveats live on a graph-paper sheet ruled in faint blue, the way an observer's notebook would carry them. The image is always the loudest thing on the page; chrome is square, thin-ruled, and quiet.

The voice is plain field-notes prose: short declarative sentences in ordinary words ("a star here is a star there, to within a pixel"), lowercase labels in definition lists ("instrument", "light", "from"), and short italic blue margin remarks ("drag the line to compare the two images"). Monospace appears only where a number with a unit is read: pixel scales, years, distances, filter names, zoom factors, scale-bar lengths.

Confirmed rejections: the glowing-nebula space-gallery default (purple gradients, starfield backdrops, neon glows); handwritten or script faces of any kind (Caveat, Kalam and their kin), including for the margin remarks; marketing voice and AI-sounding copy.

**Key Characteristics:**
- Numbered figures on black photo stock; the wipe line is the primary interaction.
- One accent, signal blue (#1f2bff), used as solid fields, never as glow.
- Schibsted Grotesk set tight for everything; Red Hat Mono only for measurements.
- Square corners and 1px rules throughout; the only circle is the slider's registration knob.
- Graph-paper sheet for reading notes and method.

## Colors

One saturated blue against near-black photo stock and a pale graph-paper sheet; everything else is a cool grey.

### Primary
- **Signal Blue** (#1f2bff): Header and footer bands, the primary button, the right-hand "Roman" stage tag, the slider knob fill, and every selected state (active field thumbnail, active observatory row). Also list markers and headings on the graph-paper sheet. Hover lifts to Signal Blue Hover (#3440ff).
- **Blue Ink** (#8f96ff): Blue that reads on black: focus outlines, small section labels in the side column and cards, the pixel-scale measurement in figure captions, close-up box hover stroke.
- **Remark Blue** (#aab2ff): The italic margin remark and observatory notes only.
- **On-Blue Soft** (#d6d9ff): Secondary text sitting on Signal Blue (brand subtitle, inactive nav links, metadata inside a selected row, footer text).

### Neutral
- **Photo Black** (#050608): Page ground. **Stage Black** (#000000) is reserved for the image stage and the left stage tag.
- **Ink** (#eef0f4): Headings, primary text, the active view tab's fill.
- **Body** (#c9cdd8), **Caption** (#b8bdc9), **Mute** (#9aa0ae), **Label Grey** (#8a90a0): Descending text roles: lede and card prose, figure captions and inactive tabs, secondary notes and measurements, definition-list terms and credits.
- **Rule** (#262a36): Every 1px border on the dark page. **Remark Rule** (#3a4060) is the dashed rule above a margin remark. **Plate** (#0b0d12) fills unselected field thumbnails.
- **Graph Paper** (#eef0ea) with **Paper Rule** (rgba(31,43,255,.13)) on a 16px grid, and **Paper Ink** (#14161c) for text on it.

### Named Rules
**The Solid Blue Rule.** Signal Blue is a flat field or a 1px line, never a gradient, glow or tint wash; the one translucent use is the close-up box hover fill (rgba(31,43,255,.18)) over imagery.

**The Selection Is Blue Rule.** A pressed control turns solid Signal Blue with white text (field thumbnails, observatory rows); the view tab strip is the one exception and inverts to Ink on Photo Black so it does not compete with the blue rows beside it.

## Typography

**Sans:** Schibsted Grotesk (self-hosted, variable 400–800, roman and italic), fallback system-ui. Set tight and heavy for headings, plain at 16px for prose.
**Mono:** Red Hat Mono (self-hosted, 400–500), fallback ui-monospace, always with tabular numerals. Reserved for measurements.

### Hierarchy
- **Display** (800, clamp(34px, 4.6vw, 56px), 1.05, -0.02em): The single hero headline; 32px under 600px.
- **Headline** (800, clamp(26px, 3vw, 34px), 1.05, -0.02em): Section heads on the dark page; method heads on the sheet step down to clamp(24px, 2.6vw, 30px).
- **Title** (800, 24px): Card titles (target name, telescope name).
- **Brand** (800, 22px, -0.02em): Site name in the header, followed by an italic 500 15px subtitle in On-Blue Soft.
- **Body** (400, 16px, 1.55): Default prose; lede runs clamp(16px, 1.5vw, 18px) at max 46ch.
- **Body Small** (400, 14–15px, 1.5): Captions, cards, intro lines, sheet text; measure 60–64ch.
- **Label** (700, 13–14px, 0 tracking): Field names on thumbnails, side-column and card subheads (in Blue Ink), figure numbers ("Fig. 3.2", in white).
- **Remark** (italic 500, 14px, 1.45, Remark Blue): Margin remarks, set off by a 1px dashed Remark Rule above.
- **Measure** (Red Hat Mono 400, 12px, tabular): Pixel scales, years, distances, filters, zoom readout, scale-bar labels.

### Named Rules
**The Measurements-Only Mono Rule.** Red Hat Mono marks a number a reader would measure or compare (0.41″/px, 2003–2009, 7,600 light-years, F062); words, categories and figure numbers stay in Schibsted Grotesk.

**The No Handwriting Rule.** The field-notes feel comes from voice, italic Schibsted remarks and graph paper, never from a handwritten, script or marker face.

## Layout

Content sits in a centred wrap (max 1240px) with a fluid gutter (clamp(16px, 3.2vw, 40px)). The hero is a 7fr / 5fr grid: figure left, headline and actions right; it stacks below 860px with the figure second and the remark hidden. The explorer is a six-up thumbnail grid (10px gaps; becomes a horizontal snap-scroller of 160px cards below 900px) above a main grid of fluid stage plus a fixed 340px side column, collapsing to one column below 980px; above that the stage column is sticky at 12px. The stage keeps each view's own aspect ratio and caps at min(78vh, 900px) tall.

The graph-paper sheet uses a 170px label column plus three equal columns for reading notes (one column below 900px), then a two-column method block (one column below 820px). Spacing steps on 4 / 8 / 12 / 16 / 24 / 40px, with section padding fluid via clamp. Touch targets are at least 44px; the primary button is 48px.

## Elevation & Depth

Flat. Depth comes from tonal layering (Photo Black page, Stage Black image, Plate thumbnails, Graph Paper sheet) and 1px rules, not from elevation.

**Shadow Vocabulary:**
- `text-shadow: 0 1px 2px #000` on compass and scale-bar text over imagery, and `box-shadow: 0 1px 2px #000` on the scale bar: legibility over unknown pixels only.
- SVG label halo on close-up box numbers (`paint-order: stroke; stroke: #000; stroke-width: 3px`).

**The Legibility-Only Shadow Rule.** A shadow is allowed only to keep an overlay readable on top of an image; no card, button or panel is ever lifted.

## Shapes

All rectangles are square (0 radius): buttons, thumbnails, tabs, tags, zoom buttons, cards. Borders are 1px solid Rule on the dark page; adjacent view tabs share a border via -1px overlap. Dashed lines are a native device: the Remark Rule above margin remarks and the 5/4 dashed white stroke on close-up boxes (solid 1px once zoomed in). The one round form is the slider's registration knob: a 20px-radius Signal Blue circle with a white 1.5px ring, crossed by full-length crosshair lines and two chevrons, sitting on a 1px white wipe line with faint ruler ticks every 24px.

## Components

### Header and Footer
Solid Signal Blue bands. Header is 64px minimum with the brand at left and a horizontally scrolling field nav at right; nav links are 44px tall in On-Blue Soft, the current one white 700 with a 2px white underline. Focus outlines inside blue bands turn white.

### Primary Button
Square, solid Signal Blue, white 700 16px text, 48px tall, 12px 20px padding, 18px stroke arrow icon. Hover to #3440ff. Paired with a plain underlined text link.

### Wipe Stage (signature)
Black stage holding the Roman image under a clipped left layer (`clip-path: inset(0 calc(100% - var(--p)) 0 0)`). Left tag is black, right tag ("Roman, 2026") is Signal Blue; both 600 13px. Overlays: compass bottom-left, scale bar bottom-right, zoom stack (three 44px square buttons on rgba(5,6,8,.85), hover Signal Blue, disabled 35% opacity) with a mono zoom readout. Drag, click, wheel, pinch and a visually hidden range input all drive it; the stage shows a Blue Ink outline when that input has focus.

### Figure Caption
"Fig. N" (or "Fig. N.M") in white 700, then plain caption prose in Caption grey, then the pixel scale in mono Blue Ink. An italic margin remark may sit at the right of the line.

### Field Thumbnails
Square tiles on Plate with a 1px Rule border, 4:3 image, name in Label, a small secondary line beneath. Hover border #555c74; pressed: solid Signal Blue fill and border.

### View Tabs
A joined strip of 44px square tabs (600 14px, Caption grey), a "Close-ups" separator in Mute; pressed tab inverts to Ink fill with Photo Black text.

### Observatory Rows
Full-width rows, 56px minimum, 1px bottom Rule: telescope name 700 16px, band line 13px Mute, ground/space note at right. Hover #0e1018; pressed solid Signal Blue; disabled 40% opacity with "no data here".

### Cards
Unboxed: a 1px top Rule and 16px top padding. Title 24px, prose in Body, a two-column definition list (9.5em lowercase terms in Label Grey), Blue Ink subheads ("How the colours were made"), credits 12.5px Label Grey.

### Graph-Paper Sheet
Graph Paper ground with a 16px blue grid, Paper Ink text, Signal Blue links (hover #0a14b8), Signal Blue 800 numerals on ordered-list markers, a 1px rgba(31,43,255,.35) rule between reading notes and method.

## Do's and Don'ts

### Do:
- **Do** present every comparison as a numbered figure ("Fig. 1", "Fig. 3.2") with a plain-prose caption and its pixel scale.
- **Do** write in plain field-notes prose: short sentences, ordinary words, lowercase definition-list terms, and italic Remark Blue (#aab2ff) margin remarks.
- **Do** set Red Hat Mono only on measurements (pixel scales, years, distances, filters, zoom, scale bar), always tabular.
- **Do** mark selection with solid Signal Blue (#1f2bff) and white text.
- **Do** keep every rectangle square and every border 1px; use dashed lines only for remark rules and close-up boxes.
- **Do** keep controls at 44px minimum and the primary button at 48px.
- **Do** carry method and caveats on the graph-paper sheet (#eef0ea, 16px blue grid).
- **Do** call the site "Roman's view of the sky".

### Don't:
- **Don't** use handwritten, script or marker fonts (Caveat, Kalam or similar), even for remarks.
- **Don't** use the glowing-nebula gallery look: no gradients, glows, starfield backdrops or purple washes.
- **Don't** set words, categories or headings in mono.
- **Don't** lift cards, buttons or panels with shadows; shadows exist only for overlay legibility on images.
- **Don't** round corners on rectangles; the slider knob is the only circle.
- **Don't** add marketing copy, eyebrow labels above headings, or a second accent colour.
