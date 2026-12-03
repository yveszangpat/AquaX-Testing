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
| Access to this private GitHub repository (the QA lead invites your GitHub account) and `gh auth login` on your machine | QA lead | no clone, no pull request |
| Which round and which tasks are yours | QA lead | two testers change the same Dev data |

## Steps — you give 2 things, the agent does the rest

```bash
gh auth login                                       # once: the repository is private (you must be invited)
git clone https://github.com/yveszangpat/AquaX-Testing.git && cd AquaX-Testing
claude                                              # start Claude Code in this folder, then type anything, e.g. "start"
```

At every start Claude Code runs `tools/first-run.sh` (a project hook; accept the folder trust prompt once). It shows
where you are and the agent goes on from there on its own. Other AI tools: tell them "run `./tools/first-run.sh`
and follow `CLAUDE.md`".

| # | Who | What happens |
|---|---|---|
| 1 | agent | Creates the env file `aquax-accounts.local.env` from `.env.example` (readable by you only, git-ignored). Every value except the accounts is **locked** to the team value (environment, API, build path `~/Downloads/AquaX.app`, build number, test data names); the QA lead changes them in git, `./tools/make-env.sh sync` puts them back |
| 2 | **you** | Give the 4 test accounts when asked (Admin, O1, T1, U1) — see below |
| 3 | **you** | Give the build file when asked: **Mac** → the iOS Simulator `.app` from Dev (made with `-sdk iphonesimulator`, or a `.zip` / `.tar.gz` with one; an `.ipa` is refused). **PC (Windows)** → the `.apk` (or a `.zip` with one; an `.aab` is refused). Just tell the agent the file path |
| 4 | agent | `./tools/first-run.sh prepare`: installs what is missing (Homebrew, Java, Maestro, Playwright, Simulator / Android emulator), installs the build, checks the machine, saves the web logins. No questions |
| 5 | agent | Runs the whole round (skill `test-round-run`): every case by hand until each has a result, over several sessions — in a new session type "continue" |
| 6 | agent | At the end: pushes the results branch with the reports, screenshots and videos and opens the pull request; the QA lead reviews and merges |

**The accounts (step 2), pick one way:**
- **In the chat (easiest):** one line per account, `CODE email password`:
  ```text
  Admin <admin email> <password>
  O1 <owner email> <password>
  T1 <technician email> <password>
  U1 <assistant email> <password>
  ```
  The agent writes them with `./tools/make-env.sh login` and never shows them again. Dev/UAT test accounts only: the
  chat is kept by the AI service and in your history, so never a production or personal password.
- **In your own terminal (more private):** `./tools/make-env.sh accounts` (hidden input; `accounts O2 T2 U2` for
  extra accounts from the BA, Q-19), then tell the agent "accounts are in".

**Without the AI agent (double-click):** Mac → `start.command` in Finder (asks for the accounts and the build in its
window, then installs and checks everything); PC → `start.cmd apk <file>` once, then double-click `start.cmd`
(Java, Node, Python, Playwright + Chromium, Maestro, Android emulator, installs the APK).

**Defaults the agent uses without asking** (say otherwise at any time, e.g. "only web", "TT-3188 tasks only", "no
data-changing cases"): everything this machine can run; data-changing cases on (Dev, test accounts, data reset
first); pack label `round1-<date>`; real-iPhone cases closed as BLOCKED with the reason (run them later with an
iPhone); no build yet → web and API first.

**The agent stops and asks only when** a step needs a person (Mac password, Apple ID / Xcode install, Windows admin
prompt), an account looks like production, or a build file is the wrong kind. Bugs go into the team Bugs List only
when you ask.

## Rules that matter for you

- Dev/UAT only, never production. Never the App Store demo accounts.
- Test-account logins may be typed in the chat for the env file (step 0); nothing else: no production or personal
  password, no token, no OTP. The agent never repeats a password.
- The repository is private: reports, screenshots and videos go into git with the pull request. Still no password,
  token, OTP or login email in any of them.
- One person runs the data-changing cases of a task at a time (they share the Dev data).

## Other AI tools

Claude Code reads `CLAUDE.md`, the skills in `.claude/skills/` and the start hook on its own. Other agents (Codex,
Cursor, Gemini…) read `AGENTS.md`, which points to the same files: they run `./tools/first-run.sh` first and follow
`CLAUDE.md` "New machine", then `.claude/skills/test-round-run/SKILL.md` step by step.

## สรุปภาษาไทย

