# Test Report — TT-3214-06: #3214 §4.6 Responsive and localization

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (13:59–14:00, machine time) · **Run:** 4
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell), 1366×768, vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/users · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** FAIL — RWD-01 FAIL (at 1366×768 the users table cuts off the action buttons, BUG-321406-01); RWD-06, RWD-07 BLOCKED (no second language, no test build); 5 PASS (PASS 5 · FAIL 1 · BLOCKED 2)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Account | log in as U1 / T1 (case data code) | U1 (MANAGER) and T1 (TECHNICIAN) are sent to /unauthorized on the admin web; the web cases ran as Admin (tools/agent-login.sh web Admin). P1 = U1's user (role key MANAGER, 'Lê Thanh Quản'), P2 = T1's user (TECHNICIAN, 'Trần Minh Kỹ') |
| Scope | web, iOS and Android | tester asked for the web part only; app (iOS/Android) checks of this task were not run |
| Login email / phone on screen | no login email in screenshots / video | emails and phone numbers blurred by an injected style (test browser only) |
| URL in video | address bar visible | headless recorder: URL badge added by JS at the bottom left |
| Smoke gate | TT-SMOKE passed on the same build | TT-SMOKE partial (SM-01..04 PASS); tester switched to web only |
| Viewports | desktop and tablet | 1366×768, 1920×1080, 768×1024, 1024×768 by resizing the headless browser |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3214-RWD-01 | Both labels show in full without breaking the layout or hiding actions. | table 1140 px in 1066 px container (screenshot 01-rwd-01-check-the-standard-desktop-viewport.png) | **FAIL** | [01](screenshots/01-rwd-01-check-the-standard-desktop-viewport.png) [V01](screenshots/01a-V01-start.png) [01b](screenshots/01b-rwd-01-desktop-1920.png) | BUG-321406-01 |
| 2 | TC-3214-RWD-02 | Tables, cards, dropdowns and badges display correctly; text wrap/ellipsis follows the design. | 768×1024 and 1024×768: cards wrap to 2–3 per row, filters shorten with '…', the table scrolls sideways (actions reached by scrolling); labels display in full | **PASS** | [02](screenshots/02-rwd-02-check-a-supported-tablet-viewport.png) [V01](screenshots/02a-V01-start.png) [02b](screenshots/02b-rwd-02-tablet-landscape-1024.png) |  |
| 3 | TC-3214-RWD-03 | Text does not overlap, does not hide icons/actions and does not break alignment. | 'Kỹ thuật tại hồ' badge wraps to 2 lines (90×54 px), no overflow, no overlap with the name or scope columns | **PASS** | [03](screenshots/03-rwd-03-check-narrow-components-with-the.png) [V01](screenshots/03a-V01-start.png) |  |
| 4 | TC-3214-RWD-04 | Containers resize or wrap correctly without truncating the meaning. | 'Vô hiệu hóa người dùng' popup for P2 shows 'Kỹ thuật tại hồ' and the 3-line block reason in full; closed with 'Hủy' | **PASS** | [04](screenshots/04-rwd-04-check-tooltips-popovers-modals-and.png) [V01](screenshots/04a-V01-start.png) |  |
| 5 | TC-3214-RWD-05 | The Vietnamese translation resource contains both new labels. | The admin web is Vietnamese only (no language switcher; <html lang='en'>); every H1 screen shows the new labels where roles appear | **PASS** | [05](screenshots/05-rwd-05-switch-the-language-to-vietnamese.png) [V01](screenshots/05a-V01-start.png) |  |
| 6 | TC-3214-RWD-06 | No unexpected fallback to "Quản lý"/"KTV"/"Kỹ thuật viên" or out-of-context Vietnamese; behaviour follows the localisation policy. | No other language: no switcher in the UI or /settings; with browser locale en-US the page stays in Vietnamese ('Hỗ trợ viên', 'Kỹ thuật tại hồ'). BA to confirm N/A | **BLOCKED** | [06](screenshots/06-rwd-06-switch-to-another-language-the.png) [V01](screenshots/06a-V01-start.png) |  |
| 7 | TC-3214-RWD-07 | Build/tests detect the error or the UI uses the defined fallback consistently; it does not silently revert to the old label. | Needs a test build with the translation key removed; labels are built into the deployed bundle and cannot be removed from the browser | **BLOCKED** | [07](screenshots/07-rwd-07-temporarily-remove-the-new-translation.png) [V01](screenshots/07a-V01-start.png) |  |
| 8 | TC-3214-RWD-08 | Vietnamese diacritics display and export correctly, with no encoding errors or odd characters. | Role cells are NFC Unicode ('Kỹ thuật tại hồ' 15 code points, 'Hỗ trợ viên' 11), font Inter with system fallbacks, copying the cell gives 'Kỹ thuật tại hồ' unchanged. No export holds role labels (TT-3214-03 FLOW-10) | **PASS** | [08](screenshots/08-rwd-08-check-font-encoding-copy-paste.png) [V01](screenshots/08a-V01-start.png) |  |

