# Real-iPhone cases (tester on a real phone)

These cases need push notifications, the camera or offline / background behaviour, which the iOS Simulator
cannot reproduce. They were picked automatically from the tasks whose Surface says "+ real iPhone" by
keywords in the steps; move a case to Maestro if it turns out not to need a real phone.

Evidence goes to `test-reports/<Task-ID>/` with exactly the names below (screenshots from the phone: side button + volume up, then AirDrop to the Mac and rename).

## TT-3187-02 — #3187 §4.2 Global notifications switch

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-3187-GLOBAL-01 | P1 | 1. Global push is on; tap to turn it off. | The toggle turns off and the modal shows push is disabled for all categories. | `screenshots/01-global-01-global-push-is-on-tap.png` |
| TC-3187-GLOBAL-02 | P0 | 1. Global is off; E1 of C1 occurs. | No push is sent, but the notification is still created/saved and shown in-app to the recipient. | `screenshots/02-global-02-global-is-off-e1-of.png` |
| TC-3187-GLOBAL-03 | P0 | 1. Global is off; E1 events of C1–C6 occur in turn. | No category sends push; every valid notification is still saved in-app. | `screenshots/03-global-03-global-is-off-e1-events.png` |

## TT-3187-06 — #3187 §4.6 Push delivery and recipient evaluation

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-3187-DELIVERY-01 | P0 | 1. Valid recipient, global on, category on, outside DND. | The notification is saved in-app and push is sent to the correct device/user. | `screenshots/01-delivery-01-valid-recipient-global-on-category.png` |
| TC-3187-DELIVERY-03 | P0 | 1. Global off, all categories on, outside DND. | No push; valid notifications are still saved in-app. | `screenshots/03-delivery-03-global-off-all-categories-on.png` |
| TC-3187-DELIVERY-04 | P0 | 1. Global on, the matching category off, outside DND. | No push for that category; still saved in-app. | `screenshots/04-delivery-04-global-on-the-matching-category.png` |
| TC-3187-DELIVERY-05 | P0 | 1. Global on, category on, inside DND. | No push; still saved in-app. | `screenshots/05-delivery-05-global-on-category-on-inside.png` |
| TC-3187-DELIVERY-09 | P1 | 1. The push token is invalid/no permission on the device. | The delivery error is handled separately; the in-app notification is not deleted and read status is unchanged. | `screenshots/09-delivery-09-the-push-token-is-invalid.png` |
| TC-3187-DELIVERY-10 | P1 | 1. A push is blocked; open the app afterwards. | The notification still appears in the list with the correct category/time/content. | `screenshots/10-delivery-10-a-push-is-blocked-open.png` |
| TC-3187-DELIVERY-11 | P1 | 1. An unmapped category event E2. | No push outside the fallback policy; clear log/error and no crash. | `screenshots/11-delivery-11-an-unmapped-category-event-e2.png` |
| TC-3187-DELIVERY-13 | P2 | 1. The push service is temporarily unavailable. | The notification is still saved in-app; the delivery error does not lose the event. | `screenshots/13-delivery-13-the-push-service-is-temporarily.png` |
| TC-3187-DELIVERY-16 | P1 | 1. Category/global/DND config all correctly on, with a recipient. | Push is sent only when all conditions are valid. | `screenshots/16-delivery-16-category-global-dnd-config-all.png` |

## TT-3187-07 — #3187 §4.7 Notification List and existing actions preserved

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-3187-LIST-04 | P1 | 1. An unread notification whose push was blocked. | The unread count still increases/stays correct until the user reads/marks it. | `screenshots/04-list-04-an-unread-notification-whose-push.png` |
| TC-3187-LIST-06 | P1 | 1. Open a notification's detail after its push was blocked. | Opens the correct content and context per permission. | `screenshots/06-list-06-open-a-notification-s-detail.png` |
| TC-3187-LIST-10 | P2 | 1. Settings save succeeds, then refresh the list. | The notification list keeps its history and valid unread state; it is not reset/hidden by the push setting. | `screenshots/10-list-10-settings-save-succeeds-then-refresh.png` |

## TT-3195-05 — #3195 §4.5 Water quality indicators

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-3195-WATER-09 | P1 | 1. A sensor is offline/has no value. | Shows "Không có dữ liệu" (no data)/Offline, not a fake 0. | `screenshots/09-water-09-a-sensor-is-offline-has.png` |

