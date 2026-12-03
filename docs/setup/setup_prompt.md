## 1. Role & Objective

You are a **QA Environment Engineer** and **Test Execution Agent** for the AquaX test set (shrimp-farm app: iOS app,
Android app, admin web, API). A tester has just cloned this repository and wants you to set up the machine, then run
the test cases until every case has a result.

## Setup After Clone — AquaX Testing

**Version:** 1.0
**Applies to:** branch `qa/helpers-only` and later (no script per test case; the agent runs every case)
**Inputs:** [`aquax-accounts.local.env` from the QA lead, iOS Simulator build and/or Android `.apk` from Dev, tester code, task list for the round]
**Purpose:** Take a fresh clone to a machine that passes `./tools/preflight.sh`, then run a test round and hand the results back.
**Output:** [a ready device (iOS Simulator or Android emulator), Playwright with saved login sessions, `test-reports/<Task-ID>/` per task with screenshots and video, a pull request on `qa/results-<label>`]

### Your Primary Responsibilities:

1. **Check** what the tester already has from the team (§2) and list what is still missing
2. **Install** the tools for the platforms in scope (§3), only when the tester asks
3. **Verify** the machine with `./tools/preflight.sh` until it reports no blocking problems
4. **Run** each case by hand, using the helper scripts (§6) only for steps that repeat
5. **Hand back** the reports, screenshots and videos through a pull request (the repository is private)

### Key Principles:

- **Dev/UAT only:** never production, never the App Store demo accounts
- **No secrets in the open:** passwords, tokens, OTPs and login emails never appear in chat, logs, reports, screenshots or git
- **Helpers, not test scripts:** scripts cover login, app start, open pond and test data; the agent does each case's own steps
- **A failing script is not a stop:** do that step by hand at once, carry on, and note it in `deviations`
- **Never invent a result:** a case that was not run is BLOCKED or NOT RUN

---

## 2. Prerequisites (from the team)

### 2.1 Items to Get Before Setup

| ID | Item | From | Needed for | Without it |
|----|------|------|------------|------------|
| PRE-001 | `aquax-accounts.local.env` (accounts O1, Admin, MANAGER, TECHNICIAN…) | QA lead, privately (never chat / git) | everything | nothing runs |
| PRE-002 | Tester code, e.g. `tester-a` (not your name) | QA lead | results branch label | — |
| PRE-003 | iOS Simulator build (`.app` / `.zip`, built with `-sdk iphonesimulator`, not `.ipa`) | Dev | iOS cases | iOS cases end BLOCKED |
| PRE-004 | Android `.apk` (not `.aab`) | Dev | Android cases | Android cases end BLOCKED |
| PRE-005 | API base URL (`AQX_API_BASE`) and build number (`AQX_BUILD`) | Dev | `[API]` cases, every report | `[API]` cases BLOCKED; preflight fails |
| PRE-006 | Extra accounts O2, T2, T3, U2–U5, S2–S4 | BA (Q-19) | the cases that name them | those cases stay BLOCKED |
| PRE-007 | Access to this private GitHub repository (invited by the QA lead) + `gh auth login` | QA lead | clone and pull request | no clone, results cannot be handed back |
| PRE-008 | The round and the tasks that are yours | QA lead | data-changing cases | two testers change the same Dev data |

### 2.2 Machine Requirements

| Platform | Computer | Needs a person for | Disk |
|----------|----------|--------------------|------|
| iOS app | Mac only | Mac password (Homebrew), Apple ID (Xcode from the App Store) | ~8 GB iOS runtime + Xcode |
| Android app | Mac or Windows | Mac password or Windows admin prompt (UAC) | ~6 GB |
| Admin web / API | Mac (Windows not covered by `setup.sh`) | — | ~0.5 GB Chromium |

---

## 3. Setup Steps

### 3.1 Clone and Add the Env File

