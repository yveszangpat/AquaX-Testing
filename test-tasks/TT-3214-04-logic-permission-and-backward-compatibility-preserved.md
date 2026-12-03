# TT-3214-04 — #3214 §4.4 Logic, permission and backward compatibility preserved

| Item | Value |
|---|---|
| Test task | **TT-3214-04** · 19 cases |
| Source | Ticket #3214 – Rename roles Manager → "Hỗ trợ viên" (pond assistant), Technician → "Kỹ thuật tại hồ" (on-site technician) · §4.4 Logic, permission and backward compatibility preserved · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | Web – browser, run by the agent (helpers: `playwright/`); iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`); API – curl / Playwright `request`, run by the agent |
| Phase | Phase 1 |
| Priority | P0 (cases: P0 9 · P1 10 · P2 0) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/users**, **https://dev-admin-portal.aquax.vn/farms**, **https://dev-admin-portal.aquax.vn/ponds**, **https://dev-admin-portal.aquax.vn/iot-devices**, **https://dev-admin-portal.aquax.vn/reports**, **https://dev-admin-portal.aquax.vn/tickets**, **https://dev-admin-portal.aquax.vn/knowledge**, **https://dev-admin-portal.aquax.vn/activity-logs**, **https://dev-admin-portal.aquax.vn/alerts**, **https://dev-admin-portal.aquax.vn/notifications**, **https://dev-admin-portal.aquax.vn/settings**, **https://dev-admin-portal.aquax.vn/users/create** · API (Dev): **https://dev-api.aquax.vn** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE` |
| Evidence folder | `test-reports/TT-3214-04/` (Android: `test-reports/android/TT-3214-04/`) |
| Traceability | US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **logic, permission and backward compatibility preserved** in ticket #3214 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. Web: `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080.
3. API: `$AQX_API_BASE` = https://dev-api.aquax.vn on Dev, with the bearer token of the account named in the case; tokens are masked in every saved file.
4. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
5. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3214-04/`.
6. The web opens without error at **https://dev-admin-portal.aquax.vn/users**, **https://dev-admin-portal.aquax.vn/farms**, **https://dev-admin-portal.aquax.vn/ponds**, **https://dev-admin-portal.aquax.vn/iot-devices**, **https://dev-admin-portal.aquax.vn/reports**, **https://dev-admin-portal.aquax.vn/tickets**, **https://dev-admin-portal.aquax.vn/knowledge**, **https://dev-admin-portal.aquax.vn/activity-logs**, **https://dev-admin-portal.aquax.vn/alerts**, **https://dev-admin-portal.aquax.vn/notifications**, **https://dev-admin-portal.aquax.vn/settings**, **https://dev-admin-portal.aquax.vn/users/create**.
7. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
8. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
9. Dev / UAT only, never production; never the App Store demo accounts.
10. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`) / `./tools/agent-login.sh web <code>` (saved web session). The password goes from the env file straight to the app or browser and is never shown.
11. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **P1**: pond of F1 assigned to U1.
- **P2**: pond of F1 assigned to U1.
- HV-0, HV-1, HV-N; F1 with ≥ 3 ponds; P1, P2 in F1.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3214-LOGIC-01 | Happy | P0 | 1. Log in as P1 after the release. | P1 logs in and uses the same functions as before. Only the display label changes. | `screenshots/01-logic-01-log-in-as-p1-after.png` |
| 2 | TC-3214-LOGIC-02 | Happy | P0 | 1. Log in as P2 after the release. | P2 logs in and uses the same functions as before. Only the display label changes. | `screenshots/02-logic-02-log-in-as-p2-after.png` |
| 3 | TC-3214-LOGIC-03 | Happy | P0 | 1. Check the Manager permission matrix before and after the release. | Permission keys, access control and actions are unchanged. | `screenshots/03-logic-03-check-the-manager-permission-matrix.png` |
| 4 | TC-3214-LOGIC-04 | Happy | P0 | 1. Check the Technician permission matrix before and after the release. | Permission keys, access control and actions are unchanged. | `screenshots/04-logic-04-check-the-technician-permission-matrix.png` |
| 5 | TC-3214-LOGIC-05 | Happy/API | P0 | 1. Choose "Hỗ trợ viên" in the role selector and intercept the request.<br>2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The request sends the internal value Manager, not the string "Hỗ trợ viên", in the role key field unless the contract requires it. | `attachments/05-logic-05-choose-ho-tro-vien-in.json`<br>`attachments/06-logic-05-api-response.json` |
| 6 | TC-3214-LOGIC-06 | Happy/API | P0 | 1. Choose "Kỹ thuật tại hồ" in the role selector and intercept the request.<br>2. Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The request sends the internal value Technician. The display label is not sent as the database/API value. | `attachments/07-logic-06-choose-ky-thuat-tai-ho.json`<br>`attachments/08-logic-06-api-response.json` |
| 7 | TC-3214-LOGIC-07 | Happy | P1 | 1. Use the filter showing "Hỗ trợ viên" and apply it. | Results are the Manager users. The query/filter parameter still uses Manager. | `screenshots/09-logic-07-use-the-filter-showing-ho.png` |
| 8 | TC-3214-LOGIC-08 | Happy | P1 | 1. Use the filter showing "Kỹ thuật tại hồ" and apply it. | Results are the Technician users. The query/filter parameter still uses Technician. | `screenshots/10-logic-08-use-the-filter-showing-ky.png` |
| 9 | TC-3214-LOGIC-09 | Happy | P1 | 1. Search by the new label "Hỗ trợ viên" in a module that supports role search. | Search behaves per product behaviour; the query is not broken and no wrong role is returned. | `screenshots/11-logic-09-search-by-the-new-label.png` |
| 10 | TC-3214-LOGIC-10 | Happy | P1 | 1. Sort/paginate a list showing the new role labels. | Sort, pagination and total count give the same results; long labels do not drop rows or shift pages. | `screenshots/12-logic-10-sort-paginate-a-list-showing.png` |
| 11 | TC-3214-LOGIC-11 | Happy | P1 | 1. Create user P1 or change a role to Manager from the existing form. | The flow succeeds as before; the stored role is Manager and the UI then shows "Hỗ trợ viên". | `screenshots/13-logic-11-create-user-p1-or-change.png` |
| 12 | TC-3214-LOGIC-12 | Happy | P1 | 1. Create user P2 or change a role to Technician from the existing form. | The flow succeeds as before; the stored role is Technician and the UI then shows "Kỹ thuật tại hồ". | `screenshots/14-logic-12-create-user-p2-or-change.png` |
| 13 | TC-3214-LOGIC-13 | Happy | P1 | 1. Activate/deactivate user P1/P2. | Status behaviour is unchanged; only the role label follows the new mapping. | `screenshots/15-logic-13-activate-deactivate-user-p1-p2.png` |
| 14 | TC-3214-LOGIC-14 | Happy | P1 | 1. Assign/revoke assignments of P1/P2. | Assignment logic is unchanged. The UI uses the new label in the assignee context. | `screenshots/16-logic-14-assign-revoke-assignments-of-p1.png` |
| 15 | TC-3214-LOGIC-15 | Negative | P0 | 1. Check code/config after the release for new role keys "Hỗ trợ viên" or "Kỹ thuật tại hồ" used instead of Manager/Technician. | No new role is created and no roles are merged. No internal key is changed outside scope. | `screenshots/17-logic-15-check-code-config-after-the.png` |
| 16 | TC-3214-LOGIC-16 | Happy | P1 | 1. Render other roles such as Admin or "Chủ hộ tôm" (farm owner). | Labels and behaviour of other roles are not changed by mistake. | `screenshots/18-logic-16-render-other-roles-such-as.png` |
| 17 | TC-3214-LOGIC-17 | Happy/API | P1 | 1. The API returns Manager, Technician and other valid roles in one response. | The UI maps each role correctly; it does not crash or carry the previous row's label to the next row. | `attachments/19-logic-17-the-api-returns-manager-technician.json` |
| 18 | TC-3214-LOGIC-18 | Negative | P0 | 1. Check the browser console/network/UI tests after the mapping change. | No JavaScript errors, missing translation keys, undefined labels or raw enums rendered directly. | `screenshots/20-logic-18-check-the-browser-console-network.png` |
| 19 | TC-3214-LOGIC-19 | Boundary | P0 | 1. Log in as HV-0 and open the pond list.<br>2. Log in as HV-1, open the pond list, then open P1's detail.<br>3. As HV-1, edit the deep link/request to P2's pondId.<br>4. Log in as HV-N and open the pond list. | Data scope at all three boundary values (0, 1, all) is the same as before the release; only the role label changes. | `screenshots/21-logic-19-log-in-as-hv-0.png`<br>`screenshots/22-logic-19-log-in-as-hv-1.png`<br>`attachments/23-logic-19-as-hv-1-edit-the.json`<br>`screenshots/24-logic-19-log-in-as-hv-n.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3214-LOGIC-01 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out); web: a new private window at the login page) for #3214 §4.4 Logic, permission and backward compatibility preserved. | The login screen shows with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Log in as P1 after the release. | P1 logs in and uses the same functions as before. Only the display label changes. | V02 `screenshots/01-logic-01-log-in-as-p1-after.png` |

#### 4.2 TC-3214-LOGIC-02 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out); web: a new private window at the login page) for #3214 §4.4 Logic, permission and backward compatibility preserved. | The login screen shows with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Log in as P2 after the release. | P2 logs in and uses the same functions as before. Only the display label changes. | V02 `screenshots/02-logic-02-log-in-as-p2-after.png` |

#### 4.3 TC-3214-LOGIC-03 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Check the Manager permission matrix before and after the release. | Permission keys, access control and actions are unchanged. | V02 `screenshots/03-logic-03-check-the-manager-permission-matrix.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/03b-V03-after-reload.png` |

#### 4.4 TC-3214-LOGIC-04 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Check the Technician permission matrix before and after the release. | Permission keys, access control and actions are unchanged. | V02 `screenshots/04-logic-04-check-the-technician-permission-matrix.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/04b-V03-after-reload.png` |

#### 4.5 TC-3214-LOGIC-05 — Happy/API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Choose "Hỗ trợ viên" in the role selector and intercept the request. | Request done; request and response saved (status + body, token masked). | V02 `attachments/05-logic-05-choose-ho-tro-vien-in.json` |
| 3 | Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The request sends the internal value Manager, not the string "Hỗ trợ viên", in the role key field unless the contract requires it. | V03 `attachments/06-logic-05-api-response.json` |

#### 4.6 TC-3214-LOGIC-06 — Happy/API · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Choose "Kỹ thuật tại hồ" in the role selector and intercept the request. | Request done; request and response saved (status + body, token masked). | V02 `attachments/07-logic-06-choose-ky-thuat-tai-ho.json` |
| 3 | Repeat the action at the API layer: send the request directly (Postman) with the test account's token to the same endpoint the client calls; save the request/response. | The request sends the internal value Technician. The display label is not sent as the database/API value. | V03 `attachments/08-logic-06-api-response.json` |

#### 4.7 TC-3214-LOGIC-07 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Use the filter showing "Hỗ trợ viên" and apply it. | Results are the Manager users. The query/filter parameter still uses Manager. | V02 `screenshots/09-logic-07-use-the-filter-showing-ho.png` |

#### 4.8 TC-3214-LOGIC-08 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Use the filter showing "Kỹ thuật tại hồ" and apply it. | Results are the Technician users. The query/filter parameter still uses Technician. | V02 `screenshots/10-logic-08-use-the-filter-showing-ky.png` |

#### 4.9 TC-3214-LOGIC-09 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Search by the new label "Hỗ trợ viên" in a module that supports role search. | Search behaves per product behaviour; the query is not broken and no wrong role is returned. | V02 `screenshots/11-logic-09-search-by-the-new-label.png` |

#### 4.10 TC-3214-LOGIC-10 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Sort/paginate a list showing the new role labels. | Sort, pagination and total count give the same results; long labels do not drop rows or shift pages. | V02 `screenshots/12-logic-10-sort-paginate-a-list-showing.png` |

#### 4.11 TC-3214-LOGIC-11 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | V01 `screenshots/13a-V01-start.png` |
| 2 | Create user P1 or change a role to Manager from the existing form. | The flow succeeds as before; the stored role is Manager and the UI then shows "Hỗ trợ viên". | V02 `screenshots/13-logic-11-create-user-p1-or-change.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/13b-V03-after-reload.png` |

#### 4.12 TC-3214-LOGIC-12 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | V01 `screenshots/14a-V01-start.png` |
| 2 | Create user P2 or change a role to Technician from the existing form. | The flow succeeds as before; the stored role is Technician and the UI then shows "Kỹ thuật tại hồ". | V02 `screenshots/14-logic-12-create-user-p2-or-change.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/14b-V03-after-reload.png` |

#### 4.13 TC-3214-LOGIC-13 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | V01 `screenshots/15a-V01-start.png` |
| 2 | Activate/deactivate user P1/P2. | Status behaviour is unchanged; only the role label follows the new mapping. | V02 `screenshots/15-logic-13-activate-deactivate-user-p1-p2.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/15b-V03-after-reload.png` |

#### 4.14 TC-3214-LOGIC-14 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | V01 `screenshots/16a-V01-start.png` |
| 2 | Assign/revoke assignments of P1/P2. | Assignment logic is unchanged. The UI uses the new label in the assignee context. | V02 `screenshots/16-logic-14-assign-revoke-assignments-of-p1.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/16b-V03-after-reload.png` |

#### 4.15 TC-3214-LOGIC-15 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | V01 `screenshots/17a-V01-start.png` |
| 2 | Check code/config after the release for new role keys "Hỗ trợ viên" or "Kỹ thuật tại hồ" used instead of Manager/Technician. | No new role is created and no roles are merged. No internal key is changed outside scope. | V02 `screenshots/17-logic-15-check-code-config-after-the.png` |

#### 4.16 TC-3214-LOGIC-16 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | V01 `screenshots/18a-V01-start.png` |
| 2 | Render other roles such as Admin or "Chủ hộ tôm" (farm owner). | Labels and behaviour of other roles are not changed by mistake. | V02 `screenshots/18-logic-16-render-other-roles-such-as.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/18b-V03-after-reload.png` |

#### 4.17 TC-3214-LOGIC-17 — Happy/API · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Get a bearer token for **U1** (login API, or the session saved by `./tools/agent-login.sh web U1`). Never print the token. | Token received; nothing secret shown on screen or in logs. | — |
| 2 | The API returns Manager, Technician and other valid roles in one response. | The UI maps each role correctly; it does not crash or carry the previous row's label to the next row. | V01 `attachments/19-logic-17-the-api-returns-manager-technician.json` |

#### 4.18 TC-3214-LOGIC-18 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **U1** (`./tools/agent-login.sh app U1` (app) or `web U1` (web), as the step needs; skip if already logged in as U1) and go to the screen of #3214 §4.4 Logic, permission and backward compatibility preserved. | The screen opens with no error message. | V01 `screenshots/20a-V01-start.png` |
| 2 | Check the browser console/network/UI tests after the mapping change. | No JavaScript errors, missing translation keys, undefined labels or raw enums rendered directly. | V02 `screenshots/20-logic-18-check-the-browser-console-network.png` |

#### 4.19 TC-3214-LOGIC-19 — Boundary · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out); web: a new private window at the login page) for #3214 §4.4 Logic, permission and backward compatibility preserved. | The login screen shows with no error message. | V01 `screenshots/21a-V01-start.png` |
| 2 | Log in as HV-0 and open the pond list. | Done with no error message; the screen shows the result of this action. | V02 `screenshots/21-logic-19-log-in-as-hv-0.png` |
| 3 | Log in as HV-1, open the pond list, then open P1's detail. | Done with no error message; the screen shows the result of this action. | V03 `screenshots/22-logic-19-log-in-as-hv-1.png` |
| 4 | As HV-1, edit the deep link/request to P2's pondId. | Request done; request and response saved (status + body, token masked). | V04 `attachments/23-logic-19-as-hv-1-edit-the.json` |
| 5 | Log in as HV-N and open the pond list. | Data scope at all three boundary values (0, 1, all) is the same as before the release; only the role label changes. | V05 `screenshots/24-logic-19-log-in-as-hv-n.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3214-04/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3214-LOGIC-01 | P1 logs in and uses the same functions as before. Only the display label changes. | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3214-LOGIC-02 | P2 logs in and uses the same functions as before. Only the display label changes. | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3214-LOGIC-03 | Permission keys, access control and actions are unchanged. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3214-LOGIC-04 | Permission keys, access control and actions are unchanged. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3214-LOGIC-05 | The request sends the internal value Manager, not the string "Hỗ trợ viên", in the role key field unless the contract requires it. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3214-LOGIC-06 | The request sends the internal value Technician. The display label is not sent as the database/API value. | P0 – blocks access or exposes out-of-scope data |
| 7 | TC-3214-LOGIC-07 | Results are the Manager users. The query/filter parameter still uses Manager. | P1 – main flow / key acceptance criterion |
| 8 | TC-3214-LOGIC-08 | Results are the Technician users. The query/filter parameter still uses Technician. | P1 – main flow / key acceptance criterion |
| 9 | TC-3214-LOGIC-09 | Search behaves per product behaviour; the query is not broken and no wrong role is returned. | P1 – main flow / key acceptance criterion |
| 10 | TC-3214-LOGIC-10 | Sort, pagination and total count give the same results; long labels do not drop rows or shift pages. | P1 – main flow / key acceptance criterion |
| 11 | TC-3214-LOGIC-11 | The flow succeeds as before; the stored role is Manager and the UI then shows "Hỗ trợ viên". | P1 – main flow / key acceptance criterion |
| 12 | TC-3214-LOGIC-12 | The flow succeeds as before; the stored role is Technician and the UI then shows "Kỹ thuật tại hồ". | P1 – main flow / key acceptance criterion |
| 13 | TC-3214-LOGIC-13 | Status behaviour is unchanged; only the role label follows the new mapping. | P1 – main flow / key acceptance criterion |
| 14 | TC-3214-LOGIC-14 | Assignment logic is unchanged. The UI uses the new label in the assignee context. | P1 – main flow / key acceptance criterion |
| 15 | TC-3214-LOGIC-15 | No new role is created and no roles are merged. No internal key is changed outside scope. | P0 – blocks access or exposes out-of-scope data |
| 16 | TC-3214-LOGIC-16 | Labels and behaviour of other roles are not changed by mistake. | P1 – main flow / key acceptance criterion |
| 17 | TC-3214-LOGIC-17 | The UI maps each role correctly; it does not crash or carry the previous row's label to the next row. | P1 – main flow / key acceptance criterion |
| 18 | TC-3214-LOGIC-18 | No JavaScript errors, missing translation keys, undefined labels or raw enums rendered directly. | P0 – blocks access or exposes out-of-scope data |
| 19 | TC-3214-LOGIC-19 | Data scope at all three boundary values (0, 1, all) is the same as before the release; only the role label changes. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3214-04/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/users**, **https://dev-admin-portal.aquax.vn/farms**, **https://dev-admin-portal.aquax.vn/ponds**, **https://dev-admin-portal.aquax.vn/iot-devices**, **https://dev-admin-portal.aquax.vn/reports**, **https://dev-admin-portal.aquax.vn/tickets**, **https://dev-admin-portal.aquax.vn/knowledge**, **https://dev-admin-portal.aquax.vn/activity-logs**, **https://dev-admin-portal.aquax.vn/alerts**, **https://dev-admin-portal.aquax.vn/notifications**, **https://dev-admin-portal.aquax.vn/settings**, **https://dev-admin-portal.aquax.vn/users/create**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar is visible; iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3214-04.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3214-04/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3214-04/
├── test-report.md
├── video/TT-3214-04.mp4
├── attachments/
│   ├── 05-logic-05-choose-ho-tro-vien-in.json
│   ├── 06-logic-05-api-response.json
│   ├── 07-logic-06-choose-ky-thuat-tai-ho.json
│   └── ...
└── screenshots/
    ├── 01-logic-01-log-in-as-p1-after.png
    ├── 02-logic-02-log-in-as-p2-after.png
    ├── 03-logic-03-check-the-manager-permission-matrix.png
    └── ...
