# TT-3198-05 — #3198 §4.5 Attached photos

| Item | Value |
|---|---|
| Test task | **TT-3198-05** · 12 cases |
| Source | Ticket #3198 – Fault report from a device, photo attachments · §4.5 Attached photos · test plan [`TestPlan_AquaX.md`](../TestPlan_AquaX.md) (AQX-TP-001 v2.1), RTM §17 |
| Surface | iOS app – iOS Simulator, run by the agent (helpers: `maestro/step.sh`); Android app – Android emulator, run by the agent (helpers: `PLATFORM=android maestro/step.sh`) |
| Phase | Phase 2 (cases also in Phase 3) |
| Priority | P0 (cases: P0 1 · P1 8 · P2 3) |
| URL | iOS app: no URL (bundle `vn.aquax.app` on the iOS Simulator) · Android app: no URL (package `$AQX_ANDROID_PACKAGE` on the Android emulator) |
| Evidence folder | `test-reports/TT-3198-05/` (Android: `test-reports/android/TT-3198-05/`) |
| Traceability | US-TK-002 · AC-08 · FR-09-002 · fit: Direct |
| Depends on | TT-SMOKE |
| Video | required (contains P0 / smoke / integration cases) |
| Status | pending |

## 1. Goal

Prove that **attached photos** in ticket #3198 behaves as the ticket, the user stories and the requirements below require, for every role and data-scope condition listed in the cases.

## 2. Preconditions

1. TT-SMOKE has passed on the same build (smoke gate).
2. iOS app: bundle `vn.aquax.app` installed from `$AQX_IOS_APP` (.app built with `-sdk iphonesimulator`) on a booted iOS Simulator. Prepare it with `./maestro/step.sh prepare` (boot + install) and `./maestro/step.sh launch` (fresh start, data cleared).
3. Android app: the APK from `$AQX_ANDROID_APK` on a booted Android emulator, with `PLATFORM=android ./maestro/step.sh prepare` / `launch`; its report goes to `test-reports/android/TT-3198-05/`.
4. Accounts: from `aquax-accounts.local.env` (never committed, never printed): one account per data code used below.
5. Build: build number and environment (Dev / UAT) written at the top of `test-report.md`.
6. Dev / UAT only, never production; never the App Store demo accounts.
7. Log in **before** the recording starts: `./tools/agent-login.sh app <code>` (Android: `./tools/agent-login.sh app <code> android`). The password goes from the env file straight to the app or browser and is never shown.
8. No script per case: the agent does every step below by hand. A helper script that fails or cannot start is not a stop: do that step by hand at once and note it in `agent-results.json` → `deviations`.

## 3. Test data

- **A1**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **A2**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **A3**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **A4**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- **A5**: not defined yet: the ticket's own test data (BA, test plan Q-19). Read its meaning from the case steps; a case that cannot run without it is BLOCKED with the reason.
- No real personal data; synthetic names, phones and emails only.

## 4. Test steps (Cases)

One row per case. Run them in order; each row names the account (data code), the steps, the expected result and the evidence file to save when the result is (or is not) visible.

