# Journal - Zepbound extraction

Chronological extraction log. No redesign or migration has been performed.

---

## 2026-12-09T03:13:48Z - Discovery and per-page-extraction - five-page sample captured

**Prompt:** Extract the current design evidence from zepbound.lilly.com.

**Decisions:**
- Use a five-page sample: home, weight management, sleep apnea, side effects, and support resources.
- Measure computed styles at the previously requested 1440px and 360px widths.
- Keep this as bare extraction, without choosing a migration flow or publishing pages.
- Apply the capture-settle correction documented in `stardust/direction.md`; retain initial utility-route captures only in `.work/extract/initial/`.

**Artifacts touched:**
- `stardust/current/pages/` - five live-rendered JSON records and rendered HTML snapshots.
- `stardust/current/assets/screenshots/` - full-page desktop screenshots at 2x DPR and review thumbnails.
- `stardust/scripts/` - project-local skill script copies; crawler corrected for recipe settings and late consent dismissal.
- `.gitignore`, `.hlxignore`, `stardust/.gitignore` - extraction artifacts excluded from site delivery; session-state secrets and heavy screenshots ignored by Git.
- `package.json`, `package-lock.json` - added missing pngjs, pixelmatch, and cheerio development dependencies after thumbnail validation failed.

**Findings worth flagging:** npm reported 10 dependency vulnerabilities during installation; no unrelated dependency remediation was attempted.

**Open questions:** none.

**Next:** Complete the remaining extraction phases only when the source's bot challenge no longer blocks the required instrument.

---

## 2026-12-09T03:13:48Z - Vision-verification - corrected captures inspected

**Prompt:** Verify the extracted design evidence.

**Decisions:** Recapture after detecting a late Cassie banner and two nonrepresentative routes. Inspect every page through generated thumbnails and all additional lower-page segments.

**Artifacts touched:** `stardust/current/assets/screenshots/` and `_crawl-log.json#visionCheck`.

**Findings worth flagging:** Header and footer are shadow-root web components. Their pixels appear in screenshots, but their internals are absent from serialized light DOM. This must not be mistaken for a complete navigation inventory.

**Open questions:** none.

**Next:** Preserve these source limitations in any subsequent brand extraction.

---

## 2026-12-09T03:13:48Z - Brand-surface-extraction - blocked after successful two-width census

**Prompt:** Extract the cross-page brand surface.

**Decisions:** Run the shipped style census once over all five pages at 1440px and 360px. Then run the shipped cap probe sequentially. Stop after Cloudflare blocked the probe in both standard and documented headed Chrome modes; do not synthesize cap measurements, a logo, brand data, or a passing review.

**Artifacts touched:**
- `stardust/current/_computed-styles.json` - 10 successful live measurements.
- `stardust/state.json` - valid per-page capture evidence and explicit incomplete-extraction checkpoint.
- `stardust/current/_crawl-log.json` - vision verdicts, scope correction, source limitations, and blocker.
- `stardust/status.jsonl` - append-only phase transitions including the blocked brand-surface phase.

**Findings worth flagging:** The required content-cap instrument returned exit code 3 with `cf-mitigated: challenge`; the headed retry also returned exit code 3. No valid sizing model, consolidated brand extraction, validated design context, or brand review was produced. The crawler did not capture a favicon. The full site's discovery count was not retained by the bundled crawler and remains unknown.

**Open questions:** none.

**Next:** Resume the blocked content-cap measurement once source access is available, then finish brand aggregation, design seeding, and brand-review validation.

---

## 2026-12-09T03:17:00Z - Validation - checkpoint and local tooling

**Prompt:** Preserve and validate the incomplete extraction.

**Decisions:** Verify all five live provenance records and all ten computed-style measurements before checkpointing. The first copied-crawler test run failed because its hardcoded sibling-script path assumed the plugin layout. Correct that path for the project-local copies. Run a standard npm install with scripts disabled to restore peer dependencies removed by the earlier legacy-peer install; no application dependencies were added.

**Artifacts touched:** `stardust/.work/extract/checkpoint.mjs`, `stardust/scripts/extract/test/crawl.test.mjs`, `package-lock.json`, and `stardust/direction.md`.

**Findings worth flagging:** The checkpoint verifier passed and `git diff --check` passed. The final npm audit summary reports 11 dependency vulnerabilities; no unrelated remediation was attempted.

**Open questions:** none.

**Next:** The source access blocker remains unchanged.

