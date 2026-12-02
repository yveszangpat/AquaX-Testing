import { spawnSync } from 'child_process';
import * as path from 'path';
import type { FullResult, Reporter } from '@playwright/test/reporter';
import { ROOT } from './env';

/**
 * After every Playwright run, writes test-reports/<Task-ID>/test-report.md with a PASS / FAIL / BLOCKED verdict
 * per case (tools/write-reports.py). Listed after the json reporter in playwright.config.ts, so it runs once
 * test-reports/_results/playwright.json is written. Does nothing for --list.
 */
export default class VerdictReporter implements Reporter {
  printsToStdio(): boolean {
    return false;
  }

  async onEnd(_result: FullResult): Promise<void> {
    if (process.argv.includes('--list')) return;
    const script = path.join(__dirname, '..', '..', 'tools', 'write-reports.py');
    const run = spawnSync('python3', ['-I', script, 'playwright'], {
      stdio: 'inherit',
      env: { ...process.env, AQX_ROOT: ROOT },
    });
    if (run.error) console.error(`[aquax] could not write test reports: ${run.error.message}`);
  }
}
