// Print what a page of the admin web really contains: roles, labels, testIDs (for the agent running a case by hand).
//
//   node scripts/ui-snapshot.mjs /dashboard --as O1          accessibility tree, data-testid list, form fields
//   node scripts/ui-snapshot.mjs /farms --as Admin --out ../test-reports/_snapshots/farms.yaml
//   HEADED=1 node scripts/ui-snapshot.mjs /login             watch it
//   node scripts/ui-snapshot.mjs /dashboard --as O1 --brief  only the accessibility tree of <main> (fewer tokens)
//        --scope "<css>" another part (default main, else body) · --grep "<regex>" matching lines · --max <lines> (150)
//
// Uses the saved session playwright/.auth/<ROLE>.json (make it with ../tools/agent-login.sh web <code>), so no
// password is typed here. Reads only: opens the page, prints, closes. Settings come from ../aquax-accounts.local.env.
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const envFile = process.env.ENV_FILE ?? path.join(here, '..', '..', 'aquax-accounts.local.env');
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !line.trimStart().startsWith('#') && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const target = args.find((a, i) => !a.startsWith('--') && !['--as', '--out', '--scope', '--grep', '--max'].includes(args[i - 1]));
if (!target) {
  console.error('usage: node scripts/ui-snapshot.mjs <path or URL> [--as <data code>] [--out <file>]');
  process.exit(2);
}
const ROLE_OF = { O1: 'OWNER', U1: 'MANAGER', S1: 'MANAGER', T1: 'TECHNICIAN', Admin: 'ADMIN', ADMIN: 'ADMIN' };
const code = opt('--as');
const role = code ? (ROLE_OF[code] ?? code.toUpperCase()) : undefined;
const state = role ? path.join(here, '..', '.auth', `${role}.json`) : undefined;
if (state && !fs.existsSync(state)) {
  console.error(`No saved session for ${code} (${role}). Run: ./tools/agent-login.sh web ${code}`);
  process.exit(1);
}
const base = process.env.AQX_WEB_URL;
if (!base && !/^https?:/.test(target)) {
  console.error('AQX_WEB_URL is empty in the env file.');
  process.exit(1);
}

const browser = await chromium.launch({ headless: !process.env.HEADED });
const context = await browser.newContext({ baseURL: base, storageState: state, viewport: { width: 1366, height: 768 }, locale: 'vi-VN' });
const page = await context.newPage();
try {
  await page.goto(target, { waitUntil: 'domcontentloaded' });
  await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  if (args.includes('--brief')) {
    const scope = opt('--scope') ?? 'main';
    const root = (await page.locator(scope).count()) ? page.locator(scope).first() : page.locator('body');
    let lines = (await root.ariaSnapshot()).split('\n');
    const grep = opt('--grep');
    if (grep) lines = lines.filter((l) => new RegExp(grep, 'i').test(l));
    const max = Number(opt('--max') ?? 150);
    console.log([`# ${page.url()} · ${await page.title()} · as ${code ?? 'not logged in'} · scope ${scope}`,
      ...lines.slice(0, max), ...(lines.length > max ? [`# … ${lines.length - max} more lines (--grep / --max / --scope)`] : [])].join('\n'));
    process.exitCode = 0;
  } else {
  const tree = await page.locator('body').ariaSnapshot();
  const testIds = await page.$$eval('[data-testid]', (els) => els.map((e) => `${e.getAttribute('data-testid')}  <${e.tagName.toLowerCase()}>`));
  // Stable attributes the app already has (usable without testIDs): element ids, aria-labels, hrefs.
  const ids = await page.$$eval('[id]', (els) => els.map((e) => `#${e.id}  <${e.tagName.toLowerCase()}>`).filter((t) => !/^#(rc_|:r)/.test(t)).slice(0, 80));
  const fields = await page.$$eval('input, select, textarea', (els) => els.map((e) => {
    const label = e.labels?.[0]?.innerText?.trim() || e.getAttribute('aria-label') || e.getAttribute('placeholder') || '';
    return `${e.tagName.toLowerCase()}[type=${e.getAttribute('type') ?? ''}] id=${e.id || ''} name=${e.getAttribute('name') ?? ''} label="${label}"`;
  }));
  const out = [
    `# url: ${page.url()}`,
    `# title: ${await page.title()}`,
    `# as: ${code ?? 'not logged in'}`,
    '', '# data-testid on this page' + (testIds.length ? '' : ': none (use roles / labels, tools/TESTID-REQUEST.md)'),
    ...testIds.map((t) => `#   ${t}`),
    '', '# form fields', ...fields.map((f) => `#   ${f}`),
    '', '# element ids (first 80; generated ids like rc_… left out)', ...ids.map((t) => `#   ${t}`),
    '', '# accessibility tree (getByRole / getByLabel / getByText come from this)', tree, '',
  ].join('\n');
  const file = opt('--out');
  if (file) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, out);
    console.log(`snapshot of ${page.url()} -> ${file}`);
  } else {
    console.log(out);
  }
  }
} finally {
  await browser.close();
}