---

## 2026-12-09 - Validation - final local checks passed

**Prompt:** Verify the saved partial extraction and local tooling changes.

**Decisions:** Leave the extraction explicitly blocked; do not generate success-shaped brand artifacts.

**Artifacts touched:** This journal only.

**Validation:**
- `node stardust/.work/extract/checkpoint.mjs` - passed: five valid live page records and ten width measurements.
- `node --test stardust/scripts/extract/test/crawl.test.mjs` - passed after correcting the copied test's sibling-script path.
- `npx eslint blocks scripts --ext .js` - passed.
- `npm run lint:css` - passed.
- `git diff --check` - passed.
- `node stardust/scripts/stardust/ledger.mjs last extract` - confirms the brand-surface phase is blocked.

**Open questions:** none.

**Next:** Source access is required before completing extraction.

---

## 2026-12-09 - Brand-surface-extraction - visible headed retry succeeded

**Prompt:** Reuse the saved captures; redo only width caps and missing brand evidence in headed mode.

**Decisions:** Do not recrawl pages or repeat the ten-measurement style census. Use the shipped cap probe with `--headed` and `STARDUST_HEADED_WINDOW=1`. Restrict supplementary live work to the homepage's shadow-root chrome and brand assets through the shared browser helper.

**Artifacts touched:** `stardust/replica/sizing.json`, `stardust/current/_brand-evidence.json`, `stardust/current/_brand-extraction.json`, and `stardust/current/assets/`.

**Findings worth flagging:** All five width-cap measurements succeeded. The shared content cap is 1440px at a derived 2560px probe width; the outer shell remains fluid. Captured three logo assets, five loaded font files, 45 reference images, and header/footer shadow evidence. No icon links were found; the fallback favicon request failed and no replacement was invented. Font files retain private licensing flags requiring reuse permission checks.

**Open questions:** none.

**Next:** Complete the offline current-design seed and review; no additional source crawl is needed.

---

## 2026-12-09 - Seed - current design context validated

**Prompt:** Complete the extraction from reused captures and fresh brand evidence.

**Decisions:** Preserve measured per-level font families instead of replacing all headings with the global family. This narrowly scoped seeder correction is documented in `stardust/direction.md` and covered by a regression test. No production block or site code was changed.

**Artifacts touched:** `stardust/current/design/`, `stardust/scripts/stardust/design-seed.mjs`, `stardust/scripts/stardust/test/design-seed.test.mjs`, and `stardust/direction.md`.

**Validation:**
- `node --test stardust/scripts/stardust/test/design-seed.test.mjs` - passed.
- `node stardust/scripts/stardust/design-validate.mjs stardust/current/design` - passed, 0 errors; optional Stitch linter unavailable.

**Open questions:** none.

**Next:** Finish the descriptive demo review.

---

## 2026-12-09 - Brand-review - responsive demo review passed

**Prompt:** Verify the completed extraction without replacing the saved source captures.

**Decisions:** Generate a demo-labeled descriptive review with embedded captured fonts, source citations, all applicable mechanical tension detectors, and no external scripts. Regulatory heading overlap is labeled as a mechanical result, not a promotional recommendation. Fix review-relative screenshot paths after the first validation reported missing images.

**Artifacts touched:** `stardust/current/brand-review.html`, `stardust/current/_brand-review-checks.json`, and `stardust/validation/brand-review/`.

**Validation:** `node stardust/.work/extract/validate-review.mjs` passed at 1440x900, 768x1024, 390x844, and 360x844: no horizontal overflow, broken images, console errors, exceptions, unnamed links, or missing image alternatives. Body and navigation contrast passed; section-link interaction checks passed. Desktop and full mobile review thumbnails were visually inspected. This is a basic accessibility pass, not a full WCAG audit.

**Open questions:** none.

**Next:** Update the checkpoint to complete; retain all source limitations explicitly.

---

## 2026-12-09 - State-and-report - five-page extraction complete

**Prompt:** Complete the scoped headed evidence retry using the saved captures.

**Decisions:** Mark the five-page extraction complete after successful review and design validation. Clear the active Cloudflare blocker and preserve it under `_crawl-log.json#resolvedBlockers`. Keep the original page provenance, unknown full-site discovery count, and unset migration flow. Corporate sibling links remain out of scope.

**Artifacts touched:** `stardust/state.json`, `stardust/current/_crawl-log.json`, `stardust/status.jsonl`, and this journal.

