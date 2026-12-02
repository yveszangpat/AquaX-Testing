// Checklist before commit (playwright-automation-guide §15), run automatically on every spec:
//   npm run check
// ERROR = must fix; WARN = look at it. Drafts (@draft) are only checked for the rules that apply to them.
// Plain Node, no packages needed.
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2] ?? path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'tests');
const files = fs.readdirSync(dir).filter((f) => /\.(spec|setup)\.ts$/.test(f));

const rules = [
  // [level, regex, message] — applied to code lines (comments removed)
  ['ERROR', /\btest\.only\(|\bdescribe\.only\(/, 'test.only left in the file (runs nothing else)'],
  ['ERROR', /waitForTimeout\(/, 'waitForTimeout: wait with expect(...) instead of a fixed sleep'],
  ['ERROR', /expect\(\s*await\s+.*\.(isVisible|isEnabled|isChecked|textContent|innerText)\(\)/,
    'expect(await x.isVisible()) does not wait: use await expect(x).toBeVisible() / toHaveText()'],
  ['ERROR', /['"`]https?:\/\/(?!\.\.\.)/, 'hard-coded URL: use baseURL (relative path) or api("/api/...")'],
  ['ERROR', /(password|passwd|pwd)\s*[:=]\s*['"`][^'"`]{3,}/i, 'hard-coded password: use account(code) / the env file'],
  ['WARN', /\blocator\(\s*['"`](\.|#|\/\/|xpath=|css=)/, 'CSS / XPath locator: prefer getByRole / getByLabel / getByTestId'],
  ['WARN', /\.nth\(\d+\)|\.first\(\)\.click\(/, 'position-based locator: breaks when the order changes'],
];

// Remove a // comment but keep the // inside URLs (https://...).
const stripComment = (l) => l.replace(/(^|[^:])\/\/.*$/, '$1');

let errors = 0;
let warns = 0;
const report = (level, file, line, msg) => {
  console.log(`${level.padEnd(5)} ${file}:${line}  ${msg}`);
  if (level === 'ERROR') errors++; else warns++;
};

for (const f of files) {
  const text = fs.readFileSync(path.join(dir, f), 'utf8');
  const lines = text.split('\n');
  lines.forEach((raw, i) => {
    const code = stripComment(raw);
    if (!code.trim()) return;
    for (const [level, re, msg] of rules) if (re.test(code)) report(level, f, i + 1, msg);
  });

  // Per test: a finished test (no @draft) needs a tag and at least one expect().
  const starts = [...text.matchAll(/^test\(/gm)].map((m) => m.index);
  starts.forEach((start, k) => {
    const block = text.slice(start, starts[k + 1] ?? text.length);
    const line = text.slice(0, start).split('\n').length;
    if (!/tag:\s*\[/.test(block.split('\n')[0])) report('WARN', f, line, 'test has no tag (@P0 / @smoke / @regression...)');
    if (/'@draft'/.test(block)) return;
    if (/notAutomated\(/.test(block)) report('ERROR', f, line, 'not a draft but still calls notAutomated()');
    const body = block.split('\n').map((l) => stripComment(l)).join('\n');
    if (!/\bexpect\w*\(/.test(body)) report('ERROR', f, line, 'finished test has no expect() / expect* helper: it checks nothing');
  });
}

console.log(`\n${files.length} files · ${errors} error(s) · ${warns} warning(s)`);
process.exit(errors ? 1 : 0);
