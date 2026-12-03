# TT-3211-03 — #3211 §4.3 Member search

| Item | Value |
|---|---|
| Test task | **TT-3211-03** · 12 cases |
| Source | Ticket #3211 – Pond assistant & technician list · §4.3 Member search · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 10 · P2 1) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3211-03/` (Android: `test-reports/android/TT-3211-03/`) |
| Traceability | US-AU-004, US-AU-007 · AC-02 · FR-01-006 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **member search** in ticket #3211 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3211-03/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **A1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **T1**: pond technician · account `AQX_TECHNICIAN_EMAIL` / `AQX_TECHNICIAN_PASSWORD`, role TECHNICIAN (Kỹ thuật tại hồ).
- **X1**: extra account named by the ticket · account `AQX_X1_EMAIL` / `AQX_X1_PASSWORD` · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3211-SEARCH-01 | Happy | P1 | 1. Check the search box when the screen opens. | The placeholder shows "Tìm theo tên hoặc số điện thoại..." (search by name or phone) or equivalent. | `screenshots/01-search-01-check-the-search-box-when.png` |
| 2 | TC-3211-SEARCH-02 | Happy | P1 | 1. On the "Hỗ trợ viên" tab, search for A1's exact name. | Returns A1 and only members of the current tab/scope. | `screenshots/02-search-02-on-the-ho-tro-vien.png` |
| 3 | TC-3211-SEARCH-03 | Happy | P1 | 1. Search for part of A1's name. | Matching results are returned per the current search behaviour. | `screenshots/03-search-03-search-for-part-of-a1.png` |
| 4 | TC-3211-SEARCH-04 | Happy | P1 | 1. Search for a name ignoring case. | Results do not depend on casing, per the rule. | `screenshots/04-search-04-search-for-a-name-ignoring.png` |
| 5 | TC-3211-SEARCH-05 | Edge | P1 | 1. Enter leading/trailing spaces around a name. | The UI trims/handles per the rule; members are not wrongly excluded because of extra spaces. | `screenshots/05-search-05-enter-leading-trailing-spaces-around.png` |
| 6 | TC-3211-SEARCH-06 | Happy | P1 | 1. Search by A1/T1's full phone number. | Returns the member with that phone number. | `screenshots/06-search-06-search-by-a1-t1-s.png` |
| 7 | TC-3211-SEARCH-07 | Edge | P1 | 1. Search a phone with a different format, country code or partial number. | Results follow the normalise/search policy; no wrong member is returned. | `screenshots/07-search-07-search-a-phone-with-a.png` |
| 8 | TC-3211-SEARCH-08 | Negative | P0 | 1. Search for X1's name/phone (out of scope). | No results, and X1's contact/assignment is not exposed. | `screenshots/08-search-08-search-for-x1-s-name.png` |
| 9 | TC-3211-SEARCH-09 | Happy | P1 | 1. Clear the keyword after a successful search. | The list returns to all members of the current tab, without resetting to another tab. | `screenshots/09-search-09-clear-the-keyword-after-a.png` |
| 10 | TC-3211-SEARCH-10 | Happy | P1 | 1. Enter a keyword that matches no member. | Shows the empty state "Không tìm thấy thành viên phù hợp" (no matching member), distinct from an API error. | `screenshots/10-search-10-enter-a-keyword-that-matches.png` |
| 11 | TC-3211-SEARCH-11 | Edge | P2 | 1. Search while the API is pending, switch tabs, or type new keywords rapidly. | The final response matches the current keyword/tab; old results are not rendered or appended twice. | `attachments/11-search-11-search-while-the-api-is.json` |
| 12 | TC-3211-SEARCH-12 | Negative | P1 | 1. The search API returns a timeout/5xx. | Shows an error state with Retry; no mock data or other users' data is shown. | `attachments/12-search-12-the-search-api-returns-a.json` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3211-SEARCH-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3211 §4.3 Member search. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Check the search box when the screen opens. | The placeholder shows "Tìm theo tên hoặc số điện thoại..." (search by name or phone) or equivalent. | V02 `screenshots/01-search-01-check-the-search-box-when.png` |

#### 4.2 TC-3211-SEARCH-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3211 §4.3 Member search. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | On the "Hỗ trợ viên" tab, search for A1's exact name. | Returns A1 and only members of the current tab/scope. | V02 `screenshots/02-search-02-on-the-ho-tro-vien.png` |

#### 4.3 TC-3211-SEARCH-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3211 §4.3 Member search. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Search for part of A1's name. | Matching results are returned per the current search behaviour. | V02 `screenshots/03-search-03-search-for-part-of-a1.png` |

#### 4.4 TC-3211-SEARCH-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3211 §4.3 Member search. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Search for a name ignoring case. | Results do not depend on casing, per the rule. | V02 `screenshots/04-search-04-search-for-a-name-ignoring.png` |

#### 4.5 TC-3211-SEARCH-05 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3211 §4.3 Member search. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Enter leading/trailing spaces around a name. | The UI trims/handles per the rule; members are not wrongly excluded because of extra spaces. | V02 `screenshots/05-search-05-enter-leading-trailing-spaces-around.png` |

#### 4.6 TC-3211-SEARCH-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3211 §4.3 Member search. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Search by A1/T1's full phone number. | Returns the member with that phone number. | V02 `screenshots/06-search-06-search-by-a1-t1-s.png` |

