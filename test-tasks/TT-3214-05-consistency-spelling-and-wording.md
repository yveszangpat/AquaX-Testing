# TT-3214-05 — #3214 §4.5 Consistency, spelling and wording

| | |
|---|---|
| Ticket | #3214 – Rename roles Manager → "Hỗ trợ viên" (pond assistant), Technician → "Kỹ thuật tại hồ" (on-site technician) |
| Section | §4.5 Consistency, spelling and wording |
| Verifies | US-AU-004 · AC-02 · FR-01-004 |
| Trace fit | Direct |
| Surface | Web – Playwright; iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/users**, **https://dev-admin-portal.aquax.vn/farms**, **https://dev-admin-portal.aquax.vn/ponds**, **https://dev-admin-portal.aquax.vn/iot-devices**, **https://dev-admin-portal.aquax.vn/reports**, **https://dev-admin-portal.aquax.vn/tickets**, **https://dev-admin-portal.aquax.vn/knowledge**, **https://dev-admin-portal.aquax.vn/activity-logs**, **https://dev-admin-portal.aquax.vn/alerts**, **https://dev-admin-portal.aquax.vn/notifications**, **https://dev-admin-portal.aquax.vn/settings**, **https://dev-admin-portal.aquax.vn/users/create** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · on UAT: the value of `$AQX_WEB_URL` |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 4 · P1 6 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3214-05/` |
| Status | pending |

## Goal

Prove that **consistency, spelling and wording** in ticket #3214 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3214-CONS-01 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-CONS-02 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-CONS-03 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-CONS-04 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-CONS-05 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-CONS-06 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-CONS-07 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-CONS-08 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-CONS-09 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-CONS-10 | US-AU-004 | AC-02 | FR-01-004 | Direct |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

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
| 1 | TC-3214-CONS-01 | Happy | P0 | 1. Compare the Manager label across navigation, list, detail, filter, form and notification. | The internal role Manager always shows the same label "Hỗ trợ viên". | `screenshots/01-cons-01-compare-the-manager-label-across.png` |
| 2 | TC-3214-CONS-02 | Happy | P0 | 1. Compare the Technician label across navigation, list, detail, filter, form and notification. | The internal role Technician always shows the same label "Kỹ thuật tại hồ". | `screenshots/02-cons-02-compare-the-technician-label-across.png` |
| 3 | TC-3214-CONS-03 | Negative | P0 | 1. Scan the whole Admin website after the release using the H1 inventory or a source/UI snapshot search. | No current screen uses both "Hỗ trợ viên" and "Quản lý" for Manager. | `screenshots/03-cons-03-scan-the-whole-admin-website.png` |
| 4 | TC-3214-CONS-04 | Negative | P0 | 1. Scan the whole Admin website after the release using the H1 inventory. | No current screen uses "Kỹ thuật tại hồ", "KTV" and "Kỹ thuật viên" together for Technician. | `screenshots/04-cons-04-scan-the-whole-admin-website.png` |
| 5 | TC-3214-CONS-05 | Happy | P1 | 1. Check the phrases "Thêm Hỗ trợ viên", "Danh sách Hỗ trợ viên", "Người phụ trách: Hỗ trợ viên". | Phrases are grammatical, with correct spacing and capitalisation. | `screenshots/05-cons-05-check-the-phrases-them-ho.png` |
| 6 | TC-3214-CONS-06 | Happy | P1 | 1. Check sentences with the label "Kỹ thuật tại hồ" in assignment, ticket and report. | Sentences are grammatical and the phrase is not split incorrectly. | `screenshots/06-cons-06-check-sentences-with-the-label.png` |
| 7 | TC-3214-CONS-07 | Negative | P1 | 1. Check Active/Inactive, Online/Offline and Assignment statuses on the same screen. | Statuses are not mistakenly replaced by a role label or by "Hỗ trợ viên"/"Kỹ thuật tại hồ". | `screenshots/07-cons-07-check-active-inactive-online-offline.png` |
| 8 | TC-3214-CONS-08 | Happy | P1 | 1. Check casing, Vietnamese diacritics and whitespace of both labels across all outputs. | Only "Hỗ trợ viên" and "Kỹ thuật tại hồ" are used; no wrong diacritics, lower case or extra spaces. | `screenshots/08-cons-08-check-casing-vietnamese-diacritics-and.png` |
| 9 | TC-3214-CONS-09 | Edge | P1 | 1. Check the label for empty/null data and across many consecutive rows. | No label carried over from the previous row; no undefined/null or wrong-role fallback. | `screenshots/09-cons-09-check-the-label-for-empty.png` |
| 10 | TC-3214-CONS-10 | Happy | P1 | 1. Run visual/content snapshots for the H1 modules. | The new labels are consistent across static text, dynamic text, config labels, i18n and sample data. | `screenshots/10-cons-10-run-visual-content-snapshots-for.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3214-05/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3214-05.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3214-05/video/TT-3214-05.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3214-CONS-01 | The internal role Manager always shows the same label "Hỗ trợ viên". | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3214-CONS-02 | The internal role Technician always shows the same label "Kỹ thuật tại hồ". | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3214-CONS-03 | No current screen uses both "Hỗ trợ viên" and "Quản lý" for Manager. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3214-CONS-04 | No current screen uses "Kỹ thuật tại hồ", "KTV" and "Kỹ thuật viên" together for Technician. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3214-CONS-05 | Phrases are grammatical, with correct spacing and capitalisation. | P1 – main flow / key acceptance criterion |
| 6 | TC-3214-CONS-06 | Sentences are grammatical and the phrase is not split incorrectly. | P1 – main flow / key acceptance criterion |
| 7 | TC-3214-CONS-07 | Statuses are not mistakenly replaced by a role label or by "Hỗ trợ viên"/"Kỹ thuật tại hồ". | P1 – main flow / key acceptance criterion |
| 8 | TC-3214-CONS-08 | Only "Hỗ trợ viên" and "Kỹ thuật tại hồ" are used; no wrong diacritics, lower case or extra spaces. | P1 – main flow / key acceptance criterion |
| 9 | TC-3214-CONS-09 | No label carried over from the previous row; no undefined/null or wrong-role fallback. | P1 – main flow / key acceptance criterion |
| 10 | TC-3214-CONS-10 | The new labels are consistent across static text, dynamic text, config labels, i18n and sample data. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3214-05/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `video/TT-3214-05.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3214-05/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
