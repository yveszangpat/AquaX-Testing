import { defineConfig, devices } from '@playwright/test';
import { loadEnv, ROOT } from './support/env';

// Settings and accounts come from ../aquax-accounts.local.env (never hard-coded in a test).
loadEnv();

// Tags: @draft (not automated yet) and @writes-data (changes data) are skipped unless
// INCLUDE_DRAFT=1 / ALLOW_WRITE=1, like the Maestro runner. Other tags to pick a set: @P0 @P1 @P2 @read-only.
// @agent-run: no stable selector, the AI agent runs the case by hand (tools/route-to-agent.py); never a script.
const skip: string[] = ['@agent-run'];
if (!process.env.INCLUDE_DRAFT) skip.push('@draft');
if (!process.env.ALLOW_WRITE) skip.push('@writes-data');
// @data-reset: tests/data-reset.spec.ts creates the test data on Dev through the Admin web; only with DATA_RESET=1.
if (!process.env.DATA_RESET) skip.push('@data-reset');

// Test plan §6.10: Chrome at 1366×768 by default; BROWSERS=all adds Safari (WebKit) and Edge.
const desktop = { viewport: { width: 1366, height: 768 } };
const extraBrowsers = process.env.BROWSERS === 'all'
  ? [
      { name: 'webkit', use: { ...devices['Desktop Safari'], ...desktop }, dependencies: ['setup'] },
      { name: 'msedge', use: { ...devices['Desktop Edge'], channel: 'msedge', ...desktop }, dependencies: ['setup'] },
    ]
  : [];

export default defineConfig({
  testDir: './tests',
  grepInvert: skip.length ? new RegExp(skip.join('|')) : undefined,
  // One worker, in order: tests share one set of test accounts and data, and evidence is numbered in run order.
  fullyParallel: false,
  // One at a time by default: data-changing tests must never overlap. WORKERS=3 runs read-only tests in parallel
  // (ignored when ALLOW_WRITE is set).
  workers: process.env.ALLOW_WRITE ? 1 : Number(process.env.WORKERS ?? 1),
  // A left-over test.only fails the CI run instead of silently skipping everything else.
  forbidOnly: !!process.env.CI,
  // One retry on CI only, to tell a flaky test from a real failure (reported as "flaky"). Locally 0, so a
  // failure is seen at once. A retry re-runs data-changing steps, so those tests must use uniqueName().
  retries: process.env.CI ? 1 : 0,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [
    ['list'],
    ['html', { outputFolder: `${ROOT}/test-reports/_playwright-html`, open: 'never' }],
    // Read by tools/results-to-csv.py to fill the test-case sheet.
    ['json', { outputFile: `${ROOT}/test-reports/_results/playwright.json` }],
    // Must stay after json: writes test-report.md with PASS / FAIL / BLOCKED per case from that file.
    ['./support/verdict-reporter.ts'],
  ],
  outputDir: `${ROOT}/test-reports/_playwright-output`,
  use: {
    baseURL: process.env.AQX_WEB_URL,
    headless: !process.env.HEADED,
    video: 'on', // every task needs a video as evidence (test-reports/README.md §3)
    screenshot: 'only-on-failure',
    // A trace keeps every action and network header: typed passwords and live tokens. Off by default; TRACE=1 for
    // local debugging only, then delete it (report-lint flags any trace that holds a secret). Never attach one.
    trace: process.env.TRACE ? 'retain-on-failure' : 'off',
    locale: 'vi-VN',
    timezoneId: 'Asia/Ho_Chi_Minh',
  },
  projects: [
    // Logs in once per role and saves the session (tests/auth.setup.ts); the browser projects reuse it.
    { name: 'setup', testMatch: /auth\.setup\.ts/, use: { trace: 'off', video: 'off' } }, // types passwords: never recorded
    { name: 'chromium', use: { ...devices['Desktop Chrome'], ...desktop }, dependencies: ['setup'] },
    ...extraBrowsers,
  ],
});
