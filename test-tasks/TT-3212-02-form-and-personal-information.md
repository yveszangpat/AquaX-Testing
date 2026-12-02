# TT-3212-02 — #3212 §4.2 Form and personal information

| | |
|---|---|
| Ticket | #3212 – Add / edit pond assistant, send login details |
| Section | §4.2 Form and personal information |
| Verifies | US-AU-004 · AC-02 · FR-01-004 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 2 · P1 5 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 7 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3212-02/` |
| Status | pending |

## Goal

Prove that **form and personal information** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3212-FORM-01 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-FORM-02 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-FORM-03 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-FORM-04 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-FORM-05 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-FORM-06 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-FORM-07 | US-AU-004 | AC-02 | FR-01-004 | Direct |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- S1: defined by ticket #3212 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3212-FORM-01 | Happy | P1 | 1. Open the Add form. | No pond selected by default; the form shows the fixed role, the default channel per design and the "Tạo hỗ trợ viên" (create assistant) button. | `screenshots/01-form-01-open-the-add-form.png` |
| 2 | TC-3212-FORM-02 | Happy | P1 | 1. Open the Edit form of S1. | Name, phone, email, notes, assignments and the resend-login section are preloaded correctly. | `screenshots/02-form-02-open-the-edit-form-of.png` |
| 3 | TC-3212-FORM-03 | Negative | P0 | 1. Look for the current password on the Edit form, in the DOM, responses or UI logs. | The current password is not shown in plaintext anywhere. | `screenshots/03-form-03-look-for-the-current-password.png` |
| 4 | TC-3212-FORM-04 | Happy | P1 | 1. Enter a valid note, and leave the note empty. | Both are valid; the note is saved when given and does not block submit when empty. | `screenshots/04-form-04-enter-a-valid-note-and.png` |
| 5 | TC-3212-FORM-05 | Edge | P1 | 1. Enter leading/trailing spaces, Unicode characters and long strings in the personal fields. | The system trims/validates per the rule. Layout is not broken and no out-of-policy value is saved. | `screenshots/05-form-05-enter-leading-trailing-spaces-unicode.png` |
| 6 | TC-3212-FORM-06 | Edge | P1 | 1. Leave the form after unsaved changes. | A discard confirmation per the design system appears; "Hủy" keeps the form, "Bỏ thay đổi" leaves without saving. | `screenshots/06-form-06-leave-the-form-after-unsaved.png` |
| 7 | TC-3212-FORM-07 | Negative | P0 | 1. Mock preload data with missing/null fields or a failing preload API. | The form shows loading/error, does not take another member's data, and allows retry if supported. | `attachments/07-form-07-mock-preload-data-with-missing.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3212-02/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3212-02.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3212-02/video/TT-3212-02.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3212-FORM-01 | No pond selected by default; the form shows the fixed role, the default channel per design and the "Tạo hỗ trợ viên" (create assistant) button. | P1 – main flow / key acceptance criterion |
| 2 | TC-3212-FORM-02 | Name, phone, email, notes, assignments and the resend-login section are preloaded correctly. | P1 – main flow / key acceptance criterion |
| 3 | TC-3212-FORM-03 | The current password is not shown in plaintext anywhere. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3212-FORM-04 | Both are valid; the note is saved when given and does not block submit when empty. | P1 – main flow / key acceptance criterion |
| 5 | TC-3212-FORM-05 | The system trims/validates per the rule. Layout is not broken and no out-of-policy value is saved. | P1 – main flow / key acceptance criterion |
| 6 | TC-3212-FORM-06 | A discard confirmation per the design system appears; "Hủy" keeps the form, "Bỏ thay đổi" leaves without saving. | P1 – main flow / key acceptance criterion |
| 7 | TC-3212-FORM-07 | The form shows loading/error, does not take another member's data, and allows retry if supported. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3212-02/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 7 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (7 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3212-02.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-02/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
