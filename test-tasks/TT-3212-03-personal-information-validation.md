# TT-3212-03 — #3212 §4.3 Personal information validation

| | |
|---|---|
| Ticket | #3212 – Add / edit pond assistant, send login details |
| Section | §4.3 Personal information validation |
| Verifies | US-AU-004 · AC-02 · FR-01-004 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 2 · P1 10 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 12 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3212-03/` |
| Status | pending |

## Goal

Prove that **personal information validation** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3212-PERSON-01 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-02 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-03 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-04 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-05 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-06 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-07 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-08 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-09 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-10 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-11 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-12 | US-AU-004 | AC-02 | FR-01-004 | Direct |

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

- C1: defined by ticket #3212 test data (Test plan Q-19)
- C2: defined by ticket #3212 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3212-PERSON-01 | Negative | P1 | 1. Leave "Họ và tên" (full name) empty and submit. | Submit is blocked; an error shows at the field and no account is created/updated. | `screenshots/01-person-01-leave-ho-va-ten-full.png` |
| 2 | TC-3212-PERSON-02 | Negative | P1 | 1. Enter a full name made only of spaces. | Validation fails; spaces are not accepted as a valid name. | `screenshots/02-person-02-enter-a-full-name-made.png` |
| 3 | TC-3212-PERSON-03 | Edge | P1 | 1. Enter a full name with Vietnamese diacritics, Unicode, multiple spaces or boundary length. | Valid values per the rule are accepted, shown with correct encoding, without breaking the layout. | `screenshots/03-person-03-enter-a-full-name-with.png` |
| 4 | TC-3212-PERSON-04 | Negative | P0 | 1. Leave "Số điện thoại" (phone) empty on the Add form. | Submit is blocked; an error shows at the phone field. | `screenshots/04-person-04-leave-so-dien-thoai-phone.png` |
| 5 | TC-3212-PERSON-05 | Negative | P0 | 1. Leave the phone empty on the Edit form. | Update is blocked; phone remains a required field. | `screenshots/05-person-05-leave-the-phone-empty-on.png` |
| 6 | TC-3212-PERSON-06 | Negative | P1 | 1. Enter a phone in the wrong format, with letters, invalid characters or wrong length. | Validation fails; no credentials are sent and no account is created/updated. | `screenshots/06-person-06-enter-a-phone-in-the.png` |
| 7 | TC-3212-PERSON-07 | Happy | P1 | 1. Enter valid phone number C1. | The field is accepted and can be used as the phone channel. | `screenshots/07-person-07-enter-valid-phone-number-c1.png` |
| 8 | TC-3212-PERSON-08 | Edge | P1 | 1. Enter a phone number with a country code, leading 0 or the format the provider requires. | The system normalises/validates per policy and does not create duplicates because of a different format. | `screenshots/08-person-08-enter-a-phone-number-with.png` |
| 9 | TC-3212-PERSON-09 | Happy | P1 | 1. Enter valid email C2 but choose the phone channel. | The email is saved as a contact if valid, but nothing is delivered by email. | `screenshots/09-person-09-enter-valid-email-c2-but.png` |
| 10 | TC-3212-PERSON-10 | Negative | P1 | 1. Enter an invalid email while the channel is still phone. | The system follows the rule: an invalid email is not saved or an error shows at the field; no email is sent. | `screenshots/10-person-10-enter-an-invalid-email-while.png` |
| 11 | TC-3212-PERSON-11 | Happy | P1 | 1. Leave Email empty when the channel is phone. | The form is still valid if the other required fields are valid. | `screenshots/11-person-11-leave-email-empty-when-the.png` |
| 12 | TC-3212-PERSON-12 | Edge | P1 | 1. Enter a valid email, then clear it on the Edit form without choosing Email for resend. | Saving is allowed if policy permits; the password is not reset and no credentials are sent automatically. | `screenshots/12-person-12-enter-a-valid-email-then.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3212-03/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3212-03.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3212-03/video/TT-3212-03.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3212-PERSON-01 | Submit is blocked; an error shows at the field and no account is created/updated. | P1 – main flow / key acceptance criterion |
| 2 | TC-3212-PERSON-02 | Validation fails; spaces are not accepted as a valid name. | P1 – main flow / key acceptance criterion |
| 3 | TC-3212-PERSON-03 | Valid values per the rule are accepted, shown with correct encoding, without breaking the layout. | P1 – main flow / key acceptance criterion |
| 4 | TC-3212-PERSON-04 | Submit is blocked; an error shows at the phone field. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3212-PERSON-05 | Update is blocked; phone remains a required field. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3212-PERSON-06 | Validation fails; no credentials are sent and no account is created/updated. | P1 – main flow / key acceptance criterion |
| 7 | TC-3212-PERSON-07 | The field is accepted and can be used as the phone channel. | P1 – main flow / key acceptance criterion |
| 8 | TC-3212-PERSON-08 | The system normalises/validates per policy and does not create duplicates because of a different format. | P1 – main flow / key acceptance criterion |
| 9 | TC-3212-PERSON-09 | The email is saved as a contact if valid, but nothing is delivered by email. | P1 – main flow / key acceptance criterion |
| 10 | TC-3212-PERSON-10 | The system follows the rule: an invalid email is not saved or an error shows at the field; no email is sent. | P1 – main flow / key acceptance criterion |
| 11 | TC-3212-PERSON-11 | The form is still valid if the other required fields are valid. | P1 – main flow / key acceptance criterion |
| 12 | TC-3212-PERSON-12 | Saving is allowed if policy permits; the password is not reset and no credentials are sent automatically. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3212-03/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 12 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (12 files in total) |
| `video/TT-3212-03.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-03/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