**Validation:** `node stardust/.work/extract/finish.mjs` passed: all referenced logo, font, and media files exist; all four review viewport checks passed; design validation reported 0 errors and the documented optional Stitch-linter warning. `git diff --exit-code HEAD -- stardust/current/pages stardust/current/_computed-styles.json` passed, confirming the tracked saved page captures and census are unchanged. `git diff --check` passed.

**Findings worth flagging:** Favicon availability and font reuse permission remain explicit limitations. The review is a descriptive demo, not an official site or medical advice. No commit, push, source-content publication, or replica deployment was performed during this retry.

**Open questions:** none.

**Next:** User review of `stardust/current/brand-review.html`; no further live capture is required for this scoped extraction.

---

## 2026-12-09 - Replica setup - awaiting live-source permission

**Prompt:** Same-design, five-page demo replica at 1440/360 with dynamics, saved extraction reuse, substitute fonts, and preview-only DA delivery.

**Decisions:** Stamp `flow: replica`, `flowSource: user-phrase`; assign the requested home, treatment/how-it-works, side-effects/ISI, and savings/support page types. Weight is the representative treatment archetype; sleep-apnea remains in the bounded five-page delivery scope. Do not recrawl or invoke prepare-migration. Preserve the user's uncommitted ignore rules and the existing untracking of installed skills and captured fonts.

**Validation:** All five pages remain extracted. Playwright, pixelmatch, pngjs, and cheerio are importable. No previous replica run is recorded. No source requests, browser captures, pushes, or DA writes have been made during setup.

**Findings worth flagging:** The shipped headed launcher enables automation-signal handling by default. All permitted live measurements must instead use `STARDUST_STEALTH=0`, `STARDUST_HEADED_WINDOW=1`, and `--headed`; no custom user agent may be supplied. Original captured fonts must not be used by the replica or embedded in new deliverables. Font substitution and the visible demo label are required register entries, not grounds for claiming a failing fidelity gate passed.

**Open questions:** Permission for read-only headed source measurements, dynamic observation, and source-side fidelity gates on the five named URLs. DA deployment and pushing require separate approval later.

**Next:** Ask for source-access permission before any live measurement. Existing saved captures and cap measurements remain unchanged.

---

## 2026-12-09 - Replica extract - bounded saved capture reuse

**Prompt:** Reuse `index,side-effects,sleep-apnea,support-resources,weight` with dynamics; no recrawl.

**Decisions:** The user approved read-only headed access to those five source URLs for measurements, observation, and source-side gates. This approval excludes pushing, DA writes, and publishing. Preserve the existing saved records, HTML sidecars, computed-style census, and cap model. The saved design context already exists, so promote it byte for byte rather than synthesizing a bounded replacement.

**Artifacts touched:** `stardust/replica/saved-inputs.json` records the immutable input hashes, five-page bound, two widths, and dynamics requirement.

**Validation:** Saved live-render provenance must pass before this phase closes. Browser dependencies are available. No crawler is invoked.

**Next:** Preserve the design and run bounded dynamic detection in visible non-stealth Chrome.

---

## 2026-12-09 - Dynamics detect - five URLs observed

Visible Chrome, `--headed`, `STARDUST_HEADED_WINDOW=1`, and
`STARDUST_STEALTH=0` were used. All five approved URLs returned HTTP 200.
The shipped detector recorded 54 findings under `stardust/current/_dynamics.json`.
No crawl, form submission, or backend write occurred.

## 2026-12-09 - Dynamics classify - evidence retained

The shipped detector classified network, settings, modal, form, locale,
iframe, identity, and tag signals. The 1x1 runtime iframe is not evidence
of a playable video. External service signals remain visible in the
inventory; their presence does not authorize demo integration.

## 2026-12-09 - Dynamics triage - demo-safe dispositions

Every finding has a disposition in `stardust/dynamics/plan.json` and the
curated inventory/plan. The owner separately approved UI-only signup with
submission disabled and no storage or transmission of entered information,
recorded as R-03. No backend, credentials, analytics, or identity integration
is assumed. Dependencies remain explicitly interim for later owner decisions.

## 2026-12-09 - Replica preserve-direction - existing design promoted

