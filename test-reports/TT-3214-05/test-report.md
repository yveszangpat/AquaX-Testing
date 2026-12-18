# Test Report — TT-3214-05: #3214 §4.5 Consistency, spelling and wording

- **Tester / agent:** Claude Code (Opus 5.5), run for the QA intern · **Date:** 2026-12-17 (13:57–13:59, machine time) · **Run:** 4
- **Environment:** dev · **Build:** 1.0.0 (202609241355) · **Device:** Chromium (Playwright chrome-headless-shell), 1366×768, vi-VN, Asia/Ho_Chi_Minh; hand-run Playwright script · macOS · Node 24.5 · @playwright/test (repo playwright/) · Dev https://dev-admin-portal.aquax.vn
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/users, https://dev-admin-portal.aquax.vn/farms, https://dev-admin-portal.aquax.vn/ponds, https://dev-admin-portal.aquax.vn/iot-devices, https://dev-admin-portal.aquax.vn/reports, https://dev-admin-portal.aquax.vn/tickets, https://dev-admin-portal.aquax.vn/knowledge, https://dev-admin-portal.aquax.vn/activity-logs, https://dev-admin-portal.aquax.vn/alerts, https://dev-admin-portal.aquax.vn/notifications, https://dev-admin-portal.aquax.vn/settings, https://dev-admin-portal.aquax.vn/users/create · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** FAIL — CONS-02, 04, 06, 10 FAIL (old label 'kỹ thuật viên' next to 'Kỹ thuật tại hồ', BUG-321401-01); CONS-09 FAIL (users page crashes on a null role, BUG-321405-01); CONS-05 BLOCKED (phrases not in the UI); 4 PASS (PASS 4 · FAIL 5 · BLOCKED 1)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|
| Account | log in as U1 / T1 (case data code) | U1 (MANAGER) and T1 (TECHNICIAN) are sent to /unauthorized on the admin web; the web cases ran as Admin (tools/agent-login.sh web Admin). P1 = U1's user (role key MANAGER, 'Lê Thanh Quản'), P2 = T1's user (TECHNICIAN, 'Trần Minh Kỹ') |
| Scope | web, iOS and Android | tester asked for the web part only; app (iOS/Android) checks of this task were not run |
| Login email / phone on screen | no login email in screenshots / video | emails and phone numbers blurred by an injected style (test browser only) |
| URL in video | address bar visible | headless recorder: URL badge added by JS at the bottom left |
| API reads | call the API directly (Q-18) | no direct API call (Q-18 open); responses are the page's own requests captured in the test browser, token never stored |
| Smoke gate | TT-SMOKE passed on the same build | TT-SMOKE partial (SM-01..04 PASS); tester switched to web only |
| Faked API responses | the API returns unusual role values / errors | the users list response was changed in the test browser only (Playwright route); the real backend was not changed |

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3214-CONS-01 | The internal role Manager always shows the same label "Hỗ trợ viên". | Manager reads 'Hỗ trợ viên' in the list, detail badge, role filter, create / edit form and 'Vô hiệu hóa' popup; summary card 'HỖ TRỢ VIÊN' (card style); no notification names a Manager | **PASS** | [01](screenshots/01-cons-01-compare-the-manager-label-across.png) [V01](screenshots/01a-V01-start.png) |  |
| 2 | TC-3214-CONS-02 | The internal role Technician always shows the same label "Kỹ thuật tại hồ". | Technician reads 'Kỹ thuật tại hồ' in the list, detail, filter, form, /ponds and /settings, but 'kỹ thuật viên' on the /users card and button, the assign page (3×) and notifications (3×) | **FAIL** | [02](screenshots/02-cons-02-compare-the-technician-label-across.png) [V01](screenshots/02a-V01-start.png) | BUG-321401-01 (repeat) |
| 3 | TC-3214-CONS-03 | No current screen uses both "Hỗ trợ viên" and "Quản lý" for Manager. | Text scan of 12 admin pages: 'Hỗ trợ viên' on /users only; 'Quản lý' never used as a role label (only as the verb in titles) | **PASS** | [03](screenshots/03-cons-03-scan-the-whole-admin-website.png) [V01](screenshots/03a-V01-start.png) |  |
| 4 | TC-3214-CONS-04 | No current screen uses "Kỹ thuật tại hồ", "KTV" and "Kỹ thuật viên" together for Technician. | /users shows 'Kỹ thuật tại hồ' (row) together with 'KỸ THUẬT VIÊN' (card) and 'Gán kỹ thuật viên' (button); /users/assign-technician 'kỹ thuật viên' 3×; 'KTV' only in QA ticket titles | **FAIL** | [04](screenshots/04-cons-04-scan-the-whole-admin-website.png) [V01](screenshots/04a-V01-start.png) | BUG-321401-01 (repeat) |
| 5 | TC-3214-CONS-05 | Phrases are grammatical, with correct spacing and capitalisation. | The phrases 'Thêm Hỗ trợ viên', 'Danh sách Hỗ trợ viên' and 'Người phụ trách: Hỗ trợ viên' do not exist in the admin web; the label appears only as a badge / card / popup line ('Lê Thanh Quản · Hỗ trợ viên'), all correct. BA to confirm N/A | **BLOCKED** | [05](screenshots/05-cons-05-check-the-phrases-them-ho.png) [V01](screenshots/05a-V01-start.png) |  |
| 6 | TC-3214-CONS-06 | Sentences are grammatical and the phrase is not split incorrectly. | Settings sentence 'Cài đặt SLA, tự động phân công Kỹ thuật tại hồ và leo thang khi quá hạn phản hồi' is fine, but assignment sentences use the old label ('Phân công kỹ thuật viên cho nông trại và hồ'); no ticket or report sentence uses the label | **FAIL** | [06](screenshots/06-cons-06-check-sentences-with-the-label.png) [V01](screenshots/06a-V01-start.png) | BUG-321401-01 (repeat) |
| 7 | TC-3214-CONS-07 | Statuses are not mistakenly replaced by a role label or by "Hỗ trợ viên"/"Kỹ thuật tại hồ". | Statuses stay statuses: /users 'Hoạt động', /iot-devices 'Online'; no status replaced by a role label | **PASS** | [07](screenshots/07-cons-07-check-active-inactive-online-offline.png) [V01](screenshots/07a-V01-start.png) |  |
| 8 | TC-3214-CONS-08 | Only "Hỗ trợ viên" and "Kỹ thuật tại hồ" are used; no wrong diacritics, lower case or extra spaces. | Every new-label text node is exactly 'Hỗ trợ viên' or 'Kỹ thuật tại hồ' (plus the upper-case card 'HỖ TRỢ VIÊN'), NFC-encoded, no double spaces | **PASS** | [08](screenshots/08-cons-08-check-casing-vietnamese-diacritics-and.png) [V01](screenshots/08a-V01-start.png) |  |
| 9 | TC-3214-CONS-09 | No label carried over from the previous row; no undefined/null or wrong-role fallback. | (faked roles null) the whole /users page 404 (screenshot 09-cons-09-check-the-label-for-empty.png) | **FAIL** | [09](screenshots/09-cons-09-check-the-label-for-empty.png) [V01](screenshots/09a-V01-start.png) | BUG-321405-01 |
| 10 | TC-3214-CONS-10 | The new labels are consistent across static text, dynamic text, config labels, i18n and sample data. | Content scan of the 12 admin pages (static and dynamic text): new labels in list / detail / filter / form / settings / ponds, old label on the users card, assign page and notifications | **FAIL** | [10](screenshots/10-cons-10-run-visual-content-snapshots-for.png) [V01](screenshots/10a-V01-start.png) | BUG-321401-01 (repeat) |

