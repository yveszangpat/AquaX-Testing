# TT-3198-03 — #3198 §4.3 Opening the modal and device context

| | |
|---|---|
| Ticket | #3198 – Fault report from a device, photo attachments |
| Section | §4.3 Opening the modal and device context |
| Verifies | US-TK-001 · AC-08 · FR-09-001 |
| Trace fit | Direct |
| Surface | iOS app – Maestro on iOS Simulator |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 3 · P1 7 · P2 2) |
| Depends on | TT-SMOKE |
| Cases | 12 |
| Video | required (contains P0 / smoke / integration cases) |
| Evidence folder | `test-reports/TT-3198-03/` |
| Status | pending |

## Goal

Prove that **opening the modal and device context** in ticket #3198 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## Traceability (why each case exists)

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3198-MODAL-01 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-MODAL-02 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-MODAL-03 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-MODAL-04 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-MODAL-05 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-MODAL-06 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-MODAL-07 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-MODAL-08 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-MODAL-09 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-MODAL-10 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-MODAL-11 | US-TK-001 | AC-08 | FR-09-001 | Direct |
| TC-3198-MODAL-12 | US-TK-001 | AC-08 | FR-09-001 | Direct |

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

- D1: defined by ticket #3198 test data (Test plan Q-19)
- U1: defined by ticket #3198 test data (Test plan Q-19)
- D2: defined by ticket #3198 test data (Test plan Q-19)
- D3: defined by ticket #3198 test data (Test plan Q-19)
- U2: defined by ticket #3198 test data (Test plan Q-19)
- No real personal data; synthetic names, phones and emails only.

## Cases

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3198-MODAL-01 | Happy | P1 | 1. U1 taps D1's action icon. | Opens a modal titled "Tạo phiếu báo hỏng" (create fault report). | `screenshots/01-modal-01-u1-taps-d1-s-action.png` |
| 2 | TC-3198-MODAL-02 | Happy | P0 | 1. Check the device info in D1's modal. | Shows D1's name, status/indicator if any, and the related farm/pond context. | `screenshots/02-modal-02-check-the-device-info-in.png` |
| 3 | TC-3198-MODAL-03 | Happy | P1 | 1. Check the "Thiết bị liên quan" (related device) field. | The field is read-only; the user cannot edit it or switch to D2 in the modal. | `screenshots/03-modal-03-check-the-thiet-bi-lien.png` |
| 4 | TC-3198-MODAL-04 | Negative | P0 | 1. Edit the displayed device name or the deviceId in the client request to create a ticket for D2. | The backend uses the verified context identifier; no ticket is created for another device. | `attachments/04-modal-04-edit-the-displayed-device-name.json` |
| 5 | TC-3198-MODAL-05 | Happy | P1 | 1. Check the modal header and close button. | The AquaX header, title and close button match the design. | `screenshots/05-modal-05-check-the-modal-header-and.png` |
| 6 | TC-3198-MODAL-06 | Happy | P1 | 1. Check all form fields. | Has "Loại sự cố" (incident type), "Tiêu đề" (title), "Mức độ nghiêm trọng" (severity), "Mô tả sự cố" (description), "Hình ảnh đính kèm" (photos), "Hủy" and "Gửi phiếu" (submit). | `screenshots/06-modal-06-check-all-form-fields.png` |
| 7 | TC-3198-MODAL-07 | Happy | P2 | 1. Open the modal for a valid device while the context API responds slowly. | A suitable loading state; submit is blocked until the context is fully determined. | `attachments/07-modal-07-open-the-modal-for-a.json` |
| 8 | TC-3198-MODAL-08 | Negative | P0 | 1. D3 is deleted/revoked before the modal opens. | The modal does not open the submit form, or shows that the device is no longer available. | `screenshots/08-modal-08-d3-is-deleted-revoked-before.png` |
| 9 | TC-3198-MODAL-09 | Edge | P1 | 1. Close the modal, then choose another device's icon. | The new modal shows the new device context; fields/attachments from the old modal are not kept unless the design requires. | `screenshots/09-modal-09-close-the-modal-then-choose.png` |
| 10 | TC-3198-MODAL-10 | Happy | P2 | 1. Open/close the modal without entering data. | The modal closes immediately via "Hủy"/close icon, with no discard confirmation. | `screenshots/10-modal-10-open-close-the-modal-without.png` |
| 11 | TC-3198-MODAL-11 | Happy | P1 | 1. Tap "Hủy" when the form is unchanged. | The modal closes; no ticket is created and the device status is unchanged. | `screenshots/11-modal-11-tap-huy-when-the-form.png` |
| 12 | TC-3198-MODAL-12 | Negative | P1 | 1. U2 tries to open the modal via deep link/icon or calls the API. | UI/backend block by permission; no device/pond context outside permission leaks. | `attachments/12-modal-12-u2-tries-to-open-the.json` |