| # | Case | Type | Priority | Steps | Expected result | Evidence |
|---|---|---|---|---|---|---|
| 1 | TC-3198-ATTACH-01 | Happy | P1 | 1. Tap "Thêm ảnh" (add photo) and choose a valid photo from the library. | The photo is added, its thumbnail shows and it has its own delete button. | `screenshots/01-attach-01-tap-them-anh-add-photo.png` |
| 2 | TC-3198-ATTACH-02 | Happy | P2 | 1. Tap "Thêm ảnh" and take a photo with the camera when permission is granted. | The photo is added with the correct thumbnail and linked to the current form. | `screenshots/02-attach-02-tap-them-anh-and-take.png` |
| 3 | TC-3198-ATTACH-03 | Negative | P2 | 1. Deny camera/library permission. | The app does not crash, shows suitable guidance, and still allows a ticket without photos if the field is optional. | `screenshots/03-attach-03-deny-camera-library-permission.png` |
| 4 | TC-3198-ATTACH-04 | Happy | P1 | 1. Add A1, A2, A3, A4 in turn. | Up to 4 photos are added; each shows a thumbnail and delete button. | `screenshots/04-attach-04-add-a1-a2-a3-a4.png` |
| 5 | TC-3198-ATTACH-05 | Negative | P1 | 1. Try to add A5 when there are already 4 photos. | The fifth photo is not added; a message says the limit is reached. | `screenshots/05-attach-05-try-to-add-a5-when.png` |
| 6 | TC-3198-ATTACH-06 | Happy | P1 | 1. Delete the second of 4 photos. | Exactly the second photo is deleted; the others are not changed; the add-photo slot works again. | `screenshots/06-attach-06-delete-the-second-of-4.png` |
| 7 | TC-3198-ATTACH-07 | Negative | P1 | 1. Choose a photo in the wrong format or over the configured size. | Upload/validation fails clearly; the photo is not treated as a valid attachment. | `screenshots/07-attach-07-choose-a-photo-in-the.png` |
| 8 | TC-3198-ATTACH-08 | Edge | P1 | 1. One photo upload fails while the others succeed. | The UI identifies the failed photo and allows retry/delete; it does not silently drop it or create a ticket with a failed attachment. | `screenshots/08-attach-08-one-photo-upload-fails-while.png` |
| 9 | TC-3198-ATTACH-09 | Happy | P1 | 1. Retry the failed photo upload, then submit. | Once uploaded, the attachment is linked to the correct ticket/device/pond. | `screenshots/09-attach-09-retry-the-failed-photo-upload.png` |
| 10 | TC-3198-ATTACH-10 | Edge | P2 | 1. Delete or add a photo while an upload is pending. | Upload state is handled safely; no duplicate attachments or links to the wrong ticket. | `screenshots/10-attach-10-delete-or-add-a-photo.png` |
| 11 | TC-3198-ATTACH-11 | Negative | P0 | 1. Use a URL/file reference of a photo belonging to another ticket/device in the request. | The backend rejects attachments not belonging to the current session/form. | `attachments/11-attach-11-use-a-url-file-reference.json` |
| 12 | TC-3198-ATTACH-12 | Negative | P1 | 1. Close/cancel the modal while an upload is in progress. | The upload is cancelled/marked discarded per policy; no ticket is created and no orphan attachments are left outside policy. | `screenshots/12-attach-12-close-cancel-the-modal-while.png` |

### Steps per case

Each case is split into numbered steps, like the example card ST-01. Every step with a V-code needs one file saved under exactly that name (screenshot of the whole screen, web with the URL bar; API: request + response `.json`, token masked). The last step of a case uses the file in the Evidence column above. Write the labels / selectors you used in `agent-results.json` notes.

#### 4.1 TC-3198-ATTACH-01 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.5 Attached photos. | The screen opens with no error message. | V01 `screenshots/01a-V01-start.png` |
| 2 | Tap "Thêm ảnh" (add photo) and choose a valid photo from the library. | The photo is added, its thumbnail shows and it has its own delete button. | V02 `screenshots/01-attach-01-tap-them-anh-add-photo.png` |

#### 4.2 TC-3198-ATTACH-02 — Happy · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.5 Attached photos. | The screen opens with no error message. | V01 `screenshots/02a-V01-start.png` |
| 2 | Tap "Thêm ảnh" and take a photo with the camera when permission is granted. | The photo is added with the correct thumbnail and linked to the current form. | V02 `screenshots/02-attach-02-tap-them-anh-and-take.png` |

#### 4.3 TC-3198-ATTACH-03 — Negative · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.5 Attached photos. | The screen opens with no error message. | V01 `screenshots/03a-V01-start.png` |
| 2 | Deny camera/library permission. | The app does not crash, shows suitable guidance, and still allows a ticket without photos if the field is optional. | V02 `screenshots/03-attach-03-deny-camera-library-permission.png` |

