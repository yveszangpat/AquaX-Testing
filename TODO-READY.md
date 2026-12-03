# สิ่งต้องทำ: ให้คนอื่น clone แล้วให้ AI รันจนได้ผลครบทุกเคส

เป้าหมาย: ผู้เทสคนไหนก็ได้ `git clone` รีโปนี้ ใส่ไฟล์บัญชี แล้วสั่ง AI (Claude Code) ตาม `START-HERE.md`
จนทุกเคสใน 116 task (1,109 เคส) มีผล PASS / FAIL / BLOCKED / N/A พร้อมเหตุผลและหลักฐาน แล้วผลกลับมาที่ทีม

**เกณฑ์ว่าเสร็จ (เช็คได้จริง)**

```bash
python3 -I tools/report-lint.py --all --catalog --text-only
```
- ไม่มี task ที่เป็น MISSING และไม่มีเคสที่ยังเป็น AGENT RUN / MANUAL (หรือ NOT RUN / NOT AUTOMATED ในรีพอร์ตเก่า)
- ไม่มี ERROR
- ทุก task มีรายงาน ภาพ และวิดีโอขึ้น git ผ่าน PR (รีโป private ตั้งแต่ 2026-12-03)
- มีรายงานสรุปรอบ (skill `test-report-summary`)

ตอนนี้ (2026-12-02): 116 task เป็น MISSING ทั้งหมด, 1,109 เคสยังไม่มีผล

---

## ✅ ทำแล้ว (อยู่บน branch `qa/api-cases` ในเครื่อง ยังไม่ push)

| สิ่งที่ทำ | ไฟล์ | ตรวจแล้วด้วย |
|---|---|---|
| ตัวช่วย API (`ApiClient`, หลักฐาน JSON, ล้างข้อมูล) — สเปกรายเคส [API] ถูกลบ 2026-12-03 | `playwright/support/api*.ts`, `playwright/API-TESTS.md` | check, typecheck |
| คำสั่งติดตั้งเครื่องมือ (เว็บ, Android, APK) | `tools/setup.sh` | `web` รันผ่าน; `android` / `apk` ยังไม่เคยรันจริง |
| ส่งผลกลับ: ข้อความเข้า git, ภาพ/วิดีโอเป็น zip (ตั้งแต่ 2026-12-03 ภาพ/วิดีโอขึ้น git ด้วย zip เป็นทางเลือก) | `.gitignore`, `tools/pack-evidence.sh`, `test-reports/README.md` §8 | ลองในสำเนาทิ้ง: zip ได้, เจอ token แล้วไม่ยอม zip |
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
- [x] รีโปเปลี่ยนเป็น private แล้ว (2026-12-03) เพื่อให้ภาพ/วิดีโอขึ้น git ได้ ต้องเชิญบัญชี GitHub ของผู้เทสทุกคน
- [ ] branch protection ของ `main` บนรีโป private ต้องใช้แพ็กเกจ GitHub แบบเสียเงิน (หรือให้ทุกคนตกลงว่า merge ผ่าน PR เท่านั้น)

### 2. ของที่คนต้องเตรียม (AI ทำแทนไม่ได้) — **คุณ / หัวหน้า QA / Dev**
- [ ] ช่องทางแจกไฟล์ `aquax-accounts.local.env` แบบส่วนตัว (เช่น password manager ของทีม) — ห้ามส่งในแชตกลุ่ม
- [ ] บัญชีที่ยังขาด (Q-19): O2, U2, S2–S4, T2–T3, U4, HV-0 / HV-1 / HV-N
- [ ] ชื่อข้อมูลทดสอบ `AQX_DATA_FARM_NAME`, `AQX_DATA_POND_NAME`, `AQX_DATA_POND_NO_CROP`, `AQX_DATA_ASSIGNED_INCIDENT` และ `AQX_BUILD`
- [ ] Build iOS สำหรับ Simulator (`.app` / `.zip`) และ APK (`.apk` ไม่ใช่ `.aab`)
- [ ] เชิญบัญชี GitHub ของผู้เทสแต่ละคนเข้ารีโป (Settings → Collaborators)
- [ ] รหัสผู้เทส (`tester-a`, `tester-b` …) และการแบ่ง task: เคสที่แก้ข้อมูลของ task เดียวกันให้คนเดียวรัน
- [ ] กล่องอีเมลทดสอบ (ปลด TC-3212-ASSIGN-03, TC-3213-SYNC-07)
- [ ] คำยืนยัน Q-18 เป็นลายลักษณ์อักษรจาก Dev / PM
- [ ] ตัดสินใจ 42 เคสที่ต้องใช้ iPhone จริง: มีคนทำ หรือยอมให้จบเป็น BLOCKED ในรอบนี้

### 3. พิสูจน์ว่าขั้นตอนที่ใช้ซ้ำใช้ได้จริง (รันกับ Dev เมื่อคุณสั่ง) — **AI**
ตั้งแต่ 2026-12-03 ไม่มีสคริปต์รายเคสแล้ว AI รันทุกเคสทีละเคส สคริปต์เหลือเฉพาะขั้นตอนที่ใช้ซ้ำ (`README.md` → "Reusable steps")
- [ ] `./tools/agent-login.sh web <code>` ครบทุก role ที่มีบัญชี
- [ ] `./maestro/step.sh prepare` แล้ว `./tools/agent-login.sh app O1` และ `./maestro/step.sh open-pond` บน Simulator
- [ ] `./tools/setup.sh android` + `apk` บนเครื่องที่ตั้งใจใช้ แล้ว `PLATFORM=android ./maestro/step.sh prepare`
- [ ] `cd playwright && npm run data-reset` (สร้างข้อมูล `QA-` สำหรับเคสที่แก้ข้อมูล) เมื่ออนุญาตให้แก้ข้อมูล

### 4. นำร่อง 1 คน ก่อนแจกทุกคน — **ผู้เทส 1 คน + AI ของเขา**
- [ ] clone ใหม่บนเครื่องอื่น ทำตาม `START-HERE.md` กับ 2–3 task (เช่น TT-SMOKE, TT-3188-01) ให้จบครบ: รัน → PR (รายงาน ภาพ วิดีโอ)
- [ ] จดทุกจุดที่ติดหรือ AI ถามซ้ำ แล้วแก้ในรีโป ก่อนแจกให้คนอื่น

### 5. ทำให้ AI รันเร็วขึ้น (ทำต่อเนื่อง ไม่ต้องรอให้ครบก่อนเริ่มรอบ)
- [ ] ขอ testID จาก Dev (`tools/TESTID-REQUEST.md`) ให้ขั้นตอนที่ใช้ซ้ำไม่ขึ้นกับภาษาของปุ่ม
- [ ] ขั้นตอนไหนที่ AI ทำมือซ้ำหลายเคส เสนอให้เป็น step ใหม่ (`maestro/subflows/` หรือ `playwright/support/`) ห้ามเขียนสคริปต์รายเคส

### 6. ระหว่างรอบ
- [ ] ผู้เทสแต่ละคนส่ง PR `qa/results-<label>` (รายงาน ภาพ วิดีโอ) ทุกครั้งที่จบช่วง
- [ ] คนรวมผล: `report-lint --all --catalog --text-only` ดูว่าเหลือเคสไหน แล้ว `test-report-summary`
- [ ] บั๊กใหม่เข้า Bugs List ของทีมเมื่อมีคนสั่งเท่านั้น
