# TT-3188-10 — #3188 §4.10 Device status

| Item | Value |
|---|---|
| Test task | **TT-3188-10** · 8 cases |
| Source | Ticket #3188 – Farm-owner Dashboard: metrics and filters · §4.10 Device status · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | Web – browser, run by the agent (helpers: `playwright/`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 6 · P2 1) |
| URL | Web (Dev): **https://dev-admin-portal.aquax.vn/dashboard** · on UAT: the value of `$AQX_WEB_URL` |
| Evidence folder | `test-reports/TT-3188-10/` |
| Traceability | US-IOT-001, US-WM-005 · AC-03, AC-05 · FR-03-005, FR-05-001 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **device status** in ticket #3188 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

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

- **D1**: farm card with name, status, area, size and pond count per the data contract.
- **D2**: farm detail with the farm info and the pond list P1 / P2.
- **P4**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3188-DEVICE-01 | Happy | P1 | 1. D1 Online and D2 Warning/Offline exist. | The three metrics Online/Warning/Offline ("Trực tuyến"/"Cảnh báo"/"Ngoại tuyến") with counts matching the backend. | `screenshots/01-device-01-d1-online-and-d2-warning.png` |
| 2 | TC-3188-DEVICE-02 | Happy | P1 | 1. The dataset has no Warning/Offline devices. | Still shows Online, 0 Warning, 0 Offline; zero metrics are not hidden. | `screenshots/02-device-02-the-dataset-has-no-warning.png` |
| 3 | TC-3188-DEVICE-03 | Negative | P0 | 1. Out-of-scope devices or devices of P4 are returned. | Not counted/rendered in the section. | `screenshots/03-device-03-out-of-scope-devices-or.png` |
| 4 | TC-3188-DEVICE-04 | Edge | P1 | 1. A device is powered OFF but its connection is Online, or the reverse. | Mapped by connection status; OFF is not assumed to mean Offline. | `screenshots/04-device-04-a-device-is-powered-off.png` |
| 5 | TC-3188-DEVICE-05 | Happy | P1 | 1. Click the metric/card or item D2. | Opens the device status drawer for D2. | `screenshots/05-device-05-click-the-metric-card-or.png` |
| 6 | TC-3188-DEVICE-06 | Happy | P1 | 1. Check the D2 drawer. | Shows name, type, status, heartbeat, last data, latest error/incident and pond. | `screenshots/06-device-06-check-the-d2-drawer.png` |
| 7 | TC-3188-DEVICE-07 | Edge | P2 | 1. No devices in scope. | The section shows 0 metrics/empty per design without breaking the Dashboard. | `screenshots/07-device-07-no-devices-in-scope.png` |
| 8 | TC-3188-DEVICE-08 | Negative | P1 | 1. The device API fails but other sections succeed. | The device section shows error/retry; not fake zeros when real data is unknown. | `attachments/08-device-08-the-device-api-fails-but.json` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3188-DEVICE-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.10 Device status. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | D1 Online and D2 Warning/Offline exist. | The three metrics Online/Warning/Offline ("Trực tuyến"/"Cảnh báo"/"Ngoại tuyến") with counts matching the backend. | V02 `screenshots/01-device-01-d1-online-and-d2-warning.png` |

#### 4.2 TC-3188-DEVICE-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.10 Device status. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | The dataset has no Warning/Offline devices. | Still shows Online, 0 Warning, 0 Offline; zero metrics are not hidden. | V02 `screenshots/02-device-02-the-dataset-has-no-warning.png` |

#### 4.3 TC-3188-DEVICE-03 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.10 Device status. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Out-of-scope devices or devices of P4 are returned. | Not counted/rendered in the section. | V02 `screenshots/03-device-03-out-of-scope-devices-or.png` |

#### 4.4 TC-3188-DEVICE-04 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.10 Device status. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | A device is powered OFF but its connection is Online, or the reverse. | Mapped by connection status; OFF is not assumed to mean Offline. | V02 `screenshots/04-device-04-a-device-is-powered-off.png` |

#### 4.5 TC-3188-DEVICE-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.10 Device status. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Click the metric/card or item D2. | Opens the device status drawer for D2. | V02 `screenshots/05-device-05-click-the-metric-card-or.png` |

#### 4.6 TC-3188-DEVICE-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.10 Device status. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Check the D2 drawer. | Shows name, type, status, heartbeat, last data, latest error/incident and pond. | V02 `screenshots/06-device-06-check-the-d2-drawer.png` |

#### 4.7 TC-3188-DEVICE-07 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.10 Device status. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | No devices in scope. | The section shows 0 metrics/empty per design without breaking the Dashboard. | V02 `screenshots/07-device-07-no-devices-in-scope.png` |

