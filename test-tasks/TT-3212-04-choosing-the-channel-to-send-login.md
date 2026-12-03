# TT-3212-04 — #3212 §4.4 Choosing the channel to send login details

| Item | Value |
|---|---|
| Test task | **TT-3212-04** · 10 cases |
| Source | Ticket #3212 – Add / edit pond assistant, send login details · §4.4 Choosing the channel to send login details · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 1 · P1 9 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3212-04/` (Android: `test-reports/android/TT-3212-04/`) |
| Traceability | US-AU-004 · AC-02 · FR-01-004, FR-12-003 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **choosing the channel to send login details** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3212-04/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **C1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **C2**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **C4**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3212-CHANNEL-01 | Happy | P1 | 1. Open the Add form with valid phone number C1. | The phone channel is selected by default per design. | `screenshots/01-channel-01-open-the-add-form-with.png` |
| 2 | TC-3212-CHANNEL-02 | Happy | P1 | 1. Check the two channels, phone and Email. | Both options display correctly; only one channel is active at a time. | `screenshots/02-channel-02-check-the-two-channels-phone.png` |
| 3 | TC-3212-CHANNEL-03 | Happy | P1 | 1. Choose phone and leave Email empty. | Email is not required; phone is still required and the delivery target is C1's Zalo. | `screenshots/03-channel-03-choose-phone-and-leave-email.png` |
| 4 | TC-3212-CHANNEL-04 | Happy | P1 | 1. Choose Email and enter C2. | Email becomes required, is validated, and the delivery target is C2. | `screenshots/04-channel-04-choose-email-and-enter-c2.png` |
| 5 | TC-3212-CHANNEL-05 | Negative | P1 | 1. Choose Email but leave the email empty. | Submit is blocked; an error shows at Email with a suitable message, e.g. "Email không hợp lệ" (invalid email). | `screenshots/05-channel-05-choose-email-but-leave-the.png` |
| 6 | TC-3212-CHANNEL-06 | Negative | P1 | 1. Choose Email and enter C4 in the wrong format. | Submit is blocked; no account is created and the delivery provider is not called. | `screenshots/06-channel-06-choose-email-and-enter-c4.png` |
| 7 | TC-3212-CHANNEL-07 | Edge | P1 | 1. Switch the channel from Email to phone while the email is empty/invalid. | Email is no longer required for this submit; the phone must be valid. | `screenshots/07-channel-07-switch-the-channel-from-email.png` |
| 8 | TC-3212-CHANNEL-08 | Edge | P1 | 1. Switch the channel from phone to Email while the email is empty/invalid. | Email validation appears immediately or on submit per design; submit is blocked until valid. | `screenshots/08-channel-08-switch-the-channel-from-phone.png` |
| 9 | TC-3212-CHANNEL-09 | Edge | P1 | 1. Switch back and forth between the two channels several times before submitting. | Only the last channel is sent; no two delivery requests and no stale validation state. | `screenshots/09-channel-09-switch-back-and-forth-between.png` |
| 10 | TC-3212-CHANNEL-10 | Negative | P0 | 1. Modify the request to send both phone and email channels as active. | Backend/client enforce a single channel; credentials are not sent to both unless the user chose so. | `attachments/10-channel-10-modify-the-request-to-send.json` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3212-CHANNEL-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.4 Choosing the channel to send login details. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open the Add form with valid phone number C1. | The phone channel is selected by default per design. | V02 `screenshots/01-channel-01-open-the-add-form-with.png` |

#### 4.2 TC-3212-CHANNEL-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.4 Choosing the channel to send login details. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Check the two channels, phone and Email. | Both options display correctly; only one channel is active at a time. | V02 `screenshots/02-channel-02-check-the-two-channels-phone.png` |

#### 4.3 TC-3212-CHANNEL-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.4 Choosing the channel to send login details. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Choose phone and leave Email empty. | Email is not required; phone is still required and the delivery target is C1's Zalo. | V02 `screenshots/03-channel-03-choose-phone-and-leave-email.png` |

#### 4.4 TC-3212-CHANNEL-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.4 Choosing the channel to send login details. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Choose Email and enter C2. | Email becomes required, is validated, and the delivery target is C2. | V02 `screenshots/04-channel-04-choose-email-and-enter-c2.png` |

#### 4.5 TC-3212-CHANNEL-05 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.4 Choosing the channel to send login details. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Choose Email but leave the email empty. | Submit is blocked; an error shows at Email with a suitable message, e.g. "Email không hợp lệ" (invalid email). | V02 `screenshots/05-channel-05-choose-email-but-leave-the.png` |

#### 4.6 TC-3212-CHANNEL-06 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.4 Choosing the channel to send login details. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Choose Email and enter C4 in the wrong format. | Submit is blocked; no account is created and the delivery provider is not called. | V02 `screenshots/06-channel-06-choose-email-and-enter-c4.png` |

