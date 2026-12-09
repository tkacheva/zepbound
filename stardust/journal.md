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