## TT-3195-06 — #3195 §4.6 Devices and displayed status

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-3195-DEVICE-02 | P1 | 1. Check Online, Offline and Error. | The three states are clearly distinguished per the backend. | `screenshots/02-device-02-check-online-offline-and-error.png` |

## TT-3195-09 — #3195 §4.9 Deleting a device by swiping left

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-3195-DELETE-02 | P1 | 1. Tap delete while D2 is Offline. | The app checks the latest status, then opens the "Xóa thiết bị" (delete device) pop-up. | `screenshots/02-delete-02-tap-delete-while-d2-is.png` |
| TC-3195-DELETE-04 | P1 | 1. Tap "Hủy" in the Offline pop-up. | The pop-up closes; D2 stays in the list and the mapping is unchanged. | `screenshots/04-delete-04-tap-huy-in-the-offline.png` |

## TT-3195-10 — #3195 §4.10 Sensor calibration and related section

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-3195-CAL-05 | P1 | 1. The sensor is unmapped/offline or the calibration module fails. | Shows an unavailable/error state; no fake success. | `screenshots/05-cal-05-the-sensor-is-unmapped-offline.png` |

## TT-3196-05 — #3196 §4.5 Water quality indicators

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-3196-WATER-09 | P1 | 1. Sensor W2 is offline or has no value. | Shows "Không có dữ liệu"/Offline accordingly, not 0 as a real measurement. | `screenshots/09-water-09-sensor-w2-is-offline-or.png` |

## TT-3196-06 — #3196 §4.6 Devices

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-3196-DEVICE-02 | P1 | 1. Check D1 Online and D2 Offline/Error. | Statuses are clearly distinguished per the backend. | `screenshots/02-device-02-check-d1-online-and-d2.png` |

## TT-3197-02 — #3197 §4.2 Device display and control status

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-3197-DEVICE-02 | P1 | 1. Check D1 Online and D2 Offline/Error. | Each device's status matches the backend; devices and connection statuses are not confused. | `screenshots/02-device-02-check-d1-online-and-d2.png` |
| TC-3197-DEVICE-08 | P0 | 1. D2 is Offline/Error and the user taps the switch. | The command flow does not open or is blocked before submit; a clear reason is shown. | `screenshots/08-device-08-d2-is-offline-error-and.png` |
| TC-3197-DEVICE-09 | P1 | 1. The device goes Offline after the UI loaded but before confirming. | The backend rechecks; no command is sent if the device is no longer eligible. | `screenshots/09-device-09-the-device-goes-offline-after.png` |
| TC-3197-DEVICE-10 | P1 | 1. The device comes back Online after Offline and the user tries again. | Control reopens per the new response; the old error state is not used after a successful refresh. | `screenshots/10-device-10-the-device-comes-back-online.png` |

## TT-3197-05 — #3197 §4.5 Sensor calibration modal

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-3197-CALMODAL-06 | P0 | 1. S2 is unmapped, Offline or Error. | Shows the sensor as unavailable and blocks calibration submit. | `screenshots/06-calmodal-06-s2-is-unmapped-offline-or.png` |

## TT-3197-07 — #3197 §4.7 Running calibration and refreshing data

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-3197-CAL-06 | P1 | 1. The backend returns Failed because the sensor is Offline/Error. | The user's input is kept, the sensor shows unavailable/error, and nothing is updated as success. | `screenshots/06-cal-06-the-backend-returns-failed-because.png` |

## TT-3198-02 — #3198 §4.2 Devices & Sensors section and online overview

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-3198-SECTION-06 | P0 | 1. D1 is powered ON but its connection is Offline/Error. | D1 is not counted as Online if the business rule is based on connection status. | `screenshots/06-section-06-d1-is-powered-on-but.png` |
| TC-3198-SECTION-08 | P1 | 1. Check each device/sensor row. | Shows the correct name, type, Online/Offline and last update time. | `screenshots/08-section-08-check-each-device-sensor-row.png` |
| TC-3198-SECTION-09 | P1 | 1. Check the icons of D1 and D2. | The icon is in the right position; neutral visual state for normal devices and warning/red for Offline/problem devices if the design requires. | `screenshots/09-section-09-check-the-icons-of-d1.png` |
| TC-3198-SECTION-11 | P1 | 1. With many devices in the list, check the order after refresh. | Keeps the backend/current rule order; if Offline/warning is prioritised, it is applied consistently with no random reordering. | `screenshots/11-section-11-with-many-devices-in-the.png` |