#### 4.7 TC-3211-SEARCH-07 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3211 §4.3 Member search. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Search a phone with a different format, country code or partial number. | Results follow the normalise/search policy; no wrong member is returned. | V02 `screenshots/07-search-07-search-a-phone-with-a.png` |

#### 4.8 TC-3211-SEARCH-08 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **X1** (`./tools/agent-login.sh app X1`; skip if already logged in as X1) and go to the screen of #3211 §4.3 Member search. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Search for X1's name/phone (out of scope). | No results, and X1's contact/assignment is not exposed. | V02 `screenshots/08-search-08-search-for-x1-s-name.png` |

#### 4.9 TC-3211-SEARCH-09 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3211 §4.3 Member search. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Clear the keyword after a successful search. | The list returns to all members of the current tab, without resetting to another tab. | V02 `screenshots/09-search-09-clear-the-keyword-after-a.png` |

#### 4.10 TC-3211-SEARCH-10 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3211 §4.3 Member search. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Enter a keyword that matches no member. | Shows the empty state "Không tìm thấy thành viên phù hợp" (no matching member), distinct from an API error. | V02 `screenshots/10-search-10-enter-a-keyword-that-matches.png` |

#### 4.11 TC-3211-SEARCH-11 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3211 §4.3 Member search. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Search while the API is pending, switch tabs, or type new keywords rapidly. | The final response matches the current keyword/tab; old results are not rendered or appended twice. | V02 `attachments/11-search-11-search-while-the-api-is.json` |

#### 4.12 TC-3211-SEARCH-12 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3211 §4.3 Member search. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | The search API returns a timeout/5xx. | Shows an error state with Retry; no mock data or other users' data is shown. | V02 `attachments/12-search-12-the-search-api-returns-a.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3211-03/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3211-SEARCH-01 | The placeholder shows "Tìm theo tên hoặc số điện thoại..." (search by name or phone) or equivalent. | P1 – main flow / key acceptance criterion |
| 2 | TC-3211-SEARCH-02 | Returns A1 and only members of the current tab/scope. | P1 – main flow / key acceptance criterion |
| 3 | TC-3211-SEARCH-03 | Matching results are returned per the current search behaviour. | P1 – main flow / key acceptance criterion |
| 4 | TC-3211-SEARCH-04 | Results do not depend on casing, per the rule. | P1 – main flow / key acceptance criterion |
| 5 | TC-3211-SEARCH-05 | The UI trims/handles per the rule; members are not wrongly excluded because of extra spaces. | P1 – main flow / key acceptance criterion |
| 6 | TC-3211-SEARCH-06 | Returns the member with that phone number. | P1 – main flow / key acceptance criterion |
| 7 | TC-3211-SEARCH-07 | Results follow the normalise/search policy; no wrong member is returned. | P1 – main flow / key acceptance criterion |
| 8 | TC-3211-SEARCH-08 | No results, and X1's contact/assignment is not exposed. | P0 – blocks access or exposes out-of-scope data |
| 9 | TC-3211-SEARCH-09 | The list returns to all members of the current tab, without resetting to another tab. | P1 – main flow / key acceptance criterion |
| 10 | TC-3211-SEARCH-10 | Shows the empty state "Không tìm thấy thành viên phù hợp" (no matching member), distinct from an API error. | P1 – main flow / key acceptance criterion |
| 11 | TC-3211-SEARCH-11 | The final response matches the current keyword/tab; old results are not rendered or appended twice. | P2 – UI, recovery or minor behaviour |
| 12 | TC-3211-SEARCH-12 | Shows an error state with Retry; no mock data or other users' data is shown. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3211-03/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3211-03.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3211-03/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3211-03/
├── test-report.md
├── video/TT-3211-03.mp4
├── attachments/
│   ├── 11-search-11-search-while-the-api-is.json
│   ├── 12-search-12-the-search-api-returns-a.json
└── screenshots/
    ├── 01-search-01-check-the-search-box-when.png
    ├── 02-search-02-on-the-ho-tro-vien.png
    ├── 03-search-03-search-for-part-of-a1.png
    └── ...
```

Every file the task must produce (22 screenshots, 2 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 12 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (22 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3211-03.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3211-03/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3211-03/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3211-SEARCH-01 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-02 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-03 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-04 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-05 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-06 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-07 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-08 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-09 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-10 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-11 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-SEARCH-12 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **US-AU-007** — As a farm owner or pond assistant, I want to assign on-site technician to ponds where permitted, so that field tasks go to the correct KTV.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3211-03/test-report.md`)

```markdown
# Test Report — TT-3211-03: #3211 §4.3 Member search

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 12)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3211-SEARCH-01 | The placeholder shows "Tìm theo tên hoặc số điện thoại..." (search by name or phone) or equivalent. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-search-01-check-the-search-box-when.png) | |

## Step results

### 1. TC-3211-SEARCH-01 · Happy · P1 → …

Traces to: US-AU-004, US-AU-007 · AC-02 · FR-01-006

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **T1** (`./tools/agent-login.sh app T1`; skip if already logged in as T1) and go to the screen of #3211 §4.3 Member search. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Check the search box when the screen opens. | The placeholder shows "Tìm theo tên hoặc số điện thoại..." (search by name or phone) or equivalent. | … | … | [01](screenshots/01-search-01-check-the-search-box-when.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3211-03/`. | Met / Not met: … |

- **Video:** [video/TT-3211-03.mp4](video/TT-3211-03.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
