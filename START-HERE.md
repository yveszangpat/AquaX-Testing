# Start here — run the AquaX tests with an AI agent

For a tester who cloned this repository and wants an AI agent (Claude Code recommended) to run the tests until every
case has a result. ภาษาไทย: ดูสรุปท้ายไฟล์.

## What you need from the team first (the agent cannot get these)

| Item | From | Without it |
|---|---|---|
| Test account logins (Admin, O1, MANAGER, TECHNICIAN…), or a ready `aquax-accounts.local.env` | QA lead, privately (never chat / git) | nothing runs |
| A tester code for your packs and branches, e.g. `tester-a` (not your name) | QA lead | — |
| iOS Simulator build (`.app` / `.zip`) + a Mac with Xcode | Dev | iOS cases end BLOCKED |
| Android `.apk` (not `.aab`) | Dev | Android cases end BLOCKED |
| Access to the team's private evidence folder | QA lead | results cannot be handed back |
| Which round and which tasks are yours | QA lead | two testers change the same Dev data |

## Steps

```bash
git clone https://github.com/yveszangpat/AquaX-Testing.git && cd AquaX-Testing
claude                                              # start Claude Code in this folder
```

### Step 0 — the env file first (the agent creates it, you fill in the logins)

Nothing runs without `aquax-accounts.local.env`, so this comes before `start.sh`, setup or any test.

1. Tell the agent **"Create the env file"** (สร้างไฟล์ env). The agent runs `./tools/make-env.sh`: it copies
   `.env.example` (or `./tools/make-env.sh from <file>` if the lead sent you a ready file), makes the file readable by
   you only, checks that git ignores it, and lists the empty keys by name. It never shows a value.
2. Everything except the accounts is **locked**: the environment, API, build path (`~/Downloads/AquaX.app`, put
   the build from Dev there), build number and test data names come from `.env.example`, set by the QA lead in git.
   `make-env.sh` writes them into your file and puts them back if they are changed; nobody fills them in by hand.
   After a `git pull` with new team values, tell the agent "sync the env file" (`./tools/make-env.sh sync`).
3. **You** give only the test accounts (Admin, O1, T1, U1). Two ways, pick one:
   - **In the chat (easiest):** type one line per account, `CODE email password`, for example
     ```text
     Admin <admin email> <password>
     O1 <owner email> <password>
     T1 <technician email> <password>
     U1 <assistant email> <password>
     ```
     The agent writes them into the env file with `./tools/make-env.sh login` and never shows them again.
     Dev/UAT test accounts only. The chat is kept by the AI service and in your chat history, so never give a
     production or personal password this way.
   - **In your own terminal (more private, nothing in the chat):**
     ```bash
     ./tools/make-env.sh accounts              # Admin, O1, T1, U1 — hidden input, Enter keeps the current value
     ./tools/make-env.sh accounts O2 T2 U2     # extra accounts when the BA gives them (Q-19)
     ```
4. Tell the agent **"accounts are in"** (not needed after the chat way). It checks with `./tools/make-env.sh
   missing` (names only) and tells you what is still empty and who can give it.
5. **Next, the iOS build:** give the agent the Simulator build from Dev — the `.app` made with
   `-sdk iphonesimulator` (or a `.zip` / `.tar.gz` holding it). Tell it the file path, e.g. "the build is
   `~/Downloads/AquaX-1.0.1.zip`", or run it yourself:
   ```bash
   ./tools/setup.sh ios-app <file>     # checks it is a Simulator build of vn.aquax.app, puts it at ~/Downloads/AquaX.app
   ```
   An `.ipa` or a build for a real iPhone is refused: it does not install on the Simulator; ask Dev for the
   simulator build. If the version differs from the team build number (`AQX_BUILD`, locked), the QA lead updates
   `.env.example`.
6. **On a PC (Windows), the APK instead:** a PC has no iOS Simulator, so give the Android app from Dev — the `.apk`
   (or a `.zip` with one; an `.aab` is refused, it does not install on an emulator). Tell the agent the file path,
   or run in the repo folder:
   ```bat
   start.cmd apk C:\Users\<you>\Downloads\AquaX.apk   &rem checks it, copies it to builds\android\AquaX.apk, fills AQX_ANDROID_APK
   start.cmd                                          &rem opens the emulator and installs it
   ```
   On a Mac that also tests Android: `./tools/setup.sh apk <file>`.

### Step 1 onwards

```bash
./start.sh                                          # Mac: installs what is missing, opens the iOS Simulator
                                                    # Windows: double-click start.cmd (Android emulator)
```

Then tell the agent, in your own words (Thai, English or Vietnamese all work):

1. **"Set up this machine for web, API and Android"** → `tools/setup.sh` (and `setup.sh apk <file>` for the APK).
2. **"Check the machine"** → `tools/preflight.sh`; give the agent whatever it lists as missing.
3. **"Run the whole round for <your tasks>, data-changing cases allowed / not allowed, pack label round1-tester-a"**
   → skill `test-round-run`. It runs every case by hand (only login / app start / test data are scripted), and keeps going over several
   sessions; say **"continue the round"** in a new session.
