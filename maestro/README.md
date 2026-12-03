# AquaX app — reusable Maestro steps

There is **no Maestro flow per test case** (decided 2026-12-03). The AI agent runs every app case by hand in the iOS
Simulator or the Android emulator (skill `test-report-run`) and calls these steps only for what repeats across
cases: preparing the device, logging in, a fresh app start, opening a pond, checking that no error is on screen.

## Steps

```bash
./maestro/step.sh --list                 # list the steps
./maestro/step.sh prepare                # boot the Simulator and install the build from the env file
./tools/agent-login.sh app O1            # fresh start + log in as a data code (password never shown)
./maestro/step.sh launch                 # fresh start (clears app data and keychain)
./maestro/step.sh open-pond              # Farm tab → AQX_DATA_FARM_NAME → AQX_DATA_POND_NAME
./maestro/step.sh open-pond POND_NAME="QA-Ao không vụ 01"   # override a variable for one call
./maestro/step.sh assert-no-error        # fails if an error message is on screen
```

Android: put `PLATFORM=android` in front (`PLATFORM=android ./maestro/step.sh prepare`), and
`./tools/agent-login.sh app O1 android`. Options: `DEVICE=<simulator name / UDID, adb serial or AVD>`,
`AQX_ROOT=<test folder>`, `ENV_FILE=<accounts file>`.

A step that fails or cannot start does not stop the case: the agent does that step by hand at once (taps in the
Simulator, logs in with the test account) and goes on, noting it as a deviation. The step is fixed after the task.

## Adding a step

Only for something several cases repeat. Put a file in `subflows/` with `appId: ${APP_ID}`, and a first line that
is a `#` comment saying what it does (`step.sh --list` prints it). Inside a step every `AQX_<ROLE>_EMAIL` /
`_PASSWORD` is `${<ROLE>_EMAIL}` / `${<ROLE>_PASSWORD}` and every `AQX_DATA_<NAME>` is `${<NAME>}`. Prefer `id:`
(testID) when Dev has added one (`../tools/TESTID-REQUEST.md`), else the visible label. Check with
`maestro check-syntax subflows/<file>.yaml`.

## Tools (once)

- Xcode with an iOS Simulator runtime, Java 17 or later (`brew install openjdk@17`), Maestro
  (`curl -fsSL "https://get.maestro.mobile.dev" | bash`). `../tools/setup.sh android` installs the Android SDK,
  emulator, an AVD and Maestro.
- Copy `.env.example` to `aquax-accounts.local.env` and fill in the URL, the accounts and `AQX_IOS_APP`. Get the
  passwords from the team. Never commit or share this file.

| | iOS | Android |
|---|---|---|
| Build in the env file | `AQX_IOS_APP` (.app / .zip) | `AQX_ANDROID_APK` (.apk / .zip; not .aab) |
| App id | `AQX_IOS_BUNDLE_ID` | `AQX_ANDROID_PACKAGE` (empty = same as iOS) |
| Device | `DEVICE=<simulator name or UDID>` | `DEVICE=<adb serial or AVD name>`, `AQX_ANDROID_AVD` |
| Booted by `prepare` | yes | yes (`emulator -avd`, waits for boot) |
| Install | `simctl install` | `adb install -r -g` (grants runtime permissions) |
| Evidence | `test-reports/<Task-ID>/` | `test-reports/android/<Task-ID>/` |

Android is still an open question in the test plan (Q-14).

## What the Simulator build must be

- A Simulator build of the Expo app (`vn.aquax.app`), for example `eas build --platform ios --profile <simulator profile>` or `npx expo run:ios --configuration Release`. An `.ipa` for real phones does not install on the Simulator.
- Built with `EXPO_PUBLIC_API_URL` pointing at the Dev API. Without it the app falls back to `localhost:3001/api` (Mobile_Architecture §5.2) and cannot log in.
- Expo Go and dev-client builds need Metro running, so they are not used.

## Test data variables

Add these to `aquax-accounts.local.env` (names of synthetic test data, not secrets).

| Variable | Used by | What to put |
|---|---|---|
| `AQX_DATA_FARM_NAME` | `open-pond` | A farm the owner account can see |
| `AQX_DATA_POND_NAME` | `open-pond` | A pond in that farm with an active crop, sensor data and devices |
| `AQX_DATA_POND_NO_CROP` | TC-SM-03 and crop cases | A pond in that farm with no active crop (`cd playwright && npm run data-reset` makes it) |
| `AQX_DATA_ASSIGNED_INCIDENT` | TC-SM-08 | Title of an open incident assigned to the technician account (made by `data-reset`) |

## Secrets

- `step.sh` and `agent-login.sh` never print env values; passwords become `****` and login emails `<ROLE_EMAIL>` in
  their output. Accounts cannot be passed on the command line.
- Start the screen recording after logging in, so the login screen is not in the video. iOS masks password fields;
  still check the video before sharing it (`test-reports/README.md` §1 rule 4).
