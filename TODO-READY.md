# สิ่งต้องทำ: ให้คนอื่น clone แล้วให้ AI รันจนได้ผลครบทุกเคส

เป้าหมาย: ผู้เทสคนไหนก็ได้ `git clone` รีโปนี้ ใส่ไฟล์บัญชี แล้วสั่ง AI (Claude Code) ตาม `START-HERE.md`
จนทุกเคสใน 116 task (1,109 เคส) มีผล PASS / FAIL / BLOCKED / N/A พร้อมเหตุผลและหลักฐาน แล้วผลกลับมาที่ทีม

**เกณฑ์ว่าเสร็จ (เช็คได้จริง)**

```bash
python3 -I tools/report-lint.py --all --catalog --text-only
```
- ไม่มี task ที่เป็น MISSING และไม่มีเคสที่ยังเป็น NOT RUN / NOT AUTOMATED / AGENT RUN / MANUAL
- ไม่มี ERROR
- ทุกแถวใน `test-reports/EVIDENCE-PACKS.md` มีลิงก์ zip หลักฐาน
- มีรายงานสรุปรอบ (skill `test-report-summary`)

ตอนนี้ (2026-12-02): 116 task เป็น MISSING ทั้งหมด, 1,109 เคสยังไม่มีผล

---

## ✅ ทำแล้ว (อยู่บน branch `qa/api-cases` ในเครื่อง ยังไม่ push)

| สิ่งที่ทำ | ไฟล์ | ตรวจแล้วด้วย |
|---|---|---|
| เคส [API] 69 เคส (อ่านอย่างเดียว 30, แก้ข้อมูล 39) — **ยังไม่เคยรันกับ Dev** | `playwright/support/api*.ts`, `playwright/API-TESTS.md` | check, typecheck, `--list` |
| คำสั่งติดตั้งเครื่องมือ (เว็บ, Android, APK) | `tools/setup.sh` | `web` รันผ่าน; `android` / `apk` ยังไม่เคยรันจริง |
| ส่งผลกลับ: ข้อความเข้า git, ภาพ/วิดีโอเป็น zip | `.gitignore`, `tools/pack-evidence.sh`, `test-reports/README.md` §8 | ลองในสำเนาทิ้ง: zip ได้, เจอ token แล้วไม่ยอม zip |
| ตรวจรีพอร์ตแบบไม่มีภาพ (คนที่ pull แค่ git) | `tools/report-lint.py --text-only` | ลองกับรีพอร์ตจำลอง |
| ทางเข้าสำหรับคนใหม่ + AI ตัวอื่น | `START-HERE.md`, `AGENTS.md` | — |
| Skill รันทั้งรอบ ต่อจากจุดเดิมได้ข้าม session | `.claude/skills/test-round-run/` | — |
| กฎ "ห้ามรัน" ใน NEXT-STEPS ไม่บล็อกผู้เทสคนอื่นแล้ว | `NEXT-STEPS.md`, `CLAUDE.md` | — |
| ลองแบบคนใหม่ (สำเนาเฉพาะไฟล์ใน git → setup web → check → typecheck → list → lint) | — | ผ่านทุกขั้นที่ไม่ต้องรันกับ Dev |

---

## ⬜ ต้องทำต่อ

### 1. เผยแพร่ (ทำได้ทันที เมื่อคุณสั่ง)
- [ ] Push `qa/api-cases` เปิด PR แล้ว merge เข้า `main` — **AI** (รอคำสั่ง)
- [ ] หลัง merge: `git clone` จาก GitHub ใหม่ในโฟลเดอร์ว่าง ทำตาม `START-HERE.md` ข้อ 1–2 — **AI**
- [ ] รีโปเป็นสาธารณะแล้ว: เปิด branch protection ของ `main` (ตอนนี้ใช้ได้ฟรีแล้ว) และแก้ประโยค "free private repo" ใน `CLAUDE.md` — **คุณอนุญาต / AI ทำ**