The existing descriptive design was copied byte for byte to `design/`,
with root DESIGN.md/PRODUCT.md links and a delivery exclusion for `design/`.
Validation passed with 0 errors; warnings identify optional Stitch lint and
missing contracts for existing blocks, to be addressed when blocks are built.
The preserve-mode record and register contain only the three owner-approved
deltas: substitute fonts, visible demo notice, and disabled signup submission.
No target-breakpoint remapping or creative direction was introduced.

**Next:** Measure source archetypes at 1440 and 360 before authoring any CSS.

---

## 2026-12-09 - Replica recreate - paused at the user's request

**Evidence:** The headed `source-index` measurement job saved valid homepage
specs at 1440 and 360 and a valid 1440 header/footer inventory. The separate
360 chrome inventory hit `cf-mitigated: challenge`. Although source-spec
exited 0 after its partial success, the logged chrome failure is a real
blocker, not complete measurement or a gate verdict.

**Manual intervention:** A separate visible, non-stealth Chrome window was
opened through the shared browser helper and held for the human, with no
automatic reloads or challenge interaction. The user selected "Cannot clear
the challenge; pause here." The browser was closed; the helper ended without
claiming a successful clearance.

**Decisions:** Stop all source access and automatic retries. Preserve valid
specs and all original extraction inputs. No prototype HTML/CSS has been
authored, no source-fidelity gate round has run, and no DA deployment, push,
or live publication has occurred. Previously approved register changes are
policies for the eventual implementation, not a claim that prototypes exist.

**Artifacts touched:** `stardust/replica/progress.json`, the homepage source
specs and desktop chrome inventory, and the phase ledger. Remaining source
measurements, recreation, gates, and delivery are unfinished.

**Next:** Wait for an explicit resume with working source access. Keep the
valid homepage specs; retry only the missing mobile chrome inventory before
continuing the bounded pages. Do not recrawl or report unavailable gate numbers.

---

## 2026-12-09 - Replica recreate - one-request resume blocked

**Prompt:** Resume only recreate after a network change. Test source access
once before the missing 360px homepage chrome inventory; stop if blocked.

**Action:** Read `progress.json` and this journal first, then made one
programmatic homepage navigation in visible Chrome at 360px through the
shared browser helper. `STARDUST_STEALTH=0` and
`STARDUST_HEADED_WINDOW=1` were set; no custom user agent was supplied.
`solveWindow: false` disabled the helper's automatic challenge reloads.

**Result:** The initial access test was challenged again. No automatic
retry, chrome inventory retry, or additional page measurement was started.
The existing manual-clearance helper leaves the visible window waiting up
to 15 minutes for the human without automatic reloads or challenge clicks.
Further workflow work is stopped regardless of whether manual clearance
later succeeds.

**Preserved:** Setup, direction, extraction, dynamics, valid source specs,
and all original saved inputs. No prototype, gate round, push, DA write,
or publication occurred.

**Next:** Tell the user access is still blocked and await an explicit
resume after manual clearance. Do not retry automatically.

---

## 2026-12-09 - Replica recreate - offline prototypes and local validation

**Prompt:** Do not request the live mobile chrome again. Infer the 360px
header/footer from saved computed styles, page spec and captured chrome
copy; continue offline prototypes and leave live-dependent gates ungated.

**Decisions:** Stopped the leftover manual-clearance browser helper. Reused
only saved material; setup, extraction and dynamics were not rerun. R-04
explicitly identifies inferred mobile chrome, not a measured inventory.
Re-authored clean semantic layouts for all five pages rather than copying
the source layout DOM or importing its stylesheets. Arial is the declared
font substitute. Every page displays the required demo label.

**Artifacts:** Five `stardust/prototypes/*-proposed.html` pages, authored
`replica.css`/`replica.js`, census-derived `measured.css`, local saved image
copies, `replica/offline-model.json`, updated `replica/progress.json`,
and `validation/offline/checks.json` with local screenshots. The restricted
loopback server exposes only the prototype directory, rejects fonts and
writes, and applies CSP restrictions against fonts, connections, frames
and form submission. No captured font is copied into its served root.

**Validation:**
- `STARDUST_STEALTH=0 node --test stardust/prototypes/offline.test.mjs` -
  passed, three tests including all five pages at both 1440 and 360.
  Preserved source paragraphs, headings, substantive list/card/accordion
  copy, tab labels, meaningful links, footer text, and full safety/ISI copy
  in order. All 12 saved extraction hashes are unchanged.
