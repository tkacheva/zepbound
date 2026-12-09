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
