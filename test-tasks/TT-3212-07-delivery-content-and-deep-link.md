# TT-3212-07 — #3212 §4.7 Delivery content and deep link

| Item | Value |
|---|---|
| Test task | **TT-3212-07** · 10 cases |
| Source | Ticket #3212 – Add / edit pond assistant, send login details · §4.7 Delivery content and deep link · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 7 · P2 2) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3212-07/` (Android: `test-reports/android/TT-3212-07/`) |
| Traceability | US-AU-003, US-AU-004 · AC-02 · FR-12-003 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **delivery content and deep link** in ticket #3212 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3212-07/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **C3**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3212-DELIVERY-01 | Happy | P1 | 1. Open the message delivered via Zalo. | It has the correct phone identifier, temporary password, "Đăng nhập ngay" link and password-change instructions. | `screenshots/01-delivery-01-open-the-message-delivered-via.png` |
| 2 | TC-3212-DELIVERY-02 | Happy | P1 | 1. Open the message delivered by email. | It has the correct email/identifier, temporary password, "Đăng nhập ngay" link and password-change instructions. | `screenshots/02-delivery-02-open-the-message-delivered-by.png` |
| 3 | TC-3212-DELIVERY-03 | Happy | P1 | 1. Tap "Đăng nhập ngay" on an Android device with AquaX installed. | The deep link opens AquaX at the login flow. | `screenshots/03-delivery-03-tap-dang-nhap-ngay-on.png` |
| 4 | TC-3212-DELIVERY-04 | Happy | P1 | 1. Tap "Đăng nhập ngay" on iOS with AquaX installed. | The deep link opens AquaX at the login flow. | `screenshots/04-delivery-04-tap-dang-nhap-ngay-on.png` |
| 5 | TC-3212-DELIVERY-05 | Happy | P1 | 1. Tap "Đăng nhập ngay" on Android without AquaX installed. | Redirects to the correct app on Google Play. | `screenshots/05-delivery-05-tap-dang-nhap-ngay-on.png` |
| 6 | TC-3212-DELIVERY-06 | Happy | P1 | 1. Tap "Đăng nhập ngay" on iOS without AquaX installed. | Redirects to the correct app on the App Store. | `screenshots/06-delivery-06-tap-dang-nhap-ngay-on.png` |
| 7 | TC-3212-DELIVERY-07 | Edge | P2 | 1. The deep link cannot open or the platform is unknown. | Redirects to a valid fallback landing/download link, not a blank page or broken URL. | `screenshots/07-delivery-07-the-deep-link-cannot-open.png` |
| 8 | TC-3212-DELIVERY-08 | Negative | P1 | 1. The Zalo provider cannot find number C3, or the provider fails. | Delivery failure is shown per the response, with no fake success; account status is clearly distinguished. | `screenshots/08-delivery-08-the-zalo-provider-cannot-find.png` |
| 9 | TC-3212-DELIVERY-09 | Edge | P2 | 1. The email provider times out after the account was created. | The account is not created again; delivery is recorded as pending/failed per policy and resend is allowed. | `screenshots/09-delivery-09-the-email-provider-times-out.png` |
| 10 | TC-3212-DELIVERY-10 | Negative | P0 | 1. Check for channel mismatch, e.g. Email chosen but Zalo sent, or the wrong email. | This does not happen. The provider request uses the chosen/saved channel and target. | `screenshots/10-delivery-10-check-for-channel-mismatch-e.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3212-DELIVERY-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.7 Delivery content and deep link. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open the message delivered via Zalo. | It has the correct phone identifier, temporary password, "Đăng nhập ngay" link and password-change instructions. | V02 `screenshots/01-delivery-01-open-the-message-delivered-via.png` |

#### 4.2 TC-3212-DELIVERY-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.7 Delivery content and deep link. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Open the message delivered by email. | It has the correct email/identifier, temporary password, "Đăng nhập ngay" link and password-change instructions. | V02 `screenshots/02-delivery-02-open-the-message-delivered-by.png` |

#### 4.3 TC-3212-DELIVERY-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for #3212 §4.7 Delivery content and deep link. | The login screen shows with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Tap "Đăng nhập ngay" on an Android device with AquaX installed. | The deep link opens AquaX at the login flow. | V02 `screenshots/03-delivery-03-tap-dang-nhap-ngay-on.png` |

#### 4.4 TC-3212-DELIVERY-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for #3212 §4.7 Delivery content and deep link. | The login screen shows with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Tap "Đăng nhập ngay" on iOS with AquaX installed. | The deep link opens AquaX at the login flow. | V02 `screenshots/04-delivery-04-tap-dang-nhap-ngay-on.png` |

#### 4.5 TC-3212-DELIVERY-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for #3212 §4.7 Delivery content and deep link. | The login screen shows with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Tap "Đăng nhập ngay" on Android without AquaX installed. | Redirects to the correct app on Google Play. | V02 `screenshots/05-delivery-05-tap-dang-nhap-ngay-on.png` |

#### 4.6 TC-3212-DELIVERY-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Start logged out (app: `./maestro/step.sh launch` (fresh start, logged out)) for #3212 §4.7 Delivery content and deep link. | The login screen shows with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Tap "Đăng nhập ngay" on iOS without AquaX installed. | Redirects to the correct app on the App Store. | V02 `screenshots/06-delivery-06-tap-dang-nhap-ngay-on.png` |

#### 4.7 TC-3212-DELIVERY-07 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.7 Delivery content and deep link. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | The deep link cannot open or the platform is unknown. | Redirects to a valid fallback landing/download link, not a blank page or broken URL. | V02 `screenshots/07-delivery-07-the-deep-link-cannot-open.png` |

#### 4.8 TC-3212-DELIVERY-08 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.7 Delivery content and deep link. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | The Zalo provider cannot find number C3, or the provider fails. | Delivery failure is shown per the response, with no fake success; account status is clearly distinguished. | V02 `screenshots/08-delivery-08-the-zalo-provider-cannot-find.png` |

#### 4.9 TC-3212-DELIVERY-09 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.7 Delivery content and deep link. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | The email provider times out after the account was created. | The account is not created again; delivery is recorded as pending/failed per policy and resend is allowed. | V02 `screenshots/09-delivery-09-the-email-provider-times-out.png` |

#### 4.10 TC-3212-DELIVERY-10 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.7 Delivery content and deep link. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Check for channel mismatch, e.g. Email chosen but Zalo sent, or the wrong email. | This does not happen. The provider request uses the chosen/saved channel and target. | V02 `screenshots/10-delivery-10-check-for-channel-mismatch-e.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-07/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3212-DELIVERY-01 | It has the correct phone identifier, temporary password, "Đăng nhập ngay" link and password-change instructions. | P1 – main flow / key acceptance criterion |
| 2 | TC-3212-DELIVERY-02 | It has the correct email/identifier, temporary password, "Đăng nhập ngay" link and password-change instructions. | P1 – main flow / key acceptance criterion |
| 3 | TC-3212-DELIVERY-03 | The deep link opens AquaX at the login flow. | P1 – main flow / key acceptance criterion |
| 4 | TC-3212-DELIVERY-04 | The deep link opens AquaX at the login flow. | P1 – main flow / key acceptance criterion |
| 5 | TC-3212-DELIVERY-05 | Redirects to the correct app on Google Play. | P1 – main flow / key acceptance criterion |
| 6 | TC-3212-DELIVERY-06 | Redirects to the correct app on the App Store. | P1 – main flow / key acceptance criterion |
| 7 | TC-3212-DELIVERY-07 | Redirects to a valid fallback landing/download link, not a blank page or broken URL. | P2 – UI, recovery or minor behaviour |
| 8 | TC-3212-DELIVERY-08 | Delivery failure is shown per the response, with no fake success; account status is clearly distinguished. | P1 – main flow / key acceptance criterion |
| 9 | TC-3212-DELIVERY-09 | The account is not created again; delivery is recorded as pending/failed per policy and resend is allowed. | P2 – UI, recovery or minor behaviour |
| 10 | TC-3212-DELIVERY-10 | This does not happen. The provider request uses the chosen/saved channel and target. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3212-07/` with `screenshots/`, `video/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3212-07.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. Write `test-reports/TT-3212-07/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
5. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
6. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3212-07/
├── test-report.md
├── video/TT-3212-07.mp4
└── screenshots/
    ├── 01-delivery-01-open-the-message-delivered-via.png
    ├── 02-delivery-02-open-the-message-delivered-by.png
    ├── 03-delivery-03-tap-dang-nhap-ngay-on.png
    └── ...
```

