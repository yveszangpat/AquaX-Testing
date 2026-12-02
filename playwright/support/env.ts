import * as fs from 'fs';
import * as path from 'path';

// Test folder: the folder above playwright/ when it holds test-tasks/ (combined layout); otherwise the old
// sibling ../AquaX-Testing-v2.1. AQX_ROOT overrides both.
const here = path.resolve(__dirname, '..', '..');
const sibling = path.resolve(here, '..', 'AquaX-Testing-v2.1');
export const ROOT = process.env.AQX_ROOT
  ?? (fs.existsSync(path.join(here, 'test-tasks')) ? here : sibling);

/** Load aquax-accounts.local.env into process.env (values are never printed). */
export function loadEnv(file = process.env.ENV_FILE ?? path.join(ROOT, 'aquax-accounts.local.env')): void {
  if (!fs.existsSync(file)) {
    throw new Error(`Missing ${file}. Copy .env.example to aquax-accounts.local.env and fill it in.`);
  }
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m || line.trim().startsWith('#')) continue;
    const value = m[2].replace(/^(['"])(.*)\1$/, '$2');
    if (process.env[m[1]] === undefined) process.env[m[1]] = value;
  }
}
