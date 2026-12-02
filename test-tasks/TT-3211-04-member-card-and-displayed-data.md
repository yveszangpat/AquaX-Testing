# TT-3211-04 — #3211 §4.4 Member card and displayed data

| | |
|---|---|
| Ticket | #3211 – Pond assistant & technician list |
| Section | §4.4 Member card and displayed data |
| Verifies | US-AU-004, US-AU-007 · AC-02 · FR-01-006 |
| Trace fit | Partial – closest user story; BA to confirm (Q-19) |
| Surface | iOS app – Maestro on iOS Simulator (+ real iPhone for push/offline/camera) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 4 · P1 13 · P2 1) |
| Depends on | TT-SMOKE |
| Cases | 18 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3211-04/` |
| Status | pending |

## Goal

Prove that **member card and displayed data** in ticket #3211 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3211-CARD-01 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-02 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-03 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-04 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-05 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-06 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-07 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-08 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-09 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-10 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-11 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-12 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-13 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-14 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-15 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-16 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-17 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-18 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **US-AU-007** — As a farm owner or pond assistant, I want to assign on-site technician to ponds where permitted, so that field tasks go to the correct KTV.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

## Test environment

| | |
|---|---|
| iOS app | bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator; Maestro CLI |
| Accounts | from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below |
| Build record | build number and environment (Dev / UAT) written at the top of `test-report.md` |
| Recording | iOS: `xcrun simctl io booted recordVideo` |

## Test data

- C1: defined by ticket #3211 test data (Test plan Q-19)
- O1: defined by ticket #3211 test data (Test plan Q-19)
- C2: defined by ticket #3211 test data (Test plan Q-19)
- C3: defined by ticket #3211 test data (Test plan Q-19)
- O2: defined by ticket #3211 test data (Test plan Q-19)
- A2: defined by ticket #3211 test data (Test plan Q-19)
- P3: defined by ticket #3211 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3211-CARD-01 | Happy | P1 | 1. Open card C1 with an avatar. | Shows the correct avatar for the right member. | `screenshots/01-card-01-open-card-c1-with-an.png` |
| 2 | TC-3211-CARD-02 | Happy | P1 | 1. Open a card of a member with no avatar. | Shows initials from the name per design. | `screenshots/02-card-02-open-a-card-of-a.png` |
| 3 | TC-3211-CARD-03 | Happy | P1 | 1. Open card C1 with a short name. | The full name is shown correctly. | `screenshots/03-card-03-open-card-c1-with-a.png` |
| 4 | TC-3211-CARD-04 | Edge | P1 | 1. Open a card of a member with a very long name. | Wrap/ellipsis per design without losing the ability to identify the person or overlapping actions. | `screenshots/04-card-04-open-a-card-of-a.png` |
| 5 | TC-3211-CARD-05 | Happy | P1 | 1. Open an Active member's card. | Shows "Hoạt động" (active) and the switch on, per the backend. | `screenshots/05-card-05-open-an-active-member-s.png` |
| 6 | TC-3211-CARD-06 | Happy | P1 | 1. Open an inactive ("Không HĐ") member's card. | Shows "Không HĐ" and the switch off, per the backend. | `screenshots/06-card-06-open-an-inactive-khong-hd.png` |
| 7 | TC-3211-CARD-07 | Negative | P0 | 1. Compare the "Hoạt động" status with online/offline status if the backend has presence data. | The card does not treat "Hoạt động" as Online or "Không HĐ" as Offline unless the product defines it so. | `screenshots/07-card-07-compare-the-hoat-dong-status.png` |
| 8 | TC-3211-CARD-08 | Happy | P1 | 1. Open card C1 with phone and email. | Shows the correct phone/email according to O1's permission. | `screenshots/08-card-08-open-card-c1-with-phone.png` |
| 9 | TC-3211-CARD-09 | Happy | P1 | 1. Open card C2 with phone only. | Shows the phone; email is hidden or uses the standard placeholder per design. | `screenshots/09-card-09-open-card-c2-with-phone.png` |
| 10 | TC-3211-CARD-10 | Happy | P1 | 1. Open card C2 with email only. | Shows the email; phone is hidden or uses the standard placeholder per design. | `screenshots/10-card-10-open-card-c2-with-email.png` |
| 11 | TC-3211-CARD-11 | Edge | P2 | 1. Open card C3 with no phone/email. | No undefined/null shown; fields are hidden or use the standard placeholder. | `screenshots/11-card-11-open-card-c3-with-no.png` |
| 12 | TC-3211-CARD-12 | Negative | P0 | 1. O2, or a response without contact permission, tries to view the card. | Sensitive phone/email is hidden or not returned by the backend; not relying only on CSS hiding. | `screenshots/12-card-12-o2-or-a-response-without.png` |
| 13 | TC-3211-CARD-13 | Happy | P1 | 1. Open a card of a member with one farm/several ponds. | Shows the correct farm and list of assigned ponds. | `screenshots/13-card-13-open-a-card-of-a.png` |
| 14 | TC-3211-CARD-14 | Happy | P1 | 1. Open a card of a member with several farms/several ponds. | Shows everything or a "Xem thêm"/expand control per design; ponds are not lost or mixed. | `screenshots/14-card-14-open-a-card-of-a.png` |
| 15 | TC-3211-CARD-15 | Happy | P1 | 1. Open card A2 with no ponds assigned. | Shows "Chưa được phân công hồ nào" (no ponds assigned) or equivalent; not treated as an API error. | `screenshots/15-card-15-open-card-a2-with-no.png` |
| 16 | TC-3211-CARD-16 | Negative | P0 | 1. The API returns pond P3 in the member's assignment. | The client does not render P3; the backend/data validation records the bad data per policy. | `attachments/16-card-16-the-api-returns-pond-p3.json` |
| 17 | TC-3211-CARD-17 | Happy | P1 | 1. Check the card actions for a member with full permission. | "Gán hồ" (assign pond), "Sửa" (edit) and "Xóa" (delete) show according to status/permission/business rules. | `screenshots/17-card-17-check-the-card-actions-for.png` |
| 18 | TC-3211-CARD-18 | Negative | P0 | 1. An Active member that is not eligible for deletion. | The delete icon is hidden/disabled; no workaround via tab order or clicking a hidden area. | `screenshots/18-card-18-an-active-member-that-is.png` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3211-04/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3211-04.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3211-04/video/TT-3211-04.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3211-CARD-01 | Shows the correct avatar for the right member. | P1 – main flow / key acceptance criterion |
| 2 | TC-3211-CARD-02 | Shows initials from the name per design. | P1 – main flow / key acceptance criterion |
| 3 | TC-3211-CARD-03 | The full name is shown correctly. | P1 – main flow / key acceptance criterion |
| 4 | TC-3211-CARD-04 | Wrap/ellipsis per design without losing the ability to identify the person or overlapping actions. | P1 – main flow / key acceptance criterion |
| 5 | TC-3211-CARD-05 | Shows "Hoạt động" (active) and the switch on, per the backend. | P1 – main flow / key acceptance criterion |
| 6 | TC-3211-CARD-06 | Shows "Không HĐ" and the switch off, per the backend. | P1 – main flow / key acceptance criterion |
| 7 | TC-3211-CARD-07 | The card does not treat "Hoạt động" as Online or "Không HĐ" as Offline unless the product defines it so. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3211-CARD-08 | Shows the correct phone/email according to O1's permission. | P1 – main flow / key acceptance criterion |
| 9 | TC-3211-CARD-09 | Shows the phone; email is hidden or uses the standard placeholder per design. | P1 – main flow / key acceptance criterion |
| 10 | TC-3211-CARD-10 | Shows the email; phone is hidden or uses the standard placeholder per design. | P1 – main flow / key acceptance criterion |
| 11 | TC-3211-CARD-11 | No undefined/null shown; fields are hidden or use the standard placeholder. | P2 – UI, recovery or minor behaviour |
| 12 | TC-3211-CARD-12 | Sensitive phone/email is hidden or not returned by the backend; not relying only on CSS hiding. | P0 – blocks access or exposes out-of-scope data |
| 13 | TC-3211-CARD-13 | Shows the correct farm and list of assigned ponds. | P1 – main flow / key acceptance criterion |
| 14 | TC-3211-CARD-14 | Shows everything or a "Xem thêm"/expand control per design; ponds are not lost or mixed. | P1 – main flow / key acceptance criterion |
| 15 | TC-3211-CARD-15 | Shows "Chưa được phân công hồ nào" (no ponds assigned) or equivalent; not treated as an API error. | P1 – main flow / key acceptance criterion |
| 16 | TC-3211-CARD-16 | The client does not render P3; the backend/data validation records the bad data per policy. | P0 – blocks access or exposes out-of-scope data |
| 17 | TC-3211-CARD-17 | "Gán hồ" (assign pond), "Sửa" (edit) and "Xóa" (delete) show according to status/permission/business rules. | P1 – main flow / key acceptance criterion |
| 18 | TC-3211-CARD-18 | The delete icon is hidden/disabled; no workaround via tab order or clicking a hidden area. | P0 – blocks access or exposes out-of-scope data |

## Test artifacts

Folder `test-reports/TT-3211-04/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 18 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (18 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3211-04.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3211-04/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
