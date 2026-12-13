#!/usr/bin/env node
// Mengganti penanda pemilik repo dengan username GitHub-mu di semua file teks.
// Replaces the repo owner placeholder with your GitHub username in every text file.
// Pemakaian / Usage: node scripts/set-owner.mjs <Falcoraxyz> ["D:\IINA\ai-starter"]
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const MARK = `${'OWNER'}/ai-starter`; // dipecah agar skrip ini tidak ikut terganti
const TEXT = new Set(['.md', '.json', '.mjs', '.sh', '.ps1', '.yml', '.yaml', '.txt', '.svg']);
const SKIP = new Set(['.git', 'node_modules']);

const [user, dirArg] = process.argv.slice(2);
if (!user || !/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(user)) {
  console.error('Pemakaian / Usage: node scripts/set-owner.mjs <Falcoraxyz> ["D:\IINA\ai-starter"]');
  process.exit(1);
}
const root = resolve(dirArg ?? join(dirname(fileURLToPath(import.meta.url)), '..'));
const self = fileURLToPath(import.meta.url);

let changed = 0;
(function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      if (!SKIP.has(e.name)) walk(p);
    } else if (TEXT.has(extname(e.name)) && p !== self) {
      const s = readFileSync(p, 'utf8');
      if (s.includes(MARK)) {
        writeFileSync(p, s.split(MARK).join(`${user}/ai-starter`));
        changed += 1;
      }
    }
  }
})(root);
console.log(`Selesai / Done: ${changed} file diperbarui / updated for ${user}/ai-starter`);