## Step results

### 1. TC-3214-CONS-01 · Happy · P0 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/01a-V01-start.png) |
| 2 | Compare the Manager label across navigation, list, detail, filter, form and notification. | The internal role Manager always shows the same label "Hỗ trợ viên". | Same label in list, detail, filter, form, popup | **PASS** | [01](screenshots/01-cons-01-compare-the-manager-label-across.png) |

### 2. TC-3214-CONS-02 · Happy · P0 → **FAIL**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/02a-V01-start.png) |
| 2 | Compare the Technician label across navigation, list, detail, filter, form and notification. | The internal role Technician always shows the same label "Kỹ thuật tại hồ". | Two labels for the same role | **FAIL** | [02](screenshots/02-cons-02-compare-the-technician-label-across.png) |

### 3. TC-3214-CONS-03 · Negative · P0 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/03a-V01-start.png) |
| 2 | Scan the whole Admin website after the release using the H1 inventory or a source/UI snapshot search. | No current screen uses both "Hỗ trợ viên" and "Quản lý" for Manager. | No page mixes 'Hỗ trợ viên' and 'Quản lý' for Manager | **PASS** | [03](screenshots/03-cons-03-scan-the-whole-admin-website.png) |

### 4. TC-3214-CONS-04 · Negative · P0 → **FAIL**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/04a-V01-start.png) |
| 2 | Scan the whole Admin website after the release using the H1 inventory. | No current screen uses "Kỹ thuật tại hồ", "KTV" and "Kỹ thuật viên" together for Technician. | /users mixes 'Kỹ thuật tại hồ' and 'kỹ thuật viên' | **FAIL** | [04](screenshots/04-cons-04-scan-the-whole-admin-website.png) |

### 5. TC-3214-CONS-05 · Happy · P1 → **BLOCKED**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | — | not recorded | [V01](screenshots/05a-V01-start.png) |
| 2 | Check the phrases "Thêm Hỗ trợ viên", "Danh sách Hỗ trợ viên", "Người phụ trách: Hỗ trợ viên". | Phrases are grammatical, with correct spacing and capitalisation. | — | not recorded | [05](screenshots/05-cons-05-check-the-phrases-them-ho.png) |