- Browser checks passed without horizontal overflow, broken served images,
  duplicate IDs, console errors or page exceptions. Menu, accordions,
  safety expansion, available dialogs, resource tabs, and disabled form
  submission were checked locally. Zero outbound requests were attempted,
  zero webfonts loaded, and local/session storage remained empty.
  Automation hiding was disabled and the native browser user agent was
  retained unchanged.
- `npm run lint` - passed with one existing console warning in the copied
  deploy instrument, `stardust/scripts/deploy/sanitise.js:37`.
- `npx stylelint stardust/prototypes/replica.css` - passed.
- `node --check stardust/.work/replica/build-offline.mjs` and
  `node --check stardust/.work/replica/serve-offline.mjs` - passed.
- `node stardust/.work/replica/finish-offline.mjs` - passed and persisted
  five prototypes, ten local checks, and ungated source status.
- `git diff --check` - passed.

**Visual review:** Inspected bounded desktop/mobile thumbnails, including
the inferred mobile footer. Corrected duplicate desktop/mobile image
renditions discovered during this review and revalidated.

**Residuals:** Four saved mobile hero images and four side-effects tip
images are unavailable. The affected prototypes show explicit fallbacks
or placeholders. Small icon glyphs are approximations. Quiz progression
is unavailable and visibly disabled; signup submission remains disabled
as approved. These limitations are recorded, not accepted as passing
fidelity. Only index has full saved page specs; the other pages use the
saved census and screenshots. No new source measurement occurred.

**Delivery:** Local previews only at
`http://127.0.0.1:8791/{slug}-proposed.html`. No commit, push, DA deployment
or live publication was performed. The preview server remains available.

## 2026-12-09 - Replica source-fidelity-gate - deliberately ungated

**Decision:** Skip every comparison that would request the source, as
explicitly instructed. Index, side-effects, sleep-apnea, support-resources
and weight are all ungated at 1440 and 360: zero gate rounds, null metrics.
Local control checks are not a claim of source-observed interaction parity.

**Next:** Review the offline prototypes. Do not retry the source, push,
deploy to DA or publish without explicit authorization. No migrate/deploy/
rollout handoff was started.

## 2026-12-09 - Replica recreate - weight comparison heading contrast fix

**Finding:** The weight comparison heading inherited navy on its dark
background. Both saved census widths specify white. The generator omitted
foreground colors and could not match the census's ellipsis-truncated
heading text to the full captured heading.

**Change:** Match truncated heading records as well as exact text and emit
their saved foreground colors. Keep foreground restoration scoped to
headings; do not change button colors. Regenerated the offline prototypes
without changing captured copy or original extraction inputs.

**Validation:** `STARDUST_STEALTH=0 node --test
stardust/prototypes/offline.test.mjs` passed all three tests, including
the new white-heading regression checks at 1440/360 and all ten local
page/width combinations. `STARDUST_STEALTH=0 node
stardust/.work/replica/check-weight-contrast.mjs` confirmed white text
at 1440, 768 and 360 and saved banner screenshots. Desktop/mobile
crops were visually checked. `npm run lint`, `npx stylelint
stardust/prototypes/replica.css`, generator syntax validation and
`git diff --check` passed; the existing copied deploy-console warning
remains.

**Scope:** No live source request, push, deployment or publication.
All source-fidelity gates remain ungated.

## 2026-12-09 - Replica recreate - duplicate comparison background fixed

**Finding:** The empty comparison column had no image element. The generator
painted the source section background twice: once on the new outer section
and once on its extracted inner wrapper.

**Change:** Keep background ownership on the generated outer section and
omit that same root background from extracted content. Preserve genuine
descendant backgrounds, the empty layout column, copy, and heading contrast.
Regenerated the prototypes and added a duplicate-background regression check.

**Validation:** `STARDUST_STEALTH=0 node --test
stardust/prototypes/offline.test.mjs` passed all three tests and ten local
page/width combinations. `STARDUST_STEALTH=0 node
stardust/.work/replica/check-weight-contrast.mjs` confirmed exactly one
comparison background owner and white heading text at 1440, 768 and 360.
Desktop/mobile banner crops were visually checked. `npm run lint`,
`npx stylelint stardust/prototypes/replica.css`, and `git diff --check`
passed, with the existing copied deploy-console warning unchanged.

**Scope:** Saved inputs and medical text unchanged. No source requests,
push, deployment or publication; source-fidelity gates remain ungated.

## 2026-12-09 - Replica recreate - inline comparison brand highlight restored