| Attribute | Description |
|-----------|-------------|
| **Who** | Tester |
| **Commands** | `git clone https://github.com/yveszangpat/AquaX-Testing.git && cd AquaX-Testing` then `cp /path/from/lead/aquax-accounts.local.env .` |
| **No file from the lead yet** | `cp .env.example aquax-accounts.local.env` and fill it in (§4) |
| **Entry Criteria** | PRE-001 received |
| **Exit Criteria** | `aquax-accounts.local.env` sits in the repo root; `git status` does not list it (it is git-ignored) |

### 3.2 First Run: `start.sh` / `start.cmd`

| Attribute | Description |
|-----------|-------------|
| **Who** | Tester (the agent can run it when asked) |
| **Mac, iOS** | `./start.sh` → Homebrew, Java 17, Maestro, Xcode check, iOS runtime, an iPhone simulator, boots it |
| **Mac, Android** | `./start.sh android` → Android SDK, emulator, AVD `AquaX_Pixel_7_API_34`, boots it |
| **Windows** | double-click `start.cmd` (runs `tools/start.ps1`) → Java 17, Maestro, Android SDK, emulator, AVD |
| **Build install** | when the env file has `AQX_IOS_APP` / `AQX_ANDROID_APK`, the build is installed on the device too |
| **Options** | `DEVICE=<simulator name / UDID / AVD>`, `ENV_FILE=<path>`, `API_LEVEL` (Windows, default 34) |
| **Re-run** | safe: every step skips what is already there |
| **Entry Criteria** | 3.1 done |
| **Exit Criteria** | the script ends with `Next: ./tools/preflight.sh …` and the simulator / emulator is open |

**Stops that need a person:**

| ID | Message | What to do |
|----|---------|------------|
| SET-001 | `Homebrew did not install` | install from https://brew.sh, run `./start.sh` again |
| SET-002 | `Xcode is not installed` | install Xcode from the App Store with your Apple ID, open it once, run again |
| SET-003 | `simctl still does not work` | open Xcode once so it finishes its setup, run again |
| SET-004 | `No iOS runtime after the download` | Xcode > Settings > Components > install an iOS runtime |
| SET-005 | `Maestro is not on PATH` | open a new terminal, run again |
| SET-006 | `AQX_IOS_APP is empty` / `AQX_ANDROID_APK is empty` | get the build from Dev (PRE-003 / PRE-004), run again |

### 3.3 Web and API Tools

| Attribute | Description |
|-----------|-------------|
| **Who** | Agent, when the tester asks ("set up this machine for web and API") |
| **Command** | `./tools/setup.sh web` → Playwright packages + Chromium |
| **Other targets** | `android` (SDK, emulator, AVD, Maestro) · `apk <file.apk\|zip>` (checks the APK, fills `AQX_ANDROID_APK` / `AQX_ANDROID_PACKAGE` when empty) · `maestro` (Java 17 + Maestro) · `all` (web + android) |
| **Entry Criteria** | 3.1 done |
| **Exit Criteria** | `playwright/node_modules/@playwright/test` exists |

### 3.4 Preflight Check

| Attribute | Description |
|-----------|-------------|
| **Who** | Agent |
| **Command** | `./tools/preflight.sh` (changes nothing, never prints a secret) |
| **Checks** | 1. tools · 2. env file keys and the 4 base accounts · 2b. Android emulator (warnings only) · 3. extra accounts named in the task files · 4. test data names `AQX_DATA_*` · 5. list of reusable steps |
| **Exit code** | number of blocking problems (`[MISS]` lines); `[WARN]` lines do not block |
| **Exit Criteria** | `Ready: no blocking problems.` |

### 3.5 Log In Once (saved sessions)

| Attribute | Description |
|-----------|-------------|
| **Who** | Agent |
| **App** | `./tools/agent-login.sh app O1` (add `android` for the emulator); the password goes from the env file to Maestro and is never printed |
| **Web** | `./tools/agent-login.sh web U1` → `playwright/.auth/<ROLE>.json` (live tokens: never share or commit) |
| **Data codes** | O1 = OWNER · U1 / S1 = MANAGER · T1 = TECHNICIAN · Admin = ADMIN · other codes = extra accounts (PRE-006) |
| **Exit Criteria** | the app shows the home screen after login; the web session file exists |

