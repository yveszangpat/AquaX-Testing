# TT-3214-05 — #3214 §4.5 Consistency, spelling and wording

| Item | Value |
|---|---|
| Test task | **TT-3214-05** · 10 cases |
| Source | Ticket #3214 – Rename roles Manager → "Hỗ trợ viên" (pond assistant), Technician → "Kỹ thuật tại hồ" (on-site technician) · §4.5 Consistency, spelling and wording · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | Web – browser, run by the agent (helpers: `playwright/`); iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`) (+ real iPhone for push/offline/camera); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 4 · P1 6 · P2 0) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/users**, **https://dev-admin-portal.aquax.vn/farms**, **https://dev-admin-portal.aquax.vn/ponds**, **https://dev-admin-portal.aquax.vn/iot-devices**, **https://dev-admin-portal.aquax.vn/reports**, **https://dev-admin-portal.aquax.vn/tickets**, **https://dev-admin-portal.aquax.vn/knowledge**, **https://dev-admin-portal.aquax.vn/activity-logs**, **https://dev-admin-portal.aquax.vn/alerts**, **https://dev-admin-portal.aquax.vn/notifications**, **https://dev-admin-portal.aquax.vn/settings**, **https://dev-admin-portal.aquax.vn/users/create** · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL` |
| Evidence folder | `test-reports/TT-3214-05/` (Android: `test-reports/android/TT-3214-05/`) |
| Traceability | US-AU-004 · AC-02 · FR-01-004 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **consistency, spelling and wording** in ticket #3214 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. Web: `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080.
3. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
4. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3214-05/`.
5. The web opens without error at **https://dev-admin-portal.aquax.vn/users**, **https://dev-admin-portal.aquax.vn/farms**, **https://dev-admin-portal.aquax.vn/ponds**, **https://dev-admin-portal.aquax.vn/iot-devices**, **https://dev-admin-portal.aquax.vn/reports**, **https://dev-admin-portal.aquax.vn/tickets**, **https://dev-admin-portal.aquax.vn/knowledge**, **https://dev-admin-portal.aquax.vn/activity-logs**, **https://dev-admin-portal.aquax.vn/alerts**, **https://dev-admin-portal.aquax.vn/notifications**, **https://dev-admin-portal.aquax.vn/settings**, **https://dev-admin-portal.aquax.vn/users/create**.
6. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
7. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
8. Dev / UAT only, never production; never the App Store demo accounts.
9. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`) / `./tools/agent-login.sh web <code>` (saved web session). The password goes from the env file straight to the app or browser and is never shown.
10. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **H1**: Home data (overview, metrics, status, alerts) of P1 / P2.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3214-CONS-01 | Happy | P0 | 1. Compare the Manager label across navigation, list, detail, filter, form and notification. | The internal role Manager always shows the same label "Hỗ trợ viên". | `screenshots/01-cons-01-compare-the-manager-label-across.png` |
| 2 | TC-3214-CONS-02 | Happy | P0 | 1. Compare the Technician label across navigation, list, detail, filter, form and notification. | The internal role Technician always shows the same label "Kỹ thuật tại hồ". | `screenshots/02-cons-02-compare-the-technician-label-across.png` |
| 3 | TC-3214-CONS-03 | Negative | P0 | 1. Scan the whole Admin website after the release using the H1 inventory or a source/UI snapshot search. | No current screen uses both "Hỗ trợ viên" and "Quản lý" for Manager. | `screenshots/03-cons-03-scan-the-whole-admin-website.png` |
| 4 | TC-3214-CONS-04 | Negative | P0 | 1. Scan the whole Admin website after the release using the H1 inventory. | No current screen uses "Kỹ thuật tại hồ", "KTV" and "Kỹ thuật viên" together for Technician. | `screenshots/04-cons-04-scan-the-whole-admin-website.png` |
| 5 | TC-3214-CONS-05 | Happy | P1 | 1. Check the phrases "Thêm Hỗ trợ viên", "Danh sách Hỗ trợ viên", "Người phụ trách: Hỗ trợ viên". | Phrases are grammatical, with correct spacing and capitalisation. | `screenshots/05-cons-05-check-the-phrases-them-ho.png` |
| 6 | TC-3214-CONS-06 | Happy | P1 | 1. Check sentences with the label "Kỹ thuật tại hồ" in assignment, ticket and report. | Sentences are grammatical and the phrase is not split incorrectly. | `screenshots/06-cons-06-check-sentences-with-the-label.png` |
| 7 | TC-3214-CONS-07 | Negative | P1 | 1. Check Active/Inactive, Online/Offline and Assignment statuses on the same screen. | Statuses are not mistakenly replaced by a role label or by "Hỗ trợ viên"/"Kỹ thuật tại hồ". | `screenshots/07-cons-07-check-active-inactive-online-offline.png` |
| 8 | TC-3214-CONS-08 | Happy | P1 | 1. Check casing, Vietnamese diacritics and whitespace of both labels across all outputs. | Only "Hỗ trợ viên" and "Kỹ thuật tại hồ" are used; no wrong diacritics, lower case or extra spaces. | `screenshots/08-cons-08-check-casing-vietnamese-diacritics-and.png` |
| 9 | TC-3214-CONS-09 | Edge | P1 | 1. Check the label for empty/null data and across many consecutive rows. | No label carried over from the previous row; no undefined/null or wrong-role fallback. | `screenshots/09-cons-09-check-the-label-for-empty.png` |
| 10 | TC-3214-CONS-10 | Happy | P1 | 1. Run visual/content snapshots for the H1 modules. | The new labels are consistent across static text, dynamic text, config labels, i18n and sample data. | `screenshots/10-cons-10-run-visual-content-snapshots-for.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3214-CONS-01 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Compare the Manager label across navigation, list, detail, filter, form and notification. | The internal role Manager always shows the same label "Hỗ trợ viên". | V02 `screenshots/01-cons-01-compare-the-manager-label-across.png` |

#### 4.2 TC-3214-CONS-02 — Happy · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Compare the Technician label across navigation, list, detail, filter, form and notification. | The internal role Technician always shows the same label "Kỹ thuật tại hồ". | V02 `screenshots/02-cons-02-compare-the-technician-label-across.png` |

#### 4.3 TC-3214-CONS-03 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Scan the whole Admin website after the release using the H1 inventory or a source/UI snapshot search. | No current screen uses both "Hỗ trợ viên" and "Quản lý" for Manager. | V02 `screenshots/03-cons-03-scan-the-whole-admin-website.png` |

#### 4.4 TC-3214-CONS-04 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Scan the whole Admin website after the release using the H1 inventory. | No current screen uses "Kỹ thuật tại hồ", "KTV" and "Kỹ thuật viên" together for Technician. | V02 `screenshots/04-cons-04-scan-the-whole-admin-website.png` |

#### 4.5 TC-3214-CONS-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Check the phrases "Thêm Hỗ trợ viên", "Danh sách Hỗ trợ viên", "Người phụ trách: Hỗ trợ viên". | Phrases are grammatical, with correct spacing and capitalisation. | V02 `screenshots/05-cons-05-check-the-phrases-them-ho.png` |

#### 4.6 TC-3214-CONS-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Check sentences with the label "Kỹ thuật tại hồ" in assignment, ticket and report. | Sentences are grammatical and the phrase is not split incorrectly. | V02 `screenshots/06-cons-06-check-sentences-with-the-label.png` |

#### 4.7 TC-3214-CONS-07 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Check Active/Inactive, Online/Offline and Assignment statuses on the same screen. | Statuses are not mistakenly replaced by a role label or by "Hỗ trợ viên"/"Kỹ thuật tại hồ". | V02 `screenshots/07-cons-07-check-active-inactive-online-offline.png` |

#### 4.8 TC-3214-CONS-08 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Check casing, Vietnamese diacritics and whitespace of both labels across all outputs. | Only "Hỗ trợ viên" and "Kỹ thuật tại hồ" are used; no wrong diacritics, lower case or extra spaces. | V02 `screenshots/08-cons-08-check-casing-vietnamese-diacritics-and.png` |

#### 4.9 TC-3214-CONS-09 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Check the label for empty/null data and across many consecutive rows. | No label carried over from the previous row; no undefined/null or wrong-role fallback. | V02 `screenshots/09-cons-09-check-the-label-for-empty.png` |

#### 4.10 TC-3214-CONS-10 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Run visual/content snapshots for the H1 modules. | The new labels are consistent across static text, dynamic text, config labels, i18n and sample data. | V02 `screenshots/10-cons-10-run-visual-content-snapshots-for.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3214-05/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3214-CONS-01 | The internal role Manager always shows the same label "Hỗ trợ viên". | P0 – blocks access or exposes out-of-scope data |
| 2 | TC-3214-CONS-02 | The internal role Technician always shows the same label "Kỹ thuật tại hồ". | P0 – blocks access or exposes out-of-scope data |
| 3 | TC-3214-CONS-03 | No current screen uses both "Hỗ trợ viên" and "Quản lý" for Manager. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3214-CONS-04 | No current screen uses "Kỹ thuật tại hồ", "KTV" and "Kỹ thuật viên" together for Technician. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3214-CONS-05 | Phrases are grammatical, with correct spacing and capitalisation. | P1 – main flow / key acceptance criterion |
| 6 | TC-3214-CONS-06 | Sentences are grammatical and the phrase is not split incorrectly. | P1 – main flow / key acceptance criterion |
| 7 | TC-3214-CONS-07 | Statuses are not mistakenly replaced by a role label or by "Hỗ trợ viên"/"Kỹ thuật tại hồ". | P1 – main flow / key acceptance criterion |
| 8 | TC-3214-CONS-08 | Only "Hỗ trợ viên" and "Kỹ thuật tại hồ" are used; no wrong diacritics, lower case or extra spaces. | P1 – main flow / key acceptance criterion |
| 9 | TC-3214-CONS-09 | No label carried over from the previous row; no undefined/null or wrong-role fallback. | P1 – main flow / key acceptance criterion |
| 10 | TC-3214-CONS-10 | The new labels are consistent across static text, dynamic text, config labels, i18n and sample data. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3214-05/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/users**, **https://dev-admin-portal.aquax.vn/farms**, **https://dev-admin-portal.aquax.vn/ponds**, **https://dev-admin-portal.aquax.vn/iot-devices**, **https://dev-admin-portal.aquax.vn/reports**, **https://dev-admin-portal.aquax.vn/tickets**, **https://dev-admin-portal.aquax.vn/knowledge**, **https://dev-admin-portal.aquax.vn/activity-logs**, **https://dev-admin-portal.aquax.vn/alerts**, **https://dev-admin-portal.aquax.vn/notifications**, **https://dev-admin-portal.aquax.vn/settings**, **https://dev-admin-portal.aquax.vn/users/create**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar is visible; iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3214-05.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. Write `test-reports/TT-3214-05/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3214-05/
├── test-report.md
├── video/TT-3214-05.mp4
└── screenshots/
    ├── 01-cons-01-compare-the-manager-label-across.png
    ├── 02-cons-02-compare-the-technician-label-across.png
    ├── 03-cons-03-scan-the-whole-admin-website.png
    └── ...
