import { Locator, Page } from '@playwright/test';

/**
 * Admin portal login screen.
 * Page Objects hold locators and actions only. Assertions (expect) stay in the spec, so a reader sees what a
 * test checks. Each locator prefers data-testid (tools/TESTID-REQUEST.md), then the id the app already has, then
 * the label text.
 */
export class LoginPage {
  readonly email: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly error: Locator;

  constructor(private readonly page: Page) {
    // #email / #password: Ant Design form field ids on dev-admin-portal (checked 2026-12-02, npm run selectors).
    this.email = page.getByTestId('login-email').or(page.locator('#email')).or(page.getByLabel(/email|e-mail|tài khoản/i)).first();
    this.password = page.getByTestId('login-password').or(page.locator('#password')).or(page.getByLabel(/mật khẩu|password/i)).first();
    this.submit = page.getByTestId('login-submit')
      .or(page.getByRole('button', { name: /đăng nhập|login|log in|sign in/i })).first();
    this.error = page.getByTestId('login-error').or(page.getByRole('alert')).first();
  }

  async goto(): Promise<void> {
    await this.page.goto(process.env.AQX_WEB_LOGIN_URL ?? '/login');
  }

  async login(email: string, password: string): Promise<void> {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submit.click();
  }
}
