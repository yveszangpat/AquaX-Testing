# TT-3214-06 — #3214 §4.6 Responsive and localization

| | |
|---|---|
| Ticket | #3214 – Rename roles Manager → "Hỗ trợ viên" (pond assistant), Technician → "Kỹ thuật tại hồ" (on-site technician) |
| Section | §4.6 Responsive and localization |
| Verifies | US-AU-004 · AC-02, AC-11 · NFR-12 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | Web – Playwright; iOS app – Maestro on iOS Simulator |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/users** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_WEB_URL` |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 5 · P2 2) |
| Depends on | TT-SMOKE |
| Cases | 8 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3214-06/` |
| Status | pending |

## Goal

Prove that **responsive and localization** in ticket #3214 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3214-RWD-01 | US-AU-004 | AC-02, AC-11 | NFR-12 | Partial |
| TC-3214-RWD-02 | US-AU-004 | AC-02, AC-11 | NFR-12 | Partial |
| TC-3214-RWD-03 | US-AU-004 | AC-02, AC-11 | NFR-12 | Partial |
| TC-3214-RWD-04 | US-AU-004 | AC-02, AC-11 | NFR-12 | Partial |
| TC-3214-RWD-05 | US-AU-004 | AC-02, AC-11 | NFR-12 | Partial |
| TC-3214-RWD-06 | US-AU-004 | AC-02, AC-11 | NFR-12 | Partial |
| TC-3214-RWD-07 | US-AU-004 | AC-02, AC-11 | NFR-12 | Partial |
| TC-3214-RWD-08 | US-AU-004 | AC-02, AC-11 | NFR-12 | Partial |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows
- **AC-11** — Mobile notifications, quick field entry, device control and offline cache/sync

## Test environment

| | |
|---|---|
| Web | `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080 |
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar is visible; iOS: `xcrun simctl io booted recordVideo` |

## Test data

- H1: defined by ticket #3214 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3214-RWD-01 | Happy | P1 | 1. Check the standard desktop viewport of the Admin website. | Both labels show in full without breaking the layout or hiding actions. | `screenshots/01-rwd-01-check-the-standard-desktop-viewport.png` |
| 2 | TC-3214-RWD-02 | Happy | P1 | 1. Check a supported tablet viewport. | Tables, cards, dropdowns and badges display correctly; text wrap/ellipsis follows the design. | `screenshots/02-rwd-02-check-a-supported-tablet-viewport.png` |
| 3 | TC-3214-RWD-03 | Edge | P1 | 1. Check narrow components with the label "Kỹ thuật tại hồ". | Text does not overlap, does not hide icons/actions and does not break alignment. | `screenshots/03-rwd-03-check-narrow-components-with-the.png` |
| 4 | TC-3214-RWD-04 | Edge | P2 | 1. Check tooltips, popovers, modals and confirmations with long labels. | Containers resize or wrap correctly without truncating the meaning. | `screenshots/04-rwd-04-check-tooltips-popovers-modals-and.png` |
| 5 | TC-3214-RWD-05 | Happy | P1 | 1. Switch the language to Vietnamese and open every H1 screen. | The Vietnamese translation resource contains both new labels. | `screenshots/05-rwd-05-switch-the-language-to-vietnamese.png` |
| 6 | TC-3214-RWD-06 | Edge | P1 | 1. Switch to another language the website supports and open the updated screens. | No unexpected fallback to "Quản lý"/"KTV"/"Kỹ thuật viên" or out-of-context Vietnamese; behaviour follows the localisation policy. | `screenshots/06-rwd-06-switch-to-another-language-the.png` |
| 7 | TC-3214-RWD-07 | Negative | P0 | 1. Temporarily remove the new translation key in the test environment or mock a missing key. | Build/tests detect the error or the UI uses the defined fallback consistently; it does not silently revert to the old label. | `screenshots/07-rwd-07-temporarily-remove-the-new-translation.png` |
| 8 | TC-3214-RWD-08 | Happy | P2 | 1. Check font, encoding, copy/paste and export of Vietnamese text. | Vietnamese diacritics display and export correctly, with no encoding errors or odd characters. | `screenshots/08-rwd-08-check-font-encoding-copy-paste.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3214-06/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3214-06.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3214-06/video/TT-3214-06.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
4. For each row in **Cases**, in order: log in / switch to the account the case names, perform the numbered steps, then save the evidence file named in the row at the moment the expected result is (or is not) visible.
   - Screenshots show the whole screen (web: URL bar visible).
   - API steps: save request and response (status + body, token masked) as the `.json` in `attachments/`.
   - A step that cannot run (missing data, open BA question, blocking bug) → mark the case **BLOCKED** with the reason; continue with the next case.
5. Stop the recording after the last case; the video ends on the summary of results.
6. Write `test-report.md` from the template in `test-reports/README.md`: one row per case, embedded screenshots, video link, bug table.
7. For each FAIL: log the bug in the team Bugs List and write its ID in the report row; update the case result in the RTM (test plan §17) via the report. **Never change application code or data to make a case pass.**

## Expected results

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3214-RWD-01 | Both labels show in full without breaking the layout or hiding actions. | P1 – main flow / key acceptance criterion |
| 2 | TC-3214-RWD-02 | Tables, cards, dropdowns and badges display correctly; text wrap/ellipsis follows the design. | P1 – main flow / key acceptance criterion |
| 3 | TC-3214-RWD-03 | Text does not overlap, does not hide icons/actions and does not break alignment. | P1 – main flow / key acceptance criterion |
| 4 | TC-3214-RWD-04 | Containers resize or wrap correctly without truncating the meaning. | P2 – UI, recovery or minor behaviour |
| 5 | TC-3214-RWD-05 | The Vietnamese translation resource contains both new labels. | P1 – main flow / key acceptance criterion |
| 6 | TC-3214-RWD-06 | No unexpected fallback to "Quản lý"/"KTV"/"Kỹ thuật viên" or out-of-context Vietnamese; behaviour follows the localisation policy. | P1 – main flow / key acceptance criterion |
| 7 | TC-3214-RWD-07 | Build/tests detect the error or the UI uses the defined fallback consistently; it does not silently revert to the old label. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3214-RWD-08 | Vietnamese diacritics display and export correctly, with no encoding errors or odd characters. | P2 – UI, recovery or minor behaviour |

## Test artifacts

Folder `test-reports/TT-3214-06/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 8 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (8 files in total) |
| `video/TT-3214-06.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3214-06/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