### 2. ของที่คนต้องเตรียม (AI ทำแทนไม่ได้) — **คุณ / หัวหน้า QA / Dev**
- [ ] ช่องทางแจกไฟล์ `aquax-accounts.local.env` แบบส่วนตัว (เช่น password manager ของทีม) — ห้ามส่งในแชตกลุ่ม
- [ ] บัญชีที่ยังขาด (Q-19): O2, U2, S2–S4, T2–T3, U4, HV-0 / HV-1 / HV-N
- [ ] ชื่อข้อมูลทดสอบ `AQX_DATA_FARM_NAME`, `AQX_DATA_POND_NAME`, `AQX_DATA_POND_NO_CROP`, `AQX_DATA_ASSIGNED_INCIDENT` และ `AQX_BUILD`
- [ ] Build iOS สำหรับ Simulator (`.app` / `.zip`) และ APK (`.apk` ไม่ใช่ `.aab`)
- [ ] โฟลเดอร์ส่วนตัวของทีมสำหรับ zip หลักฐาน (เช่น Google Drive) และคนที่มีสิทธิ์เข้า
- [ ] รหัสผู้เทส (`tester-a`, `tester-b` …) และการแบ่ง task: เคสที่แก้ข้อมูลของ task เดียวกันให้คนเดียวรัน
- [ ] กล่องอีเมลทดสอบ (ปลด TC-3212-ASSIGN-03, TC-3213-SYNC-07)
- [ ] คำยืนยัน Q-18 เป็นลายลักษณ์อักษรจาก Dev / PM
- [ ] ตัดสินใจ 42 เคสที่ต้องใช้ iPhone จริง: มีคนทำ หรือยอมให้จบเป็น BLOCKED ในรอบนี้

### 3. พิสูจน์ว่าสคริปต์ใช้ได้จริง (รันกับ Dev เมื่อคุณสั่ง) — **AI**
- [ ] `npx playwright test --grep @api` (อ่านอย่างเดียว 30 เคส) → แก้ตัวอ่าน response ที่ไม่ตรง Swagger
- [ ] เว็บอ่านอย่างเดียวที่เหลือ 11 เทส
- [ ] `ALLOW_WRITE=1` เคสแก้ข้อมูล 39 เคส (ดูหมายเหตุ DEACT-06 / ALT-11 ใน `API-TESTS.md`)
- [ ] `./tools/setup.sh android` + `apk` บนเครื่องที่ตั้งใจใช้ แล้ว `./maestro/run-android.sh TT-SMOKE`
- [ ] รันซ้ำ 3 รอบ (`tools/stability.sh`) ก่อนเชื่อผลของสคริปต์ใหม่

### 4. นำร่อง 1 คน ก่อนแจกทุกคน — **ผู้เทส 1 คน + AI ของเขา**
- [ ] clone ใหม่บนเครื่องอื่น ทำตาม `START-HERE.md` กับ 2–3 task (เช่น TT-SMOKE, TT-3188-01) ให้จบครบ: รัน → zip → อัปโหลด → PR
- [ ] จดทุกจุดที่ติดหรือ AI ถามซ้ำ แล้วแก้ในรีโป ก่อนแจกให้คนอื่น

### 5. เพิ่มสัดส่วนที่รันอัตโนมัติ (ทำต่อเนื่อง ไม่ต้องรอให้ครบก่อนเริ่มรอบ)
ตอนนี้เคสส่วนใหญ่ AI ต้องรันด้วยมือ ซึ่งช้ากว่าสคริปต์มาก แต่ยังได้ผลครบตามเกณฑ์
- [ ] ขอ testID จาก Dev (`tools/TESTID-REQUEST.md`) แล้วปรับร่าง Maestro 785 flow (skill `selector-calibrate`)
- [ ] 89 เคส `@client-mock`: ฝั่งเว็บ (TT-3188, TT-3214) เขียนด้วย `page.route`; ฝั่งแอปให้ AI รันด้วยมือ
- [ ] 13 เคส [API] ที่ยังเป็นร่าง: ปลดตามเหตุผลในแต่ละเทส (บัญชี Q-19, อุปกรณ์ทดสอบ, กล่องอีเมล)

### 6. ระหว่างรอบ
- [ ] ผู้เทสแต่ละคนส่ง PR `qa/results-<label>` + zip หลักฐานทุกครั้งที่จบช่วง
- [ ] คนรวมผล: `report-lint --all --catalog --text-only` ดูว่าเหลือเคสไหน แล้ว `test-report-summary`
- [ ] บั๊กใหม่เข้า Bugs List ของทีมเมื่อมีคนสั่งเท่านั้น
