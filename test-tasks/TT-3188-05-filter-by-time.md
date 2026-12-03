# TT-3188-05 — #3188 §4.5 Filter by time

| Item | Value |
|---|---|
| Test task | **TT-3188-05** · 10 cases |
| Source | Ticket #3188 – Farm-owner Dashboard: metrics and filters · §4.5 Filter by time · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | Web – browser, run by the agent (helpers: `playwright/`) |
| Phase | Phase 2 |
| Priority | P1 (cases: P0 0 · P1 10 · P2 0) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Evidence folder | `test-reports/TT-3188-05/` |
| Traceability | US-WM-003 · AC-03 · FR-03-003 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | one recording of the run (recommended) |
| Status | pending |

## 1. Goal

Prove that **filter by time** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. Web: `$AQX_WEB_URL` = https://dev-admin-portal.aquax.vn on Dev (Admin portal / Dashboard), Chrome via Playwright, viewport 1366×768 and 1920×1080.
3. The web opens without error at **https://dev-admin-portal.aquax.vn/dashboard**.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh web <code>` (saved web session). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- Data as described in the steps; no data-set code.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-TIME-01 | Happy | P1 | 1. Choose "Hôm nay" (today). | The range is from 00:00:00 to now in the agreed timezone. | `screenshots/01-time-01-choose-hom-nay-today.png` |
| 2 | TC-3188-TIME-02 | Happy | P1 | 1. Choose "24 giờ qua" (last 24 hours). | The query uses a sliding window from now back 24 hours. | `screenshots/02-time-02-choose-24-gio-qua-last.png` |
| 3 | TC-3188-TIME-03 | Happy | P1 | 1. Choose "7 ngày qua" (last 7 days). | The query uses a sliding window from now back 7 days. | `screenshots/03-time-03-choose-7-ngay-qua-last.png` |
| 4 | TC-3188-TIME-04 | Happy | P1 | 1. Choose "Tùy chọn" (custom). | "Từ ngày" (from) and "Đến ngày" (to) fields appear. | `screenshots/04-time-04-choose-tuy-chon-custom.png` |
| 5 | TC-3188-TIME-05 | Negative | P1 | 1. Leave one of the two custom dates empty. | No query; validation shows at the missing field. | `screenshots/05-time-05-leave-one-of-the-two.png` |
| 6 | TC-3188-TIME-06 | Negative | P1 | 1. Choose a From date later than the To date. | No query; a date-range error is shown. | `screenshots/06-time-06-choose-a-from-date-later.png` |
| 7 | TC-3188-TIME-07 | Happy | P1 | 1. Choose a multi-day range including the start/end days. | The whole start and end days are included in the timezone. | `screenshots/07-time-07-choose-a-multi-day-range.png` |
| 8 | TC-3188-TIME-08 | Edge | P1 | 1. Check activity/alerts exactly at the 00:00 and 23:59:59 boundaries. | Boundary records are included/excluded per the data contract. | `screenshots/08-time-08-check-activity-alerts-exactly-at.png` |
| 9 | TC-3188-TIME-09 | Edge | P1 | 1. Change timezone or check DST if the system supports it. | Filters and timestamps are consistent with the system/user timezone. | `screenshots/09-time-09-change-timezone-or-check-dst.png` |
| 10 | TC-3188-TIME-10 | Edge | P1 | 1. Change the time filter while farm/status filters are selected. | Time-dependent alerts/activity/metrics update with AND logic with the current filters. | `screenshots/10-time-10-change-the-time-filter-while.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3188-TIME-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Choose "Hôm nay" (today). | The range is from 00:00:00 to now in the agreed timezone. | V02 `screenshots/01-time-01-choose-hom-nay-today.png` |

#### 4.2 TC-3188-TIME-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Choose "24 giờ qua" (last 24 hours). | The query uses a sliding window from now back 24 hours. | V02 `screenshots/02-time-02-choose-24-gio-qua-last.png` |

#### 4.3 TC-3188-TIME-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Choose "7 ngày qua" (last 7 days). | The query uses a sliding window from now back 7 days. | V02 `screenshots/03-time-03-choose-7-ngay-qua-last.png` |

#### 4.4 TC-3188-TIME-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Choose "Tùy chọn" (custom). | "Từ ngày" (from) and "Đến ngày" (to) fields appear. | V02 `screenshots/04-time-04-choose-tuy-chon-custom.png` |

#### 4.5 TC-3188-TIME-05 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Leave one of the two custom dates empty. | No query; validation shows at the missing field. | V02 `screenshots/05-time-05-leave-one-of-the-two.png` |

#### 4.6 TC-3188-TIME-06 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Choose a From date later than the To date. | No query; a date-range error is shown. | V02 `screenshots/06-time-06-choose-a-from-date-later.png` |

#### 4.7 TC-3188-TIME-07 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Choose a multi-day range including the start/end days. | The whole start and end days are included in the timezone. | V02 `screenshots/07-time-07-choose-a-multi-day-range.png` |

#### 4.8 TC-3188-TIME-08 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Check activity/alerts exactly at the 00:00 and 23:59:59 boundaries. | Boundary records are included/excluded per the data contract. | V02 `screenshots/08-time-08-check-activity-alerts-exactly-at.png` |

#### 4.9 TC-3188-TIME-09 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Change timezone or check DST if the system supports it. | Filters and timestamps are consistent with the system/user timezone. | V02 `screenshots/09-time-09-change-timezone-or-check-dst.png` |

#### 4.10 TC-3188-TIME-10 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Change the time filter while farm/status filters are selected. | Time-dependent alerts/activity/metrics update with AND logic with the current filters. | V02 `screenshots/10-time-10-change-the-time-filter-while.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-05/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3188-TIME-01 | The range is from 00:00:00 to now in the agreed timezone. | P1 – main flow / key acceptance criterion |
| 2 | TC-3188-TIME-02 | The query uses a sliding window from now back 24 hours. | P1 – main flow / key acceptance criterion |
| 3 | TC-3188-TIME-03 | The query uses a sliding window from now back 7 days. | P1 – main flow / key acceptance criterion |
| 4 | TC-3188-TIME-04 | "Từ ngày" (from) and "Đến ngày" (to) fields appear. | P1 – main flow / key acceptance criterion |
| 5 | TC-3188-TIME-05 | No query; validation shows at the missing field. | P1 – main flow / key acceptance criterion |
| 6 | TC-3188-TIME-06 | No query; a date-range error is shown. | P1 – main flow / key acceptance criterion |
| 7 | TC-3188-TIME-07 | The whole start and end days are included in the timezone. | P1 – main flow / key acceptance criterion |
| 8 | TC-3188-TIME-08 | Boundary records are included/excluded per the data contract. | P1 – main flow / key acceptance criterion |
| 9 | TC-3188-TIME-09 | Filters and timestamps are consistent with the system/user timezone. | P1 – main flow / key acceptance criterion |
| 10 | TC-3188-TIME-10 | Time-dependent alerts/activity/metrics update with AND logic with the current filters. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3188-05/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record **one video of the run** (recommended): continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/dashboard**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar (the URL above) is visible. Save it as `video/TT-3188-05.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. Write `test-reports/TT-3188-05/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3188-05/
├── test-report.md
├── video/TT-3188-05.mp4
└── screenshots/
    ├── 01-time-01-choose-hom-nay-today.png
    ├── 02-time-02-choose-24-gio-qua-last.png
    ├── 03-time-03-choose-7-ngay-qua-last.png
    └── ...