The saved comparison heading contains `Zepbound®` in a
`pb-highlight-color-primary` span. The semantic extractor previously
discarded that unrecognized inline styling. Preserve the highlight in the
content model and render an authored `replica-highlight-primary` span using
the existing lime token, `#79de00`. Surrounding heading text remains white;
the banner still has one background owner.

`STARDUST_STEALTH=0 node --test stardust/prototypes/offline.test.mjs` passed
all three tests, including the green word/white heading checks at 1440/360
and all ten local page/width combinations. `STARDUST_STEALTH=0 node
stardust/.work/replica/check-weight-contrast.mjs` passed at 1440, 768 and
360; desktop/mobile crops were visually checked. `npm run lint`,
`npx stylelint stardust/prototypes/replica.css` and `git diff --check`
passed, with the existing copied deploy-console warning unchanged.
No source requests, push, deployment or publication occurred; all
source-fidelity gates remain ungated.

## 2026-12-09 - Replica recreate - full-bleed signup photo banner

**Finding:** The wide primary hero was flattened into padded generic
modules, exposing its screen-reader image description as visible text and
losing display-extra typography and the desktop description column.

**Change:** Re-author this wide photo variant as a dedicated full-bleed
component. Use the saved photograph as an actual image with its captured
alt text, not visible prose. Preserve display-extra semantics and the
saved heading sizes (60px desktop, 36px mobile), keep the description
smaller (20px/18px), and restore its half-width large-screen column and
full-width small-screen behavior. Inner content retains the saved site
cap and gutters. The declared Arial font substitute remains in use;
no proprietary font is loaded.

**Validation:** `STARDUST_STEALTH=0 node --test
stardust/prototypes/offline.test.mjs` passed all three tests and ten local
page/width combinations, including full-bleed bounds, image alternatives
and heading/body sizing. `STARDUST_STEALTH=0 node
stardust/.work/replica/check-weight-contrast.mjs` passed at 1920, 1440,
768 and 360, also checking the half-width description at large sizes and
the previous comparison fixes. Desktop/mobile photo crops were visually
checked. `npm run lint`, `npx stylelint stardust/prototypes/replica.css`,
generator syntax validation and `git diff --check` passed, with the
existing copied deploy-console warning unchanged.

**Scope:** Saved inputs and medical copy remain unchanged. No source
requests, push, deployment or publication; source-fidelity gates remain
ungated.

## 2026-12-09 - Replica recreate - responsive card pictures

**Finding:** Saved `cards-wrapper` pictures switch at 768px between
750px mobile and 1200px desktop sources. The generator discarded picture
sources. It also assigned a two-column inner grid to single-card wrappers,
making their images occupy only part of the existing outer column.

**Change:** Render clean local picture elements with the saved 768px
breakpoint. Keep the saved desktop assets and generate mobile WebP
renditions, up to 750px wide, from those local bytes using the existing
browser tooling. Do not fetch missing variants, upscale smaller assets,
or copy the source's duplicated format declarations. Preserve image
alternatives and aspect ratios. Single-card wrappers now use one column;
their pictures fill the available card width, and the outer grid still
stacks at the mobile breakpoint.

**Validation:** `STARDUST_STEALTH=0 node
stardust/.work/replica/build-offline.mjs` regenerated all five prototypes.
`STARDUST_STEALTH=0 node --test stardust/prototypes/offline.test.mjs`
passed all three tests and ten local page/width checks, including actual
browser source selection. `STARDUST_STEALTH=0 node
stardust/.work/replica/check-weight-contrast.mjs` passed at 1920, 1440,
768, 767 and 360, checking 1200px/750px natural image widths on the
appropriate side of the breakpoint and full-column rendered width.
Desktop/mobile card crops were visually checked. `npm run lint`,
`npx stylelint stardust/prototypes/replica.css`, generator/helper syntax
checks and `git diff --check` passed, with the existing copied
deploy-console warning unchanged.

**Scope:** No new packages, source requests, captured fonts, push,
deployment or publication. Saved extraction inputs and medical text are
unchanged. Source-fidelity gates remain ungated.

## 2026-12-09 - Replica recreate - cross-page styling audit

**Findings:** Sleep Apnea's large story and slim signup photo heroes still
used generic padded modules, exposing image descriptions and losing their
full-bleed treatment. Secondary brand-highlight spans were discarded on
Home, Support Resources and Weight. Support's screen-reader pagination
announcement was visible. The shared safety title lost its measured
heading metadata; fixed CSS also prevented its mobile heading size.

