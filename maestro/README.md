# AquaX iOS app — Maestro runner

One command runs the app test tasks on the iOS Simulator and writes the evidence the test plan asks for (`test-reports/<Task-ID>/`: screenshots, video, log, report draft).

## Quick start (วิธีใช้แบบสั้น)

1. Install the tools once (ติดตั้งครั้งเดียว):
   - Xcode with an iOS Simulator runtime
   - Java 17 or later: `brew install openjdk@17`
   - Maestro: `curl -fsSL "https://get.maestro.mobile.dev" | bash`
2. In the top folder, copy `.env.example` to `aquax-accounts.local.env` and fill in the URL, the accounts and `AQX_IOS_APP` (path to the Simulator build, `.app` or `.zip`). Get the passwords from the team. Never commit or share this file.
3. Run (รัน):

   ```bash
   ./maestro/run.sh
   ```

   The script checks the tools, boots a simulator, installs the build, records video, runs the flows of `TT-SMOKE` and writes `test-reports/TT-SMOKE/test-report.md`.

   **No terminal? (ไม่ใช้เทอร์มินัล)** Double-click `Run-AquaX-App-Tests.command` in Finder. It opens Terminal with a menu (smoke / all / one task / list), asks whether to run data-changing flows, runs the tests and opens `test-reports/` at the end. The first time, macOS may block it: right-click the file, choose **Open**, then **Open** again. If it says the file is not executable, run `chmod +x Run-AquaX-App-Tests.command maestro/run.sh` once.

## Commands

| Command | What it does |
|---|---|
| `./maestro/run.sh` | Runs TT-SMOKE |
| `./maestro/run.sh TT-SMOKE TT-3187-01` | Runs these test tasks |
| `./maestro/run.sh all` | Runs every task that has flows |
| `./maestro/run.sh --list` | Lists tasks and flows; runs nothing |
| `DEVICE="iPhone 17 Pro" ./maestro/run.sh` | Uses this simulator |
| `ALLOW_WRITE=1 ./maestro/run.sh` | Also runs flows tagged `writes-data` (create crop, records, incidents). Only with dedicated test accounts, never App Store demo accounts (RSK-010) |
| `INCLUDE_DRAFT=1 ./maestro/run.sh` | Also runs flows tagged `draft` (selectors not calibrated) |
| `NO_VIDEO=1`, `SKIP_INSTALL=1` | Skip the recording / the reinstall |

The exit code is 0 when every flow passed and 1 otherwise, so CI can use it.

## Android emulator (APK)

The same flows run on Android: `./maestro/run-android.sh TT-SMOKE` (= `PLATFORM=android ./maestro/run.sh`).

| | iOS | Android |
|---|---|---|
| Build in the env file | `AQX_IOS_APP` (.app / .zip) | `AQX_ANDROID_APK` (.apk / .zip; not .aab) |
| App id | `AQX_IOS_BUNDLE_ID` | `AQX_ANDROID_PACKAGE` (empty = same as iOS) |
| Device | `DEVICE=<simulator name or UDID>` | `DEVICE=<adb serial or AVD name>`, `AQX_ANDROID_AVD` |
| Booted by the script | yes | yes (`emulator -avd`, waits for boot) |
| Install | `simctl install` | `adb install -r -g` (grants runtime permissions) |
| Video | one `simctl` recording | `screenrecord` in 3-minute parts, joined with ffmpeg if installed |
| Evidence | `test-reports/<Task-ID>/` | `test-reports/android/<Task-ID>/` |

Tags `ios-only` / `android-only` skip a flow on the other platform; inside a flow use `when: { platform: Android }`.
Needs Android Studio (SDK Platform-Tools, Android Emulator, one AVD). Android is still an open question in the
test plan (Q-14); nothing has run on an emulator yet.

## What the Simulator build must be

- A Simulator build of the Expo app (`com.aquax.app`), for example `eas build --platform ios --profile <simulator profile>` or `npx expo run:ios --configuration Release`. An `.ipa` for real phones does not install on the Simulator.
- Built with `EXPO_PUBLIC_API_URL` pointing at the Dev API. Without it the app falls back to `localhost:3001/api` (Mobile_Architecture §5.2) and cannot log in.
- Expo Go and dev-client builds need Metro running, so they are not used.

## Layout

```text
maestro/
├── run.sh                 the runner
├── subflows/
│   ├── launch.yaml        fresh start: clear app data and keychain
│   └── login.yaml         log in with EMAIL / PASSWORD from the caller
└── flows/
    └── <Task-ID>__<nn>-<case>-<slug>.yaml   one file per case
```