### 6. TC-3214-CONS-06 · Happy · P1 → **FAIL**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/06a-V01-start.png) |
| 2 | Check sentences with the label "Kỹ thuật tại hồ" in assignment, ticket and report. | Sentences are grammatical and the phrase is not split incorrectly. | Assignment text uses 'kỹ thuật viên' | **FAIL** | [06](screenshots/06-cons-06-check-sentences-with-the-label.png) |

### 7. TC-3214-CONS-07 · Negative · P1 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/07a-V01-start.png) |
| 2 | Check Active/Inactive, Online/Offline and Assignment statuses on the same screen. | Statuses are not mistakenly replaced by a role label or by "Hỗ trợ viên"/"Kỹ thuật tại hồ". | Status and role columns separate | **PASS** | [07](screenshots/07-cons-07-check-active-inactive-online-offline.png) |

### 8. TC-3214-CONS-08 · Happy · P1 → **PASS**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/08a-V01-start.png) |
| 2 | Check casing, Vietnamese diacritics and whitespace of both labels across all outputs. | Only "Hỗ trợ viên" and "Kỹ thuật tại hồ" are used; no wrong diacritics, lower case or extra spaces. | Diacritics, casing and spacing correct | **PASS** | [08](screenshots/08-cons-08-check-casing-vietnamese-diacritics-and.png) |

### 9. TC-3214-CONS-09 · Edge · P1 → **FAIL**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/09a-V01-start.png) |
| 2 | Check the label for empty/null data and across many consecutive rows. | No label carried over from the previous row; no undefined/null or wrong-role fallback. | (faked roles null) the whole /users page 404 | **FAIL** (response faked in the test browser; attachment 09b) | [09](screenshots/09-cons-09-check-the-label-for-empty.png) |

### 10. TC-3214-CONS-10 · Happy · P1 → **FAIL**

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | Admin on /users, no error | **PASS** | [V01](screenshots/10a-V01-start.png) |
| 2 | Run visual/content snapshots for the H1 modules. | The new labels are consistent across static text, dynamic text, config labels, i18n and sample data. | Not consistent across static and dynamic text | **FAIL** | [10](screenshots/10-cons-10-run-visual-content-snapshots-for.png) |

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Not met: 5 FAIL (4 × BUG-321401-01, 1 × BUG-321405-01) |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Not met: faked null role crashes the users page; no data outside F1 |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3214-05/`. | **Met** |

- **Video:** [video/TT-3214-05.mp4](video/TT-3214-05.mp4) — 111.5 s, 1366×768, 15 fps — Admin web 13:57–13:59: 12-page scan, filter, cancelled popup, settings, IoT devices, faked users list (crash); URL badge bottom left; email and phone blurred

## Bugs found

Bug ID = this report's ID (BUG-/OBS-<TASK>-NN); Bugs List = the row ID once it is in the team sheet.

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|
| BUG-321405-01 | TC-3214-CONS-09 | Admin web /users: the whole page crashes when one user in the list has roles null | High | `screenshots/09-cons-09-check-the-label-for-empty.png, attachments/09b-cons-09-mocked-list.json` (missing) | not logged |
| BUG-321401-01 (repeat) | TC-3214-CONS-02 | Technician reads 'Kỹ thuật tại hồ' in the list, detail, filter, form, /ponds and /settings, but 'kỹ thuật viên' on the /users card and button, the assign page (3×) and notifications (3×) | | [02](screenshots/02-cons-02-compare-the-technician-label-across.png) | not logged |
| BUG-321401-01 (repeat) | TC-3214-CONS-04 | /users shows 'Kỹ thuật tại hồ' (row) together with 'KỸ THUẬT VIÊN' (card) and 'Gán kỹ thuật viên' (button); /users/assign-technician 'kỹ thuật viên' 3×; 'KTV' only in QA ticket titles | | [04](screenshots/04-cons-04-scan-the-whole-admin-website.png) | not logged |
| BUG-321401-01 (repeat) | TC-3214-CONS-06 | Settings sentence 'Cài đặt SLA, tự động phân công Kỹ thuật tại hồ và leo thang khi quá hạn phản hồi' is fine, but assignment sentences use the old label ('Phân công kỹ thuật viên cho nông trại và hồ'); no ticket or report sentence uses the label | | [06](screenshots/06-cons-06-check-sentences-with-the-label.png) | not logged |
| BUG-321401-01 (repeat) | TC-3214-CONS-10 | Content scan of the 12 admin pages (static and dynamic text): new labels in list / detail / filter / form / settings / ponds, old label on the users card, assign page and notifications | | [10](screenshots/10-cons-10-run-visual-content-snapshots-for.png) | not logged |

## Notes

- No application code or data was changed to make a case pass.
- Written by tools/write-reports.py from agent-results.json · logs: [agent-results.json](agent-results.json). Tester: check every FAIL against the screenshots and video, log real bugs, clear every BLOCKED.