#### 4.4 TC-3198-ATTACH-04 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.5 Attached photos. | The screen opens with no error message. | V01 `screenshots/04a-V01-start.png` |
| 2 | Add A1, A2, A3, A4 in turn. | Up to 4 photos are added; each shows a thumbnail and delete button. | V02 `screenshots/04-attach-04-add-a1-a2-a3-a4.png` |

#### 4.5 TC-3198-ATTACH-05 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.5 Attached photos. | The screen opens with no error message. | V01 `screenshots/05a-V01-start.png` |
| 2 | Try to add A5 when there are already 4 photos. | The fifth photo is not added; a message says the limit is reached. | V02 `screenshots/05-attach-05-try-to-add-a5-when.png` |

#### 4.6 TC-3198-ATTACH-06 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.5 Attached photos. | The screen opens with no error message. | V01 `screenshots/06a-V01-start.png` |
| 2 | Delete the second of 4 photos. | Exactly the second photo is deleted; the others are not changed; the add-photo slot works again. | V02 `screenshots/06-attach-06-delete-the-second-of-4.png` |
| 3 | Reload the screen (app: pull down or reopen it; web: F5) and look again. | The state after reload still matches the expected result above. | V03 `screenshots/06b-V03-after-reload.png` |

#### 4.7 TC-3198-ATTACH-07 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.5 Attached photos. | The screen opens with no error message. | V01 `screenshots/07a-V01-start.png` |
| 2 | Choose a photo in the wrong format or over the configured size. | Upload/validation fails clearly; the photo is not treated as a valid attachment. | V02 `screenshots/07-attach-07-choose-a-photo-in-the.png` |

#### 4.8 TC-3198-ATTACH-08 — Edge · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.5 Attached photos. | The screen opens with no error message. | V01 `screenshots/08a-V01-start.png` |
| 2 | One photo upload fails while the others succeed. | The UI identifies the failed photo and allows retry/delete; it does not silently drop it or create a ticket with a failed attachment. | V02 `screenshots/08-attach-08-one-photo-upload-fails-while.png` |

#### 4.9 TC-3198-ATTACH-09 — Happy · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.5 Attached photos. | The screen opens with no error message. | V01 `screenshots/09a-V01-start.png` |
| 2 | Retry the failed photo upload, then submit. | Once uploaded, the attachment is linked to the correct ticket/device/pond. | V02 `screenshots/09-attach-09-retry-the-failed-photo-upload.png` |

#### 4.10 TC-3198-ATTACH-10 — Edge · P2

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.5 Attached photos. | The screen opens with no error message. | V01 `screenshots/10a-V01-start.png` |
| 2 | Delete or add a photo while an upload is pending. | Upload state is handled safely; no duplicate attachments or links to the wrong ticket. | V02 `screenshots/10-attach-10-delete-or-add-a-photo.png` |

#### 4.11 TC-3198-ATTACH-11 — Negative · P0

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.5 Attached photos. | The screen opens with no error message. | V01 `screenshots/11a-V01-start.png` |
| 2 | Use a URL/file reference of a photo belonging to another ticket/device in the request. | The backend rejects attachments not belonging to the current session/form. | V02 `attachments/11-attach-11-use-a-url-file-reference.json` |

#### 4.12 TC-3198-ATTACH-12 — Negative · P1

| # | Step | Expected | Evidence |
|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.5 Attached photos. | The screen opens with no error message. | V01 `screenshots/12a-V01-start.png` |
| 2 | Close/cancel the modal while an upload is in progress. | The upload is cancelled/marked discarded per policy; no ticket is created and no orphan attachments are left outside policy. | V02 `screenshots/12-attach-12-close-cancel-the-modal-while.png` |

## 5. Overall expected result

- Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2).
- No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text.
- A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3198-05/`.

| # | Case | Pass when | If it fails |
|---|---|---|---|
| 1 | TC-3198-ATTACH-01 | The photo is added, its thumbnail shows and it has its own delete button. | P1 – main flow / key acceptance criterion |
| 2 | TC-3198-ATTACH-02 | The photo is added with the correct thumbnail and linked to the current form. | P2 – UI, recovery or minor behaviour |
| 3 | TC-3198-ATTACH-03 | The app does not crash, shows suitable guidance, and still allows a ticket without photos if the field is optional. | P2 – UI, recovery or minor behaviour |
| 4 | TC-3198-ATTACH-04 | Up to 4 photos are added; each shows a thumbnail and delete button. | P1 – main flow / key acceptance criterion |
| 5 | TC-3198-ATTACH-05 | The fifth photo is not added; a message says the limit is reached. | P1 – main flow / key acceptance criterion |
| 6 | TC-3198-ATTACH-06 | Exactly the second photo is deleted; the others are not changed; the add-photo slot works again. | P1 – main flow / key acceptance criterion |
| 7 | TC-3198-ATTACH-07 | Upload/validation fails clearly; the photo is not treated as a valid attachment. | P1 – main flow / key acceptance criterion |
| 8 | TC-3198-ATTACH-08 | The UI identifies the failed photo and allows retry/delete; it does not silently drop it or create a ticket with a failed attachment. | P1 – main flow / key acceptance criterion |
| 9 | TC-3198-ATTACH-09 | Once uploaded, the attachment is linked to the correct ticket/device/pond. | P1 – main flow / key acceptance criterion |
| 10 | TC-3198-ATTACH-10 | Upload state is handled safely; no duplicate attachments or links to the wrong ticket. | P2 – UI, recovery or minor behaviour |
| 11 | TC-3198-ATTACH-11 | The backend rejects attachments not belonging to the current session/form. | P0 – blocks access or exposes out-of-scope data |
| 12 | TC-3198-ATTACH-12 | The upload is cancelled/marked discarded per policy; no ticket is created and no orphan attachments are left outside policy. | P1 – main flow / key acceptance criterion |

## 6. Agent's mandatory tasks — evidence & artifacts

1. Create `test-reports/TT-3198-05/` with `screenshots/`, `video/`, `attachments/` right before starting. Every artifact of this task goes into this folder only.
2. Record a **video of the whole run**: continuously from before the first case to the end, without cuts. iOS: `xcrun simctl io booted recordVideo`. Save it as `video/TT-3198-05.mp4` (Playwright: `video/<case>.webm`). Log in **before** recording starts.
3. **Take one file for every step with a V-code in section 4 (*Steps per case*)**, saved under exactly that name, showing the whole screen (web: URL bar visible). The last step of each case uses the name in the Evidence column of the Cases table.
4. API steps: save request and response (status + body, token masked) as the `.json` named in section 4, in `attachments/`.
5. Write `test-reports/TT-3198-05/test-report.md` with `tools/write-reports.py` in the layout of section 9 (test-reports/README.md §5): header with the one-line verdict reason, deviations, results per case and per step with screenshot links, overall result, video, bug table, notes. The agent fills `agent-results.json` while running (skill `test-report-run`), then `python3 -I tools/write-reports.py agent <Task-ID>` writes the report.
6. If a case FAILS: still take the evidence, write it in the report and the bug table (`BUG-<TASK>-NN`); **never change application code or data to make a case pass.** A step that cannot run (missing data, open BA question, blocking bug) → **BLOCKED** with the reason; go on with the next case.
7. Never put a password, token, OTP or login email in a screenshot, log or report; reports name data codes (O1, U1, T1).

```text
test-reports/TT-3198-05/
├── test-report.md
├── video/TT-3198-05.mp4
├── attachments/
│   ├── 11-attach-11-use-a-url-file-reference.json
└── screenshots/
    ├── 01-attach-01-tap-them-anh-add-photo.png
    ├── 02-attach-02-tap-them-anh-and-take.png
    ├── 03-attach-03-deny-camera-library-permission.png
    └── ...