#### 4.7 TC-3212-CHANNEL-07 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.4 Choosing the channel to send login details. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Switch the channel from Email to phone while the email is empty/invalid. | Email is no longer required for this submit; the phone must be valid. | V02 `screenshots/07-channel-07-switch-the-channel-from-email.png` |

#### 4.8 TC-3212-CHANNEL-08 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.4 Choosing the channel to send login details. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Switch the channel from phone to Email while the email is empty/invalid. | Email validation appears immediately or on submit per design; submit is blocked until valid. | V02 `screenshots/08-channel-08-switch-the-channel-from-phone.png` |

#### 4.9 TC-3212-CHANNEL-09 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.4 Choosing the channel to send login details. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Switch back and forth between the two channels several times before submitting. | Only the last channel is sent; no two delivery requests and no stale validation state. | V02 `screenshots/09-channel-09-switch-back-and-forth-between.png` |

#### 4.10 TC-3212-CHANNEL-10 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.4 Choosing the channel to send login details. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Modify the request to send both phone and email channels as active. | Backend/client enforce a single channel; credentials are not sent to both unless the user chose so. | V02 `attachments/10-channel-10-modify-the-request-to-send.json` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-04/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3212-CHANNEL-01 | The phone channel is selected by default per design. | P1 – main flow / key acceptance criterion |
| 2 | TC-3212-CHANNEL-02 | Both options display correctly; only one channel is active at a time. | P1 – main flow / key acceptance criterion |
| 3 | TC-3212-CHANNEL-03 | Email is not required; phone is still required and the delivery target is C1's Zalo. | P1 – main flow / key acceptance criterion |
| 4 | TC-3212-CHANNEL-04 | Email becomes required, is validated, and the delivery target is C2. | P1 – main flow / key acceptance criterion |
| 5 | TC-3212-CHANNEL-05 | Submit is blocked; an error shows at Email with a suitable message, e.g. "Email không hợp lệ" (invalid email). | P1 – main flow / key acceptance criterion |
| 6 | TC-3212-CHANNEL-06 | Submit is blocked; no account is created and the delivery provider is not called. | P1 – main flow / key acceptance criterion |
| 7 | TC-3212-CHANNEL-07 | Email is no longer required for this submit; the phone must be valid. | P1 – main flow / key acceptance criterion |
| 8 | TC-3212-CHANNEL-08 | Email validation appears immediately or on submit per design; submit is blocked until valid. | P1 – main flow / key acceptance criterion |
| 9 | TC-3212-CHANNEL-09 | Only the last channel is sent; no two delivery requests and no stale validation state. | P1 – main flow / key acceptance criterion |
| 10 | TC-3212-CHANNEL-10 | Backend/client enforce a single channel; credentials are not sent to both unless the user chose so. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3212-04/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3212-04.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3212-04/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3212-04/
├── test-report.md
├── video/TT-3212-04.mp4
├── attachments/
│   ├── 10-channel-10-modify-the-request-to-send.json
└── screenshots/
    ├── 01-channel-01-open-the-add-form-with.png
    ├── 02-channel-02-check-the-two-channels-phone.png
    ├── 03-channel-03-choose-phone-and-leave-email.png
    └── ...
```

Every file the task must produce (19 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (19 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3212-04.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3212-04/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-04/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3212-CHANNEL-01 | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | Partial |
| TC-3212-CHANNEL-02 | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | Partial |
| TC-3212-CHANNEL-03 | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | Partial |
| TC-3212-CHANNEL-04 | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | Partial |
| TC-3212-CHANNEL-05 | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | Partial |
| TC-3212-CHANNEL-06 | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | Partial |
| TC-3212-CHANNEL-07 | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | Partial |
| TC-3212-CHANNEL-08 | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | Partial |
| TC-3212-CHANNEL-09 | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | Partial |
| TC-3212-CHANNEL-10 | US-AU-004 | AC-02 | FR-01-004, FR-12-003 | Partial |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3212-04/test-report.md`)

```markdown
# Test Report — TT-3212-04: #3212 §4.4 Choosing the channel to send login details

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 10)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3212-CHANNEL-01 | The phone channel is selected by default per design. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-channel-01-open-the-add-form-with.png) | |

## Step results

### 1. TC-3212-CHANNEL-01 · Happy · P1 → …

Traces to: US-AU-004 · AC-02 · FR-01-004, FR-12-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.4 Choosing the channel to send login details. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the Add form with valid phone number C1. | The phone channel is selected by default per design. | … | … | [01](screenshots/01-channel-01-open-the-add-form-with.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-04/`. | Met / Not met: … |

- **Video:** [video/TT-3212-04.mp4](video/TT-3212-04.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
