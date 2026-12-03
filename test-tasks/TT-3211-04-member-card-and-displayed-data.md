# TT-3211-04 — #3211 §4.4 Member card and displayed data

| Item | Value |
|---|---|
| Test task | **TT-3211-04** · 18 cases |
| Source | Ticket #3211 – Pond assistant & technician list · §4.4 Member card and displayed data · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`) (+ real iPhone for push/offline/camera); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 4 · P1 13 · P2 1) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3211-04/` (Android: `test-reports/android/TT-3211-04/`) |
| Traceability | US-AU-004, US-AU-007 · AC-02 · FR-01-006 · fit: Partial – closest user story; BA to confirm (Q-19) |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **member card and displayed data** in ticket #3211 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3211-04/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **C1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **O1**: farm owner · account `AQX_OWNER_EMAIL` / `AQX_OWNER_PASSWORD`, role OWNER (Chủ hộ tôm).
- **C2**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **C3**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **O2**: second farm owner: another farm, no permission on O1's farm · account `AQX_O2_EMAIL` / `AQX_O2_PASSWORD`, role OWNER · not in every env file yet (BA, Q-19): cases that need it are BLOCKED until it exists.
- **A2**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **P3**: pond of F1 or another farm, not assigned to U1.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3211-CARD-01 | Happy | P1 | 1. Open card C1 with an avatar. | Shows the correct avatar for the right member. | `screenshots/01-card-01-open-card-c1-with-an.png` |
| 2 | TC-3211-CARD-02 | Happy | P1 | 1. Open a card of a member with no avatar. | Shows initials from the name per design. | `screenshots/02-card-02-open-a-card-of-a.png` |
| 3 | TC-3211-CARD-03 | Happy | P1 | 1. Open card C1 with a short name. | The full name is shown correctly. | `screenshots/03-card-03-open-card-c1-with-a.png` |
| 4 | TC-3211-CARD-04 | Edge | P1 | 1. Open a card of a member with a very long name. | Wrap/ellipsis per design without losing the ability to identify the person or overlapping actions. | `screenshots/04-card-04-open-a-card-of-a.png` |
| 5 | TC-3211-CARD-05 | Happy | P1 | 1. Open an Active member's card. | Shows "Hoạt động" (active) and the switch on, per the backend. | `screenshots/05-card-05-open-an-active-member-s.png` |
| 6 | TC-3211-CARD-06 | Happy | P1 | 1. Open an inactive ("Không HĐ") member's card. | Shows "Không HĐ" and the switch off, per the backend. | `screenshots/06-card-06-open-an-inactive-khong-hd.png` |
| 7 | TC-3211-CARD-07 | Negative | P0 | 1. Compare the "Hoạt động" status with online/offline status if the backend has presence data. | The card does not treat "Hoạt động" as Online or "Không HĐ" as Offline unless the product defines it so. | `screenshots/07-card-07-compare-the-hoat-dong-status.png` |
| 8 | TC-3211-CARD-08 | Happy | P1 | 1. Open card C1 with phone and email. | Shows the correct phone/email according to O1's permission. | `screenshots/08-card-08-open-card-c1-with-phone.png` |
| 9 | TC-3211-CARD-09 | Happy | P1 | 1. Open card C2 with phone only. | Shows the phone; email is hidden or uses the standard placeholder per design. | `screenshots/09-card-09-open-card-c2-with-phone.png` |
| 10 | TC-3211-CARD-10 | Happy | P1 | 1. Open card C2 with email only. | Shows the email; phone is hidden or uses the standard placeholder per design. | `screenshots/10-card-10-open-card-c2-with-email.png` |
| 11 | TC-3211-CARD-11 | Edge | P2 | 1. Open card C3 with no phone/email. | No undefined/null shown; fields are hidden or use the standard placeholder. | `screenshots/11-card-11-open-card-c3-with-no.png` |
| 12 | TC-3211-CARD-12 | Negative | P0 | 1. O2, or a response without contact permission, tries to view the card. | Sensitive phone/email is hidden or not returned by the backend; not relying only on CSS hiding. | `screenshots/12-card-12-o2-or-a-response-without.png` |
| 13 | TC-3211-CARD-13 | Happy | P1 | 1. Open a card of a member with one farm/several ponds. | Shows the correct farm and list of assigned ponds. | `screenshots/13-card-13-open-a-card-of-a.png` |
| 14 | TC-3211-CARD-14 | Happy | P1 | 1. Open a card of a member with several farms/several ponds. | Shows everything or a "Xem thêm"/expand control per design; ponds are not lost or mixed. | `screenshots/14-card-14-open-a-card-of-a.png` |
| 15 | TC-3211-CARD-15 | Happy | P1 | 1. Open card A2 with no ponds assigned. | Shows "Chưa được phân công hồ nào" (no ponds assigned) or equivalent; not treated as an API error. | `screenshots/15-card-15-open-card-a2-with-no.png` |
| 16 | TC-3211-CARD-16 | Negative | P0 | 1. The API returns pond P3 in the member's assignment. | The client does not render P3; the backend/data validation records the bad data per policy. | `attachments/16-card-16-the-api-returns-pond-p3.json` |
| 17 | TC-3211-CARD-17 | Happy | P1 | 1. Check the card actions for a member with full permission. | "Gán hồ" (assign pond), "Sửa" (edit) and "Xóa" (delete) show according to status/permission/business rules. | `screenshots/17-card-17-check-the-card-actions-for.png` |
| 18 | TC-3211-CARD-18 | Negative | P0 | 1. An Active member that is not eligible for deletion. | The delete icon is hidden/disabled; no workaround via tab order or clicking a hidden area. | `screenshots/18-card-18-an-active-member-that-is.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3211-CARD-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.4 Member card and displayed data. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Open card C1 with an avatar. | Shows the correct avatar for the right member. | V02 `screenshots/01-card-01-open-card-c1-with-an.png` |

#### 4.2 TC-3211-CARD-02 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.4 Member card and displayed data. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Open a card of a member with no avatar. | Shows initials from the name per design. | V02 `screenshots/02-card-02-open-a-card-of-a.png` |

#### 4.3 TC-3211-CARD-03 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.4 Member card and displayed data. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Open card C1 with a short name. | The full name is shown correctly. | V02 `screenshots/03-card-03-open-card-c1-with-a.png` |

#### 4.4 TC-3211-CARD-04 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.4 Member card and displayed data. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Open a card of a member with a very long name. | Wrap/ellipsis per design without losing the ability to identify the person or overlapping actions. | V02 `screenshots/04-card-04-open-a-card-of-a.png` |

#### 4.5 TC-3211-CARD-05 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.4 Member card and displayed data. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Open an Active member's card. | Shows "Hoạt động" (active) and the switch on, per the backend. | V02 `screenshots/05-card-05-open-an-active-member-s.png` |

#### 4.6 TC-3211-CARD-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.4 Member card and displayed data. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Open an inactive ("Không HĐ") member's card. | Shows "Không HĐ" and the switch off, per the backend. | V02 `screenshots/06-card-06-open-an-inactive-khong-hd.png` |

#### 4.7 TC-3211-CARD-07 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.4 Member card and displayed data. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Compare the "Hoạt động" status with online/offline status if the backend has presence data. | The card does not treat "Hoạt động" as Online or "Không HĐ" as Offline unless the product defines it so. | V02 `screenshots/07-card-07-compare-the-hoat-dong-status.png` |

#### 4.8 TC-3211-CARD-08 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.4 Member card and displayed data. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | Open card C1 with phone and email. | Shows the correct phone/email according to O1's permission. | V02 `screenshots/08-card-08-open-card-c1-with-phone.png` |

#### 4.9 TC-3211-CARD-09 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.4 Member card and displayed data. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Open card C2 with phone only. | Shows the phone; email is hidden or uses the standard placeholder per design. | V02 `screenshots/09-card-09-open-card-c2-with-phone.png` |

#### 4.10 TC-3211-CARD-10 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.4 Member card and displayed data. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Open card C2 with email only. | Shows the email; phone is hidden or uses the standard placeholder per design. | V02 `screenshots/10-card-10-open-card-c2-with-email.png` |

#### 4.11 TC-3211-CARD-11 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.4 Member card and displayed data. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Open card C3 with no phone/email. | No undefined/null shown; fields are hidden or use the standard placeholder. | V02 `screenshots/11-card-11-open-card-c3-with-no.png` |

#### 4.12 TC-3211-CARD-12 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O2** (`./tools/agent-login.sh app O2`; skip if already logged in as O2) and go to the screen of #3211 §4.4 Member card and displayed data. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | O2, or a response without contact permission, tries to view the card. | Sensitive phone/email is hidden or not returned by the backend; not relying only on CSS hiding. | V02 `screenshots/12-card-12-o2-or-a-response-without.png` |

#### 4.13 TC-3211-CARD-13 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.4 Member card and displayed data. | The screen opens with no error message. | V01 `screenshots/13a-V01-start.png` |
| 2 | Open a card of a member with one farm/several ponds. | Shows the correct farm and list of assigned ponds. | V02 `screenshots/13-card-13-open-a-card-of-a.png` |

#### 4.14 TC-3211-CARD-14 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.4 Member card and displayed data. | The screen opens with no error message. | V01 `screenshots/14a-V01-start.png` |
| 2 | Open a card of a member with several farms/several ponds. | Shows everything or a "Xem thêm"/expand control per design; ponds are not lost or mixed. | V02 `screenshots/14-card-14-open-a-card-of-a.png` |

#### 4.15 TC-3211-CARD-15 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.4 Member card and displayed data. | The screen opens with no error message. | V01 `screenshots/15a-V01-start.png` |
| 2 | Open card A2 with no ponds assigned. | Shows "Chưa được phân công hồ nào" (no ponds assigned) or equivalent; not treated as an API error. | V02 `screenshots/15-card-15-open-card-a2-with-no.png` |

#### 4.16 TC-3211-CARD-16 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.4 Member card and displayed data. | The screen opens with no error message. | V01 `screenshots/16a-V01-start.png` |
| 2 | The API returns pond P3 in the member's assignment. | The client does not render P3; the backend/data validation records the bad data per policy. | V02 `attachments/16-card-16-the-api-returns-pond-p3.json` |

#### 4.17 TC-3211-CARD-17 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.4 Member card and displayed data. | The screen opens with no error message. | V01 `screenshots/17a-V01-start.png` |
| 2 | Check the card actions for a member with full permission. | "Gán hồ" (assign pond), "Sửa" (edit) and "Xóa" (delete) show according to status/permission/business rules. | V02 `screenshots/17-card-17-check-the-card-actions-for.png` |

#### 4.18 TC-3211-CARD-18 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.4 Member card and displayed data. | The screen opens with no error message. | V01 `screenshots/18a-V01-start.png` |
| 2 | An Active member that is not eligible for deletion. | The delete icon is hidden/disabled; no workaround via tab order or clicking a hidden area. | V02 `screenshots/18-card-18-an-active-member-that-is.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3211-04/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3211-CARD-01 | Shows the correct avatar for the right member. | P1 – main flow / key acceptance criterion |
| 2 | TC-3211-CARD-02 | Shows initials from the name per design. | P1 – main flow / key acceptance criterion |
| 3 | TC-3211-CARD-03 | The full name is shown correctly. | P1 – main flow / key acceptance criterion |
| 4 | TC-3211-CARD-04 | Wrap/ellipsis per design without losing the ability to identify the person or overlapping actions. | P1 – main flow / key acceptance criterion |
| 5 | TC-3211-CARD-05 | Shows "Hoạt động" (active) and the switch on, per the backend. | P1 – main flow / key acceptance criterion |
| 6 | TC-3211-CARD-06 | Shows "Không HĐ" and the switch off, per the backend. | P1 – main flow / key acceptance criterion |
| 7 | TC-3211-CARD-07 | The card does not treat "Hoạt động" as Online or "Không HĐ" as Offline unless the product defines it so. | P0 – blocks access or exposes out-of-scope data |
| 8 | TC-3211-CARD-08 | Shows the correct phone/email according to O1's permission. | P1 – main flow / key acceptance criterion |
| 9 | TC-3211-CARD-09 | Shows the phone; email is hidden or uses the standard placeholder per design. | P1 – main flow / key acceptance criterion |
| 10 | TC-3211-CARD-10 | Shows the email; phone is hidden or uses the standard placeholder per design. | P1 – main flow / key acceptance criterion |
| 11 | TC-3211-CARD-11 | No undefined/null shown; fields are hidden or use the standard placeholder. | P2 – UI, recovery or minor behaviour |
| 12 | TC-3211-CARD-12 | Sensitive phone/email is hidden or not returned by the backend; not relying only on CSS hiding. | P0 – blocks access or exposes out-of-scope data |
| 13 | TC-3211-CARD-13 | Shows the correct farm and list of assigned ponds. | P1 – main flow / key acceptance criterion |
| 14 | TC-3211-CARD-14 | Shows everything or a "Xem thêm"/expand control per design; ponds are not lost or mixed. | P1 – main flow / key acceptance criterion |
| 15 | TC-3211-CARD-15 | Shows "Chưa được phân công hồ nào" (no ponds assigned) or equivalent; not treated as an API error. | P1 – main flow / key acceptance criterion |
| 16 | TC-3211-CARD-16 | The client does not render P3; the backend/data validation records the bad data per policy. | P0 – blocks access or exposes out-of-scope data |
| 17 | TC-3211-CARD-17 | "Gán hồ" (assign pond), "Sửa" (edit) and "Xóa" (delete) show according to status/permission/business rules. | P1 – main flow / key acceptance criterion |
| 18 | TC-3211-CARD-18 | The delete icon is hidden/disabled; no workaround via tab order or clicking a hidden area. | P0 – blocks access or exposes out-of-scope data |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3211-04/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3211-04.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3211-04/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3211-04/
├── test-report.md
├── video/TT-3211-04.mp4
├── attachments/
│   ├── 16-card-16-the-api-returns-pond-p3.json
└── screenshots/
    ├── 01-card-01-open-card-c1-with-an.png
    ├── 02-card-02-open-a-card-of-a.png
    ├── 03-card-03-open-card-c1-with-a.png
    └── ...
