import { defineConfig } from '@playwright/test';
import { loadEnv, ROOT } from '../support/env';

// Selector health check: do the hooks the tests rely on (routes, page titles, form field ids, data-row-key,
// column headers, cards) still exist on this build? Read-only: opens pages and forms, never saves.
// Run: npm run selectors   (logs in once per role through ../tests/auth.setup.ts)
loadEnv();
export default defineConfig({
  testDir: '.',
  reporter: 'list',
  workers: 1,
  timeout: 60_000,
  outputDir: `${ROOT}/test-reports/_selector-check`,
  use: { baseURL: process.env.AQX_WEB_URL, viewport: { width: 1366, height: 768 }, video: 'off', trace: 'retain-on-failure' },
  projects: [
    { name: 'setup', testDir: '../tests', testMatch: /auth\.setup\.ts/ },
    { name: 'hooks', testMatch: /\.check\.ts/, dependencies: ['setup'], use: { storageState: '.auth/ADMIN.json' } },
  ],
});
