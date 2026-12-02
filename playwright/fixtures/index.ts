import * as fs from 'fs';
import * as path from 'path';
import { test as base } from '@playwright/test';
import { evidenceOfTest } from '../support/aquax';
import { LoginPage } from '../pages/LoginPage';

/**
 * Specs import { test, expect } from '../fixtures' instead of '@playwright/test', so every Page Object is
 * available as a test argument: async ({ page, loginPage }) => { ... }.
 * Add a Page Object here when you write the first test for a new screen (pages/<Screen>Page.ts).
 */
type Pages = {
  loginPage: LoginPage;
  /** runs for every test: attaches the evidence files of shot() / saveExchange() to the HTML report */
  evidence: void;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  evidence: [async ({}, use, testInfo) => {
    await use();
    for (const file of evidenceOfTest.get(testInfo.testId) ?? []) {
      if (fs.existsSync(file)) await testInfo.attach(path.basename(file), { path: file });
    }
    evidenceOfTest.delete(testInfo.testId);
  }, { auto: true }],
});

export { expect } from '@playwright/test';