```

Every file the task must produce (43 screenshots, 6 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 19 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (43 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3214-04.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3214-04/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3214-04/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3214-LOGIC-01 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-02 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-03 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-04 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-05 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-06 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-07 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-08 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-09 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-10 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-11 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-12 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-13 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-14 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-15 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-16 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-17 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-18 | US-AU-006, US-AU-009, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |
| TC-3214-LOGIC-19 | US-AU-006, US-NFR-001 | AC-01 | FR-01-005, NFR-05 | Direct |

Story and AC text:

- **US-AU-006** — As an admin, I want to assign farm/pond/ticket scope, so that users see only authorized data.
- **US-AU-009** — As a product owner, I want backend scope bypasses removed, so that permission acceptance can be trusted.
- **US-NFR-001** — As a security owner, I want strict RBAC and scope checks on APIs, so that users cannot access other farms/ponds.
- **AC-01** — Role login, route guards, API authorization and data-scope denial

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3214-04/test-report.md`)

```markdown
# Test Report — TT-3214-04: #3214 §4.4 Logic, permission and backward compatibility preserved

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/users, https://dev-admin-portal.aquax.vn/farms, https://dev-admin-portal.aquax.vn/ponds, https://dev-admin-portal.aquax.vn/iot-devices, https://dev-admin-portal.aquax.vn/reports, https://dev-admin-portal.aquax.vn/tickets, https://dev-admin-portal.aquax.vn/knowledge, https://dev-admin-portal.aquax.vn/activity-logs, https://dev-admin-portal.aquax.vn/alerts, https://dev-admin-portal.aquax.vn/notifications, https://dev-admin-portal.aquax.vn/settings, https://dev-admin-portal.aquax.vn/users/create · API (Dev): https://dev-api.aquax.vn · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` / `$AQX_API_BASE`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 19)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3214-LOGIC-01 | P1 logs in and uses the same functions as before. Only the display label changes. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-logic-01-log-in-as-p1-after.png) | |

## Step results

### 1. TC-3214-LOGIC-01 · Happy · P0 → …

Traces to: US-AU-006, US-AU-009, US-NFR-001 · AC-01 · FR-01-005, NFR-05

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out); web: a new private window at the login page) for #3214 §4.4 Logic, permission and backward compatibility preserved. | The login screen shows with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Log in as P1 after the release. | P1 logs in and uses the same functions as before. Only the display label changes. | … | … | [01](screenshots/01-logic-01-log-in-as-p1-after.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3214-04/`. | Met / Not met: … |

- **Video:** [video/TT-3214-04.mp4](video/TT-3214-04.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
