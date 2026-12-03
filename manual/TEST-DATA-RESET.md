# Test data reset plan (data-changing cases)

Written 2026-12-02 from the tags `writes-data` (Maestro) and `@writes-data` (Playwright). Nothing was run.
Cases: **293** (223 app, 70 web/API). Since 2026-12-03 every case is run by the agent (no per-case scripts); the
tag lists below come from the removed scripts and still say which cases change data.

## Rules for every run

1. Only dedicated Dev/UAT test accounts, never production, never the App Store demo accounts (RSK-010).
2. Before the run, record the baseline of the data the task changes (screenshots or an export: settings, member list, device list, D1 state, thresholds).
3. Data a test creates gets a recognisable name: `uniqueName('QA-…')` on the web, `SMOKE…` / `QA-…` in the app, so it can be found and removed.
4. After the run, restore with the table below and note in `test-report.md` what was restored and what could not be.
5. A case that was not restored blocks the next run of the cases that need the same data (mark them BLOCKED, not FAIL).

## Summary by kind of data

| Group | Cases | What changes | How to put it back | Who | Dev questions |
|---|---|---|---|---|---|
| [Notification settings (#3187)](#notif) | 21 | Notification settings of the test account: global switch, categories C1–C6, do-not-disturb window. | Before the run, screenshot the settings modal (baseline). After the run, open the settings in the app, set every switch and the DND window back to the baseline and tap "Lưu". | Tester, by hand in the app | D1 |
| [Notification list and push (#3187)](#notiflist) | 7 | New notifications / push events; notifications marked as read ("Đọc tất cả"); deleted notifications. | Read status and deleted notifications cannot be put back in the app. Before each run, trigger fresh unread notifications for the test account (for example one out-of-range reading, see SENSOR). | Tester + Dev | D2 |
| [Devices of a pond (#3195, #3196)](#device) | 14 | Device name (rename D1), devices added to P1 (D4), devices removed / unassigned from P1 (D2). | Rename D1 back to its original name; remove D4 from P1 (swipe left in the app or Admin web /iot-devices); assign D2 back to P1. Note the original name and the device list before the run. | Tester, app or Admin web | D3 |
| [Device commands and calibration (#3197)](#devcmd) | 7 | On / off state and Auto / Manual mode of D1; sensor calibration values. | Note D1 state (on/off, Auto/Manual) before the run and set it back after. Calibration values cannot be restored from the app. | Tester (state), Dev (calibration) | D4 |
| [Incidents and fault reports (#3195, #3196, #3198, #3216, INT-03, SM-06, SM-08)](#incident) | 45 | New incidents / fault reports (titles start with "QA-" or "SMOKE"), uploaded photos, incident status changes (accept, complete, close). | Close or cancel every test incident in Admin web /tickets (filter by the "QA-" / "SMOKE" title). Deleted photos and closed status cannot be reopened in the UI. SM-08 needs a new open incident assigned to the technician before every run. | Tester (close), Dev (delete, new assigned incident) | D5, D6 |
| [Member accounts: pond assistants and technicians (#3211–#3214)](#member) | 97 | New assistant accounts (QA- names), edited name / phone / email / note, pond assignments, Active / Deactivated status, deleted members, passwords reset by "Gửi lại thông tin đăng nhập", messages sent by Zalo / email. | Before the run, export the member list of O1 (name, status, ponds) as the baseline. After: delete the QA- accounts, set S1–S4 back to their baseline status and ponds, undo profile edits. A deleted member (S3) and a reset password cannot be restored by hand. | Tester (app / Admin web), Dev (re-create, password) | D7, D8, D9 |
| [Feeding and manual environment records (#3216-03, FARMLOG, INT-05, SM-04)](#feedlog) | 9 | New feeding records; new or edited manual environment records (pH etc.) for P1. | Note the values of today's record before LOG-03 edits it and type them back. New records cannot be deleted in the app as far as the docs say. | Tester (edit back), Dev (delete) | D10 |
| [Sensor readings, alerts and thresholds (THRESHOLD, INT-01, #3195-05, #3196-05/06)](#sensor) | 15 | Sensor readings sent for P1 (pH, DO, salinity, temperature, alkalinity), the alerts and notifications they raise, threshold or unit configuration. | End every run with one normal reading for each metric so P1 is back to normal status; resolve the test alerts in Admin web /alerts. Thresholds: note the values before THR-07 and set them back if anything was saved. | Tester + Dev | D11, D12 |
| [Crops (SM-03, NFR-09, #3216-02)](#crop) | 2 | A new crop in the "no active crop" pond (AQX_DATA_POND_NO_CROP); a crop closed by NFR-09; crop edit attempts that must be rejected. | After SM-03 the pond has a crop, so it no longer fits AQX_DATA_POND_NO_CROP: close / delete the crop or pick another empty pond before the next run. | Dev or BA | D13 |
| [Access and assignment changes made to test a case (#3195-01, #3196-09, #3213-01, #3215-05, INT-09)](#scope) | 8 | Ponds revoked from a user while a screen is open, role or assignment changed while the app is in the background, incident assigned to T3. | Give the user back the pond / role / assignment from the baseline in Admin web /users right after the case. | Tester, Admin web | — |
| [Environment configuration (#3214-06 RWD-07)](#config) | 1 | A translation key removed or mocked in the test environment. | Only Dev can change and restore it. | Dev | D14 |
| [Attempts that must be rejected (permission, scope, tampered requests)](#neg) | 33 | Nothing if the app works. If the attempt is wrongly accepted, the data the request names (another farm's pond, a device master, another user's ticket) is changed. | If the case FAILs, note exactly what was changed in the bug report and ask Dev to restore it. Do not retry until it is restored. | Dev (only after a FAIL) | — |
| [Probably read-only: tag reviewed](#review) | 34 | The steps only open, filter, close or look at screens; no save is described. | 32 moved to read-only on 2026-12-02; UI-16 and ALT-06 stay writes-data. | Tester | — |

## Made by script before a round (Admin web, no API)

`cd playwright && DATA_RESET=1 npx playwright test data-reset --project=chromium` (tests/data-reset.spec.ts). Each step
looks first and only creates what is missing, so it is safe to run before every round. Verified on Dev 2026-12-02.

| D | Record | Env variable | What the script does |
|---|---|---|---|
| D13 | Pond `QA-Ao không vụ 01` in F1, no crop | `AQX_DATA_POND_NO_CROP` | Creates it if missing; fails with "close the crop" when SM-03 left a crop on it (closing a crop is not scripted yet). |
| D6 | Incident `QA-SM08 Sự cố cho KTV` on P1, assigned to the pond technician (T1) | `AQX_DATA_ASSIGNED_INCIDENT` | Creates a new one when none is open (SM-08 completes it each round) and assigns it with "Gửi thông báo" unchecked, so no email is sent. |

The Dev API answers 403 to scripted calls (2026-12-02), so these use the Admin pages. Still for Dev: D1–D5, D7–D12, D14.

## Open questions for Dev

- **D1** Is there an API or script to reset one user's notification settings to the defaults (all on, DND off)?
- **D2** Can notifications of a test account be reset to unread / restored after delete, or can Dev create a batch of test notifications on request?
- **D3** Is a device removed from a pond (unassigned) kept as a device master that can be assigned again, or is it gone?
- **D4** Are the Dev devices D1/D2 real hardware or simulated? How do we restore a sensor's calibration values after a calibration test?
- **D5** Can Dev delete test incidents / fault reports and their uploaded photos (storage) by title prefix "QA-" / "SMOKE"?
- **D6** SM-08 completes an incident each run: can Dev provide a script that creates a new open incident assigned to the technician test account?
- **D7** Can a deleted member account (S3) be restored or re-created with the same data, or does the BA create a new one each round?
- **D8** "Gửi lại thông tin đăng nhập" resets the member's password: which test phone / email receives it, and can Dev set the password back to a known value?
- **D9** Are the Zalo / email channels on Dev connected to real numbers? Test runs must only send to test numbers and mailboxes.
- **D10** Can feeding records and manual environment records be deleted on Dev (UI, API or script)?
- **D11** How do we send sensor readings to Dev (data channel or mock, Q-18), and can the test readings be removed afterwards so charts and the Dashboard are clean?
- **D12** Can test alerts be resolved / removed in bulk, and what are the threshold values to restore after THR-07?
- **D13** (pond made by script; closing its crop after SM-03 still open) Can a crop be deleted or closed on Dev so the "no active crop" pond is empty again before every SM-03 run?
- **D14** RWD-07 needs a translation key removed or mocked on the test environment: can Dev do it on request and put it back?

## Cases per group

Step = the first step of the case. Draft = the script is not finished yet. The grouping is based on the first step and the task; read all the steps in `test-tasks/` before trusting the "probably read-only" group.

<a id="notif"></a>
### Notification settings (#3187) (21)

| Case | Task | Surface | Draft | Step |
|---|---|---|---|---|
| TC-3187-GLOBAL-08 | TT-3187-02 | app (Maestro) | yes | Change the global toggle and a category toggle in the same submit. |
| TC-3187-CATEGORY-02 | TT-3187-03 | app (Maestro) | yes | Turn off the "Cảnh báo môi trường" (environment alerts) category. |
| TC-3187-CATEGORY-05 | TT-3187-03 | app (Maestro) | yes | Turn C1 back on and save. |
| TC-3187-CATEGORY-06 | TT-3187-03 | app (Maestro) | yes | Turn off C1–C6 in turn. |
| TC-3187-CATEGORY-07 | TT-3187-03 | app (Maestro) | yes | Toggle "Cho ăn" (feeding), "Báo cáo" (reports), "Trợ lý AI" (AI assistant). |
| TC-3187-CATEGORY-12 | TT-3187-03 | app (Maestro) | yes | A category toggle is changed at the same time on two devices. |
| TC-3187-DND-01 | TT-3187-04 | app (Maestro) | yes | Turn on the do-not-disturb switch. |
| TC-3187-DND-02 | TT-3187-04 | app (Maestro) | yes | Enter T2 09:00–17:00 and save. |
| TC-3187-DND-06 | TT-3187-04 | app (Maestro) | yes | Turn on DND with T1 22:00–06:00. |
| TC-3187-DND-11 | TT-3187-04 | app (Maestro) | yes | Turn on DND without a "Từ giờ" value. |
| TC-3187-DND-12 | TT-3187-04 | app (Maestro) | yes | Turn on DND without a "Đến giờ" value. |
| TC-3187-DND-16 | TT-3187-04 | app (Maestro) | yes | Change the time window without tapping Save, then trigger an event. |
| TC-3187-SAVE-01 | TT-3187-05 | app (Maestro) | yes | Change global, category, DND and time, then tap "Lưu" (save). |
| TC-3187-SAVE-02 | TT-3187-05 | app (Maestro) | yes | Save succeeds. |
| TC-3187-SAVE-03 | TT-3187-05 | app (Maestro) | yes | Close/reopen the modal after success. |
| TC-3187-SAVE-04 [API] | TT-3187-05 | web/API (Playwright) | yes | The save API returns a validation error. |
| TC-3187-SAVE-05 [API] | TT-3187-05 | web/API (Playwright) | yes | The save API times out/returns 5xx. |
| TC-3187-SAVE-06 | TT-3187-05 | app (Maestro) | yes | Double-tap Save or submit several times. |
| TC-3187-SAVE-10 | TT-3187-05 | app (Maestro) | yes | Events occur just before/after the save. |
| TC-3187-COMMON-04 | TT-3187-08 | app (Maestro) | yes | The save success response is lost but the backend already saved. |
| TC-3187-COMMON-08 | TT-3187-08 | app (Maestro) | yes | Make many quick changes in the modal, then open/close it repeatedly. |

<a id="notiflist"></a>
### Notification list and push (#3187) (7)

| Case | Task | Surface | Draft | Step |
|---|---|---|---|---|
| TC-3187-DELIVERY-07 | TT-3187-06 | app (Maestro) | yes | A C1 event occurs exactly when a global/category toggle was just saved. |
| TC-3187-LIST-05 | TT-3187-07 | app (Maestro) | yes | Toggling settings does not change old notifications. |
| TC-3187-LIST-07 | TT-3187-07 | app (Maestro) | yes | Mark a notification as read. |
| TC-3187-LIST-08 | TT-3187-07 | app (Maestro) | yes | Tap "Đọc tất cả" (read all). |
| TC-3187-LIST-09 | TT-3187-07 | app (Maestro) | yes | Delete a notification. |
| TC-3187-LIST-11 | TT-3187-07 | app (Maestro) | yes | U1 changes settings (global off), then opens the notification list. |
| TC-3187-LIST-11 [API] | TT-3187-07 | web/API (Playwright) | yes | U1 changes settings (global off), then opens the notification list. |

<a id="device"></a>
### Devices of a pond (#3195, #3196) (14)

| Case | Task | Surface | Draft | Step |
|---|---|---|---|---|
| TC-3195-RENAME-04 | TT-3195-07 | app (Maestro) | yes | Change D1's name to a valid name, then tap "Hủy". |
| TC-3195-RENAME-05 | TT-3195-07 | app (Maestro) | yes | Enter a valid name, then tap "Xác nhận" (confirm). |
| TC-3195-RENAME-09 [API] | TT-3195-07 | web/API (Playwright) | yes | The rename API fails/times out. |
| TC-3195-ADD-05 | TT-3195-08 | app (Maestro) | yes | Leave the device identifier/required fields empty and confirm. |
| TC-3195-ADD-06 | TT-3195-08 | app (Maestro) | yes | Enter a valid, existing, not-yet-assigned D4 and confirm. |
| TC-3195-ADD-10 | TT-3195-08 | app (Maestro) | yes | Tap "Hủy"/close the modal after entering data. |
| TC-3195-ADD-11 [API] | TT-3195-08 | web/API (Playwright) | yes | The add-device API fails/times out. |
| TC-3195-DELETE-05 | TT-3195-09 | app (Maestro) | yes | Tap "Xóa" for D2 and the backend succeeds. |
| TC-3195-DELETE-06 [API] | TT-3195-09 | web/API (Playwright) | yes | The delete/unassign API for D2 fails/times out. |
| TC-3195-DELETE-07 | TT-3195-09 | app (Maestro) | yes | Tap delete on Online D1. |
| TC-3195-DELETE-09 | TT-3195-09 | app (Maestro) | yes | From the Online pop-up, look for any further delete button/action. |
| TC-3195-DELETE-10 | TT-3195-09 | app (Maestro) | yes | D2 becomes Online after the delete action opened but before confirming. |
| TC-3195-DELETE-12 | TT-3195-09 | app (Maestro) | yes | Double-tap delete or retry after a timeout. |
| TC-3195-COMMON-05 | TT-3195-13 | app (Maestro) | yes | Device add/rename/delete succeeds, then refresh. |

<a id="devcmd"></a>
### Device commands and calibration (#3197) (7)

| Case | Task | Surface | Draft | Step |
|---|---|---|---|---|
| TC-3197-CMD-04 | TT-3197-03 | app (Maestro) | yes | Confirm turn-off once for D1. |
| TC-3197-CMD-05 | TT-3197-03 | app (Maestro) | yes | Confirm turn-on once for D1. |
| TC-3197-CMD-07 | TT-3197-03 | app (Maestro) | yes | Double-tap the confirm button or open several modals for the same device. |
| TC-3197-AUTO-06 | TT-3197-04 | app (Maestro) | yes | The user taps the switch to change Manual/Auto. |
| TC-3197-CALMODAL-08 | TT-3197-05 | app (Maestro) | yes | Enter a value, then tap "Hủy"/close. |
| TC-3197-CALVAL-14 | TT-3197-06 | app (Maestro) | yes | Leave some fields empty, enter at least one valid field and submit. |
| TC-3197-CAL-08 | TT-3197-07 | app (Maestro) | yes | The sensor version changes on another device before submit. |

<a id="incident"></a>
### Incidents and fault reports (#3195, #3196, #3198, #3216, INT-03, SM-06, SM-08) (45)

| Case | Task | Surface | Draft | Step |
|---|---|---|---|---|
| TC-3195-INCIDENT-07 | TT-3195-12 | app (Maestro) | yes | Prepare P1 with N−1 incidents and open P1's detail. |
| TC-3196-INCIDENT-09 | TT-3196-08 | app (Maestro) | yes | Create incident I1 for P1; at SLA deadline − 1 minute, open P1's detail. |
| TC-3198-FORM-03 | TT-3198-04 | app (Maestro) | yes | Do not choose an incident type and tap "Gửi phiếu". |
| TC-3198-FORM-09 | TT-3198-04 | app (Maestro) | yes | Submit without choosing a severity. |
| TC-3198-ATTACH-01 | TT-3198-05 | app (Maestro) | yes | Tap "Thêm ảnh" (add photo) and choose a valid photo from the library. |
| TC-3198-ATTACH-02 | TT-3198-05 | app (Maestro) | yes | Tap "Thêm ảnh" and take a photo with the camera when permission is granted. |
| TC-3198-ATTACH-04 | TT-3198-05 | app (Maestro) | yes | Add A1, A2, A3, A4 in turn. |
| TC-3198-ATTACH-06 | TT-3198-05 | app (Maestro) | yes | Delete the second of 4 photos. |
| TC-3198-ATTACH-08 | TT-3198-05 | app (Maestro) | yes | One photo upload fails while the others succeed. |
| TC-3198-ATTACH-09 | TT-3198-05 | app (Maestro) | yes | Retry the failed photo upload, then submit. |
| TC-3198-ATTACH-10 | TT-3198-05 | app (Maestro) | yes | Delete or add a photo while an upload is pending. |
| TC-3198-ATTACH-12 | TT-3198-05 | app (Maestro) | yes | Close/cancel the modal while an upload is in progress. |
| TC-3198-CREATE-01 | TT-3198-06 | app (Maestro) | yes | Fill in a valid form for D1 with no photos and tap "Gửi phiếu" once. |
| TC-3198-CREATE-03 | TT-3198-06 | app (Maestro) | yes | Check the ticket after creation. |
| TC-3198-CREATE-03 [API] | TT-3198-06 | web/API (Playwright) | yes | Check the ticket after creation. |
| TC-3198-CREATE-04 [API] | TT-3198-06 | web/API (Playwright) | yes | Check the button while the create request is pending. |
| TC-3198-CREATE-05 [API] | TT-3198-06 | web/API (Playwright) | yes | Double-tap "Gửi phiếu" or retry after a timeout when the first request succee |
| TC-3198-CREATE-06 [API] | TT-3198-06 | web/API (Playwright) | yes | The create API returns validation/permission/5xx. |
| TC-3198-CREATE-08 | TT-3198-06 | app (Maestro) | yes | After a successful create, check the UI. |
| TC-3198-CREATE-09 | TT-3198-06 | app (Maestro) | yes | The screen has an incident section/list; check it after create. |
| TC-3198-CREATE-10 | TT-3198-06 | app (Maestro) | yes | D3 becomes unavailable just before submit. |
| TC-3198-CREATE-13 | TT-3198-06 | app (Maestro) | yes | Check logs/DB/responses after create. |
| TC-3198-CLOSE-03 | TT-3198-07 | app (Maestro) | yes | Enter a title/description, then tap "Hủy" or close. |
| TC-3198-CLOSE-06 [API] | TT-3198-07 | web/API (Playwright) | yes | Cancel the modal after the create request succeeded but before the response a |
| TC-3198-CLOSE-07 | TT-3198-07 | app (Maestro) | yes | Refresh/reopen the pond detail after a successful create. |
| TC-3198-CLOSE-08 | TT-3198-07 | app (Maestro) | yes | The network drops on submit; retry after the network recovers. |
| TC-3216-ALT-11 | TT-3216-02 | app (Maestro) | yes | Use U2, or U1 with a transition outside their permission, to change an alert's status. |
| TC-3216-ALT-11 [API] | TT-3216-02 | web/API (Playwright) | yes | Use U2, or U1 with a transition outside their permission, to change an alert' |
| TC-3216-ALT-12 | TT-3216-02 | app (Maestro) | yes | From an alert with a technical problem, tap create fault report, enter valid data and submit once. |
| TC-3216-ALT-13 [API] | TT-3216-02 | web/API (Playwright) | yes | Tap Submit on the fault report several times, or retry after a timeout when t |
| TC-3216-INC-05 | TT-3216-04 | app (Maestro) | yes | From the incident list, tap create new. |
| TC-3216-INC-06 | TT-3216-04 | app (Maestro) | yes | Leave title, description, pond context or another required field empty in turn and submit. |
| TC-3216-INC-07 | TT-3216-04 | app (Maestro) | yes | Create an incident with a valid pond, a valid linked device/issue if any, and no attachment. |
| TC-3216-INC-08 | TT-3216-04 | app (Maestro) | yes | Attach a valid file within the module limits, then create the incident. |
| TC-3216-INC-09 | TT-3216-04 | app (Maestro) | yes | Upload a wrong file type, an oversized file, an upload with a network error; remove the failed file and retry with a valid one. |
| TC-3216-INC-10 | TT-3216-04 | app (Maestro) | yes | Submit a valid incident once. |
| TC-3216-INC-11 [API] | TT-3216-04 | web/API (Playwright) | yes | Tap Submit several times, or retry after a timeout when the first request alr |
| TC-3216-INC-12 | TT-3216-04 | app (Maestro) | yes | Open I1, tap "Đóng sự cố" (close incident), enter a note/result if the rule requires, and confirm. |
| TC-3216-INC-16 | TT-3216-04 | app (Maestro) | yes | Create or close an incident successfully. |
| TC-3216-INC-18 | TT-3216-04 | app (Maestro) | yes | Check the incident detail for Assign, Accept, Process, Resolve actions when the role configuration does not grant them. |
| TC-3216-COM-05 [API] | TT-3216-06 | web/API (Playwright) | yes | Start a create/close submit and watch the button while the request is pending |
| TC-3216-COM-06 | TT-3216-06 | app (Maestro) | yes | Disconnect the network after tapping submit and before the response; reconnect and retry. |
| TC-INT-03 | TT-INT-03 | app (Maestro) | yes | U1 creates an incident for P1. |
| TC-SM-06 | TT-SMOKE | app (Maestro) | yes | Create a valid fault report for a pond.  2. Open the incident list. |
| TC-SM-08 | TT-SMOKE | app (Maestro) | yes | Open an assigned incident and tap Accept.  2. Update the note and tap Complete. |

<a id="member"></a>
### Member accounts: pond assistants and technicians (#3211–#3214) (97)

| Case | Task | Surface | Draft | Step |
|---|---|---|---|---|
| TC-3211-ACTION-03 | TT-3211-05 | app (Maestro) | yes | "Thêm mới" opens a role selector modal if the product requires it. |
| TC-3211-ACTION-04 | TT-3211-05 | app (Maestro) | yes | Tap "Gán hồ" on card A1/T1. |
| TC-3211-ACTION-05 | TT-3211-05 | app (Maestro) | yes | Tap "Sửa" on card A1/T1. |
| TC-3211-ACTION-07 | TT-3211-05 | app (Maestro) | yes | Tap "Xóa" on an eligible member. |
| TC-3211-COMMON-07 | TT-3211-06 | app (Maestro) | yes | Pull to refresh after a successful add/assign/edit/delete. |
| TC-3211-COMMON-08 | TT-3211-06 | app (Maestro) | yes | A create/update/delete has not succeeded but the user returns to the list. |
| TC-3211-COMMON-09 | TT-3211-06 | app (Maestro) | yes | Two devices change members/the list while O1 is viewing. |
| TC-3212-AUTH-01 | TT-3212-01 | app (Maestro) | yes | O1 opens the assistant list and taps "Thêm mới". |
| TC-3212-AUTH-02 | TT-3212-01 | app (Maestro) | yes | O1 taps "Sửa" on card S1. |
| TC-3212-AUTH-08 | TT-3212-01 | app (Maestro) | yes | O1 opens the add-assistant form and enters valid data (does not save yet). |
| TC-3212-AUTH-08 [API] | TT-3212-01 | web/API (Playwright) | yes | O1 opens the add-assistant form and enters valid data (does not save yet). |
| TC-3212-FORM-03 | TT-3212-02 | app (Maestro) | yes | Look for the current password on the Edit form, in the DOM, responses or UI logs. |
| TC-3212-PERSON-01 | TT-3212-03 | app (Maestro) | yes | Leave "Họ và tên" (full name) empty and submit. |
| TC-3212-PERSON-04 | TT-3212-03 | app (Maestro) | yes | Leave "Số điện thoại" (phone) empty on the Add form. |
| TC-3212-PERSON-05 | TT-3212-03 | app (Maestro) | yes | Leave the phone empty on the Edit form. |
| TC-3212-PERSON-12 | TT-3212-03 | app (Maestro) | yes | Enter a valid email, then clear it on the Edit form without choosing Email for resend. |
| TC-3212-ASSIGN-02 | TT-3212-05 | app (Maestro) | yes | Create an account with 0 ponds and valid required fields. |
| TC-3212-ASSIGN-11 | TT-3212-05 | app (Maestro) | yes | The Edit form of S1 preloads current assignments; then deselect some/all ponds. |
| TC-3212-ASSIGN-12 [API] | TT-3212-05 | web/API (Playwright) | yes | The assignment API returns an error/timeout on submit. |
| TC-3212-CREATE-01 | TT-3212-06 | app (Maestro) | yes | Enter name and phone C1, choose phone, select no pond, then tap Create. |
| TC-3212-CREATE-02 | TT-3212-06 | app (Maestro) | yes | Enter valid data, select some ponds and the phone channel, then create. |
| TC-3212-CREATE-03 | TT-3212-06 | app (Maestro) | yes | Enter valid data, choose C2 as Email, then create. |
| TC-3212-CREATE-04 [API] | TT-3212-06 | web/API (Playwright) | yes | Check the request/database after creation. |
| TC-3212-CREATE-05 [API] | TT-3212-06 | web/API (Playwright) | yes | Check the button state while the create API is pending. |
| TC-3212-CREATE-06 [API] | TT-3212-06 | web/API (Playwright) | yes | Double-tap Create, or retry after a timeout when the first request already su |
| TC-3212-CREATE-08 [API] | TT-3212-06 | web/API (Playwright) | yes | The create API returns a validation/permission/server error. |
| TC-3212-CREATE-09 | TT-3212-06 | app (Maestro) | yes | After a successful create, check the member card/list. |
| TC-3212-CREATE-12 | TT-3212-06 | app (Maestro) | yes | Check responses, logs, analytics and the farm owner's UI after create. |
| TC-3212-EDIT-02 | TT-3212-08 | app (Maestro) | yes | Change the full name and save. |
| TC-3212-EDIT-03 | TT-3212-08 | app (Maestro) | yes | Change to a valid phone number and save. |
| TC-3212-EDIT-04 | TT-3212-08 | app (Maestro) | yes | Change to a valid email without choosing Email resend, and save. |
| TC-3212-EDIT-05 | TT-3212-08 | app (Maestro) | yes | Change the note and save. |
| TC-3212-EDIT-06 | TT-3212-08 | app (Maestro) | yes | Change the assignment from P1 to P2 and save. |
| TC-3212-EDIT-07 | TT-3212-08 | app (Maestro) | yes | Deselect all ponds on the Edit form and save. |
| TC-3212-EDIT-08 | TT-3212-08 | app (Maestro) | yes | Enter an invalid name/phone/email and save. |
| TC-3212-EDIT-09 [API] | TT-3212-08 | web/API (Playwright) | yes | The update API returns an error/timeout. |
| TC-3212-EDIT-10 | TT-3212-08 | app (Maestro) | yes | Edit profile/assignments successfully while watching the password hash, reset events and delivery log. |
| TC-3212-RESEND-02 | TT-3212-09 | app (Maestro) | yes | Choose phone with saved number C1 and tap Resend. |
| TC-3212-RESEND-03 | TT-3212-09 | app (Maestro) | yes | Choose Email for S1 with email C2 and tap Resend. |
| TC-3212-RESEND-06 | TT-3212-09 | app (Maestro) | yes | After a successful resend, check the new and old passwords. |
| TC-3212-RESEND-07 | TT-3212-09 | app (Maestro) | yes | After a successful resend, check the button. |
| TC-3212-RESEND-08 | TT-3212-09 | app (Maestro) | yes | The reset succeeds but Zalo/email delivery fails. |
| TC-3212-RESEND-09 | TT-3212-09 | app (Maestro) | yes | Double-tap Resend or retry after a timeout. |
| TC-3212-RESEND-10 | TT-3212-09 | app (Maestro) | yes | Check the audit after resend. |
| TC-3212-RESEND-10 [API] | TT-3212-09 | web/API (Playwright) | yes | Check the audit after resend. |
| TC-3212-RESEND-11 | TT-3212-09 | app (Maestro) | yes | Check logs, responses and the database after resend. |
| TC-3212-RESEND-12 | TT-3212-09 | app (Maestro) | yes | Switch the channel from Email to phone (or the reverse) before resend. |
| TC-3212-COMMON-03 [API] | TT-3212-10 | web/API (Playwright) | yes | The preload, create, update or resend API returns timeout/5xx. |
| TC-3212-COMMON-06 | TT-3212-10 | app (Maestro) | yes | The network drops after create/reset but before the response arrives. |
| TC-3212-COMMON-07 | TT-3212-10 | app (Maestro) | yes | Switch tabs, go back or resume the app while create/resend is pending. |
| TC-3212-COMMON-08 | TT-3212-10 | app (Maestro) | yes | Check the audit for create, profile update, assignment and resend. |
| TC-3213-ASSIGN-01 | TT-3213-02 | app (Maestro) | yes | O1 taps "Gán hồ" on card S1. |
| TC-3213-ASSIGN-12 | TT-3213-02 | app (Maestro) | yes | Deselect all ponds to create a 0-pond assignment, where policy allows. |
| TC-3213-ASSIGN-15 | TT-3213-02 | app (Maestro) | yes | Close the modal with close/back after changing checkboxes. |
| TC-3213-ASSIGN-16 | TT-3213-02 | app (Maestro) | yes | Choose a valid assignment and tap "Lưu phân công" (save assignment) once. |
| TC-3213-ASSIGN-17 [API] | TT-3213-02 | web/API (Playwright) | yes | Select ponds in several farms, then check the request/database after saving. |
| TC-3213-ASSIGN-19 [API] | TT-3213-02 | web/API (Playwright) | yes | The save-assignment API returns 4xx/5xx/timeout. |
| TC-3213-ASSIGN-20 | TT-3213-02 | app (Maestro) | yes | C1 updates S1's assignment while O1 is editing the modal; then O1 taps Save. |
| TC-3213-DEACT-01 | TT-3213-03 | app (Maestro) | yes | O1 opens Active card S1 and taps the "Tạm dừng" switch/action. |
| TC-3213-DEACT-04 [API] | TT-3213-03 | web/API (Playwright) | yes | Tap "Tạm dừng" and the API succeeds. |
| TC-3213-DEACT-07 | TT-3213-03 | app (Maestro) | yes | From Deactivated card S2, try the suspend action. |
| TC-3213-DEACT-09 | TT-3213-03 | app (Maestro) | yes | S1 is deactivated by C1 while O1's suspend pop-up is open. |
| TC-3213-DEACT-10 | TT-3213-03 | app (Maestro) | yes | Double-tap "Tạm dừng" or retry after a timeout. |
| TC-3213-REACT-01 | TT-3213-04 | app (Maestro) | yes | O1 opens Deactivated card S3 and taps the "Kích hoạt" switch/action. |
| TC-3213-REACT-04 [API] | TT-3213-04 | web/API (Playwright) | yes | Tap "Kích hoạt" for S3 with assignment A1 and the API succeeds. |
| TC-3213-REACT-06 | TT-3213-04 | app (Maestro) | yes | Activate S4, which has no assignments. |
| TC-3213-REACT-07 | TT-3213-04 | app (Maestro) | yes | From Active card S1, try the activate action. |
| TC-3213-REACT-08 [API] | TT-3213-04 | web/API (Playwright) | yes | The activate API returns an error/timeout. |
| TC-3213-REACT-09 | TT-3213-04 | app (Maestro) | yes | While the pop-up is open, C1 activates S3. |
| TC-3213-REACT-10 | TT-3213-04 | app (Maestro) | yes | Double-tap "Kích hoạt" or retry after a timeout. |
| TC-3213-DELETE-04 | TT-3213-05 | app (Maestro) | yes | Tap the delete icon on Deactivated S3. |
| TC-3213-DELETE-05 | TT-3213-05 | app (Maestro) | yes | Check the delete pop-up. |
| TC-3213-DELETE-06 | TT-3213-05 | app (Maestro) | yes | Tap "Hủy" in the delete pop-up. |
| TC-3213-DELETE-07 | TT-3213-05 | app (Maestro) | yes | Tap "Xóa" and the backend confirms success. |
| TC-3213-DELETE-08 | TT-3213-05 | app (Maestro) | yes | While the delete pop-up is open, C1 changes the member from Deactivated to Active; O1 taps "Xóa". |
| TC-3213-DELETE-09 [API] | TT-3213-05 | web/API (Playwright) | yes | The delete API returns an error/timeout. |
| TC-3213-DELETE-10 | TT-3213-05 | app (Maestro) | yes | Double-tap "Xóa" or retry after a response timeout. |
| TC-3213-DELETE-11 | TT-3213-05 | app (Maestro) | yes | After a successful delete, check account, assignments, credentials and audit/history. |
| TC-3213-SYNC-01 | TT-3213-06 | app (Maestro) | yes | Assign ponds successfully, then refresh the member list. |
| TC-3213-SYNC-04 | TT-3213-06 | app (Maestro) | yes | Delete successfully, then refresh the list. |
| TC-3213-SYNC-06 | TT-3213-06 | app (Maestro) | yes | After deactivate/delete, call the farm/pond data APIs with the member's old session. |
| TC-3213-SYNC-07 | TT-3213-06 | app (Maestro) | yes | Assign ponds to a Deactivated member where policy allows. |
| TC-3213-SYNC-07 [API] | TT-3213-06 | web/API (Playwright) | yes | Assign ponds to a Deactivated member where policy allows. |
| TC-3213-SYNC-08 | TT-3213-06 | app (Maestro) | yes | Remove all assignments while the member is Deactivated, then activate. |
| TC-3213-SYNC-09 | TT-3213-06 | app (Maestro) | yes | Check the audit after assign, deactivate, reactivate and delete. |
| TC-3213-COM-01 | TT-3213-07 | app (Maestro) | yes | Open the assign-pond modal while farm/pond data is loading. |
| TC-3213-COM-09 | TT-3213-07 | app (Maestro) | yes | Tap back/close the modal, switch tabs or resume the app while a mutation is pending. |
| TC-3214-FLOW-07 | TT-3214-03 | app (Maestro) | yes | Create or update an assignment/ticket/alert after the release. |
| TC-3214-LOGIC-05 [API] | TT-3214-04 | web/API (Playwright) | yes | Choose "Hỗ trợ viên" in the role selector and intercept the request. |
| TC-3214-LOGIC-06 [API] | TT-3214-04 | web/API (Playwright) | yes | Choose "Kỹ thuật tại hồ" in the role selector and intercept the request. |
| TC-3214-LOGIC-11 | TT-3214-04 | app (Maestro) | yes | Create user P1 or change a role to Manager from the existing form. |
| TC-3214-LOGIC-12 | TT-3214-04 | app (Maestro) | yes | Create user P2 or change a role to Technician from the existing form. |
| TC-3214-LOGIC-13 | TT-3214-04 | app (Maestro) | yes | Activate/deactivate user P1/P2. |
| TC-3214-LOGIC-14 | TT-3214-04 | app (Maestro) | yes | Assign/revoke assignments of P1/P2. |
| TC-3214-LOGIC-19 | TT-3214-04 | app (Maestro) | yes | Log in as HV-0 and open the pond list. |
| TC-3214-LOGIC-19 [API] | TT-3214-04 | web/API (Playwright) | yes | Log in as HV-0 and open the pond list. |
| TC-3216-PROF-04 | TT-3216-05 | app (Maestro) | yes | Try change password, notification settings, help and logout per the current behaviour. |

<a id="feedlog"></a>
### Feeding and manual environment records (#3216-03, FARMLOG, INT-05, SM-04) (9)

| Case | Task | Surface | Draft | Step |
|---|---|---|---|---|
| TC-3216-FEED-02 | TT-3216-03 | app (Maestro) | yes | Tap "Thêm mới cho ăn" (add feeding). |
| TC-3216-FEED-04 | TT-3216-03 | app (Maestro) | yes | Leave each required field empty in turn and submit each time. |
| TC-3216-FEED-07 | TT-3216-03 | app (Maestro) | yes | Enter a valid actual amount that differs from the recommendation and submit. |
| TC-3216-FEED-13 [API] | TT-3216-03 | web/API (Playwright) | yes | Tap Submit twice quickly, or retry after a timeout when the first request may |
| TC-3216-FEED-14 [API] | TT-3216-03 | web/API (Playwright) | yes | Mock the create-feeding API returning 4xx/5xx after the user submits. |
| TC-LOG-03 | TT-FARMLOG | app (Maestro) | yes | U1 edits today's record while the crop is active. |
| TC-LOG-03 [API] | TT-FARMLOG | web/API (Playwright) | yes | U1 edits today's record while the crop is active. |
| TC-INT-05 | TT-INT-05 | web/API (Playwright) | yes | Record an environment entry in the app for P1. |
| TC-SM-04 | TT-SMOKE | app (Maestro) | yes | Open a pond and enter one feeding record and one manual environment record.  2. Save and open the history. |

<a id="sensor"></a>
### Sensor readings, alerts and thresholds (THRESHOLD, INT-01, #3195-05, #3196-05/06) (15)

| Case | Task | Surface | Draft | Step |
|---|---|---|---|---|
| TC-3195-WATER-12 | TT-3195-05 | app (Maestro) | yes | Sensors update at different times. |
| TC-3195-WATER-16 | TT-3195-05 | app (Maestro) | yes | Refresh repeatedly while sensors update. |
| TC-3196-WATER-08 | TT-3196-05 | app (Maestro) | yes | Change the unit/threshold in the backend configuration. |
| TC-3196-WATER-12 | TT-3196-05 | app (Maestro) | yes | Compare each metric's timestamp when sensors update at different times. |
| TC-3196-WATER-16 | TT-3196-05 | app (Maestro) | yes | Refresh repeatedly while sensors update. |
| TC-3196-DEVICE-10 | TT-3196-06 | app (Maestro) | yes | Device status/timestamp update after refresh. |
| TC-INT-01 | TT-INT-01 | app (Maestro) | yes | Send pH 9.0 for P1 (via the sensor data channel/mock, Q-18). |
| TC-THR-01 | TT-THRESHOLD | app (Maestro) | yes | Send these pH values for P1 one reading at a time: 7.49 / 7.50 / 7.51 / 8.00 / 8.49 / 8.50 / 8.51. |
| TC-THR-02 | TT-THRESHOLD | app (Maestro) | yes | Send these DO (mg/L) values for P1 one reading at a time: 3.99 / 4.00 / 4.01 / 6.00. |
| TC-THR-03 | TT-THRESHOLD | app (Maestro) | yes | Send these Salinity (‰) values for P1 one reading at a time: 4.9 / 5.0 / 5.1 / 29.9 / 30.0 / 30.1. |
| TC-THR-04 | TT-THRESHOLD | app (Maestro) | yes | Send these Temperature (°C) values for P1 one reading at a time: 22.9 / 23.0 / 23.1 / 31.9 / 32.0 / 32.1. |
| TC-THR-05 | TT-THRESHOLD | app (Maestro) | yes | Send these Alkalinity (mg/L) values for P1 one reading at a time: 79 / 80 / 81 / 179 / 180 / 181. |
| TC-THR-06 | TT-THRESHOLD | app (Maestro) | yes | Send for P1: a reading with pH missing (null) and a reading with pH = 'abc'. |
| TC-THR-07 | TT-THRESHOLD | app (Maestro) | yes | Enter pH min = 8.5, max = 7.5 and save. |
| TC-THR-07 [API] | TT-THRESHOLD | web/API (Playwright) | yes | Enter pH min = 8.5, max = 7.5 and save. |

<a id="crop"></a>
### Crops (SM-03, NFR-09, #3216-02) (2)

| Case | Task | Surface | Draft | Step |
|---|---|---|---|---|
| TC-NFR-09 | TT-NFR-OPS | app (Maestro) | yes | Perform in turn: grant a permission, send a device command, close a crop, change an alert threshold, close an incident. |
| TC-SM-03 | TT-SMOKE | app (Maestro) | yes | In a pond detail with no active crop, choose create crop and enter valid data.  2. Save. |

<a id="scope"></a>
### Access and assignment changes made to test a case (#3195-01, #3196-09, #3213-01, #3215-05, INT-09) (8)

| Case | Task | Surface | Draft | Step |
|---|---|---|---|---|
| TC-3195-ACCESS-05 | TT-3195-01 | app (Maestro) | yes | Revoke P1 while the detail or a device modal is open, then submit an action. |
| TC-3195-COMMON-06 | TT-3195-13 | app (Maestro) | yes | The app resumes after an assignment/session change. |
| TC-3196-COMMON-06 | TT-3196-09 | app (Maestro) | yes | The app resumes after an assignment/session change. |
| TC-3212-ASSIGN-10 | TT-3212-05 | app (Maestro) | yes | P1 is deleted/revoked while the form is open, then submit. |
| TC-3213-AUTH-06 | TT-3213-01 | app (Maestro) | yes | Open the modal as O1, then change O1's management permission or farm scope before saving. |
| TC-3213-ASSIGN-18 | TT-3213-02 | app (Maestro) | yes | While the modal is open, P2 is deleted or removed from scope; tap Save. |
| TC-3215-NAV-06 | TT-3215-05 | app (Maestro) | yes | Open the screen, background the app, change the assignment/role, resume the app. |
| TC-INT-09 [API] | TT-INT-09 | web/API (Playwright) | yes | An authorised user assigns I1 to T3 (via API if the UI does not show T3). |

<a id="config"></a>
### Environment configuration (#3214-06 RWD-07) (1)

| Case | Task | Surface | Draft | Step |
|---|---|---|---|---|
| TC-3214-RWD-07 | TT-3214-06 | app (Maestro) | yes | Temporarily remove the new translation key in the test environment or mock a missing key. |

<a id="neg"></a>
### Attempts that must be rejected (permission, scope, tampered requests) (33)

| Case | Task | Surface | Draft | Step |
|---|---|---|---|---|
| TC-3187-DELIVERY-14 [API] | TT-3187-06 | web/API (Playwright) | yes | Try to edit userId/category/toggle in the request to push to another recipien |
| TC-3195-ACCESS-06 [API] | TT-3195-01 | web/API (Playwright) | yes | T1/U1 call the rename/add/delete device API directly with an out-of-scope pon |
| TC-3195-DELETE-11 [API] | TT-3195-09 | web/API (Playwright) | yes | Modify the request to delete the device master instead of unassigning the map |
| TC-3197-ACCESS-07 | TT-3197-01 | app (Maestro) | yes | The device is not assigned to P1 or the sensor is not mapped to P1, but the client tries to submit. |
| TC-3197-DEVICE-16 [API] | TT-3197-02 | web/API (Playwright) | yes | The client tries to change the device identifier, pondId or target state in t |
| TC-3198-SCOPE-05 [API] | TT-3198-01 | web/API (Playwright) | yes | U2 without ticket-creation permission taps a device icon or calls the create  |
| TC-3198-SCOPE-08 [API] | TT-3198-01 | web/API (Playwright) | yes | The user tries to pass a different requester in the create-ticket request. |
| TC-3198-MODAL-04 [API] | TT-3198-03 | web/API (Playwright) | yes | Edit the displayed device name or the deviceId in the client request to creat |
| TC-3198-ATTACH-05 | TT-3198-05 | app (Maestro) | yes | Try to add A5 when there are already 4 photos. |
| TC-3212-AUTH-03 | TT-3212-01 | app (Maestro) | yes | O2 tries to open Add or Edit through the UI. |
| TC-3212-AUTH-04 [API] | TT-3212-01 | web/API (Playwright) | yes | O2 calls the create/update assistant API directly. |
| TC-3212-AUTH-05 | TT-3212-01 | app (Maestro) | yes | O1 tries to edit a member outside their permission via deep link/cache. |
| TC-3212-AUTH-07 [API] | TT-3212-01 | web/API (Playwright) | yes | Modify the request to send another role or a role key other than assistant. |
| TC-3212-CHANNEL-10 [API] | TT-3212-04 | web/API (Playwright) | yes | Modify the request to send both phone and email channels as active. |
| TC-3213-AUTH-03 | TT-3213-01 | app (Maestro) | yes | Use O2's token to call the assign, deactivate, activate and delete APIs. |
| TC-3213-AUTH-04 | TT-3213-01 | app (Maestro) | yes | O1 opens the assign-pond modal for a member but passes an out-of-scope farm/pond. |
| TC-3213-AUTH-05 [API] | TT-3213-01 | web/API (Playwright) | yes | Call the API to assign P3 to S1 by editing pondId/farmId in the request. |
| TC-3213-DELETE-02 [API] | TT-3213-05 | web/API (Playwright) | yes | Send a delete request directly for Active S1. |
| TC-3215-AUTH-06 [API] | TT-3215-01 | web/API (Playwright) | yes | Send the farm list, farm detail or pond list API with U1's token but an out-o |
| TC-3215-FARM-09 | TT-3215-03 | app (Maestro) | yes | Change farmId in the deep link or navigation state to F3. |
| TC-3215-DETAIL-06 [API] | TT-3215-04 | web/API (Playwright) | yes | Send a create-pond request directly with U1's token, even though the UI has n |
| TC-3216-AUTH-05 [API] | TT-3216-01 | web/API (Playwright) | yes | Send a deep link to P3's detail screen or call the API for P3 data with U1's  |
| TC-3216-AUTH-07 | TT-3216-01 | app (Maestro) | yes | Use U1 to call the APIs to create feeding, create an incident, create a fault report or close an incident for an out-of-scope pond. |
| TC-3216-AUTH-10 | TT-3216-01 | app (Maestro) | yes | Use U2 to open an action without permission, then call the matching endpoint directly. |
| TC-3216-AUTH-10 [API] | TT-3216-01 | web/API (Playwright) | yes | Use U2 to open an action without permission, then call the matching endpoint  |
| TC-3216-ALT-08 [API] | TT-3216-02 | web/API (Playwright) | yes | Send a create or edit crop request directly with U1's token. |
| TC-3216-FEED-16 [API] | TT-3216-03 | web/API (Playwright) | yes | Change pondId in the create-feeding request to P2/P3, or mock the API returni |
| TC-3216-INC-13 [API] | TT-3216-04 | web/API (Playwright) | yes | Open I2, which is not eligible to close, try to close it via the UI, then cal |
| TC-3216-INC-14 | TT-3216-04 | app (Maestro) | yes | Use U2 without permission to close I3. |
| TC-3216-INC-14 [API] | TT-3216-04 | web/API (Playwright) | yes | Use U2 without permission to close I3. |
| TC-3216-INC-17 [API] | TT-3216-04 | web/API (Playwright) | yes | Call the close-incident API for P1 with a user without permission, an out-of- |
| TC-LOG-02 | TT-FARMLOG | app (Maestro) | yes | With U1's token, call the API to create an environment record for P3. |
| TC-LOG-02 [API] | TT-FARMLOG | web/API (Playwright) | yes | With U1's token, call the API to create an environment record for P3. |

<a id="review"></a>
### Probably read-only: tag to be reviewed (34)

**Done 2026-12-02:** all steps read again; 32 cases changed to `read-only` in their Maestro flow / Playwright test.
Kept as `writes-data`: TC-3214-UI-16 (checks what is sent after choosing a role, so a save happens) and
TC-3216-ALT-06 (tries to edit fields that must be locked; if the app wrongly allows it, data changes).

| Case | Task | Surface | Draft | Step |
|---|---|---|---|---|
| TC-3187-ACCESS-10 | TT-3187-01 | app (Maestro) | yes | Close the modal without saving. |
| TC-3188-METRIC-08 | TT-3188-03 | web/API (Playwright) | yes | Change the farm/time/status filter. |
| TC-3188-FARMFILTER-07 | TT-3188-04 | web/API (Playwright) | yes | Open/close a drawer while F1 is selected. |
| TC-3188-TIME-09 | TT-3188-05 | web/API (Playwright) | yes | Change timezone or check DST if the system supports it. |
| TC-3188-TIME-10 | TT-3188-05 | web/API (Playwright) | yes | Change the time filter while farm/status filters are selected. |
| TC-3188-ACTIVITY-04 | TT-3188-11 | web/API (Playwright) | yes | The dataset has alert, device, feeding, user action and pond update events. |
| TC-3188-DRAWER-07 | TT-3188-12 | web/API (Playwright) | yes | Close each drawer with the close button/clicking outside per design. |
| TC-3195-RENAME-02 | TT-3195-07 | app (Maestro) | yes | Tap D1's edit icon. |
| TC-3195-ADD-03 | TT-3195-08 | app (Maestro) | yes | Tap "Thêm thiết bị". |
| TC-3198-SECTION-10 | TT-3198-02 | app (Maestro) | yes | Tap D1's icon and close; then tap D2's icon. |
| TC-3198-MODAL-05 | TT-3198-03 | app (Maestro) | yes | Check the modal header and close button. |
| TC-3198-MODAL-09 | TT-3198-03 | app (Maestro) | yes | Close the modal, then choose another device's icon. |
| TC-3198-MODAL-10 | TT-3198-03 | app (Maestro) | yes | Open/close the modal without entering data. |
| TC-3198-CLOSE-02 | TT-3198-07 | app (Maestro) | yes | Open the modal without entering data and tap the close icon. |
| TC-3211-LAYOUT-03 | TT-3211-02 | app (Maestro) | yes | Check the "Thêm mới" (Add new) button. |
| TC-3211-LAYOUT-04 | TT-3211-02 | app (Maestro) | yes | Open the screen as O2 or a user without add permission. |
| TC-3211-ACTION-01 | TT-3211-05 | app (Maestro) | yes | Tap "Thêm mới" on the "Hỗ trợ viên" tab. |
| TC-3211-ACTION-02 | TT-3211-05 | app (Maestro) | yes | Tap "Thêm mới" on the "Kỹ thuật viên" tab. |
| TC-3212-AUTH-06 | TT-3212-01 | app (Maestro) | yes | Check the "Vai trò" (role) field on the Add and Edit forms. |
| TC-3212-FORM-01 | TT-3212-02 | app (Maestro) | yes | Open the Add form. |
| TC-3212-FORM-02 | TT-3212-02 | app (Maestro) | yes | Open the Edit form of S1. |
| TC-3212-CHANNEL-01 | TT-3212-04 | app (Maestro) | yes | Open the Add form with valid phone number C1. |
| TC-3212-ASSIGN-01 | TT-3212-05 | app (Maestro) | yes | Open the "Phân công hồ nuôi" (pond assignment) section on the Add form. |
| TC-3212-EDIT-01 | TT-3212-08 | app (Maestro) | yes | Open the Edit form of S1. |
| TC-3212-RESEND-01 | TT-3212-09 | app (Maestro) | yes | Open the "Gửi lại thông tin đăng nhập" (resend login details) section on the Edit form. |
| TC-3213-DEACT-02 | TT-3213-03 | app (Maestro) | yes | Check the content of the suspend pop-up. |
| TC-3213-REACT-02 | TT-3213-04 | app (Maestro) | yes | Check the content of the activate pop-up. |
| TC-3214-UI-16 | TT-3214-02 | app (Maestro) | yes | Open the role selector in the create/edit user form. |
| TC-3214-CONS-05 | TT-3214-05 | app (Maestro) | yes | Check the phrases "Thêm Hỗ trợ viên", "Danh sách Hỗ trợ viên", "Người phụ trách: Hỗ trợ viên". |
| TC-3215-FARM-11 | TT-3215-03 | app (Maestro) | yes | Open/close the filter in both design states and apply a valid filter. |
| TC-3215-DETAIL-05 | TT-3215-04 | app (Maestro) | yes | Check the whole screen and any config response that may contain a create-pond action. |
| TC-3216-ALT-06 | TT-3216-02 | app (Maestro) | yes | Look at the crop info on the Alerts tab and try to tap/edit its fields. |
| TC-NFR-01 | TT-NFR-PERF | web/API (Playwright) | yes | Open DevTools > Network, enable Disable cache, log in and open the Dashboard. |
| TC-NFR-01 [API] | TT-NFR-PERF | web/API (Playwright) | yes | Open DevTools > Network, enable Disable cache, log in and open the Dashboard. |

