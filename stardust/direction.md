<!-- stardust:provenance writtenBy="stardust:extract" userInput="$stardust extract zepbound.lilly.com" synthesizedInputs="capture corrections, not visual direction" readArtifacts=".agents/skills/extract/SKILL.md; stardust/current/_crawl-log.json" -->
# Extraction notes

This is a descriptive extraction only. No redesign or migration flow has been selected.
The requested review widths are 1440 and 360 CSS pixels.

## Named deviation: capture-settle correction

The bundled crawler remains the extraction pipeline. Its project-local copy at
`stardust/scripts/extract/crawl.mjs` now explicitly uses the recipe's 2x device scale,
light color scheme, en-US locale, and HTTPS tolerance. It repeats its existing
consent-dismissal procedure after the final settle because Cassie loads after the
initial dismissal on this site.
The copied crawler test's sibling roster-script path is adjusted for the
project-local script layout; the installed skill source is unchanged.

The initial discovery selected `/sitemap` and `/content/ewi/zepbound-aem/us/en`,
which the screenshots identified as utility/footer-only surfaces rather than
representative content. Those captures are retained only as run evidence under
`.work/extract/initial/`; the final five-page roster replaces them with the
homepage-linked `/weight` and `/sleep-apnea` routes. No additional origin is crawled.

## Headed completion pass

Reuse the five saved page captures and the existing 1440/360 computed-style
census. Live work is limited to the shipped cap probe and supplementary
homepage brand evidence through the shared headed browser helper with a visible
window. No page recrawl or additional origin is in scope.

The cap probe succeeded at a derived 2560px width and measured a consistent
1440px content cap. The supplementary evidence captures shadow-root chrome,
logos and loaded fonts; aggregation, design seeding, and review are offline.
The favicon remains unavailable and is recorded as a limitation, not replaced.

## Named deviation: preserving captured per-level typography

The copied `stardust/scripts/stardust/design-seed.mjs` previously replaced every
heading's measured font family with the single global heading family. This
lost the captured Ringside Extra Wide hero typography. Its typography seeder
now preserves an explicitly captured per-level family while retaining the
existing alias when no family is supplied. A focused regression test covers
both cases. The installed skill source is unchanged.
