# TT-3212-04 — #3212 §4.4 Choosing the channel to send login details

| | |
|---|---|
| Ticket | #3212 – Add / edit pond assistant, send login details |
| Section | §4.4 Choosing the channel to send login details |
| Verifies | US-AU-004 · AC-02 · FR-01-004, FR-12-003 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 1 · P1 9 · P2 0) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3212-04/` |
| Status | pending |

## Goal

Prove that **choosing the channel to send login details** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3212-CHANNEL-01 | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | Partial |
| TC-3212-CHANNEL-02 | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | Partial |
| TC-3212-CHANNEL-03 | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | Partial |
| TC-3212-CHANNEL-04 | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | Partial |
| TC-3212-CHANNEL-05 | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | Partial |
| TC-3212-CHANNEL-06 | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | Partial |
| TC-3212-CHANNEL-07 | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | Partial |
| TC-3212-CHANNEL-08 | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | Partial |
| TC-3212-CHANNEL-09 | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | Partial |
| TC-3212-CHANNEL-10 | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | Partial |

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
- C4: defined by ticket #3212 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3212-CHANNEL-01 | Happy | P1 | 1. Open the Add form with valid phone number C1. | The phone channel is selected by default per design. | `screenshots/01-channel-01-open-the-add-form-with.png` |
| 2 | TC-3212-CHANNEL-02 | Happy | P1 | 1. Check the two channels, phone and Email. | Both options display correctly; only one channel is active at a time. | `screenshots/02-channel-02-check-the-two-channels-phone.png` |
| 3 | TC-3212-CHANNEL-03 | Happy | P1 | 1. Choose phone and leave Email empty. | Email is not required; phone is still required and the delivery target is C1's Zalo. | `screenshots/03-channel-03-choose-phone-and-leave-email.png` |
| 4 | TC-3212-CHANNEL-04 | Happy | P1 | 1. Choose Email and enter C2. | Email becomes required, is validated, and the delivery target is C2. | `screenshots/04-channel-04-choose-email-and-enter-c2.png` |
| 5 | TC-3212-CHANNEL-05 | Negative | P1 | 1. Choose Email but leave the email empty. | Submit is blocked; an error shows at Email with a suitable message, e.g. "Email không hợp lệ" (invalid email). | `screenshots/05-channel-05-choose-email-but-leave-the.png` |
| 6 | TC-3212-CHANNEL-06 | Negative | P1 | 1. Choose Email and enter C4 in the wrong format. | Submit is blocked; no account is created and the delivery provider is not called. | `screenshots/06-channel-06-choose-email-and-enter-c4.png` |
| 7 | TC-3212-CHANNEL-07 | Edge | P1 | 1. Switch the channel from Email to phone while the email is empty/invalid. | Email is no longer required for this submit; the phone must be valid. | `screenshots/07-channel-07-switch-the-channel-from-email.png` |
| 8 | TC-3212-CHANNEL-08 | Edge | P1 | 1. Switch the channel from phone to Email while the email is empty/invalid. | Email validation appears immediately or on submit per design; submit is blocked until valid. | `screenshots/08-channel-08-switch-the-channel-from-phone.png` |
| 9 | TC-3212-CHANNEL-09 | Edge | P1 | 1. Switch back and forth between the two channels several times before submitting. | Only the last channel is sent; no two delivery requests and no stale validation state. | `screenshots/09-channel-09-switch-back-and-forth-between.png` |
| 10 | TC-3212-CHANNEL-10 | Negative | P0 | 1. Modify the request to send both phone and email channels as active. | Backend/client enforce a single channel; credentials are not sent to both unless the user chose so. | `attachments/10-channel-10-modify-the-request-to-send.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3212-04/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3212-04.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3212-04/video/TT-3212-04.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3212-CHANNEL-01 | The phone channel is selected by default per design. | P1 – main flow / key acceptance criterion |
| 2 | TC-3212-CHANNEL-02 | Both options display correctly; only one channel is active at a time. | P1 – main flow / key acceptance criterion |
| 3 | TC-3212-CHANNEL-03 | Email is not required; phone is still required and the delivery target is C1's Zalo. | P1 – main flow / key acceptance criterion |
| 4 | TC-3212-CHANNEL-04 | Email becomes required, is validated, and the delivery target is C2. | P1 – main flow / key acceptance criterion |
| 5 | TC-3212-CHANNEL-05 | Submit is blocked; an error shows at Email with a suitable message, e.g. "Email không hợp lệ" (invalid email). | P1 – main flow / key acceptance criterion |
| 6 | TC-3212-CHANNEL-06 | Submit is blocked; no account is created and the delivery provider is not called. | P1 – main flow / key acceptance criterion |
| 7 | TC-3212-CHANNEL-07 | Email is no longer required for this submit; the phone must be valid. | P1 – main flow / key acceptance criterion |
| 8 | TC-3212-CHANNEL-08 | Email validation appears immediately or on submit per design; submit is blocked until valid. | P1 – main flow / key acceptance criterion |
| 9 | TC-3212-CHANNEL-09 | Only the last channel is sent; no two delivery requests and no stale validation state. | P1 – main flow / key acceptance criterion |
| 10 | TC-3212-CHANNEL-10 | Backend/client enforce a single channel; credentials are not sent to both unless the user chose so. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3212-04/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3212-04.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-04/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