## Step results

### 1. TC-3214-RWD-01 · Happy · P1 → **FAIL**

Traces to: US-AU-004 · AC-02, AC-11 · NFR-12

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3214 §4.6 Responsive and localization. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/01a-V01-start.png) |
| 2 | Check the standard desktop viewport of the Admin website. | Both labels show in full without breaking the layout or hiding actions. | table 1140 px in 1066 px container | **FAIL** (extra shot 01b (1920)) | [01](screenshots/01-rwd-01-check-the-standard-desktop-viewport.png) |

### 2. TC-3214-RWD-02 · Happy · P1 → **PASS**

Traces to: US-AU-004 · AC-02, AC-11 · NFR-12

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.6 Responsive and localization. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/02a-V01-start.png) |
| 2 | Check a supported tablet viewport. | Tables, cards, dropdowns and badges display correctly; text wrap/ellipsis follows the design. | Labels readable, table scrolls | **PASS** (extra shot 02b (1024)) | [02](screenshots/02-rwd-02-check-a-supported-tablet-viewport.png) |

### 3. TC-3214-RWD-03 · Edge · P1 → **PASS**

Traces to: US-AU-004 · AC-02, AC-11 · NFR-12

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.6 Responsive and localization. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/03a-V01-start.png) |
| 2 | Check narrow components with the label "Kỹ thuật tại hồ". | Text does not overlap, does not hide icons/actions and does not break alignment. | Badge wraps cleanly | **PASS** | [03](screenshots/03-rwd-03-check-narrow-components-with-the.png) |

### 4. TC-3214-RWD-04 · Edge · P2 → **PASS**

Traces to: US-AU-004 · AC-02, AC-11 · NFR-12

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.6 Responsive and localization. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/04a-V01-start.png) |
| 2 | Check tooltips, popovers, modals and confirmations with long labels. | Containers resize or wrap correctly without truncating the meaning. | Popup sized to content | **PASS** | [04](screenshots/04-rwd-04-check-tooltips-popovers-modals-and.png) |

### 5. TC-3214-RWD-05 · Happy · P1 → **PASS**

Traces to: US-AU-004 · AC-02, AC-11 · NFR-12

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.6 Responsive and localization. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/05a-V01-start.png) |
| 2 | Switch the language to Vietnamese and open every H1 screen. | The Vietnamese translation resource contains both new labels. | Vietnamese UI has both labels | **PASS** (html lang attribute says 'en' though the text is Vietnamese) | [05](screenshots/05-rwd-05-switch-the-language-to-vietnamese.png) |

### 6. TC-3214-RWD-06 · Edge · P1 → **BLOCKED**

Traces to: US-AU-004 · AC-02, AC-11 · NFR-12

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.6 Responsive and localization. | The screen opens with no error message. | — | not recorded | [V01](screenshots/06a-V01-start.png) |
| 2 | Switch to another language the website supports and open the updated screens. | No unexpected fallback to "Quản lý"/"KTV"/"Kỹ thuật viên" or out-of-context Vietnamese; behaviour follows the localisation policy. | — | not recorded | [06](screenshots/06-rwd-06-switch-to-another-language-the.png) |

### 7. TC-3214-RWD-07 · Negative · P0 → **BLOCKED**

Traces to: US-AU-004 · AC-02, AC-11 · NFR-12

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.6 Responsive and localization. | The screen opens with no error message. | — | not recorded | [V01](screenshots/07a-V01-start.png) |
| 2 | Temporarily remove the new translation key in the test environment or mock a missing key. | Build/tests detect the error or the UI uses the defined fallback consistently; it does not silently revert to the old label. | — | not recorded | [07](screenshots/07-rwd-07-temporarily-remove-the-new-translation.png) |

### 8. TC-3214-RWD-08 · Happy · P2 → **PASS**

Traces to: US-AU-004 · AC-02, AC-11 · NFR-12

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.6 Responsive and localization. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/08a-V01-start.png) |
| 2 | Check font, encoding, copy/paste and export of Vietnamese text. | Vietnamese diacritics display and export correctly, with no encoding errors or odd characters. | Display and copy correct | **PASS** (export not checked: no export with role labels) | [08](screenshots/08-rwd-08-check-font-encoding-copy-paste.png) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: RWD-01 FAIL; RWD-06 and RWD-07 BLOCKED |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met: no data outside F1, no crash |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3214-06/`. | **Met** |

- **Video:** [video/TT-3214-06.mp4](video/TT-3214-06.mp4) — 57.9 s, 1366×768, 15 fps — Admin web 13:59–14:00: /users at 1366, 1920, 768, 1024 widths, badge, popup, settings; the en-US locale shot (06) was taken in a second browser outside the video; URL badge bottom left; email and phone blurred

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-321406-01 | TC-3214-RWD-01 | Admin web /users at 1366×768: action buttons cut off, horizontal scroll needed | Low | [01](screenshots/01-rwd-01-check-the-standard-desktop-viewport.png) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
