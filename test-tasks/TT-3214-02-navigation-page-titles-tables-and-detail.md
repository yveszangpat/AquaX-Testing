# TT-3214-02 — #3214 §4.2 Navigation, page titles, tables and detail UI

| Item | Value |
|---|---|
| Test task | **TT-3214-02** · 20 cases |
| Source | Ticket #3214 – Rename roles Manager → "Hỗ trợ viên" (pond assistant), Technician → "Kỹ thuật tại hồ" (on-site technician) · §4.2 Navigation, page titles, tables and detail UI · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | Web – browser, run by the agent (helpers: `playwright/`); iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P1 (cases: P0 0 · P1 17 · P2 3) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/users**, **https://dev-admin-portal.aquax.vn/farms**, **https://dev-admin-portal.aquax.vn/ponds**, **https://dev-admin-portal.aquax.vn/iot-devices**, **https://dev-admin-portal.aquax.vn/reports**, **https://dev-admin-portal.aquax.vn/tickets**, **https://dev-admin-portal.aquax.vn/knowledge**, **https://dev-admin-portal.aquax.vn/activity-logs**, **https://dev-admin-portal.aquax.vn/alerts**, **https://dev-admin-portal.aquax.vn/notifications**, **https://dev-admin-portal.aquax.vn/settings**, **https://dev-admin-portal.aquax.vn/users/create** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` |
| Evidence folder | `test-reports/TT-3214-02/` (Android: `test-reports/android/TT-3214-02/`) |
| Traceability | US-AU-004 · AC-02 · FR-01-004 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | one recording of the run (recommended) |
| Status | pending |

## 1. Goal

