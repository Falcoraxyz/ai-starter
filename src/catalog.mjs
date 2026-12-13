import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isSafeArg, isSafeBin } from './system.mjs';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

// Daftar putih program yang boleh dijalankan dari katalog.
// Menambah entri di sini = perubahan kode yang harus direview dengan teliti.
export const ALLOWED_BINS = new Set(['claude', 'codex', 'gemini', 'agy', 'npx']);

export const SCOPES = ['project', 'global'];

const isHttps = (u) => typeof u === 'string' && /^https:\/\/[^\s]+$/.test(u);
const isText = (o) => o && typeof o.id === 'string' && typeof o.en === 'string' && o.id && o.en;

/** Mengembalikan daftar pesan galat (kosong = katalog valid). */
export function validateCatalog(cat) {
  const errs = [];
  const err = (m) => errs.push(m);
  if (!cat || cat.schema !== 1) err('schema harus bernilai 1');

  const agentIds = new Set();
  for (const a of cat?.agents ?? []) {
    if (!/^[a-z0-9-]+$/.test(a.id ?? '')) err(`agent: id tidak valid (${a.id})`);
    if (agentIds.has(a.id)) err(`agent: id ganda (${a.id})`);
    agentIds.add(a.id);
    if (!a.name) err(`agent ${a.id}: name kosong`);
    if (!Array.isArray(a.bins) || !a.bins.length || !a.bins.every(isSafeBin)) err(`agent ${a.id}: bins tidak valid`);
    if (!['arg', 'flag', 'manual'].includes(a.launch?.mode)) err(`agent ${a.id}: launch.mode tidak valid`);
    if (a.launch?.mode === 'flag' && !isSafeArg(a.launch.flag)) err(`agent ${a.id}: launch.flag tidak aman`);
    if (!isHttps(a.install)) err(`agent ${a.id}: install harus URL https`);
  }

  const packIds = new Set();
  let defaults = 0;
  for (const p of cat?.packs ?? []) {
    if (!/^[a-z0-9-]+$/.test(p.id ?? '')) err(`pack: id tidak valid (${p.id})`);
    if (packIds.has(p.id)) err(`pack: id ganda (${p.id})`);
    packIds.add(p.id);
    if (p.default) defaults += 1;
    if (!isText(p.name)) err(`pack ${p.id}: name harus berisi id dan en`);
    if (!isText(p.summary)) err(`pack ${p.id}: summary harus berisi id dan en`);
    if (!isHttps(p.homepage)) err(`pack ${p.id}: homepage harus URL https`);
    if (!p.license) err(`pack ${p.id}: license kosong`);
    if (!Array.isArray(p.steps) || !p.steps.length) err(`pack ${p.id}: steps kosong`);

    (p.steps ?? []).forEach((s, i) => {
      const where = `pack ${p.id} langkah ${i + 1}`;
      const targets = s.agents ?? (s.agent ? [s.agent] : []);
      if (!targets.length) err(`${where}: agent atau agents wajib`);
      for (const id of targets) if (id !== '*' && !agentIds.has(id)) err(`${where}: agent tidak dikenal (${id})`);
      const hasRun = Array.isArray(s.run);
      const hasManual = isText(s.manual);
      const hasScopes = s.scopes !== undefined;
      if ([hasRun, hasManual, hasScopes].filter(Boolean).length !== 1) err(`${where}: isi tepat salah satu antara run, manual, atau scopes`);
      const checkArgv = (argv, label) => {
        if (!Array.isArray(argv) || !argv.length) return err(`${where}: ${label} harus daftar perintah yang tidak kosong`);
        if (!argv.every(isSafeArg)) return err(`${where}: ${label} mengandung karakter tidak aman`);
        if (!ALLOWED_BINS.has(argv[0])) err(`${where}: ${label} memakai program '${argv[0]}' yang tidak ada di daftar putih`);
      };
      if (hasRun) checkArgv(s.run, 'run');
      if (hasScopes) {
        if (!s.scopes || typeof s.scopes !== 'object' || Array.isArray(s.scopes)) err(`${where}: scopes harus objek`);
        else {
          const keys = Object.keys(s.scopes);
          if (!keys.length) err(`${where}: scopes kosong`);
          for (const k of keys) {
            if (!SCOPES.includes(k)) err(`${where}: scope '${k}' tidak dikenal (pakai project atau global)`);
            else checkArgv(s.scopes[k], `scopes.${k}`);
          }
        }
      }
      if (s.note !== undefined && !isText(s.note)) err(`${where}: note harus berisi id dan en`);
      if (!isHttps(s.source)) err(`${where}: source wajib URL https`);
    });
  }
  if (defaults < 1) err('minimal satu pack harus bertanda default');
  return errs;
}

export function loadCatalog(path = join(ROOT, 'catalog', 'catalog.json')) {
  const cat = JSON.parse(readFileSync(path, 'utf8'));
  const errs = validateCatalog(cat);
  if (errs.length) throw new Error(`catalog.json tidak valid:\n - ${errs.join('\n - ')}`);
  return cat;
}