## How to test

1. Read `test-reports/README.md`. Create `test-reports/TT-3198-03/` with `screenshots/`, `video/`, `attachments/`.
2. Confirm the build number and environment; load the accounts named in **Test data** from `aquax-accounts.local.env` (do not print them).
3. Start the recording: `video/TT-3198-03.mp4` (iOS: `xcrun simctl io booted recordVideo test-reports/TT-3198-03/video/TT-3198-03.mp4`; web: Playwright `recordVideo` + screen recording with the URL bar visible).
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
| 1 | TC-3198-MODAL-01 | Opens a modal titled "Tạo phiếu báo hỏng" (create fault report). | P1 – main flow / key acceptance criterion |
| 2 | TC-3198-MODAL-02 | Shows D1's name, status/indicator if any, and the related farm/pond context. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3198-MODAL-03 | The field is read-only; the user cannot edit it or switch to D2 in the modal. | P1 – main flow / key acceptance criterion |
| 4 | TC-3198-MODAL-04 | The backend uses the verified context identifier; no ticket is created for another device. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3198-MODAL-05 | The AquaX header, title and close button match the design. | P1 – main flow / key acceptance criterion |
| 6 | TC-3198-MODAL-06 | Has "Loại sự cố" (incident type), "Tiêu đề" (title), "Mức độ nghiêm trọng" (severity), "Mô tả sự cố" (description), "Hình ảnh đính kèm" (photos), "Hủy" and "Gửi phiếu" (submit). | P1 – main flow / key acceptance criterion |
| 7 | TC-3198-MODAL-07 | A suitable loading state; submit is blocked until the context is fully determined. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3198-MODAL-08 | The modal does not open the submit form, or shows that the device is no longer available. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3198-MODAL-09 | The new modal shows the new device context; fields/attachments from the old modal are not kept unless the design requires. | P1 – main flow / key acceptance criterion |
| 10 | TC-3198-MODAL-10 | The modal closes immediately via "Hủy"/close icon, with no discard confirmation. | P2 – UI, recovery or minor behaviour |
| 11 | TC-3198-MODAL-11 | The modal closes; no ticket is created and the device status is unchanged. | P1 – main flow / key acceptance criterion |
| 12 | TC-3198-MODAL-12 | UI/backend block by permission; no device/pond context outside permission leaks. | P1 – main flow / key acceptance criterion |

## Test artifacts

Folder `test-reports/TT-3198-03/` (layout and naming in `test-reports/README.md`).

| Path | Must show |
|---|---|
| `test-report.md` | verdict, build, environment, 12 case rows (expected vs actual vs PASS/FAIL/BLOCKED), embedded screenshots, video link, bug table |
| `screenshots/NN-<case>-<step>.png` | one per step listed in **Cases** (12 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3198-03.mp4` | the whole run, every case, ending on the result summary |

## Done when

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3198-03/test-report.md`.
- Every screenshot listed above exists and is embedded in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).
