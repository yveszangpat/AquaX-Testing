# New machine: the automatic start in detail

Read this when `tools/first-run.sh` shows a step that is not ok (the `NEXT` line). Summary and rules: `CLAUDE.md`
"New machine". Kept out of `CLAUDE.md` so a session on a ready machine does not load it (fewer tokens).

1. **Env file** — missing → `./tools/make-env.sh` at once (`from <file>` when the tester has one from the QA lead);
   exists → `./tools/make-env.sh sync`. Every key with a value in `.env.example` (environment, API, `AQX_IOS_APP`,
   `AQX_BUILD`, `AQX_DATA_*`) is **locked**: `make-env.sh` writes the team value and `set` refuses it. Do not change a
   locked value; if it is wrong, the QA lead changes `.env.example` in git, then `sync`. `set` is only for keys empty
   in the template (e.g. `AQX_ANDROID_APK`).
2. **Accounts** — **Logins (decided by the QA user on 2026-12-03):** ask for the 4 test accounts (Admin O1 T1 U1;
   extra codes O2 T2 … from the BA). Offer both ways: type them in the chat, or `./tools/make-env.sh accounts` in
   their own terminal (more private; it ends with "accounts are in"). Chat lines go in at once with
   ```bash
   ./tools/make-env.sh login <<'EOF'
   Admin <email> <password>
   O1 <email> <password>
   EOF
   ```
   (quoted `'EOF'`, values on stdin, never as arguments of another command). Then never repeat, quote, summarise or
   mask-and-show a password or login email in the chat, a file, a report or a commit; say only "Admin: saved".
   Dev/UAT test accounts only: what looks like a production or personal account is not written; say why. Check with
   `./tools/make-env.sh missing` (key names only).
3. **Build** — right after the accounts, by machine (`first-run.sh` tells which):
   - **Mac:** the iOS Simulator build from Dev (`.app` made with `-sdk iphonesimulator`, or a `.zip` / `.tar.gz`
     with one) → `./tools/setup.sh ios-app <file>`: checks platform, bundle ID and version and puts it at the locked
     `AQX_IOS_APP`. An `.ipa` or a real-iPhone build is refused: the tester asks Dev for the simulator build; do not
     convert it. A version that differs from `AQX_BUILD` is a note for the QA lead, not a stop.
   - **PC (Windows):** the `.apk` (or a `.zip` with one; an `.aab` is refused) → `start.cmd apk <file>`. A Mac that
     also tests Android: `./tools/setup.sh apk <file>`.
   No build yet → do not wait: go on with step 4 and run web and API; app cases wait for the file.
4. **Prepare the machine, no questions** — `./tools/first-run.sh prepare`: env sync, `start.sh` (Homebrew, Java,
   Maestro, Xcode check, iOS Simulator and the build; on a PC `start.ps1`: Android SDK, emulator and the APK),
   `setup.sh web`, preflight, web sessions for Admin O1 U1 T1. Installing these tools is part of the start: do not
   ask. It goes on past a failed part and lists the failures at the end. Fix what you can (run the part again, the
   step by hand — rule "a script that cannot run is never a stop"); ask the tester only for what needs a person,
   then run `prepare` again. U1 / T1 without a web session is normal (no web access for those roles).