Every file the task must produce (20 screenshots, 0 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 10 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (20 files in total) |
| `video/TT-3212-07.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3212-07/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3212-07/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3212-DELIVERY-01 | US-AU-004, US-AU-003 | AC-02 | FR-12-003 | Partial |
| TC-3212-DELIVERY-02 | US-AU-004, US-AU-003 | AC-02 | FR-12-003 | Partial |
| TC-3212-DELIVERY-03 | US-AU-004, US-AU-003 | AC-02 | FR-12-003 | Partial |
| TC-3212-DELIVERY-04 | US-AU-004, US-AU-003 | AC-02 | FR-12-003 | Partial |
| TC-3212-DELIVERY-05 | US-AU-004, US-AU-003 | AC-02 | FR-12-003 | Partial |
| TC-3212-DELIVERY-06 | US-AU-004, US-AU-003 | AC-02 | FR-12-003 | Partial |
| TC-3212-DELIVERY-07 | US-AU-004, US-AU-003 | AC-02 | FR-12-003 | Partial |
| TC-3212-DELIVERY-08 | US-AU-004, US-AU-003 | AC-02 | FR-12-003 | Partial |
| TC-3212-DELIVERY-09 | US-AU-004, US-AU-003 | AC-02 | FR-12-003 | Partial |
| TC-3212-DELIVERY-10 | US-AU-004, US-AU-003 | AC-02 | FR-12-003 | Partial |

Story and AC text:

- **US-AU-003** — As a user, I want password recovery, so that I can regain access without admin intervention.
- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3212-07/test-report.md`)

```markdown
# Test Report — TT-3212-07: #3212 §4.7 Delivery content and deep link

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
| 1 | TC-3212-DELIVERY-01 | It has the correct phone identifier, temporary password, "Đăng nhập ngay" link and password-change instructions. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-delivery-01-open-the-message-delivered-via.png) | |

## Step results

### 1. TC-3212-DELIVERY-01 · Happy · P1 → …

Traces to: US-AU-004, US-AU-003 · AC-02 · FR-12-003

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3212 §4.7 Delivery content and deep link. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open the message delivered via Zalo. | It has the correct phone identifier, temporary password, "Đăng nhập ngay" link and password-change instructions. | … | … | [01](screenshots/01-delivery-01-open-the-message-delivered-via.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3212-07/`. | Met / Not met: … |

- **Video:** [video/TT-3212-07.mp4](video/TT-3212-07.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