```

Every file the task must produce (35 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 18 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (35 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3211-04.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3211-04/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3211-04/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3211-CARD-01 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-02 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-03 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-04 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-05 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-06 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-07 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-08 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-09 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-10 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-11 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-12 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-13 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-14 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-15 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-16 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-17 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |
| TC-3211-CARD-18 | US-AU-004, US-AU-007 | AC-02 | FR-01-006 | Partial |

Story and AC text:

- **US-AU-004** — As an admin, I want to create and edit users with roles, so that the organization can onboard operators safely.
- **US-AU-007** — As a farm owner or pond assistant, I want to assign on-site technician to ponds where permitted, so that field tasks go to the correct KTV.
- **AC-02** — Admin farm, pond, crop, user, KTV, sensor/device and threshold workflows

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3211-04/test-report.md`)

```markdown
# Test Report — TT-3211-04: #3211 §4.4 Member card and displayed data

- **Tester / agent:** … · **Date:** … (start–end, machine time) · **Run:** …
- **Environment:** Dev / UAT · **Build:** … · **Device:** … · OS and tool versions
- **App URL:** iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator)
- **Accounts used:** data codes only (see the task file) — no credentials
- **Verdict:** PASS / FAIL / BLOCKED — <one line: why> (PASS … · FAIL … · BLOCKED … of 18)

## Deviations from the preconditions / test data

| Item | Required by the task | Actual |
|---|---|---|

## Results per case

| # | Case | Expected | Actual | Result | Evidence | Bug ID |
|---|---|---|---|---|---|---|
| 1 | TC-3211-CARD-01 | Shows the correct avatar for the right member. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-card-01-open-card-c1-with-an.png) | |

## Step results

### 1. TC-3211-CARD-01 · Happy · P1 → …

Traces to: US-AU-004, US-AU-007 · AC-02 · FR-01-006

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in as **O1** (`./tools/agent-login.sh app O1`; skip if already logged in as O1) and go to the screen of #3211 §4.4 Member card and displayed data. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Open card C1 with an avatar. | Shows the correct avatar for the right member. | … | … | [01](screenshots/01-card-01-open-card-c1-with-an.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3211-04/`. | Met / Not met: … |

- **Video:** [video/TT-3211-04.mp4](video/TT-3211-04.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
