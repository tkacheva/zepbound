# Replica inconsistency register

Only the following user-required differences are permitted. They do not waive gate thresholds or justify reporting unmeasured fidelity.

## R-01 - Substitute captured proprietary fonts

- **Evidence:** `stardust/current/_brand-extraction.json` records Ringside and Ringside Extra Wide with five captured WOFF2 faces flagged private. The user expressly forbids committing or serving those files.
- **Finding:** Captured font reuse permission is not established; source font redistribution is excluded from this demo.
- **Minimal change:** Use Arial as the rendered substitute for both source families, with a generic sans-serif fallback. Declare the mappings in `stardust/replica/font-subst.txt`. Do not copy, embed, serve, or load the captured font binaries in any replica deliverable.
- **Status:** applied
- **Where:** All page types, shared chrome, and all breakpoints.

## R-02 - Visible demo notice

- **Evidence:** The user requires the exact visible label "Demo replica, not the official Zepbound site" on every demo page.
- **Finding:** The source has no such demo-identification label.
- **Minimal change:** Add that visible notice to each page without removing, shortening, rewording, or reordering source prescribing, safety, ISI, or other content. Record its measured geometry when evaluating gate residuals.
- **Status:** applied
- **Where:** Every page and both breakpoints.

## R-03 - Demo signup without information submission

- **Evidence:** `stardust/current/_dynamics.json` finding `f-form-crmsignupform-no-action-js-wired-17-fields` identifies the signup form, including prescription and insurance questions. The owner explicitly approved "UI-only form with submission disabled."
- **Finding:** A demo must not send personal or health information to the source site's signup or an unapproved backend.
- **Minimal change:** Preserve the captured visible form UI and verbatim text, prevent submission, never store or transmit entered information, and visibly explain the demo-only behavior.
- **Status:** applied
- **Where:** Signup form on sleep-apnea, support-resources, and weight; both breakpoints.

## R-04 - Inferred mobile header and footer, not a measured chrome inventory

- **Evidence:** `stardust/current/_computed-styles.json` contains saved 360px computed-style evidence; `stardust/replica/spec/index-360.json` contains the saved mobile page spec. The dedicated 360px header/footer inventory was blocked by Cloudflare. Saved homepage shadow-root evidence supplies navigation and footer copy.
- **Finding:** No complete measured 360px chrome inventory is available. The owner explicitly authorized offline inference rather than more source requests.
- **Minimal change:** Reconstruct the mobile header/footer from those saved measurements and captured content, label their geometry as inferred, and do not claim live-measured mobile chrome parity. Do not fetch the source to fill gaps.
- **Status:** applied
- **Where:** Shared mobile header and footer on all five pages at 360px. All live-dependent fidelity checks remain ungated.

## Ungated offline residuals - not accepted fidelity differences

These are limitations, not additional approved exceptions or passing gate results.

- Saved mobile hero artwork is unavailable for index, side-effects, sleep-apnea, and support-resources. Their 360px prototypes visibly identify the desktop-reference fallback.
- The saved mobile backgrounds for Sleep Apnea's story and signup photo banners are also unavailable. They use the saved desktop images, retain image alternatives, and display explicit mobile fallback notices. These two gaps bring the total unavailable image assets to ten, including the four tip images below.
- Four side-effects tip images are unavailable. Explicit text-labelled placeholders retain their alternatives; the missing source URLs are recorded in `offline-model.json` and `progress.json`.
- Sleep Apnea's restored photo-banner variant geometry and overlay strengths are offline approximations from saved markup and imagery, not new live measurements.
- Small source UI icons use approximate glyphs. Full source box inventories are unavailable for the four non-home pages; their layouts use saved census values and screenshots.
- Quiz dialogs open, but progression is disabled with an explanation because the captured material does not establish its behavior. Signup submission remains disabled under R-03. External integrations remain unactivated.
- Local rendering and control tests are not source-observed interaction parity. All five pages at 1440 and 360 remain ungated, with zero gate rounds and null comparison metrics.
