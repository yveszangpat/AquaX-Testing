#!/usr/bin/env bash
# AquaX app tests on an Android emulator. Same flows, options and reports as run.sh (PLATFORM=android).
#
#   ./maestro/run-android.sh                 run TT-SMOKE
#   ./maestro/run-android.sh TT-3215-03      run one task
#   DEVICE=Pixel_7_API_34 ./maestro/run-android.sh    use this AVD
#
# Needs: Android Studio (SDK Platform-Tools + Emulator + one AVD) and AQX_ANDROID_APK in the env file.
# Evidence: test-reports/android/<Task-ID>/
PLATFORM=android exec "$(cd "$(dirname "$0")" && pwd)/run.sh" "$@"