**Changes:** Generalized the typed photo-banner renderer to all saved
primary-hero variants, retaining their alignment, mobile image position,
overlay semantics, image alternatives and responsive typography. Restored
secondary green highlights, inverse-text semantics and visually hidden
announcements. Preserve the actual safety heading and its green title
span; allow saved heading sizes through the shared CSS cascade. Regenerated
all five prototypes without changing source text.

**Validation:**
- `STARDUST_STEALTH=0 node --test stardust/prototypes/offline.test.mjs` -
  passed all three tests and ten page/width cases. Medical and safety copy
  remain verbatim and in order; all 12 saved input hashes are unchanged.
- `STARDUST_STEALTH=0 node stardust/.work/replica/audit-page-styles.mjs` -
  passed all 20 cases: five pages at 1440, 768, 767 and 360. Checked saved
  heading styles at the original breakpoints, green highlights, duplicate
  backgrounds, hidden announcements, full-bleed photo bounds, image-alt
  visibility, responsive card-source selection and overflow. Initial audit
  failures exposed the shared safety-heading cascade issue; the complete
  rerun has no heading-style differences. Evidence:
  `stardust/validation/offline/cross-page-styles.json`.
- `STARDUST_STEALTH=0 node stardust/.work/replica/check-weight-contrast.mjs`
  - passed at 1920, 1440, 768, 767 and 360.
- `npm run lint`, `npx stylelint stardust/prototypes/replica.css`, changed
  helper syntax checks and `git diff --check` - passed. The existing
  `stardust/scripts/deploy/sanitise.js:37` console warning remains.
- Inspected bounded desktop/mobile photo crops, including the remaining
  mobile slices, against the saved Sleep Apnea screenshot. Browser checks
  attempted no outbound requests. The existing local preview returns 200.
- `node stardust/.work/replica/finish-offline.mjs` - persisted the final
  checks and per-page missing-image records in `replica/progress.json`.

**Residuals:** The two newly restored Sleep Apnea photo variants reference
mobile backgrounds absent from the saved assets. Both visibly identify
their desktop-image fallback on mobile. Together with the four known
mobile hero gaps and four side-effects tip images, ten image assets remain
unavailable. The restored photo geometry and overlay strengths are offline
approximations, not new measurements. Updated the inconsistency register;
these are not approved fidelity exemptions.

**Scope:** No source requests, captured fonts, push, DA deployment or
publication. All five pages at 1440/360 remain ungated: zero gate rounds
and null comparison metrics. Local checks do not establish live fidelity
or source-observed interaction parity.

## 2026-12-09 - Replica recreate - equal-height paired column photographs

**Finding:** The paired card photographs on Home, Sleep Apnea and Weight
used their different intrinsic aspect ratios, so their displayed heights
did not match. At 1440px the difference was 61.25px on Home/Weight and
20.09px on Sleep Apnea. The saved homepage specs show both photographs in
528x396 desktop and 328x246 mobile frames, with centered `cover` cropping:
a shared 4:3 ratio rather than the files' natural ratios.

**Change:** Preserve the source photo-card variant as a semantic marker
and apply a 4:3 frame with `object-fit: cover`. Keep the existing 768px
picture-source switch and responsive column stacking. Limit this rule to
that photo-card variant; partner logos and other artwork are unchanged.

**Validation:** `STARDUST_STEALTH=0 node
stardust/.work/replica/check-paired-images.mjs` passed 25 page/width checks
and 15 paired-image comparisons: all five pages at 1920, 1440, 768, 767
and 360, with paired photo columns on Home, Sleep Apnea and Weight. Both
images have matching heights, preserve the saved frame ratio without
stretching, select the appropriate responsive source, align side by side
at 768px and above, and stack below 768px. The measured heights for each
pair are 441/441px at 1440, 189/189px at 768, 515.25/515.25px at 767, and
210/210px at 360. Evidence is saved in
`stardust/validation/offline/paired-column-images.json` and referenced by
`replica/progress.json`.

The three existing tests, ten local interaction cases, twenty shared
style cases and five-width Weight regression checks all passed. Inspected
the updated desktop paired-card crop. Repository lint, prototype
stylelint and changed-helper syntax checks passed; the existing copied
deploy-console warning is unchanged. Original content and all twelve saved
input hashes are unchanged. No source requests, fonts, push, deployment
or publication; source-fidelity gates remain ungated.