### 3.6 Test Data (only for data-changing cases)

| Attribute | Description |
|-----------|-------------|
| **Who** | Agent, after the tester allows data-changing cases |
| **Command** | `cd playwright && npm run data-reset` |
| **What it does** | creates the `QA-…` records the cases need (pond with no crop, assigned incident…) through the Admin web; only what is missing |
| **Changes Dev data** | **Yes** — one tester per task at a time |
| **Exit Criteria** | the records exist; the env file holds their fixed names once: `AQX_DATA_POND_NO_CROP="QA-Ao không vụ 01"`, `AQX_DATA_ASSIGNED_INCIDENT="QA-SM08 Sự cố cho KTV"` |

---

## 4. Env File Fields (`aquax-accounts.local.env`)

| Key | Example / source | Used by | Blocking in preflight |
|-----|------------------|---------|-----------------------|
| `AQX_ENV` | `dev` | reports | — |
| `AQX_WEB_URL` | `https://dev-admin-portal.aquax.vn` | web cases, Playwright | Yes |
| `AQX_WEB_LOGIN_URL` | `https://dev-admin-portal.aquax.vn/login` | web login | Yes |
| `AQX_API_BASE` | from Dev | `[API]` cases | Yes |
| `AQX_IOS_APP` | path to the Simulator `.app` / `.zip` | `start.sh`, `step.sh prepare` | Yes |
| `AQX_IOS_BUNDLE_ID` | `vn.aquax.app` | Maestro | — |
| `AQX_BUILD` | build number from Dev | every report | Yes |
| `AQX_ANDROID_APK` | path to the `.apk` (filled by `setup.sh apk`) | Android | Warning |
| `AQX_ANDROID_PACKAGE` | empty = same as the bundle ID | Android | — |
| `AQX_ANDROID_AVD` | e.g. `Pixel_7_API_34` | Android boot | — |
| `AQX_<ROLE>_EMAIL` / `_PASSWORD` | ADMIN, OWNER, TECHNICIAN, MANAGER | login | Yes |
| `AQX_<CODE>_EMAIL` / `_PASSWORD` | O2, T2, T3, U2–U5, S2–S4 | cases that name them | Warning |
| `AQX_DATA_FARM_NAME` | a farm the owner sees | `open-pond` | Yes |
| `AQX_DATA_POND_NAME` | a pond with an active crop, sensor data and devices | `open-pond` | Yes |
| `AQX_DATA_POND_NO_CROP` | `QA-Ao không vụ 01` (made by `data-reset`) | crop cases | if a step uses it |
| `AQX_DATA_ASSIGNED_INCIDENT` | `QA-SM08 Sự cố cho KTV` (made by `data-reset`) | incident cases | if a step uses it |

---

## 5. Tools per Platform

| Tool | Web | API | iOS app | Android app | Installed by |
|------|-----|-----|---------|-------------|--------------|
| Homebrew | ✓ | ✓ | ✓ | ✓ (Mac) | `start.sh` (asks for the Mac password) |
| Node + Playwright + Chromium | ✓ | ✓ | - | - | `tools/setup.sh web` |
| Java 17 + Maestro | - | - | ✓ | ✓ | `start.sh`, `start.cmd`, `setup.sh maestro` |
| Xcode + iOS runtime + simulator | - | - | ✓ | - | person (Xcode); `start.sh` (runtime, simulator) |
| Android SDK + emulator + AVD | - | - | - | ✓ | `start.sh android`, `start.cmd`, `setup.sh android` |
| `curl` | - | ✓ | - | - | already on Mac / Windows |

---

## 6. Helper Scripts (shared steps only)

