# คู่มือเขียนสคริปต์ Automation Test ด้วย Playwright

ใช้ TypeScript และ `@playwright/test` (test runner ของ Playwright เอง)

---

## 1. ติดตั้ง

```bash
npm init playwright@latest
```

ตัวติดตั้งจะถามภาษา (เลือก TypeScript), โฟลเดอร์เทส, และให้สร้าง GitHub Actions workflow หรือไม่ จากนั้นจะโหลด browser (Chromium, Firefox, WebKit) ให้

ถ้าต้องการอ่านค่าจากไฟล์ `.env` ติดตั้งเพิ่ม:

```bash
npm i -D dotenv
```

---

## 2. โครงสร้างโปรเจกต์

```
project/
├── tests/
│   ├── auth.setup.ts          # login ครั้งเดียว เก็บ session
│   ├── login/
│   │   └── login.spec.ts
│   └── checkout/
│       └── checkout.spec.ts
├── pages/                     # Page Object
│   ├── LoginPage.ts
│   └── CartPage.ts
├── fixtures/
│   └── index.ts               # ฉีด page object เข้าเทส
├── data/
│   └── users.ts               # test data
├── playwright/.auth/          # ไฟล์ session (ใส่ .gitignore)
├── .env                       # ค่าลับ (ใส่ .gitignore)
└── playwright.config.ts
```

หลักคือ ไฟล์ `.spec.ts` เขียนแค่ขั้นตอนกับผลที่คาด ส่วน selector และวิธีกดปุ่มอยู่ใน `pages/`

---

## 3. ตั้งค่า `playwright.config.ts`

```ts
import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [['html', { open: 'never' }], ['list']],

  use: {
    baseURL: process.env.BASE_URL ?? 'http://localhost:3000',
    trace: 'on-first-retry',          // เก็บ trace เมื่อเทสพังแล้ว retry
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    // รัน login ก่อน แล้วเก็บ session
    { name: 'setup', testMatch: /.*\.setup\.ts/ },

    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'mobile-safari',
      use: {
        ...devices['iPhone 14'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
  ],
});
```

ตัวอย่าง `.env`:

```
BASE_URL=https://uat.example.com
TEST_USER=qa@example.com
TEST_PASSWORD=xxxxxx
```

---

## 4. เทสแรก

```ts
// tests/login/login.spec.ts
import { test, expect } from '@playwright/test';

test('login สำเร็จแล้วเห็นหน้า dashboard', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('อีเมล').fill('qa@example.com');
  await page.getByLabel('รหัสผ่าน').fill('secret');
  await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();

  await expect(page).toHaveURL(/dashboard/);
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});
```

ทุกคำสั่งที่ยุ่งกับหน้าเว็บต้องมี `await`

---

## 5. การหา element (Locator)

เรียงจากที่ควรใช้ก่อน:

| Locator | ใช้เมื่อ |
|---|---|
| `getByRole('button', { name: 'บันทึก' })` | ปุ่ม ลิงก์ checkbox heading ใช้อันนี้เป็นหลัก |
| `getByLabel('อีเมล')` | ช่อง input ที่มี label |
| `getByPlaceholder('ค้นหา')` | input ที่ไม่มี label |
| `getByText('สั่งซื้อสำเร็จ')` | ข้อความทั่วไป |
| `getByTestId('cart-total')` | ไม่มีทางอื่นที่เสถียร ใช้ `data-testid` |
| `locator('.btn-primary')` | ทางสุดท้าย พังง่ายเมื่อ CSS เปลี่ยน |

กรองให้แคบลง:

```ts
const row = page.getByRole('row').filter({ hasText: 'iPhone 15' });
await row.getByRole('button', { name: 'ลบ' }).click();
```

ถ้าเว็บใช้ attribute อื่นแทน `data-testid` ตั้งใน config:

```ts
use: { testIdAttribute: 'data-qa' }
```

---

## 6. Assertion

ใช้ `expect` แบบ web-first ซึ่งรอให้เงื่อนไขเป็นจริงเอง (ค่าเริ่มต้น 5 วินาที) ไม่ต้องใส่ `waitForTimeout`

```ts
await expect(page.getByText('บันทึกแล้ว')).toBeVisible();
await expect(page.getByRole('button', { name: 'ส่ง' })).toBeDisabled();
await expect(page.getByTestId('cart-count')).toHaveText('3');
await expect(page.getByRole('listitem')).toHaveCount(5);
await expect(page.getByLabel('อีเมล')).toHaveValue('qa@example.com');
await expect(page).toHaveTitle(/My Shop/);
```

อย่าเขียนแบบนี้ เพราะไม่รอ:

```ts
// ❌
expect(await page.getByText('บันทึกแล้ว').isVisible()).toBe(true);
```

---

## 7. Page Object Model

```ts
// pages/LoginPage.ts
import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly email: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly error: Locator;

  constructor(private page: Page) {
    this.email = page.getByLabel('อีเมล');
    this.password = page.getByLabel('รหัสผ่าน');
    this.submit = page.getByRole('button', { name: 'เข้าสู่ระบบ' });
    this.error = page.getByRole('alert');
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submit.click();
  }
}
```

ให้ Page Object มีแค่ locator กับ action ส่วน `expect` เก็บไว้ในไฟล์เทส อ่านแล้วจะรู้ทันทีว่าเทสเช็กอะไร

---

## 8. Fixture: ฉีด Page Object เข้าเทส

```ts
// fixtures/index.ts
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CartPage } from '../pages/CartPage';

type Pages = {
  loginPage: LoginPage;
  cartPage: CartPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
});

export { expect } from '@playwright/test';
```

ใช้ในเทส:

