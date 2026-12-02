import * as fs from 'fs';
import * as path from 'path';
import { test as setup, expect } from '../fixtures';
import { authFile } from '../support/aquax';

/**
 * Runs once before the browser projects (playwright.config.ts "setup"): logs in once per role that has an
 * account in the env file and saves the session to playwright/.auth/<ROLE>.json. webLogin() then starts each
 * test already logged in instead of typing the password 196 times.
 *
 * A role that cannot log in to the web portal (app-only roles) is reported and skipped; it does not stop the
 * run, and webLogin() falls back to the login screen for it.
 */
const roles = Object.keys(process.env)
  .map((k) => k.match(/^AQX_([A-Z0-9]+)_EMAIL$/)?.[1])
  .filter((r): r is string => !!r && !!process.env[`AQX_${r}_PASSWORD`]);

setup.use({ video: 'off', screenshot: 'off', trace: 'off' }); // never record the password being typed

for (const role of roles) {
  setup(`save login session: ${role}`, async ({ page, loginPage }) => {
    const file = authFile(role);
    fs.rmSync(file, { force: true });
    await loginPage.goto();
    await loginPage.login(process.env[`AQX_${role}_EMAIL`]!, process.env[`AQX_${role}_PASSWORD`]!);
    const ok = await expect(page).not.toHaveURL(/\/login/i, { timeout: 15_000 }).then(() => true, () => false);
    if (!ok) {
      setup.info().annotations.push({ type: 'skipped', description: `${role} cannot log in to the web portal` });
      setup.skip(true, `${role} cannot log in to the web portal; tests will log in through the login screen`);
    }
    fs.mkdirSync(path.dirname(file), { recursive: true });
    await page.context().storageState({ path: file });
  });
}