```

Every file the task must produce (20 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (20 files in total) |
| `video/TT-3188-05.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3188-05/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-05/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-TIME-01 | US-WM-003 | AC-03 | FR-03-003 | Direct |
| TC-3188-TIME-02 | US-WM-003 | AC-03 | FR-03-003 | Direct |
| TC-3188-TIME-03 | US-WM-003 | AC-03 | FR-03-003 | Direct |
| TC-3188-TIME-04 | US-WM-003 | AC-03 | FR-03-003 | Direct |
| TC-3188-TIME-05 | US-WM-003 | AC-03 | FR-03-003 | Direct |
| TC-3188-TIME-06 | US-WM-003 | AC-03 | FR-03-003 | Direct |
| TC-3188-TIME-07 | US-WM-003 | AC-03 | FR-03-003 | Direct |
| TC-3188-TIME-08 | US-WM-003 | AC-03 | FR-03-003 | Direct |
| TC-3188-TIME-09 | US-WM-003 | AC-03 | FR-03-003 | Direct |
| TC-3188-TIME-10 | US-WM-003 | AC-03 | FR-03-003 | Direct |

Story and AC text:

- **US-WM-003** — As an operator, I want historical charts by 24h, 7d, 30d and custom range, so that I can spot trends.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3188-05/test-report.md`)

```markdown
# Test Report — TT-3188-05: #3188 §4.5 Filter by time

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 10)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3188-TIME-01 | The range is from 00:00:00 to now in the agreed timezone. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-time-01-choose-hom-nay-today.png) | |

## Step results

### 1. TC-3188-TIME-01 · Happy · P1 → …

Traces to: US-WM-003 · AC-03 · FR-03-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.5 Filter by time. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Choose "Hôm nay" (today). | The range is from 00:00:00 to now in the agreed timezone. | … | … | [01](screenshots/01-time-01-choose-hom-nay-today.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-05/`. | Met / Not met: … |

- **Video:** [video/TT-3188-05.mp4](video/TT-3188-05.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
