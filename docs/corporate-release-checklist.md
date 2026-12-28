# Corporate website release gates

- MySecretary content fully removed from the corporate website on 2026-12-28; see product-pause.md. The earlier gate to keep legacy URLs and product legal text accessible no longer applies, the owner having confirmed no accounts were created. Still applies: do not publish preliminary replacement agreements as effective policies.
- Confirm Formspree submission delivery, retention configuration, and handling of historic signup records; do not send live test data without a controlled test.
- Confirm hosting and analytics configuration, browser storage and privacy signal handling.
- Verify responsive layout, keyboard and screen reader navigation, contrast, reduced motion, and form success/failure states in a browser.
- Finalize website policy and cookie disclosures based on actual practices and legal review.
- Keep MySecretary backend remediation separate; retain existing recovery access and do not deploy untested recovery changes as part of the corporate release.
- Verify production branch protection and deployment configuration, and obtain owner release authorization before merging.

## Latest validation

- Odin's Eye artwork present, 251344 bytes; homepage image and Founder anchor verified.
- All 12 HTML pages passed static relative-link, anchor, duplicate-ID and JSON-LD parsing checks.
- Browser rendering and Formspree delivery are not verified. Local clone attempt could not resolve github.com in the execution environment.
- Draft PR is for review only. Before any merge, retain the currently applicable MySecretary legal text at its existing URL and exclude untested recovery changes; finalize website privacy disclosures and confirm deployment configuration.

## Release scope correction

- Restored original production password recovery file byte-for-byte; recovery hardening remains available in earlier development history and must be tested separately.
- Restored previously published MySecretary policy and terms text at existing anchors, with contextual notice. Draft replacements remain non-effective.
- Corporate privacy documents still require final verification; no merge authorized.

## Owner-assisted verification — 2026-12-07

- GitHub Pages: main branch, root directory, custom domain rnv-tech.com, DNS check successful, HTTPS enforcement enabled (owner screenshots).
- Formspree contact: enabled, archive enabled, Formshield enabled, CAPTCHA disabled, HTTP API disabled; workflow sends to support mailbox; email validation required (owner screenshots).
- Separate launch-list endpoint disabled; archive remains enabled. Prior production JavaScript used contact endpoint for signup, so signup cessation requires publishing revised site.
- Support mailbox received a project inquiry from the live site at 09:05 UTC; baseline delivery confirmed. Redesigned forms still need testing.
- Outstanding: actual retention and deletion procedures, analytics/runtime storage, desktop/mobile testing, legal review and explicit merge approval.

## Visual preview and analytics

- Owner-provided local Chrome screenshots show homepage and Odin's Eye teaser rendering at desktop and emulated iPhone 16 Pro Max (440 × 956). No visible clipping or overflow in those views; other pages and interactions not yet verified.
- Console screenshot shows Cloudflare analytics CORS failure from file:// null origin, and associated failed POST. Separate issue indicator not inspected.
- Corporate pages and legacy help page now use an HTTPS production-host allowlist loader. Local file and localhost previews do not initialize it. Production analytics delivery requires post-release verification. Original reset page remains unchanged.
- Remaining: browser interaction checks, redesigned contact form testing, retention implementation and final legal review, explicit release authorization.

## Consolidated release decision — 2026-12-07

Status: HOLD. PR #30 open=true, draft=true, merged=false. Recovery page blob matches production=true. Merge compatibility and branch protection not established.

Completed evidence: homepage and teaser screenshots at two viewport sizes; existing production form delivery; hosting and HTTPS configuration; isolated mocked form tests as recorded in contact-form-tests.md; privacy-signal source guards. These are not full-site or live provider acceptance tests.

Pre-release gates:
1. Owner-assisted local HTTPS or localhost preview of current branch; verify both forms using synthetic content and an owner-controlled email, confirm receipt in support inbox. Verify no-JS fallback, keyboard navigation, mobile menu, reduced motion and browser console. Do not send live submissions without authorization.
2. Resolve Formspree historical deletion, archive and backup uncertainty; confirm mailbox retention workflow. See website-retention-procedure.md. Do not promise guaranteed deletion deadlines.
3. Finalize public website privacy, cookie and legal-center wording following legal review; preserve existing product legal terms and reset access. Do not expose preliminary drafts as effective policies.
4. Verify full diff, branch protection, merge compatibility, deployment and rollback readiness. Obtain explicit owner release authorization before marking PR ready or merging.

Post-release only: confirm HTTPS live pages, form delivery, analytics behavior with privacy signals, and smoke tests; if serious regressions arise, prepare rollback to prior production revision for owner approval. No production changes authorized by this checklist.

## Accessibility source remediation and live form evidence — 2026-12-07

- Both redesigned forms delivered owner-submitted test notifications to the support mailbox (see contact-form-tests.md). No further routine live submissions needed until deployment smoke test.
- Added keyboard skip links and focusable main landmarks on ten shared-navigation pages, main landmark on legacy Help, menu expanded state and dynamic label, Escape-to-close with focus return, and explicit focus-visible CSS. Help privacy link now points to preserved published policy instead of draft. Reset remains excluded.
- Source remediation only; keyboard, screen reader, visual contrast and post-change layout verification remain outstanding. Final release authorization remains required; legal and provider retention questions remain open.

## Isolated accessibility runtime validation

Reconstructed index.html, contact.html, founder.html, help.html, js/main.js and css/corporate.css from owner ZIP and subsequent changes; all six Git blob hashes matched current branch. Chromium URL navigation remained blocked by administrator. Loaded full page markup with local styles and main.js inlined, analytics omitted and external requests blocked. At widths 440 and 1440 (reduced motion enabled), all four pages had one main landmark, no document horizontal overflow and no uncaught JS errors (8 runs). Home, Contact and Founder: initial Tab focused skip link, Enter focused main; at 440px mobile menu opened, expanded state updated, Escape closed it, focus returned and menu hidden. Actual images/fonts, analytics, navigation between documents, assistive technology and contrast not certified. Official Formspree account limits documentation updated Nov 9 2026 explicitly confirms older records are not deleted: https://help.formspree.io/articles/account-management/account-limits . Historical deletion and backup retention remain unresolved. Both live owner-assisted form deliveries already verified. Production release remains HOLD pending final policy review and explicit release approval.

## Interim release authorization — December 9, 2026
Owner authorized publishing supported legal content now and completing remaining review later. Interim policies avoid unsupported deletion guarantees, arbitration, class waivers and fixed liability caps. Existing product terms and reset retained. Pending: provider deletion confirmation, archive settings, mailbox retention, counsel review, full accessibility and production smoke tests. Rollback baseline: 2757b87c59e0c8bdf85eaf37c9363b4f30c55726. No provider setting change or deletion authorized by this release.