- The part before `__` is the test task ID from `test-tasks/`. The runner groups flows by it.
- Every flow starts with a comment naming the case (TC-…), its steps and its expected result, and takes screenshots with exactly the evidence names from the task's Cases table: `takeScreenshot: ${SHOT_DIR}/NN-<case>-<step>`.
- Tags: `smoke`, `read-only`, `writes-data` (skipped unless `ALLOW_WRITE=1`), `draft` (skipped unless `INCLUDE_DRAFT=1`).
- Accounts: each `AQX_<ROLE>_EMAIL` / `AQX_<ROLE>_PASSWORD` in the env file becomes `${<ROLE>_EMAIL}` / `${<ROLE>_PASSWORD}` in flows, for example `${OWNER_EMAIL}`. A new account code (O2, T2…) added to the env file is available at once.

## Secrets

- The runner never prints the env values.
- After each task it replaces every password found in its output files with `****`.
- Screenshots are taken after the password field is left, and iOS masks password fields. Still check the video before sharing it (test-reports/README.md §1 rule 4).

## Where this runner lives (2026-12-02)

The runner sits in `AquaX-Testing/` (its own git repository) next to `test-tasks/` and `test-reports/`, and finds them on its
own (set `AQX_ROOT=<path>` to point elsewhere). Run it from the top folder:

```bash
./maestro/run.sh
```

## Test data variables

Add these to `aquax-accounts.local.env` (they are names of synthetic test data, not secrets). Every
`AQX_DATA_<NAME>` becomes `${<NAME>}` in the flows.

| Variable | Used by | What to put |
|---|---|---|
| `AQX_DATA_FARM_NAME` | SM-02…06 | A farm the owner account can see |
| `AQX_DATA_POND_NAME` | SM-02, 04, 05, 06 | A pond in that farm with an active crop, sensor data and devices |
| `AQX_DATA_POND_NO_CROP` | SM-03 | A pond in that farm with no active crop (gets one after the run) |
| `AQX_DATA_ASSIGNED_INCIDENT` | SM-08 | Title of an open incident assigned to the technician account (completed by the run) |

## Status of the flows (2026-12-01, not run yet)

| Case | Flow | Tags | State |
|---|---|---|---|
| TC-SM-01 | owner login | smoke, read-only | Ready for the pilot run |
| TC-SM-02 | farm list → farm → pond | smoke, read-only, draft | Farms tab label to confirm |
| TC-SM-03 | create crop | smoke, writes-data, draft | Create-crop button and form labels to confirm; actor may be admin (US-FP-004) |
| TC-SM-04 | feeding + manual environment record + history | smoke, writes-data, draft | Form fields and FarmingLog entry to confirm |
| TC-SM-05 | metrics, devices, Alerts tab | smoke, read-only, draft | Labels from TT-3198-02 / TT-3216-02; depends on SM-02 selectors |
| TC-SM-06 | fault report + incident list | smoke, writes-data, draft | Labels from TT-3198-03 / TT-3216-04; incident type option and Ticket tab to confirm |
| TC-SM-07 | technician login | smoke, read-only | Ready for the pilot run |
| TC-SM-08 | technician accepts and completes an incident | smoke, writes-data, draft | Accept / note / complete labels to confirm |

The other 800 files in `flows/` are generated drafts for the app cases of every other task; they fail with `NOT AUTOMATED YET` until written (see `../README.md`).

All 16 screenshot names match the TT-SMOKE task file. Every line that needs checking on the real app is marked
`# TODO calibrate`. `maestro check-syntax` passes for every flow and subflow; none has run against the app yet.

Full run once the selectors are calibrated (writes data, so dedicated test accounts only):

```bash
ALLOW_WRITE=1 INCLUDE_DRAFT=1 ./maestro/run.sh TT-SMOKE
```

Before the pilot run:

1. Ask Dev to add `testID` props to the login fields and main tabs (`login-email`, `login-password`, `login-submit`, `tab-farms`…). Maestro reads them as `id:` and the flows stop depending on the language of the labels.
2. Get `AQX_IOS_APP` and `AQX_BUILD` from Dev.
3. Run `./maestro/run.sh` once with a tester watching, fix the selectors, then remove the `draft` tags.
4. After each run, `test-report.md` already has a PASS / FAIL / BLOCKED verdict per case (tools/write-reports.py). A tester checks each FAIL against the evidence (app bug or selector?) and each BLOCKED reason.