#### 4.8 TC-3188-DEVICE-08 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.10 Device status. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | The device API fails but other sections succeed. | The device section shows error/retry; not fake zeros when real data is unknown. | V02 `attachments/08-device-08-the-device-api-fails-but.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-10/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3188-DEVICE-01 | The three metrics Online/Warning/Offline ("Trực tuyến"/"Cảnh báo"/"Ngoại tuyến") with counts matching the backend. | P1 – main flow / key acceptance criterion |
| 2 | TC-3188-DEVICE-02 | Still shows Online, 0 Warning, 0 Offline; zero metrics are not hidden. | P1 – main flow / key acceptance criterion |
| 3 | TC-3188-DEVICE-03 | Not counted/rendered in the section. | P0 – blocks access or exposes out-of-scope data |
| 4 | TC-3188-DEVICE-04 | Mapped by connection status; OFF is not assumed to mean Offline. | P1 – main flow / key acceptance criterion |
| 5 | TC-3188-DEVICE-05 | Opens the device status drawer for D2. | P1 – main flow / key acceptance criterion |
| 6 | TC-3188-DEVICE-06 | Shows name, type, status, heartbeat, last data, latest error/incident and pond. | P1 – main flow / key acceptance criterion |
| 7 | TC-3188-DEVICE-07 | The section shows 0 metrics/empty per design without breaking the Dashboard. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3188-DEVICE-08 | The device section shows error/retry; not fake zeros when real data is unknown. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3188-10/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts with the URL bar showing **https://dev-admin-portal.aquax.vn/dashboard**. web: Playwright `recordVideo` plus a headed-browser screen recording so the URL bar (the URL above) is visible. Save it as `video/TT-3188-10.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3188-10/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3188-10/
├── test-report.md
├── video/TT-3188-10.mp4
├── attachments/
│   ├── 08-device-08-the-device-api-fails-but.json
└── screenshots/
    ├── 01-device-01-d1-online-and-d2-warning.png
    ├── 02-device-02-the-dataset-has-no-warning.png
    ├── 03-device-03-out-of-scope-devices-or.png
    └── ...
```

Every file the task must produce (15 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 8 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (15 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3188-10.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3188-10/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3188-10/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3188-DEVICE-01 | US-WM-005, US-IOT-001 | AC-03, AC-05 | FR-03-005, FR-05-001 | Direct |
| TC-3188-DEVICE-02 | US-WM-005, US-IOT-001 | AC-03, AC-05 | FR-03-005, FR-05-001 | Direct |
| TC-3188-DEVICE-03 | US-WM-005, US-IOT-001 | AC-03, AC-05 | FR-03-005, FR-05-001 | Direct |
| TC-3188-DEVICE-04 | US-WM-005, US-IOT-001 | AC-03, AC-05 | FR-03-005, FR-05-001 | Direct |
| TC-3188-DEVICE-05 | US-WM-005, US-IOT-001 | AC-03, AC-05 | FR-03-005, FR-05-001 | Direct |
| TC-3188-DEVICE-06 | US-WM-005, US-IOT-001 | AC-03, AC-05 | FR-03-005, FR-05-001 | Direct |
| TC-3188-DEVICE-07 | US-WM-005, US-IOT-001 | AC-03, AC-05 | FR-03-005, FR-05-001 | Direct |
| TC-3188-DEVICE-08 | US-WM-005, US-IOT-001 | AC-03, AC-05 | FR-03-005, FR-05-001 | Direct |

Story and AC text:

- **US-IOT-001** — As an authorized user, I want to view pond devices and connectivity, so that I know what equipment is active.
- **US-WM-005** — As a on-site technician, I want sensor status to show online/offline/error, so that I know whether readings are reliable.
- **AC-03** — Pond dashboard six metrics, status color, timestamp, sensor status and history chart
- **AC-05** — Device control command lifecycle and immutable command log

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3188-10/test-report.md`)

```markdown
# Test Report — TT-3188-10: #3188 §4.10 Device status

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** Web (Dev): https://dev-admin-portal.aquax.vn/dashboard · on UAT: the value of `$AQX_WEB_URL`
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 8)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3188-DEVICE-01 | The three metrics Online/Warning/Offline ("Trực tuyến"/"Cảnh báo"/"Ngoại tuyến") with counts matching the backend. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-device-01-d1-online-and-d2-warning.png) | |

## Step results

### 1. TC-3188-DEVICE-01 · Happy · P1 → …

Traces to: US-WM-005, US-IOT-001 · AC-03, AC-05 · FR-03-005, FR-05-001

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **Admin** (`./tools/agent-login.sh web Admin`; skip if already logged in as Admin) and go to the screen of #3188 §4.10 Device status. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | D1 Online and D2 Warning/Offline exist. | The three metrics Online/Warning/Offline ("Trực tuyến"/"Cảnh báo"/"Ngoại tuyến") with counts matching the backend. | … | … | [01](screenshots/01-device-01-d1-online-and-d2-warning.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3188-10/`. | Met / Not met: … |

- **Video:** [video/TT-3188-10.mp4](video/TT-3188-10.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