## TT-3211-04 — #3211 §4.4 Member card and displayed data

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-3211-CARD-07 | P0 | 1. Compare the "Hoạt động" status with online/offline status if the backend has presence data. | The card does not treat "Hoạt động" as Online or "Không HĐ" as Offline unless the product defines it so. | `screenshots/07-card-07-compare-the-hoat-dong-status.png` |

## TT-3214-05 — #3214 §4.5 Consistency, spelling and wording

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-3214-CONS-07 | P1 | 1. Check Active/Inactive, Online/Offline and Assignment statuses on the same screen. | Statuses are not mistakenly replaced by a role label or by "Hỗ trợ viên"/"Kỹ thuật tại hồ". | `screenshots/07-cons-07-check-active-inactive-online-offline.png` |

## TT-3215-01 — #3215 §4.1 Access, role and data scope

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-3215-AUTH-09 | P0 | 1. Open F1 as U1, deactivate the account or revoke the role, then resume the app from background. | The app rechecks session/role and blocks further data/actions per policy. | `screenshots/11-auth-09-open-f1-as-u1-deactivate.png` |
| TC-3215-AUTH-10 | P0 | 1. Use the offline cache or back stack to reopen F3/P3 after access was revoked. | Cache/deep link do not bypass authorization. The app renders no out-of-scope data and blocks unauthorised navigation. | `screenshots/12-auth-10-use-the-offline-cache-or.png` |

## TT-3216-06 — #3216 §4.6 Loading, empty, error, freshness and recovery

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-3216-COM-09 | P0 | 1. After the assignment is revoked or the account deactivated, use cache/offline data and try a mutation. | Cache may be shown per policy but cannot be used for mutations. The next action is blocked and no new data is created. | `screenshots/09-com-09-after-the-assignment-is-revoked.png` |

## TT-INT-02 — Device offline → notification → escalation after T2

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-INT-02 | P0 | 1. Stop a P1 device's data beyond the offline time.<br>2. Do not handle it within T2 minutes. | The cross-module flow completes with consistent data at every step. | `screenshots/01-int-02-stop-a-p1-device-s.png`<br>`screenshots/02-int-02-do-not-handle-it-within.png` |

## TT-INT-06 — Tapping a push after losing permission does not open the detail

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-INT-06 | P0 | 1. Create an event for P1 so U1 gets a push; do not open it.<br>2. O1 revokes P1 from U1.<br>3. U1 taps the push. | The cross-module flow completes with consistent data at every step. | `screenshots/01-int-06-create-an-event-for-p1.png`<br>`screenshots/02-int-06-o1-revokes-p1-from-u1.png`<br>`screenshots/03-int-06-u1-taps-the-push.png` |

## TT-INT-08 — An out-of-scope device going offline does not notify out-of-scope users

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-INT-08 | P0 | 1. Stop D3's data beyond the offline time.<br>2. Open the notification list and Alerts tab as U1. | Connection-alert recipients are limited to the scope. | `screenshots/01-int-08-stop-d3-s-data-beyond.png`<br>`screenshots/02-int-08-open-the-notification-list-and.png` |

## TT-NFR-OPS — NFR – offline sync and audit log

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-NFR-08 | P1 | 1. Turn on Airplane mode and enter 2 feeding records for P1.<br>2. Turn off Airplane mode, wait for sync, open the history in the app and on the web. | Full sync with no duplicates, or the app clearly says offline is not supported (report to BA). | `screenshots/01-nfr-08-turn-on-airplane-mode-and.png`<br>`screenshots/02-nfr-08-turn-off-airplane-mode-wait.png` |

## TT-NFR-PERF — NFR – performance and delivery time

| Case | P | Steps | Expected | Evidence |
|---|---|---|---|---|
| TC-NFR-07 | P1 | 1. Create an event that notifies U1 (e.g. create an incident for P1); note time t0.<br>2. Note when the push appears on the iPhone (t1) and the in-app item (t2); repeat 5 times. | Push and in-app ≤ 30 s. | `screenshots/08-nfr-07-create-an-event-that-notifies.png`<br>`screenshots/09-nfr-07-note-when-the-push-appears.png` |

Total: 42 cases.
