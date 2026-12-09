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