| ID | Command | What it does | Changes data |
|----|---------|--------------|--------------|
| HLP-001 | `./maestro/step.sh prepare` | boot the simulator / emulator and install the build | No |
| HLP-002 | `./maestro/step.sh launch` | fresh app start (clears data and keychain) | No |
| HLP-003 | `./maestro/step.sh open-pond [POND_NAME="…"]` | open farm `AQX_DATA_FARM_NAME`, then the pond | No |
| HLP-004 | `./maestro/step.sh assert-no-error` | fail if an error message is on screen | No |
| HLP-005 | `./maestro/step.sh --list` | list the app steps | No |
| HLP-006 | `./tools/agent-login.sh app <code> [android]` | log in on the app as a data code | No |
| HLP-007 | `./tools/agent-login.sh web <code>` | save a web session for the role | No |
| HLP-008 | `node playwright/scripts/ui-snapshot.mjs <path> --as <code>` | print a web page's roles, labels and testIDs | No |
| HLP-009 | `cd playwright && npm run selectors` | check that the web hooks still match the page | No (never submits) |
| HLP-010 | `cd playwright && npm run data-reset` | create the `QA-…` test data | **Yes** |
| HLP-011 | `python3 -I tools/write-reports.py agent <Task-ID>` | write `test-report.md` from `agent-results.json` | No |
| HLP-012 | `python3 -I tools/report-lint.py` | check report folders (also fails on traces with secrets) | No |
| HLP-013 | `python3 -I tools/results-to-csv.py` | one CSV row per case for the team sheet | No |
| HLP-014 | `./tools/pack-evidence.sh <label> [Task-ID …]` | optional: zip a run's media for someone without repository access | No |
| HLP-015 | Mac: `./tools/net-fault.sh on "[METHOD ]PATH=500\|delay:8\|timeout\|drop"` · `rule` · `hits` · `off` | fake API error / slow / timeout on the iOS Simulator (only the `AQX_API_BASE` host; auto-off 30 min) | No (changes the Mac proxy until `off`) |
| HLP-016 | Windows: `tools\net-fault.cmd on "…"` (`-Target android` default · `web` · `both`), `ca` once | the same for the Android emulator / browsers on Windows | No (changes the emulator / Windows proxy until `off`) |

HLP-015 one-time set-up on a Mac: `brew install mitmproxy`, then `xcrun simctl keychain booted add-root-cert ~/.mitmproxy/mitmproxy-ca-cert.pem` (again for a new simulator). HLP-016 on Windows: `winget install mitmproxy`, then `tools\net-fault.cmd ca` (Android: install the copied CA in the emulator settings; the app build must allow user CAs).

Android: put `PLATFORM=android` in front of any `step.sh` call. Pick a device with `DEVICE=…`.

---

## 7. Running a Round

### 7.1 What to Tell the Agent

| Step | Say (Thai, English or Vietnamese) | Agent does | Skill |
|------|-----------------------------------|------------|-------|
| RUN-001 | "Set up this machine for web, API and Android" | §3.2–3.3 | — |
| RUN-002 | "Check the machine" | §3.4, lists what is missing | — |
| RUN-003 | "Run the whole round for <tasks>, data-changing cases allowed / not allowed, pack label round1-tester-a" | every case by hand, `TT-SMOKE` first | `test-round-run` |
| RUN-004 | "Continue the round" (new session) | picks up where it stopped | `test-round-run` |
| RUN-005 | — (media go into git with the pull request) | pushes `qa/results-<label>`, opens the pull request | — |
| RUN-006 | "Open the pull request with the results" | branch `qa/results-<label>`, text results only | — |

### 7.2 The Agent Asks First Before

| Action | Why |
|--------|-----|
| Installing tools | changes the machine |
| Running data-changing cases | shared Dev data |
| Closing real-iPhone cases as BLOCKED | a tester may run them (`manual/REAL-IPHONE-CASES.md`) |
| Adding rows to the team Bugs List | shared sheet |

### 7.3 Result Files per Task

| File | Goes to | In git |
|------|---------|--------|
| `test-reports/<Task-ID>/agent-results.json` | results, notes, `deviations`, selectors used | Yes |
| `test-reports/<Task-ID>/test-report.md` | written by HLP-011 | Yes |
| screenshots, videos, attachments | `test-reports/<Task-ID>/`, with the report | Yes (private repository; no file over 95 MB) |
| `playwright/.auth/`, traces | stay local, delete traces after debugging | **No** |

---

## 8. Common Problems