Prove that **navigation, page titles, tables and detail ui** in ticket #3214 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. Web: `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
4. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3214-02/`.
5. The web opens without error at **https://dev-admin-portal.aquax.vn/users**, **https://dev-admin-portal.aquax.vn/farms**, **https://dev-admin-portal.aquax.vn/ponds**, **https://dev-admin-portal.aquax.vn/iot-devices**, **https://dev-admin-portal.aquax.vn/reports**, **https://dev-admin-portal.aquax.vn/tickets**, **https://dev-admin-portal.aquax.vn/knowledge**, **https://dev-admin-portal.aquax.vn/activity-logs**, **https://dev-admin-portal.aquax.vn/alerts**, **https://dev-admin-portal.aquax.vn/notifications**, **https://dev-admin-portal.aquax.vn/settings**, **https://dev-admin-portal.aquax.vn/users/create**.
6. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
7. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
8. Dev / UAT only, never production; never the App Store demo accounts.
9. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`) / `./tools/agent-login.sh web <code>` (saved web session). The password goes from the env file straight to the app or browser and is never shown.
10. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **P1**: pond of F1 assigned to U1.
- **P2**: pond of F1 assigned to U1.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3214-UI-01 | Happy | P1 | 1. Open navigation with a menu or module that mentions Manager. | The menu/label shows "Hỗ trợ viên" with correct spelling and casing. | `screenshots/01-ui-01-open-navigation-with-a-menu.png` |
| 2 | TC-3214-UI-02 | Happy | P1 | 1. Open navigation with a menu or module that mentions Technician. | The menu/label shows "Kỹ thuật tại hồ" with correct spelling and casing. | `screenshots/02-ui-02-open-navigation-with-a-menu.png` |
| 3 | TC-3214-UI-03 | Happy | P1 | 1. Open a page title that mentions Manager or a Manager list. | The page title uses "Hỗ trợ viên". The sentence remains grammatical. | `screenshots/03-ui-03-open-a-page-title-that.png` |
| 4 | TC-3214-UI-04 | Happy | P1 | 1. Open a page title that mentions Technician or a Technician list. | The page title uses "Kỹ thuật tại hồ". The sentence remains grammatical. | `screenshots/04-ui-04-open-a-page-title-that.png` |
| 5 | TC-3214-UI-05 | Happy | P1 | 1. Check breadcrumbs related to Manager and Technician. | Breadcrumbs use the new labels, consistent with the page title. | `screenshots/05-ui-05-check-breadcrumbs-related-to-manager.png` |
| 6 | TC-3214-UI-06 | Happy | P1 | 1. Open a tab related to the role/user list. | The tab label uses "Hỗ trợ viên" or "Kỹ thuật tại hồ" for the corresponding role. | `screenshots/06-ui-06-open-a-tab-related-to.png` |
| 7 | TC-3214-UI-07 | Happy | P1 | 1. Open a table with a role or person-in-charge column that is Manager. | The table column/cell shows "Hỗ trợ viên". | `screenshots/07-ui-07-open-a-table-with-a.png` |
| 8 | TC-3214-UI-08 | Happy | P1 | 1. Open a table with a role or person-in-charge column that is Technician. | The table column/cell shows "Kỹ thuật tại hồ". | `screenshots/08-ui-08-open-a-table-with-a.png` |
| 9 | TC-3214-UI-09 | Happy | P1 | 1. Open P1's user card/profile card. | The card shows "Hỗ trợ viên"; other information is unchanged. | `screenshots/09-ui-09-open-p1-s-user-card.png` |
| 10 | TC-3214-UI-10 | Happy | P1 | 1. Open P2's user card/profile card. | The card shows "Kỹ thuật tại hồ"; other information is unchanged. | `screenshots/10-ui-10-open-p2-s-user-card.png` |
| 11 | TC-3214-UI-11 | Happy | P1 | 1. Open a detail view with a Manager role badge. | The badge shows "Hỗ trợ viên", not the old label or the raw key. | `screenshots/11-ui-11-open-a-detail-view-with.png` |
| 12 | TC-3214-UI-12 | Happy | P1 | 1. Open a detail view with a Technician role badge. | The badge shows "Kỹ thuật tại hồ", not "KTV" or "Kỹ thuật viên". | `screenshots/12-ui-12-open-a-detail-view-with.png` |
| 13 | TC-3214-UI-13 | Edge | P2 | 1. Open a narrow table with many role rows. | The new label does not break the table; wrap/ellipsis follows the design and does not hide data/actions. | `screenshots/13-ui-13-open-a-narrow-table-with.png` |
| 14 | TC-3214-UI-14 | Happy | P1 | 1. Open the role filter and the role dropdown. | Options show Manager → "Hỗ trợ viên" and Technician → "Kỹ thuật tại hồ". | `screenshots/14-ui-14-open-the-role-filter-and.png` |
| 15 | TC-3214-UI-15 | Happy | P1 | 1. Open search suggestions/autocomplete by role. | Suggestions show the new label but the query still uses the correct internal value. | `screenshots/15-ui-15-open-search-suggestions-autocomplete-by.png` |
| 16 | TC-3214-UI-16 | Happy | P1 | 1. Open the role selector in the create/edit user form. | The selector uses the new names. Choosing "Hỗ trợ viên" still sends Manager; choosing "Kỹ thuật tại hồ" still sends Technician. | `screenshots/16-ui-16-open-the-role-selector-in.png` |
| 17 | TC-3214-UI-17 | Happy | P1 | 1. Open a modal/confirmation popup that mentions Manager. | The content uses "Hỗ trợ viên" and the action/behaviour is unchanged. | `screenshots/17-ui-17-open-a-modal-confirmation-popup.png` |
| 18 | TC-3214-UI-18 | Happy | P1 | 1. Open a modal/confirmation popup that mentions Technician. | The content uses "Kỹ thuật tại hồ" and the action/behaviour is unchanged. | `screenshots/18-ui-18-open-a-modal-confirmation-popup.png` |
| 19 | TC-3214-UI-19 | Happy | P2 | 1. Hover/focus a tooltip, placeholder, helper text or validation message containing a role label. | The new label appears consistently, the sentence is grammatical and the old label is gone. | `screenshots/19-ui-19-hover-focus-a-tooltip-placeholder.png` |
| 20 | TC-3214-UI-20 | Happy | P2 | 1. Open an empty, loading or error state, toast or notification that mentions a role. | All content uses the new label, not only the success state. | `screenshots/20-ui-20-open-an-empty-loading-or.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3214-UI-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open navigation with a menu or module that mentions Manager. | The menu/label shows "Hỗ trợ viên" with correct spelling and casing. | V02 `screenshots/01-ui-01-open-navigation-with-a-menu.png` |

#### 4.2 TC-3214-UI-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Open navigation with a menu or module that mentions Technician. | The menu/label shows "Kỹ thuật tại hồ" with correct spelling and casing. | V02 `screenshots/02-ui-02-open-navigation-with-a-menu.png` |

#### 4.3 TC-3214-UI-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Open a page title that mentions Manager or a Manager list. | The page title uses "Hỗ trợ viên". The sentence remains grammatical. | V02 `screenshots/03-ui-03-open-a-page-title-that.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/03b-V03-after-reload.png` |

#### 4.4 TC-3214-UI-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Open a page title that mentions Technician or a Technician list. | The page title uses "Kỹ thuật tại hồ". The sentence remains grammatical. | V02 `screenshots/04-ui-04-open-a-page-title-that.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/04b-V03-after-reload.png` |

#### 4.5 TC-3214-UI-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Check breadcrumbs related to Manager and Technician. | Breadcrumbs use the new labels, consistent with the page title. | V02 `screenshots/05-ui-05-check-breadcrumbs-related-to-manager.png` |

#### 4.6 TC-3214-UI-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Open a tab related to the role/user list. | The tab label uses "Hỗ trợ viên" or "Kỹ thuật tại hồ" for the corresponding role. | V02 `screenshots/06-ui-06-open-a-tab-related-to.png` |

#### 4.7 TC-3214-UI-07 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Open a table with a role or person-in-charge column that is Manager. | The table column/cell shows "Hỗ trợ viên". | V02 `screenshots/07-ui-07-open-a-table-with-a.png` |

#### 4.8 TC-3214-UI-08 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Open a table with a role or person-in-charge column that is Technician. | The table column/cell shows "Kỹ thuật tại hồ". | V02 `screenshots/08-ui-08-open-a-table-with-a.png` |

#### 4.9 TC-3214-UI-09 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Open P1's user card/profile card. | The card shows "Hỗ trợ viên"; other information is unchanged. | V02 `screenshots/09-ui-09-open-p1-s-user-card.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/09b-V03-after-reload.png` |

#### 4.10 TC-3214-UI-10 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Open P2's user card/profile card. | The card shows "Kỹ thuật tại hồ"; other information is unchanged. | V02 `screenshots/10-ui-10-open-p2-s-user-card.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/10b-V03-after-reload.png` |

#### 4.11 TC-3214-UI-11 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Open a detail view with a Manager role badge. | The badge shows "Hỗ trợ viên", not the old label or the raw key. | V02 `screenshots/11-ui-11-open-a-detail-view-with.png` |

#### 4.12 TC-3214-UI-12 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Open a detail view with a Technician role badge. | The badge shows "Kỹ thuật tại hồ", not "KTV" or "Kỹ thuật viên". | V02 `screenshots/12-ui-12-open-a-detail-view-with.png` |

#### 4.13 TC-3214-UI-13 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | V01 `screenshots/13a-V01-start.png` |
| 2 | Open a narrow table with many role rows. | The new label does not break the table; wrap/ellipsis follows the design and does not hide data/actions. | V02 `screenshots/13-ui-13-open-a-narrow-table-with.png` |

#### 4.14 TC-3214-UI-14 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | V01 `screenshots/14a-V01-start.png` |
| 2 | Open the role filter and the role dropdown. | Options show Manager → "Hỗ trợ viên" and Technician → "Kỹ thuật tại hồ". | V02 `screenshots/14-ui-14-open-the-role-filter-and.png` |

#### 4.15 TC-3214-UI-15 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | V01 `screenshots/15a-V01-start.png` |
| 2 | Open search suggestions/autocomplete by role. | Suggestions show the new label but the query still uses the correct internal value. | V02 `screenshots/15-ui-15-open-search-suggestions-autocomplete-by.png` |

#### 4.16 TC-3214-UI-16 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | V01 `screenshots/16a-V01-start.png` |
| 2 | Open the role selector in the create/edit user form. | The selector uses the new names. Choosing "Hỗ trợ viên" still sends Manager; choosing "Kỹ thuật tại hồ" still sends Technician. | V02 `screenshots/16-ui-16-open-the-role-selector-in.png` |

#### 4.17 TC-3214-UI-17 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | V01 `screenshots/17a-V01-start.png` |
| 2 | Open a modal/confirmation popup that mentions Manager. | The content uses "Hỗ trợ viên" and the action/behaviour is unchanged. | V02 `screenshots/17-ui-17-open-a-modal-confirmation-popup.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/17b-V03-after-reload.png` |

#### 4.18 TC-3214-UI-18 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | V01 `screenshots/18a-V01-start.png` |
| 2 | Open a modal/confirmation popup that mentions Technician. | The content uses "Kỹ thuật tại hồ" and the action/behaviour is unchanged. | V02 `screenshots/18-ui-18-open-a-modal-confirmation-popup.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/18b-V03-after-reload.png` |

#### 4.19 TC-3214-UI-19 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | V01 `screenshots/19a-V01-start.png` |
| 2 | Hover/focus a tooltip, placeholder, helper text or validation message containing a role label. | The new label appears consistently, the sentence is grammatical and the old label is gone. | V02 `screenshots/19-ui-19-hover-focus-a-tooltip-placeholder.png` |

#### 4.20 TC-3214-UI-20 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | V01 `screenshots/20a-V01-start.png` |
| 2 | Open an empty, loading or error state, toast or notification that mentions a role. | All content uses the new label, not only the success state. | V02 `screenshots/20-ui-20-open-an-empty-loading-or.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3214-02/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3214-UI-01 | The menu/label shows "Hỗ trợ viên" with correct spelling and casing. | P1 – main flow / key acceptance criterion |
| 2 | TC-3214-UI-02 | The menu/label shows "Kỹ thuật tại hồ" with correct spelling and casing. | P1 – main flow / key acceptance criterion |
| 3 | TC-3214-UI-03 | The page title uses "Hỗ trợ viên". The sentence remains grammatical. | P1 – main flow / key acceptance criterion |
| 4 | TC-3214-UI-04 | The page title uses "Kỹ thuật tại hồ". The sentence remains grammatical. | P1 – main flow / key acceptance criterion |
| 5 | TC-3214-UI-05 | Breadcrumbs use the new labels, consistent with the page title. | P1 – main flow / key acceptance criterion |
| 6 | TC-3214-UI-06 | The tab label uses "Hỗ trợ viên" or "Kỹ thuật tại hồ" for the corresponding role. | P1 – main flow / key acceptance criterion |
| 7 | TC-3214-UI-07 | The table column/cell shows "Hỗ trợ viên". | P1 – main flow / key acceptance criterion |
| 8 | TC-3214-UI-08 | The table column/cell shows "Kỹ thuật tại hồ". | P1 – main flow / key acceptance criterion |
| 9 | TC-3214-UI-09 | The card shows "Hỗ trợ viên"; other information is unchanged. | P1 – main flow / key acceptance criterion |
| 10 | TC-3214-UI-10 | The card shows "Kỹ thuật tại hồ"; other information is unchanged. | P1 – main flow / key acceptance criterion |
| 11 | TC-3214-UI-11 | The badge shows "Hỗ trợ viên", not the old label or the raw key. | P1 – main flow / key acceptance criterion |
| 12 | TC-3214-UI-12 | The badge shows "Kỹ thuật tại hồ", not "KTV" or "Kỹ thuật viên". | P1 – main flow / key acceptance criterion |
| 13 | TC-3214-UI-13 | The new label does not break the table; wrap/ellipsis follows the design and does not hide data/actions. | P2 – UI, recovery or minor behaviour |
| 14 | TC-3214-UI-14 | Options show Manager → "Hỗ trợ viên" and Technician → "Kỹ thuật tại hồ". | P1 – main flow / key acceptance criterion |
| 15 | TC-3214-UI-15 | Suggestions show the new label but the query still uses the correct internal value. | P1 – main flow / key acceptance criterion |
| 16 | TC-3214-UI-16 | The selector uses the new names. Choosing "Hỗ trợ viên" still sends Manager; choosing "Kỹ thuật tại hồ" still sends Technician. | P1 – main flow / key acceptance criterion |
| 17 | TC-3214-UI-17 | The content uses "Hỗ trợ viên" and the action/behaviour is unchanged. | P1 – main flow / key acceptance criterion |
| 18 | TC-3214-UI-18 | The content uses "Kỹ thuật tại hồ" and the action/behaviour is unchanged. | P1 – main flow / key acceptance criterion |
| 19 | TC-3214-UI-19 | The new label appears consistently, the sentence is grammatical and the old label is gone. | P2 – UI, recovery or minor behaviour |
| 20 | TC-3214-UI-20 | All content uses the new label, not only the success state. | P2 – UI, recovery or minor behaviour |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3214-02/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record **one video of the run** (recommended): continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/users**, **https://dev-admin-portal.aquax.vn/farms**, **https://dev-admin-portal.aquax.vn/ponds**, **https://dev-admin-portal.aquax.vn/iot-devices**, **https://dev-admin-portal.aquax.vn/reports**, **https://dev-admin-portal.aquax.vn/tickets**, **https://dev-admin-portal.aquax.vn/knowledge**, **https://dev-admin-portal.aquax.vn/activity-logs**, **https://dev-admin-portal.aquax.vn/alerts**, **https://dev-admin-portal.aquax.vn/notifications**, **https://dev-admin-portal.aquax.vn/settings**, **https://dev-admin-portal.aquax.vn/users/create**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar is visible; iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3214-02.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. Write `test-reports/TT-3214-02/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3214-02/
├── test-report.md
├── video/TT-3214-02.mp4
└── screenshots/
    ├── 01-ui-01-open-navigation-with-a-menu.png
    ├── 02-ui-02-open-navigation-with-a-menu.png
    ├── 03-ui-03-open-a-page-title-that.png
    └── ...
