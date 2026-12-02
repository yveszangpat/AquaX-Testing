import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

/**
 * Specs import { test, expect } from '../fixtures' instead of '@playwright/test', so every Page Object is
 * available as a test argument: async ({ page, loginPage }) => { ... }.
 * Add a Page Object here when you write the first test for a new screen (pages/<Screen>Page.ts).
 */
type Pages = {
  loginPage: LoginPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});

export { expect } from '@playwright/test';
