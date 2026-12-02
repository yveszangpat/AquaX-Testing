# TT-3212-07 — #3212 §4.7 Delivery content and deep link

| | |
|---|---|
| Ticket | #3212 – Add / edit pond assistant, send login details |
| Section | §4.7 Delivery content and deep link |
| Verifies | US-AU-003, US-AU-004 · AC-02 · FR-12-003 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 7 · P2 2) |
| Depends on | TT-SMOKE |
| Cases | 10 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3212-07/` |
| Status | pending |

## Goal

Prove that **delivery content and deep link** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3212-DELIVERY-01 | US-AU-004, US-AU-003 | AC-02 | FR-12-003 | Partial |
| TC-3212-DELIVERY-02 | US-AU-004, US-AU-003 | AC-02 | FR-12-003 | Partial |
| TC-3212-DELIVERY-03 | US-AU-004, US-AU-003 | AC-02 | FR-12-003 | Partial |
| TC-3212-DELIVERY-04 | US-AU-004, US-AU-003 | AC-02 | FR-12-003 | Partial |
| TC-3212-DELIVERY-05 | US-AU-004, US-AU-003 | AC-02 | FR-12-003 | Partial |
| TC-3212-DELIVERY-06 | US-AU-004, US-AU-003 | AC-02 | FR-12-003 | Partial |
| TC-3212-DELIVERY-07 | US-AU-004, US-AU-003 | AC-02 | FR-12-003 | Partial |
| TC-3212-DELIVERY-08 | US-AU-004, US-AU-003 | AC-02 | FR-12-003 | Partial |
| TC-3212-DELIVERY-09 | US-AU-004, US-AU-003 | AC-02 | FR-12-003 | Partial |
| TC-3212-DELIVERY-10 | US-AU-004, US-AU-003 | AC-02 | FR-12-003 | Partial |

Story and AC text:

- **US-AU-003** — As a user, I want password recovery, so that I can regain access without admin intervention.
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

- C3: defined by ticket #3212 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3212-DELIVERY-01 | Happy | P1 | 1. Open the message delivered via Zalo. | It has the correct phone identifier, temporary password, "Đăng nhập ngay" link and password-change instructions. | `screenshots/01-delivery-01-open-the-message-delivered-via.png` |
| 2 | TC-3212-DELIVERY-02 | Happy | P1 | 1. Open the message delivered by email. | It has the correct email/identifier, temporary password, "Đăng nhập ngay" link and password-change instructions. | `screenshots/02-delivery-02-open-the-message-delivered-by.png` |
| 3 | TC-3212-DELIVERY-03 | Happy | P1 | 1. Tap "Đăng nhập ngay" on an Android device with AquaX installed. | The deep link opens AquaX at the login flow. | `screenshots/03-delivery-03-tap-dang-nhap-ngay-on.png` |
| 4 | TC-3212-DELIVERY-04 | Happy | P1 | 1. Tap "Đăng nhập ngay" on iOS with AquaX installed. | The deep link opens AquaX at the login flow. | `screenshots/04-delivery-04-tap-dang-nhap-ngay-on.png` |
| 5 | TC-3212-DELIVERY-05 | Happy | P1 | 1. Tap "Đăng nhập ngay" on Android without AquaX installed. | Redirects to the correct app on Google Play. | `screenshots/05-delivery-05-tap-dang-nhap-ngay-on.png` |
| 6 | TC-3212-DELIVERY-06 | Happy | P1 | 1. Tap "Đăng nhập ngay" on iOS without AquaX installed. | Redirects to the correct app on the App Store. | `screenshots/06-delivery-06-tap-dang-nhap-ngay-on.png` |
| 7 | TC-3212-DELIVERY-07 | Edge | P2 | 1. The deep link cannot open or the platform is unknown. | Redirects to a valid fallback landing/download link, not a blank page or broken URL. | `screenshots/07-delivery-07-the-deep-link-cannot-open.png` |
| 8 | TC-3212-DELIVERY-08 | Negative | P1 | 1. The Zalo provider cannot find number C3, or the provider fails. | Delivery failure is shown per the response, with no fake success; account status is clearly distinguished. | `screenshots/08-delivery-08-the-zalo-provider-cannot-find.png` |
| 9 | TC-3212-DELIVERY-09 | Edge | P2 | 1. The email provider times out after the account was created. | The account is not created again; delivery is recorded as pending/failed per policy and resend is allowed. | `screenshots/09-delivery-09-the-email-provider-times-out.png` |
| 10 | TC-3212-DELIVERY-10 | Negative | P0 | 1. Check for channel mismatch, e.g. Email chosen but Zalo sent, or the wrong email. | This does not happen. The provider request uses the chosen/saved channel and target. | `screenshots/10-delivery-10-check-for-channel-mismatch-e.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3212-07/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3212-07.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3212-07/video/TT-3212-07.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3212-DELIVERY-01 | It has the correct phone identifier, temporary password, "Đăng nhập ngay" link and password-change instructions. | P1 – main flow / key acceptance criterion |
| 2 | TC-3212-DELIVERY-02 | It has the correct email/identifier, temporary password, "Đăng nhập ngay" link and password-change instructions. | P1 – main flow / key acceptance criterion |
| 3 | TC-3212-DELIVERY-03 | The deep link opens AquaX at the login flow. | P1 – main flow / key acceptance criterion |
| 4 | TC-3212-DELIVERY-04 | The deep link opens AquaX at the login flow. | P1 – main flow / key acceptance criterion |
| 5 | TC-3212-DELIVERY-05 | Redirects to the correct app on Google Play. | P1 – main flow / key acceptance criterion |
| 6 | TC-3212-DELIVERY-06 | Redirects to the correct app on the App Store. | P1 – main flow / key acceptance criterion |
| 7 | TC-3212-DELIVERY-07 | Redirects to a valid fallback landing/download link, not a blank page or broken URL. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3212-DELIVERY-08 | Delivery failure is shown per the response, with no fake success; account status is clearly distinguished. | P1 – main flow / key acceptance criterion |
| 9 | TC-3212-DELIVERY-09 | The account is not created again; delivery is recorded as pending/failed per policy and resend is allowed. | P2 – UI, recovery or minor behaviour |
| 10 | TC-3212-DELIVERY-10 | This does not happen. The provider request uses the chosen/saved channel and target. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3212-07/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 10 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (10 files in total) |
| `video/TT-3212-07.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-07/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
