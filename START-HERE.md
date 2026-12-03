# Start here — run the AquaX tests with an AI agent

For a tester who cloned this repository and wants an AI agent (Claude Code recommended) to run the tests until every
case has a result. ภาษาไทย: ดูสรุปท้ายไฟล์.

## What you need from the team first (the agent cannot get these)

| Item | From | Without it |
|---|---|---|
| `aquax-accounts.local.env` with the test accounts (O1, Admin, MANAGER, TECHNICIAN…) | QA lead, privately (never chat / git) | nothing runs |
| A tester code for your packs and branches, e.g. `tester-a` (not your name) | QA lead | — |
| iOS Simulator build (`.app` / `.zip`) + a Mac with Xcode | Dev | iOS cases end BLOCKED |
| Android `.apk` (not `.aab`) | Dev | Android cases end BLOCKED |
| Access to the team's private evidence folder | QA lead | results cannot be handed back |
| Which round and which tasks are yours | QA lead | two testers change the same Dev data |

## Steps

```bash
git clone https://github.com/yveszangpat/AquaX-Testing.git && cd AquaX-Testing
cp /path/from/lead/aquax-accounts.local.env .      # or: cp .env.example aquax-accounts.local.env and fill it in
./start.sh                                          # Mac: installs what is missing, opens the iOS Simulator
                                                    # Windows: double-click start.cmd (Android emulator)
claude                                              # start Claude Code in this folder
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
- Never paste a password, token or OTP into the chat; the agent reads the env file itself.
- Screenshots and videos never go into git (the repository is public): they go into the evidence pack.
- One person runs the data-changing cases of a task at a time (they share the Dev data).

## Other AI tools

Claude Code reads `CLAUDE.md` and the skills in `.claude/skills/` on its own. Other agents (Codex, Cursor, Gemini…)
read `AGENTS.md`, which points to the same files: ask them to follow
`.claude/skills/test-round-run/SKILL.md` step by step.

## สรุปภาษาไทย

1. ขอไฟล์บัญชี `aquax-accounts.local.env`, รหัสผู้เทส, APK / build iOS และลิงก์โฟลเดอร์เก็บหลักฐานจากหัวหน้า QA
2. `git clone` แล้ววางไฟล์บัญชีไว้ที่โฟลเดอร์รีโป เปิด Claude Code ในโฟลเดอร์นั้น
3. สั่ง AI: "ติดตั้งเครื่องมือ" → "เช็คเครื่อง" → "รันเทสทั้งรอบสำหรับ task ของฉัน" (ถ้าหลุด session ให้สั่ง "ทำรอบเดิมต่อ")
4. อัปโหลดไฟล์ zip หลักฐานไปที่โฟลเดอร์ทีม ส่งลิงก์ให้ AI แล้วสั่งเปิด PR ผลเทส
5. ห้ามส่งรหัสผ่านในแชต ห้ามเอาภาพ/วิดีโอเข้า git รันบน Dev/UAT เท่านั้น
