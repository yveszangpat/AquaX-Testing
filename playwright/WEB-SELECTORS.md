# Admin web — stable hooks without testIDs

Checked on `dev-admin-portal` on 2026-12-02 (logged in as Admin, O1, U1, T1; read-only). The web has **no
`data-testid`**, but it already has hooks that do not change with the UI language. Helpers:
[`support/locators.ts`](support/locators.ts). Health check after every new build: `npm run selectors`.

| Hook | What the app has | Helper | Example |
|---|---|---|---|
| Page route | every page has its own URL | `openPage`, `expectOnPage`, `navLink` | `openPage(page, 'alerts')` |
| Page title | one heading per page | `PAGES[name].title` | "Quản lý cảnh báo" |
| Form field id | Ant Design sets `id` = field name | `field(page, name)` | `field(page, 'email')`, `field(page, 'farmId')`, `field(page, 'ticket-create-title')` |
| Select field | Ant Design Select on a field id | `chooseOption(page, name, text)` | `chooseOption(page, 'role', 'Chủ hộ')` |
| Table row | `data-row-key` = record ID | `row(page, idOrText)`, `rows(page)` | `row(page, 'Ao Thanh Chiêm 01')` |
| Table cell | column header text | `cell(row, header)` | `await cell(r, 'TRẠNG THÁI')` |
| Card | `role="button"` block with a title heading | `card(page, title)` | `card(page, 'Ao Thanh Chiêm 01')` |
| Button | accessible name (some name the record) | `page.getByRole('button', { name })` | "Tạo nông trại mới", "Chỉnh sửa <user>" |

Pages (Admin): `/users` (home), `/users/create`, `/farms`, `/farms/create`, `/ponds`, `/iot-devices`, `/reports`,
`/tickets`, `/knowledge`, `/activity-logs`, `/alerts`, `/notifications`, `/settings`.
O1 (OWNER) lands on `/dashboard`; U1 (MANAGER) and T1 (TECHNICIAN) land on `/unauthorized` (no web access).

Form field ids seen: users `fullName email phone role` · farms `name province ward address areaSize description` ·
ponds `name farmId size depth description` · tickets `ticket-create-farm -pond -category -device -title -description`.

Not stable, never use: React ids like `_r_d_`, Ant Design / Tailwind class names in specs, positions, `nth()` on
lists that change. Language: the UI is Vietnamese by default and nothing is stored in localStorage
(`<html lang="en">` is the page default, not the UI language).

**No hook for a step?** Then the case is not scripted: `python3 -I tools/route-to-agent.py <case> --reason "…"`
and the AI agent runs it (skill test-report-run). See `.claude/skills/selector-calibrate`.