```

Every file the task must produce (46 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 20 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (46 files in total) |
| `video/TT-3214-02.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3214-02/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3214-02/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3214-UI-01 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-02 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-03 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-04 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-05 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-06 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-07 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-08 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-09 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-10 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-11 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-12 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-13 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-14 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-15 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-16 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-17 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-18 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-19 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-UI-20 | US-AU-004 | AC-02 | FR-01-004 | Direct |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3214-02/test-report.md`)

```markdown
# Test Report — TT-3214-02: #3214 §4.2 Navigation, page titles, tables and detail UI

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/users, https://dev-admin-portal.aquax.vn/farms, https://dev-admin-portal.aquax.vn/ponds, https://dev-admin-portal.aquax.vn/iot-devices, https://dev-admin-portal.aquax.vn/reports, https://dev-admin-portal.aquax.vn/tickets, https://dev-admin-portal.aquax.vn/knowledge, https://dev-admin-portal.aquax.vn/activity-logs, https://dev-admin-portal.aquax.vn/alerts, https://dev-admin-portal.aquax.vn/notifications, https://dev-admin-portal.aquax.vn/settings, https://dev-admin-portal.aquax.vn/users/create · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 20)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3214-UI-01 | The menu/label shows "Hỗ trợ viên" with correct spelling and casing. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-ui-01-open-navigation-with-a-menu.png) | |

## Step results

### 1. TC-3214-UI-01 · Happy · P1 → …

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.2 Navigation, page titles, tables and detail UI. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open navigation with a menu or module that mentions Manager. | The menu/label shows "Hỗ trợ viên" with correct spelling and casing. | … | … | [01](screenshots/01-ui-01-open-navigation-with-a-menu.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3214-02/`. | Met / Not met: … |

- **Video:** [video/TT-3214-02.mp4](video/TT-3214-02.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
