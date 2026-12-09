---
name: "Zepbound"
colors:
  text-primary: "#0d2943"
  primary: "#267e10"
  background: "#ffffff"
  secondary: "#79de00"
  border: "#a8b2bd"
  surface: "#e4f8cd"
  text-secondary: "#001b33"
  hero-surface: "#263f5a"
typography:
  h1:
    fontFamily: "\"Ringside Extra Wide\", sans-serif"
    fontSize: "60px"
    fontWeight: 400
    lineHeight: "66px"
    letterSpacing: "-1.5px"
  h2:
    fontFamily: "\"Ringside Extra Wide\", \"Ringside Extra Wide Fallback\", \"Ringside Extra Wide Android Fallback\", sans-serif"
    fontSize: "60px"
    fontWeight: 900
    lineHeight: "66px"
    letterSpacing: "-2.4px"
  h3:
    fontFamily: "Ringside, \"Ringside Fallback\", \"Ringside Android Fallback\", sans-serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: "31.92px"
    letterSpacing: "-0.48px"
  h6:
    fontFamily: "Ringside, \"Ringside Fallback\", \"Ringside Android Fallback\", sans-serif"
    fontSize: "32px"
    fontWeight: 400
    lineHeight: "38.08px"
    letterSpacing: "-0.64px"
  body:
    fontFamily: "Ringside, \"Ringside Fallback\", \"Ringside Android Fallback\", sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.3
rounded:
  primary: "32px"
  secondary: "24px"
spacing:
  "12": "12px"
  "16": "16px"
  "20": "20px"
  "24": "24px"
  "40": "40px"
  "64": "64px"
  section: "64px"
  gap: "2rem"
components:
  button-primary:
    backgroundColor: "rgb(38, 126, 16)"
    textColor: "rgb(255, 255, 255)"
    rounded: "{rounded.primary}"
    padding: "12px 24px"
  button-secondary:
    backgroundColor: "rgb(121, 222, 0)"
    textColor: "rgb(0, 27, 51)"
    rounded: "{rounded.primary}"
    padding: "12px 24px"
  button-ghost:
    backgroundColor: "rgba(0, 0, 0, 0)"
    textColor: "rgb(38, 126, 16)"
    rounded: "{rounded.primary}"
    padding: "12px 24px"
---

<!-- stardust:provenance
writtenBy: stardust:extract
readArtifacts: [stardust/current/_brand-extraction.json, stardust/current/_computed-styles.json, stardust/current/_brand-evidence.json, stardust/replica/sizing.json]
synthesizedInputs: [descriptive prose from captured evidence]
-->
# Design System: Zepbound - current-state demo

## Overview

The captured consumer site combines navy typography and photo-backed hero panels
with vivid green actions and pale-green content sections. Rounded panels, pill
links, product imagery, and patient photography establish its consumer-facing
visual language. The corporate Lilly footer is a distinct red surface visible
in the saved screenshots and captured shadow-root stylesheet.

This is a descriptive reference demo, not an official site or a proposed
redesign. The warm, supportive tone is an inference from the captured journey
and resource language. Clinical indications and safety summaries remain
prominent repeated content, not optional promotional copy.

## Colors

The computed cross-page palette includes white background `#ffffff`, navy text
`#0d2943`, green actions `#267e10`, lime secondary actions `#79de00`, pale-green
surface `#e4f8cd`, border `#a8b2bd`, dark text `#001b33`, and hero panel
`#263f5a`. Counts, selectors, and URLs are recorded in
`../_brand-extraction.json#palette`. The palette is capped at eight colors;
the complete histogram is retained in `../_computed-styles.json`.

The light-DOM census does not count the corporate footer's shadow-root colors.
Its source CSS and markup are retained in `../_brand-evidence.json#chrome`.

## Typography

Ringside is the most frequently observed heading and body family. Large hero
headings use Ringside Extra Wide. The observed dominant H1 is 60px/66px, weight
400, with -1.5px tracking; the representative H2 is 60px/66px, weight 900.
Other headings include 24px/31.92px and 32px/38.08px. Body samples most often
measure 20px; exact responsive specimens remain in the two-width census.

The scale is ad-hoc under the mechanical modular-scale detector, not a single
constant ratio. Five loaded font files were captured with their source
`@font-face` declarations and `font-display: swap`. They are reference assets;
their licensing flags require permission verification before redistribution.

## Layout

The viewport shell is fluid. All five pages share a 1440px content cap implemented
through repeated modules, verified at a derived 2560px probe width. Individual
modules have additional caps recorded in `../../replica/sizing.json`; these are
not interchangeable with a global wrapper constraint.

The saved computed-style census covers 1440px and 360px. Observed positive
paddings are 12, 16, 20, 24, 40, and 64px; their greatest common divisor suggests
a 4px base unit. Several content sections use 64px vertical padding; the source
desktop gutter token is 2rem.

## Elevation & Depth

The sampled light-DOM components are predominantly flat: no recurring computed
box-shadow was captured. Tonal sections, image scrims, rounded corners, and
spacing provide separation. This does not claim that unmeasured interaction
states or shadow components never use shadows.

## Shapes

The most frequent nonzero radius is 32px, followed by 24px. Hero panels also
show 40px radii, and imagery includes 48px radii. Circular controls use 50%;
that value stays in the source token evidence but is omitted from the generated
Stitch front matter because its schema accepts only px/rem/em radii.

## Components

Green primary pill links use white text, 32px radius, and 12px 24px padding.
Lime secondary links use dark navy text; outlined links use green text and
borders. Captured hover colors remain alongside the source selectors.

Observed repeated patterns are photo/product heroes, accordions, savings CTA
bands, and the corporate mega-footer. Identical header and footer host markup
occurs on all five saved pages. Their shadow internals were captured separately
on the homepage, including audience links and eight corporate footer groups.
Two background images recur across multiple pages.

The repeated-heading detector groups safety, indications, and savings headings.
This is a mechanical overlap result, not a claim that regulatory information is
promotional content or should be removed.

## Do's and Don'ts

Do trace measurements to the captured selectors and distinguish observation from
inference. Do preserve the distinction between Ringside body text and Extra Wide
hero typography. Do distinguish the fluid shell from module-level caps.

Do not treat this reference demo as official medical guidance or an approved
replacement site. Do not invent a favicon: no icon links were found and the
fallback request was unavailable. Do not treat font captures as redistribution
permission. Do not infer missing page content or alter the saved captures.
