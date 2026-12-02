# TT-3198-04 — #3198 §4.4 Validation of incident type, title, severity and description

| | |
|---|---|
| Ticket | #3198 – Fault report from a device, photo attachments |
| Section | §4.4 Validation of incident type, title, severity and description |
| Verifies | US-TK-001 · AC-08 · FR-09-001 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 1 · P1 13 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 14 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3198-04/` |
| Status | pending |

## Goal

Prove that **validation of incident type, title, severity and description** in ticket #3198 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3198-FORM-01 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-02 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-03 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-04 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-05 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-06 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-07 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-08 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-09 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-10 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-11 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-12 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-13 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-FORM-14 | US-TK-001 | AC-08 | FR-09-001 | Direct |

Story and AC text:

- **US-TK-001** — As a farm owner or on-site technician, I want to create a technical ticket, so that issues are tracked to resolution.
- **AC-08** — Ticket creation with attachments and configured email delivery

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- I1: defined by ticket #3198 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3198-FORM-01 | Happy | P1 | 1. Open the incident type dropdown. | The dropdown/select opens; the list comes from configuration/data contract, not a wrongly hard-coded list. | `screenshots/01-form-01-open-the-incident-type-dropdown.png` |
| 2 | TC-3198-FORM-02 | Happy | P1 | 1. Choose I1 "Thiết bị mất kết nối" (device disconnected). | The value is highlighted/shown correctly and ready to be saved to the ticket. | `screenshots/02-form-02-choose-i1-thiet-bi-mat.png` |
| 3 | TC-3198-FORM-03 | Negative | P1 | 1. Do not choose an incident type and tap "Gửi phiếu". | The field shows validation; the button is disabled or submit is blocked; no ticket is created. | `screenshots/03-form-03-do-not-choose-an-incident.png` |
| 4 | TC-3198-FORM-04 | Edge | P1 | 1. The issue category API returns empty/invalid. | The UI shows a suitable configuration error; tickets with an invalid issue key cannot be created. | `attachments/04-form-04-the-issue-category-api-returns.json` |
| 5 | TC-3198-FORM-05 | Happy | P1 | 1. Enter a valid title. | The placeholder disappears, the value shows correctly and is kept in the request. | `screenshots/05-form-05-enter-a-valid-title.png` |
| 6 | TC-3198-FORM-06 | Negative | P1 | 1. Leave the title empty or enter only spaces. | Validation fails after trimming; submit is blocked. | `screenshots/06-form-06-leave-the-title-empty-or.png` |
| 7 | TC-3198-FORM-07 | Edge | P1 | 1. Enter a title at min/max length and over max if there is one. | Values within the limit are accepted; over the limit is blocked/reported per the rule. | `screenshots/07-form-07-enter-a-title-at-min.png` |
| 8 | TC-3198-FORM-08 | Happy | P1 | 1. Choose "Nguy cấp" (critical), "Ưu tiên cao" (high), "Bình thường" (normal), "Thấp" (low) in turn. | Only one severity is active at a time; the current choice is clearly highlighted. | `screenshots/08-form-08-choose-nguy-cap-critical-uu.png` |
| 9 | TC-3198-FORM-09 | Negative | P1 | 1. Submit without choosing a severity. | Validation shows and no ticket is created. | `screenshots/09-form-09-submit-without-choosing-a-severity.png` |
| 10 | TC-3198-FORM-10 | Happy | P1 | 1. Enter a valid description with symptoms and time of detection. | The textarea displays correctly and the data is kept in the request. | `screenshots/10-form-10-enter-a-valid-description-with.png` |
| 11 | TC-3198-FORM-11 | Negative | P1 | 1. Leave the description empty or enter only spaces. | Validation fails after trimming; submit is blocked. | `screenshots/11-form-11-leave-the-description-empty-or.png` |
| 12 | TC-3198-FORM-12 | Edge | P1 | 1. Enter a description at min/max length and over the limit. | The system validates/limits per configuration, without crashing or silently submitting truncated data. | `screenshots/12-form-12-enter-a-description-at-min.png` |
| 13 | TC-3198-FORM-13 | Happy | P1 | 1. Fill in issue type, title, severity and description. | The "Gửi phiếu" button becomes enabled per design. | `screenshots/13-form-13-fill-in-issue-type-title.png` |
| 14 | TC-3198-FORM-14 | Negative | P0 | 1. One or more required fields are missing. | The "Gửi phiếu" button is disabled or submit shows errors at each field; no partial ticket is created. | `screenshots/14-form-14-one-or-more-required-fields.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3198-04/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3198-04.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3198-04/video/TT-3198-04.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3198-FORM-01 | The dropdown/select opens; the list comes from configuration/data contract, not a wrongly hard-coded list. | P1 – main flow / key acceptance criterion |
| 2 | TC-3198-FORM-02 | The value is highlighted/shown correctly and ready to be saved to the ticket. | P1 – main flow / key acceptance criterion |
| 3 | TC-3198-FORM-03 | The field shows validation; the button is disabled or submit is blocked; no ticket is created. | P1 – main flow / key acceptance criterion |
| 4 | TC-3198-FORM-04 | The UI shows a suitable configuration error; tickets with an invalid issue key cannot be created. | P1 – main flow / key acceptance criterion |
| 5 | TC-3198-FORM-05 | The placeholder disappears, the value shows correctly and is kept in the request. | P1 – main flow / key acceptance criterion |
| 6 | TC-3198-FORM-06 | Validation fails after trimming; submit is blocked. | P1 – main flow / key acceptance criterion |
| 7 | TC-3198-FORM-07 | Values within the limit are accepted; over the limit is blocked/reported per the rule. | P1 – main flow / key acceptance criterion |
| 8 | TC-3198-FORM-08 | Only one severity is active at a time; the current choice is clearly highlighted. | P1 – main flow / key acceptance criterion |
| 9 | TC-3198-FORM-09 | Validation shows and no ticket is created. | P1 – main flow / key acceptance criterion |
| 10 | TC-3198-FORM-10 | The textarea displays correctly and the data is kept in the request. | P1 – main flow / key acceptance criterion |
| 11 | TC-3198-FORM-11 | Validation fails after trimming; submit is blocked. | P1 – main flow / key acceptance criterion |
| 12 | TC-3198-FORM-12 | The system validates/limits per configuration, without crashing or silently submitting truncated data. | P1 – main flow / key acceptance criterion |
| 13 | TC-3198-FORM-13 | The "Gửi phiếu" button becomes enabled per design. | P1 – main flow / key acceptance criterion |
| 14 | TC-3198-FORM-14 | The "Gửi phiếu" button is disabled or submit shows errors at each field; no partial ticket is created. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3198-04/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 14 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (14 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3198-04.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3198-04/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
