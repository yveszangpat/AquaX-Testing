# TT-3212-03 — #3212 §4.3 Personal information validation

| Item | Value |
|---|---|
| Test task | **TT-3212-03** · 12 cases |
| Source | Ticket #3212 – Add / edit pond assistant, send login details · §4.3 Personal information validation · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 |
| Priority | P0 (cases: P0 2 · P1 10 · P2 0) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3212-03/` (Android: `test-reports/android/TT-3212-03/`) |
| Traceability | US-AU-004 · AC-02 · FR-01-004 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **personal information validation** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3212-03/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **C1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **C2**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3212-PERSON-01 | Negative | P1 | 1. Leave "Họ và tên" (full name) empty and submit. | Submit is blocked; an error shows at the field and no account is created/updated. | `screenshots/01-person-01-leave-ho-va-ten-full.png` |
| 2 | TC-3212-PERSON-02 | Negative | P1 | 1. Enter a full name made only of spaces. | Validation fails; spaces are not accepted as a valid name. | `screenshots/02-person-02-enter-a-full-name-made.png` |
| 3 | TC-3212-PERSON-03 | Edge | P1 | 1. Enter a full name with Vietnamese diacritics, Unicode, multiple spaces or boundary length. | Valid values per the rule are accepted, shown with correct encoding, without breaking the layout. | `screenshots/03-person-03-enter-a-full-name-with.png` |
| 4 | TC-3212-PERSON-04 | Negative | P0 | 1. Leave "Số điện thoại" (phone) empty on the Add form. | Submit is blocked; an error shows at the phone field. | `screenshots/04-person-04-leave-so-dien-thoai-phone.png` |
| 5 | TC-3212-PERSON-05 | Negative | P0 | 1. Leave the phone empty on the Edit form. | Update is blocked; phone remains a required field. | `screenshots/05-person-05-leave-the-phone-empty-on.png` |
| 6 | TC-3212-PERSON-06 | Negative | P1 | 1. Enter a phone in the wrong format, with letters, invalid characters or wrong length. | Validation fails; no credentials are sent and no account is created/updated. | `screenshots/06-person-06-enter-a-phone-in-the.png` |
| 7 | TC-3212-PERSON-07 | Happy | P1 | 1. Enter valid phone number C1. | The field is accepted and can be used as the phone channel. | `screenshots/07-person-07-enter-valid-phone-number-c1.png` |
| 8 | TC-3212-PERSON-08 | Edge | P1 | 1. Enter a phone number with a country code, leading 0 or the format the provider requires. | The system normalises/validates per policy and does not create duplicates because of a different format. | `screenshots/08-person-08-enter-a-phone-number-with.png` |
| 9 | TC-3212-PERSON-09 | Happy | P1 | 1. Enter valid email C2 but choose the phone channel. | The email is saved as a contact if valid, but nothing is delivered by email. | `screenshots/09-person-09-enter-valid-email-c2-but.png` |
| 10 | TC-3212-PERSON-10 | Negative | P1 | 1. Enter an invalid email while the channel is still phone. | The system follows the rule: an invalid email is not saved or an error shows at the field; no email is sent. | `screenshots/10-person-10-enter-an-invalid-email-while.png` |
| 11 | TC-3212-PERSON-11 | Happy | P1 | 1. Leave Email empty when the channel is phone. | The form is still valid if the other required fields are valid. | `screenshots/11-person-11-leave-email-empty-when-the.png` |
| 12 | TC-3212-PERSON-12 | Edge | P1 | 1. Enter a valid email, then clear it on the Edit form without choosing Email for resend. | Saving is allowed if policy permits; the password is not reset and no credentials are sent automatically. | `screenshots/12-person-12-enter-a-valid-email-then.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3212-PERSON-01 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.3 Personal information validation. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Leave "Họ và tên" (full name) empty and submit. | Submit is blocked; an error shows at the field and no account is created/updated. | V02 `screenshots/01-person-01-leave-ho-va-ten-full.png` |

#### 4.2 TC-3212-PERSON-02 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.3 Personal information validation. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Enter a full name made only of spaces. | Validation fails; spaces are not accepted as a valid name. | V02 `screenshots/02-person-02-enter-a-full-name-made.png` |

#### 4.3 TC-3212-PERSON-03 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.3 Personal information validation. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Enter a full name with Vietnamese diacritics, Unicode, multiple spaces or boundary length. | Valid values per the rule are accepted, shown with correct encoding, without breaking the layout. | V02 `screenshots/03-person-03-enter-a-full-name-with.png` |

#### 4.4 TC-3212-PERSON-04 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.3 Personal information validation. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Leave "Số điện thoại" (phone) empty on the Add form. | Submit is blocked; an error shows at the phone field. | V02 `screenshots/04-person-04-leave-so-dien-thoai-phone.png` |

#### 4.5 TC-3212-PERSON-05 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.3 Personal information validation. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Leave the phone empty on the Edit form. | Update is blocked; phone remains a required field. | V02 `screenshots/05-person-05-leave-the-phone-empty-on.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/05b-V03-after-reload.png` |

#### 4.6 TC-3212-PERSON-06 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.3 Personal information validation. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Enter a phone in the wrong format, with letters, invalid characters or wrong length. | Validation fails; no credentials are sent and no account is created/updated. | V02 `screenshots/06-person-06-enter-a-phone-in-the.png` |