4. When it asks: upload the evidence zip from `evidence-packs/` to the team folder and give it the link.
5. **"Open the pull request with the results"** → branch `qa/results-<label>`, text results only.

The agent asks before: installing tools, running data-changing cases, closing real-iPhone cases as BLOCKED,
pushing, and adding bugs to the team Bugs List.

## Rules that matter for you

- Dev/UAT only, never production. Never the App Store demo accounts.
- Test-account logins may be typed in the chat for the env file (step 0); nothing else: no production or personal
  password, no token, no OTP. The agent never repeats a password.
- Screenshots and videos never go into git (the repository is public): they go into the evidence pack.
- One person runs the data-changing cases of a task at a time (they share the Dev data).

## Other AI tools

Claude Code reads `CLAUDE.md` and the skills in `.claude/skills/` on its own. Other agents (Codex, Cursor, Gemini…)
read `AGENTS.md`, which points to the same files: ask them to follow
`.claude/skills/test-round-run/SKILL.md` step by step.

## สรุปภาษาไทย

1. ขอบัญชีทดสอบ (หรือไฟล์ `aquax-accounts.local.env` ที่กรอกแล้ว), รหัสผู้เทส, APK / build iOS และลิงก์โฟลเดอร์เก็บหลักฐานจากหัวหน้า QA
2. `git clone` แล้วเปิด Claude Code ในโฟลเดอร์รีโป
3. **ขั้นแรกสุด:** สั่ง AI ว่า "สร้างไฟล์ env" AI จะสร้างไฟล์จากแม่แบบ แล้วบอกว่ายังขาดช่องไหน
   ผู้เทสไม่ต้องกรอกค่าอื่น ค่าอื่นทั้งหมดถูกล็อกเป็นค่าของทีม (หัวหน้า QA แก้ใน `.env.example` เท่านั้น)
   ผู้เทส **พิมพ์แค่อีเมลและรหัสผ่านของบัญชีทดสอบ 4 บทบาท** ในเทอร์มินัลด้วย `./tools/make-env.sh accounts` (ตัวอักษรไม่โชว์บนจอ)
   แล้วบอก AI ว่า "กรอกบัญชีแล้ว" ให้ AI เช็กว่าครบไหม
   **หรือพิมพ์บัญชีในแชตก็ได้** บรรทัดละบัญชี รูปแบบ `รหัส อีเมล รหัสผ่าน` เช่น `Admin <อีเมล> <รหัสผ่าน>` แล้ว AI จะเขียนลงไฟล์ env
   ด้วย `./tools/make-env.sh login` และไม่พิมพ์รหัสผ่านซ้ำให้เห็น ใช้ได้เฉพาะบัญชีทดสอบ Dev/UAT ห้ามใช้รหัสผ่านจริงหรือ production
   **ต่อด้วยไฟล์แอป iOS:** ขอไฟล์ `.app` ที่ build ด้วย `-sdk iphonesimulator` จาก Dev (หรือ `.zip` / `.tar.gz` ที่มี `.app` อยู่ข้างใน)
   แล้วบอก AI ว่าไฟล์อยู่ไหน AI จะรัน `./tools/setup.sh ios-app <ไฟล์>` เพื่อเช็กว่าเป็นไฟล์สำหรับ Simulator และวางไว้ที่
   `~/Downloads/AquaX.app` ให้ ถ้าเป็น `.ipa` หรือ build สำหรับ iPhone จริง ระบบจะไม่รับ ต้องขอไฟล์ใหม่จาก Dev
   **ถ้าใช้ PC (Windows) ให้ใส่ไฟล์ APK แทน** (PC ไม่มี iOS Simulator) ขอไฟล์ `.apk` จาก Dev (หรือ `.zip` ที่มี `.apk` ข้างใน
   ไฟล์ `.aab` ใช้ไม่ได้) บอก AI ว่าไฟล์อยู่ไหน หรือรัน `start.cmd apk <ไฟล์>` เอง ระบบจะเช็กไฟล์ วางไว้ที่ `builds\android\AquaX.apk`
   และกรอก `AQX_ANDROID_APK` ให้ จากนั้นรัน `start.cmd` เพื่อเปิด emulator และติดตั้งแอป
4. สั่ง AI: "ติดตั้งเครื่องมือ" → "เช็คเครื่อง" → "รันเทสทั้งรอบสำหรับ task ของฉัน" (ถ้าหลุด session ให้สั่ง "ทำรอบเดิมต่อ")
5. อัปโหลดไฟล์ zip หลักฐานไปที่โฟลเดอร์ทีม ส่งลิงก์ให้ AI แล้วสั่งเปิด PR ผลเทส
6. ในแชตพิมพ์ได้แค่บัญชีทดสอบ Dev/UAT ตอนสร้างไฟล์ env ห้ามส่งรหัสผ่านอื่น token หรือ OTP ห้ามเอาภาพ/วิดีโอเข้า git รันบน Dev/UAT เท่านั้น
