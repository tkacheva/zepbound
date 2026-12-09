---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-12-09T14:41:03Z
  againstInput: https://zepbound.lilly.com/
  readArtifacts:
    - stardust/current/design/
    - stardust/replica/saved-inputs.json
    - stardust/replica/sizing.json
---

# Direction - preserve mode (same-design migration)

Mode: PRESERVE. The target spec is the captured current state, promoted
verbatim from `stardust/current/design/` to `design/`. The bounded entry reuses
an existing descriptive design context; it does not synthesize a replacement,
run a recrawl, or invoke direct or prepare-migration.

Permitted deltas: ONLY the four user-approved entries in
`stardust/replica/inconsistency-register.md`: substitute proprietary fonts,
the visible demo notice, signup submission disabled with a demo notice, and
inferred mobile header/footer reconstruction under R-04.
Fidelity: IA verbatim, design verbatim, content verbatim outside these
registered differences.

Scope: `index,side-effects,sleep-apnea,support-resources,weight`; dynamics on.
Gate breakpoints: 1440 and 360 CSS pixels; retain source responsive behavior.
No target-breakpoint remapping is requested.

Live access: approved read-only source measurements and fidelity gates for
these five URLs only. Use `--headed`, `STARDUST_HEADED_WINDOW=1`, and
`STARDUST_STEALTH=0`. Do not supply a custom user agent or hide automation.
No source or DA writes, pushing, or publication are authorized.

Offline continuation supersedes the earlier source-access permission: make no
new source requests. Use the saved census, source specs, content, and assets.
All five pages at both widths remain ungated wherever the source-fidelity
check would require a source request. Local render and interaction checks
are not source parity measurements.

Delivery target: DA org/site `tkacheva/zepbound`, preview only, after a separate
deployment approval. Never publish live. DA authentication requires user input
when no valid credential is available; never guess a token.

## Preserved extraction notes

The original descriptive extraction used review widths 1440 and 360 CSS
pixels. Its implementation notes follow without changing the saved evidence.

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