#### 4.7 TC-3212-PERSON-07 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.3 Personal information validation. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Enter valid phone number C1. | The field is accepted and can be used as the phone channel. | V02 `screenshots/07-person-07-enter-valid-phone-number-c1.png` |

#### 4.8 TC-3212-PERSON-08 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.3 Personal information validation. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Enter a phone number with a country code, leading 0 or the format the provider requires. | The system normalises/validates per policy and does not create duplicates because of a different format. | V02 `screenshots/08-person-08-enter-a-phone-number-with.png` |

#### 4.9 TC-3212-PERSON-09 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.3 Personal information validation. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Enter valid email C2 but choose the phone channel. | The email is saved as a contact if valid, but nothing is delivered by email. | V02 `screenshots/09-person-09-enter-valid-email-c2-but.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/09b-V03-after-reload.png` |

#### 4.10 TC-3212-PERSON-10 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.3 Personal information validation. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Enter an invalid email while the channel is still phone. | The system follows the rule: an invalid email is not saved or an error shows at the field; no email is sent. | V02 `screenshots/10-person-10-enter-an-invalid-email-while.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/10b-V03-after-reload.png` |

#### 4.11 TC-3212-PERSON-11 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.3 Personal information validation. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Leave Email empty when the channel is phone. | The form is still valid if the other required fields are valid. | V02 `screenshots/11-person-11-leave-email-empty-when-the.png` |

#### 4.12 TC-3212-PERSON-12 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.3 Personal information validation. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Enter a valid email, then clear it on the Edit form without choosing Email for resend. | Saving is allowed if policy permits; the password is not reset and no credentials are sent automatically. | V02 `screenshots/12-person-12-enter-a-valid-email-then.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-03/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3212-PERSON-01 | Submit is blocked; an error shows at the field and no account is created/updated. | P1 – main flow / key acceptance criterion |
| 2 | TC-3212-PERSON-02 | Validation fails; spaces are not accepted as a valid name. | P1 – main flow / key acceptance criterion |
| 3 | TC-3212-PERSON-03 | Valid values per the rule are accepted, shown with correct encoding, without breaking the layout. | P1 – main flow / key acceptance criterion |
| 4 | TC-3212-PERSON-04 | Submit is blocked; an error shows at the phone field. | P0 – blocks access or exposes out-of-scope data |
| 5 | TC-3212-PERSON-05 | Update is blocked; phone remains a required field. | P0 – blocks access or exposes out-of-scope data |
| 6 | TC-3212-PERSON-06 | Validation fails; no credentials are sent and no account is created/updated. | P1 – main flow / key acceptance criterion |
| 7 | TC-3212-PERSON-07 | The field is accepted and can be used as the phone channel. | P1 – main flow / key acceptance criterion |
| 8 | TC-3212-PERSON-08 | The system normalises/validates per policy and does not create duplicates because of a different format. | P1 – main flow / key acceptance criterion |
| 9 | TC-3212-PERSON-09 | The email is saved as a contact if valid, but nothing is delivered by email. | P1 – main flow / key acceptance criterion |
| 10 | TC-3212-PERSON-10 | The system follows the rule: an invalid email is not saved or an error shows at the field; no email is sent. | P1 – main flow / key acceptance criterion |
| 11 | TC-3212-PERSON-11 | The form is still valid if the other required fields are valid. | P1 – main flow / key acceptance criterion |
| 12 | TC-3212-PERSON-12 | Saving is allowed if policy permits; the password is not reset and no credentials are sent automatically. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3212-03/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3212-03.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. Write `test-reports/TT-3212-03/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3212-03/
├── test-report.md
├── video/TT-3212-03.mp4
└── screenshots/
    ├── 01-person-01-leave-ho-va-ten-full.png
    ├── 02-person-02-enter-a-full-name-made.png
    ├── 03-person-03-enter-a-full-name-with.png
    └── ...
```

Every file the task must produce (27 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 12 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (27 files in total) |
| `video/TT-3212-03.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3212-03/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-03/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3212-PERSON-01 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-02 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-03 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-04 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-05 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-06 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-07 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-08 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-09 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-10 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-11 | US-AU-004 | AC-02 | FR-01-004 | Direct |
| TC-3212-PERSON-12 | US-AU-004 | AC-02 | FR-01-004 | Direct |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3212-03/test-report.md`)

```markdown
# Test Report — TT-3212-03: #3212 §4.3 Personal information validation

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
| 1 | TC-3212-PERSON-01 | Submit is blocked; an error shows at the field and no account is created/updated. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-person-01-leave-ho-va-ten-full.png) | |

## Step results

### 1. TC-3212-PERSON-01 · Negative · P1 → …

Traces to: US-AU-004 · AC-02 · FR-01-004

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.3 Personal information validation. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Leave "Họ và tên" (full name) empty and submit. | Submit is blocked; an error shows at the field and no account is created/updated. | … | … | [01](screenshots/01-person-01-leave-ho-va-ten-full.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-03/`. | Met / Not met: … |

- **Video:** [video/TT-3212-03.mp4](video/TT-3212-03.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