```

Every file the task must produce (24 screenshots, 1 attachments, 1 video):

| Path | Must show |
|---|---|
| `test-report.md` | verdict with reason, build, environment, deviations, 12 case rows and their step results (expected vs actual vs PASS/FAIL/BLOCKED) with screenshot links, overall result, video, bug table, notes |
| `screenshots/NN-….png`, `screenshots/NNa-V01-….png` | one per V-code step in section 4 (24 files in total) |
| `attachments/NN-<case>-<step>.json` | request + response of every API step, token masked |
| `video/TT-3198-05.mp4` | the whole run, every case, ending on the result summary |

## 7. Pass / Fail criteria

- **PASS** when every case is PASS (P0: 100 %), section 5 is met, and `test-reports/TT-3198-05/` holds the report, every screenshot and the video.
- **FAIL** when any case fails or an artifact is missing. On FAIL the report, evidence and bug table are still complete; each FAIL has a bug ID.
- **BLOCKED** when a case cannot run (no data, no account, open question, blocking bug): the reason is written in the report row.

The task is done when:

- Every case has PASS, FAIL (with bug ID) or BLOCKED (with reason) in `test-reports/TT-3198-05/test-report.md`.
- Every screenshot listed above exists and is linked from its step in the report; the video exists.
- P0 cases: 100 % PASS, or each FAIL accepted in writing by the PM (test plan §7.2).
- The case results are copied into the RTM (test plan §17.4).

## 8. Traceability

| Case | Created to verify (user story) | Acceptance criterion | Requirement | Fit |
|---|---|---|---|---|
| TC-3198-ATTACH-01 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-02 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-03 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-04 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-05 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-06 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-07 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-08 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-09 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-10 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-11 | US-TK-002 | AC-08 | FR-09-002 | Direct |
| TC-3198-ATTACH-12 | US-TK-002 | AC-08 | FR-09-002 | Direct |

Story and AC text:

- **US-TK-002** — As a user, I want to attach images or videos to tickets, so that on-site technician have evidence.
- **AC-08** — Ticket creation with attachments and configured email delivery

Test plan: AQX-TP-001 v2.1, RTM §17 (results copied in §17.4).

## 9. test-report.md layout (written by tools/write-reports.py into `test-reports/TT-3198-05/test-report.md`)

```markdown
# Test Report — TT-3198-05: #3198 §4.5 Attached photos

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
| 1 | TC-3198-ATTACH-01 | The photo is added, its thumbnail shows and it has its own delete button. | … | **PASS** / **FAIL** / **BLOCKED** | [01](screenshots/01-attach-01-tap-them-anh-add-photo.png) | |

## Step results

### 1. TC-3198-ATTACH-01 · Happy · P1 → …

Traces to: US-TK-002 · AC-08 · FR-09-002

| # | Step | Expected | Actual | Result | Screenshot |
|---|---|---|---|---|---|
| 1 | Log in with the account section 3 names for this case and go to the screen of #3198 §4.5 Attached photos. | The screen opens with no error message. | … | … | [V01](screenshots/01a-V01-start.png) |
| 2 | Tap "Thêm ảnh" (add photo) and choose a valid photo from the library. | The photo is added, its thumbnail shows and it has its own delete button. | … | … | [01](screenshots/01-attach-01-tap-them-anh-add-photo.png) |

(one section per case)

## Overall expected result (task file section 5)

| Criterion | Result |
|---|---|
| Every case below meets its *Pass when*; P0 cases 100 % PASS (or each FAIL accepted in writing by the PM, test plan §7.2). | Met / Not met: … |
| No data outside the account's scope is shown anywhere; no crash, raw error or untranslated text. | Met / Not met: … |
| A complete `test-report.md` with every screenshot and the video in `test-reports/TT-3198-05/`. | Met / Not met: … |

- **Video:** [video/TT-3198-05.mp4](video/TT-3198-05.mp4) — duration, size, fps — what it covers

## Bugs found

| Bug ID | Case | Description | Severity | Screenshot | Bugs List |
|---|---|---|---|---|---|

## Notes

- No application code or data was changed to make a case pass.
- Test data left after the run: …
```