```

Every file the task must produce (20 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (20 files in total) |
| `video/TT-3214-05.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3214-05/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3214-05/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3214-CONS-01 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-CONS-02 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-CONS-03 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-CONS-04 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-CONS-05 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-CONS-06 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-CONS-07 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-CONS-08 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-CONS-09 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3214-CONS-10 | US-AU-004 | AC-02 | FR-01-004 | Direct |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3214-05/test-report.md`)

```markdown
# Test Report — TT-3214-05: #3214 §4.5 Consistency, spelling and wording

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/users, https://dev-admin-portal.aquax.vn/farms, https://dev-admin-portal.aquax.vn/ponds, https://dev-admin-portal.aquax.vn/iot-devices, https://dev-admin-portal.aquax.vn/reports, https://dev-admin-portal.aquax.vn/tickets, https://dev-admin-portal.aquax.vn/knowledge, https://dev-admin-portal.aquax.vn/activity-logs, https://dev-admin-portal.aquax.vn/alerts, https://dev-admin-portal.aquax.vn/notifications, https://dev-admin-portal.aquax.vn/settings, https://dev-admin-portal.aquax.vn/users/create · iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 10)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3214-CONS-01 | The internal role Manager always shows the same label "Hỗ trợ viên". | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-cons-01-compare-the-manager-label-across.png) | |

## Step results

### 1. TC-3214-CONS-01 · Happy · P0 → …

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3214 §4.5 Consistency, spelling and wording. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Compare the Manager label across navigation, list, detail, filter, form and notification. | The internal role Manager always shows the same label "Hỗ trợ viên". | … | … | [01](screenshots/01-cons-01-compare-the-manager-label-across.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3214-05/`. | Met / Not met: … |

- **Video:** [video/TT-3214-05.mp4](video/TT-3214-05.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