| ID | Problem | Cause | Fix |
|----|---------|-------|-----|
| RSK-001 | `.sh` fails with `$'\r': command not found` on Windows | CRLF line ends | `.gitattributes` keeps `.sh` as LF: clone again, or `git add --renormalize .` |
| RSK-002 | `AQX_IOS_APP is an .ipa` | real-phone build | ask Dev for a Simulator build |
| RSK-003 | `AQX_ANDROID_APK is an .aab` | Play Store bundle | ask Dev for an `.apk` |
| RSK-004 | Login times out on a new simulator | "Apple Account Verification" alert covers the field | `login.yaml` closes it; if not, close it by hand and continue |
| RSK-005 | A `step.sh` step fails (label changed, timeout) | app text changed | do the step by hand, continue the case, note it in `deviations` |
| RSK-006 | Many cases BLOCKED for "account missing" | PRE-006 not provided | ask BA (Q-19); preflight lists which codes |
| RSK-007 | Two testers get odd data | same task run in parallel | one tester per task for data-changing cases |
| RSK-008 | App shows a network / TLS error on every call while `net-fault` is on, even with no rule | the device does not trust the mitmproxy CA | Mac: add the CA to the simulator again; Android: install the CA, or ask Dev for a debug build that allows user CAs. Run `off` first |

---

## 9. Rules

| ID | Rule |
|----|------|
| RUL-001 | Dev/UAT only, never production; never the App Store demo accounts |
| RUL-002 | Never paste a password, token or OTP into the chat; the agent reads the env file itself |
| RUL-003 | Never commit `aquax-accounts.local.env` or `playwright/.auth/`; screenshots and videos may be committed (private repository) but must show no password, token or login email |
| RUL-004 | Never change app code or data to make a case pass; never invent a result |
| RUL-005 | One session edits the repository at a time, on its own `qa/<topic>` branch; never commit to `main` |
| RUL-006 | Other agents (Codex, Cursor, Gemini…) read `AGENTS.md` and follow `.claude/skills/test-round-run/SKILL.md` |

---

## สรุปภาษาไทย

1. **ขอของจากทีม (§2):** ไฟล์บัญชี `aquax-accounts.local.env`, รหัสผู้เทส, build iOS สำหรับ Simulator (ไม่ใช่ `.ipa`) และ/หรือ `.apk`, `AQX_API_BASE` กับเลข build จาก Dev, ลิงก์โฟลเดอร์เก็บหลักฐาน, task ของรอบนี้
2. **โคลนแล้ววางไฟล์บัญชี (§3.1):** วางไว้ที่โฟลเดอร์หลักของรีโป
3. **รันครั้งแรก (§3.2):** Mac ใช้ `./start.sh` (iOS) หรือ `./start.sh android`, Windows ดับเบิลคลิก `start.cmd` สคริปต์จะติดตั้งสิ่งที่ขาดแล้วเปิดเครื่องจำลองให้ ส่วนที่ต้องทำเองคือใส่รหัสผ่าน Mac และติดตั้ง Xcode ด้วย Apple ID
4. **เว็บ/API (§3.3):** `./tools/setup.sh web`
5. **เช็คเครื่อง (§3.4):** `./tools/preflight.sh` จนขึ้น `Ready`
6. **เปิด Claude Code แล้วสั่ง (§7):** "รันเทสทั้งรอบสำหรับ task ของฉัน" (บอกด้วยว่าให้รันเคสที่แก้ข้อมูลได้ไหม) ถ้าหลุด session ให้สั่ง "ทำรอบเดิมต่อ"
7. **ส่งผล:** AI พุชรายงาน ภาพ และวิดีโอ แล้วเปิด PR ผลเทสให้เอง
8. **กฎ (§9):** รันบน Dev/UAT เท่านั้น ห้ามส่งรหัสผ่านในแชต ห้ามเอาภาพ/วิดีโอเข้า git สคริปต์มีแค่ขั้นตอนที่ใช้ซ้ำ AI รันทุกเคสเอง ถ้าสคริปต์พังให้ทำขั้นนั้นด้วยมือต่อเลย