```ts
// tests/login/login.spec.ts
import { test, expect } from '../../fixtures';

test.use({ storageState: { cookies: [], origins: [] } }); // ไฟล์นี้ไม่ใช้ session ที่ login ไว้

test('แสดง error เมื่อรหัสผ่านผิด', { tag: '@smoke' }, async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login('qa@example.com', 'wrong');
  await expect(loginPage.error).toContainText('รหัสผ่านไม่ถูกต้อง');
});
```

---

## 9. Login ครั้งเดียวด้วย `storageState`

```ts
// tests/auth.setup.ts
import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('login', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('อีเมล').fill(process.env.TEST_USER!);
  await page.getByLabel('รหัสผ่าน').fill(process.env.TEST_PASSWORD!);
  await page.getByRole('button', { name: 'เข้าสู่ระบบ' }).click();
  await expect(page).toHaveURL(/dashboard/);

  await page.context().storageState({ path: authFile });
});
```

project `setup` รันก่อน (ตาม `dependencies` ใน config) แล้วเทสที่เหลือเปิดมาก็ login อยู่แล้ว

---

## 10. Hooks และการจัดกลุ่ม

```ts
import { test, expect } from '../../fixtures';

test.describe('ตะกร้าสินค้า', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/products');
  });

  test('เพิ่มสินค้าแล้วจำนวนในตะกร้าเพิ่ม', async ({ page, cartPage }) => {
    // Arrange: อยู่หน้า products แล้วจาก beforeEach
    // Act
    await page.getByRole('button', { name: 'เพิ่มลงตะกร้า' }).first().click();
    // Assert
    await expect(cartPage.count).toHaveText('1');
  });
});
```

ตัวช่วยอื่น:
- `test.only(...)` รันเฉพาะเทสนี้ (ห้าม commit)
- `test.skip(condition, 'เหตุผล')` ข้ามเทสตามเงื่อนไข
- `test.fixme(...)` ทำเครื่องหมายว่ายังพังอยู่

---

## 11. Test Data

```ts
// data/users.ts
export const users = {
  buyer: { email: 'buyer@test.com', password: process.env.BUYER_PASSWORD! },
  admin: { email: 'admin@test.com', password: process.env.ADMIN_PASSWORD! },
};
```

ข้อมูลที่เทสสร้างใหม่ (order, user) ให้ใส่ค่าไม่ซ้ำ เช่น `` `qa+${Date.now()}@test.com` `` เพื่อให้เทสรันขนานกันได้

เตรียมข้อมูลผ่าน API แทนการคลิกผ่าน UI จะเร็วกว่ามาก:

```ts
test('ยกเลิก order ได้', async ({ page, request }) => {
  const res = await request.post('/api/orders', { data: { sku: 'A001', qty: 1 } });
  const { id } = await res.json();

  await page.goto(`/orders/${id}`);
  await page.getByRole('button', { name: 'ยกเลิก' }).click();
  await expect(page.getByText('ยกเลิกแล้ว')).toBeVisible();
});
```

---

## 12. คำสั่งรัน

```bash
npx playwright test                        # รันทั้งหมด
npx playwright test tests/login            # รันเฉพาะโฟลเดอร์
npx playwright test login.spec.ts:12       # รันเทสที่บรรทัด 12
npx playwright test --project=chromium     # เลือก browser
npx playwright test --grep @smoke          # รันตาม tag
npx playwright test --headed               # เปิด browser ให้เห็น
npx playwright test --ui                   # UI mode: เลือกรัน ดูทีละ step
npx playwright test --debug                # หยุดทีละบรรทัดด้วย Inspector
npx playwright show-report                 # เปิดรายงาน HTML
```

---

## 13. เครื่องมือช่วยเขียนและดีบัก

**Codegen** อัดการคลิกแล้วได้โค้ดออกมา เหมาะกับการหา locator แต่ควรย้ายผลไปใส่ Page Object ไม่ใช้โค้ดที่อัดได้ตรงๆ

```bash
npx playwright codegen https://uat.example.com
```

**Trace Viewer** เปิดดูเทสที่พัง เห็น DOM, network, console ในทุก step

```bash
npx playwright show-trace test-results/<ชื่อเทส>/trace.zip
```

ใน VS Code ติดตั้ง extension "Playwright Test for VSCode" จะกดรันเทสและหยิบ locator จากหน้าจอได้

---

## 14. รันใน CI (GitHub Actions)

```yaml
# .github/workflows/playwright.yml
name: Playwright Tests
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npx playwright test
        env:
          BASE_URL: ${{ vars.BASE_URL }}
          TEST_USER: ${{ secrets.TEST_USER }}
          TEST_PASSWORD: ${{ secrets.TEST_PASSWORD }}
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 14
```

---

## 15. เช็กลิสต์ก่อน commit

- [ ] ใช้ `getByRole` / `getByLabel` / `getByTestId` ไม่ใช้ CSS หรือ XPath ยาวๆ
- [ ] ไม่มี `page.waitForTimeout()` ใช้ `expect` รอแทน
- [ ] ทุกเทสรันเดี่ยวได้ ไม่พึ่งลำดับหรือข้อมูลจากเทสอื่น
- [ ] ชื่อเทสบอกผลที่คาด เช่น "แสดง error เมื่อรหัสผ่านผิด"
- [ ] ไม่มีรหัสผ่านหรือ URL hardcode ในโค้ด
- [ ] ไม่มี `test.only` ค้าง
- [ ] `.env` และ `playwright/.auth/` อยู่ใน `.gitignore`
- [ ] ใส่ tag (`@smoke`, `@regression`) ให้เทสที่ต้องรันแยกชุด