1. ขอจากทีมก่อน: บัญชีทดสอบ 4 บทบาท (หรือไฟล์ `aquax-accounts.local.env` ที่กรอกแล้ว), ไฟล์แอปจาก Dev
   (Mac: `.app` สำหรับ Simulator / PC: `.apk`) และสิทธิ์เข้ารีโป GitHub (รีโปเป็น private หัวหน้า QA ต้องเชิญบัญชี GitHub ของผู้เทส แล้วล็อกอินด้วย `gh auth login`)
2. `git clone` แล้วเปิด Claude Code ในโฟลเดอร์รีโป พิมพ์อะไรก็ได้ เช่น "เริ่ม" (ครั้งแรกกดยอมรับว่าเชื่อถือโฟลเดอร์นี้)
3. จากนั้น AI ทำเองตามลำดับ ผู้เทสแค่ตอบเมื่อถูกถาม:
   - AI สร้างไฟล์ env ให้เอง ค่าอื่นถูกล็อกเป็นค่าของทีมหมดแล้ว
   - **AI ขอบัญชีทดสอบ** พิมพ์ในแชตบรรทัดละบัญชี `รหัส อีเมล รหัสผ่าน` (เช่น `Admin <อีเมล> <รหัสผ่าน>`) AI จะเขียนลงไฟล์ env
     และไม่พิมพ์รหัสผ่านซ้ำ หรือพิมพ์เองในเทอร์มินัลด้วย `./tools/make-env.sh accounts` แล้วบอก AI ว่า "กรอกบัญชีแล้ว"
     ใช้ได้เฉพาะบัญชีทดสอบ Dev/UAT ห้ามใช้รหัสผ่านจริงหรือ production
   - **AI ขอไฟล์แอปตามเครื่อง** Mac: ไฟล์ `.app` ที่ build ด้วย `-sdk iphonesimulator` (หรือ `.zip` / `.tar.gz`) ไม่รับ `.ipa`
     PC (Windows): ไฟล์ `.apk` (หรือ `.zip`) ไม่รับ `.aab` บอกแค่ว่าไฟล์อยู่ที่ไหน
   - เมื่อได้ครบ AI ติดตั้งเครื่องมือ ติดตั้งแอปลง Simulator / emulator เช็กเครื่อง ล็อกอินเว็บ แล้วรันเทสทั้งรอบเองจนทุกเคสมีผล
     โดยไม่ถามระหว่างทาง ถ้าหลุด session ให้พิมพ์ "ทำต่อ"
4. AI จะหยุดถามเฉพาะเมื่อเกิด error ที่ต้องใช้คน เช่น รหัสผ่านเครื่อง Mac, Apple ID / ติดตั้ง Xcode, สิทธิ์ admin ของ Windows
   หรือไฟล์แอปผิดชนิด
5. ตอนจบรอบ: AI พุชผลเทส พร้อมรูปและวิดีโอขึ้น branch `qa/results-…` แล้วเปิด PR ให้เอง (รีโปเป็น private แล้ว)
   หัวหน้า QA เป็นคนตรวจและ merge ส่วน Bugs List ของทีม AI ใส่ให้เมื่อสั่งเท่านั้น
6. ค่าเริ่มต้นที่ AI ใช้: รันทุกอย่างที่เครื่องนี้รันได้, รันเคสที่เปลี่ยนข้อมูลด้วย (บน Dev ด้วยบัญชีทดสอบ), เคสที่ต้องใช้ iPhone จริง
   ปิดเป็น BLOCKED พร้อมเหตุผล ถ้าอยากเปลี่ยน สั่งได้ตลอด เช่น "เทสแค่เว็บ" หรือ "ไม่ต้องรันเคสที่เปลี่ยนข้อมูล"
7. ไม่ใช้ AI ก็ได้: Mac ดับเบิลคลิก `start.command` (ถามบัญชีและให้ลากไฟล์แอปใส่หน้าต่าง แล้วติดตั้งและเช็กเครื่องให้)
   PC รัน `start.cmd apk <ไฟล์>` ครั้งเดียว แล้วดับเบิลคลิก `start.cmd` (ติดตั้ง Java, Node, Python, Playwright, Maestro, emulator และแอป)
8. ห้ามส่งรหัสผ่านอื่น token หรือ OTP ในแชต ภาพ/วิดีโอขึ้น git ได้ (รีโป private) แต่ต้องไม่เห็นรหัสผ่าน token หรืออีเมลล็อกอิน รันบน Dev/UAT เท่านั้น
