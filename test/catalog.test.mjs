import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import test, { after } from 'node:test';
import { ALLOWED_BINS, ROOT, loadCatalog, validateCatalog } from '../src/catalog.mjs';
import { copyFoundation } from '../src/foundation.mjs';
import { buildPlan } from '../src/cli.mjs';

const clone = (o) => JSON.parse(JSON.stringify(o));

// Folder sementara dibersihkan setelah semua tes, supaya `npm test` berulang tidak menumpuk.
const created = [];
const tmp = (prefix) => {
  const dir = realpathSync(mkdtempSync(join(tmpdir(), prefix)));
  created.push(dir);
  return dir;
};
after(() => {
  for (const dir of created) rmSync(dir, { recursive: true, force: true });
});

test('katalog bawaan valid', () => {
  assert.doesNotThrow(() => loadCatalog());
});

test('setiap perintah di katalog memakai program yang diizinkan dan punya sumber https', () => {
  const cat = loadCatalog();
  for (const p of cat.packs) {
    for (const s of p.steps) {
      assert.match(s.source, /^https:\/\//);
      if (s.run) assert.ok(ALLOWED_BINS.has(s.run[0]), `${p.id}: ${s.run[0]}`);
      for (const [k, argv] of Object.entries(s.scopes ?? {})) assert.ok(ALLOWED_BINS.has(argv[0]), `${p.id}/${k}: ${argv[0]}`);
    }
  }
});

test('validasi menolak program di luar daftar putih', () => {
  const cat = clone(loadCatalog());
  cat.packs[0].steps[0].run = ['rm', '-rf', 'x'];
  assert.ok(validateCatalog(cat).some((e) => e.includes('daftar putih')));
});

test('validasi menolak argumen berbahaya', () => {
  const cat = clone(loadCatalog());
  cat.packs[0].steps[0].run = ['claude', 'plugin; echo', 'x'];
  assert.ok(validateCatalog(cat).some((e) => e.includes('tidak aman')));
  cat.packs[0].steps[0].run = ['claude', '$(whoami)'];
  assert.ok(validateCatalog(cat).some((e) => e.includes('tidak aman')));
});

test('validasi menolak langkah tanpa sumber, dengan run dan manual sekaligus, atau agent asing', () => {
  const cat = clone(loadCatalog());
  delete cat.packs[0].steps[0].source;
  assert.ok(validateCatalog(cat).some((e) => e.includes('source')));
  const c2 = clone(loadCatalog());
  c2.packs[0].steps[0].manual = { id: 'a', en: 'b' };
  assert.ok(validateCatalog(c2).some((e) => e.includes('salah satu')));
  const c3 = clone(loadCatalog());
  c3.packs[0].steps[0].agent = 'tidak-ada';
  assert.ok(validateCatalog(c3).some((e) => e.includes('tidak dikenal')));
});

test('validasi scopes: setiap varian dicek seperti run', () => {
  const base = () => {
    const cat = clone(loadCatalog());
    const pack = cat.packs.find((p) => p.id === 'design');
    return { cat, pack, step: pack.steps[0] };
  };
  const { step } = base();
  assert.ok(Array.isArray(step.scopes.project) && Array.isArray(step.scopes.global));

  const withRun = base();
  withRun.step.run = ['npx', '-y', 'x'];
  assert.ok(validateCatalog(withRun.cat).some((e) => e.includes('salah satu')));

  const badScope = base();
  badScope.step.scopes.everywhere = ['npx', '-y', 'x'];
  assert.ok(validateCatalog(badScope.cat).some((e) => e.includes('tidak dikenal')));

  const badBin = base();
  badBin.step.scopes.global = ['curl', '-s', 'x'];
  assert.ok(validateCatalog(badBin.cat).some((e) => e.includes('daftar putih')));

  const badArg = base();
  badArg.step.scopes.project = ['npx', 'x; rm'];
  assert.ok(validateCatalog(badArg.cat).some((e) => e.includes('tidak aman')));

  const empty = base();
  empty.step.scopes.project = [];
  assert.ok(validateCatalog(empty.cat).some((e) => e.includes('tidak kosong')));
});

test('rencana: langkah hanya untuk AI yang dipilih, tanpa duplikat', () => {
  const cat = loadCatalog();
  const core = cat.packs.find((p) => p.id === 'core');
  const { plan, unsupported } = buildPlan([core], ['claude', 'gemini']);
  const lines = plan.map((i) => i.argv?.join(' '));
  assert.equal(unsupported.length, 0);
  assert.deepEqual(lines, [
    'claude plugin install superpowers@claude-plugins-official',
    'gemini extensions install https://github.com/obra/superpowers',
  ]);
  const writing = cat.packs.find((p) => p.id === 'writing');
  const w = buildPlan([writing], ['gemini', 'opencode']);
  assert.equal(w.plan.length, 1); // satu langkah gabungan untuk gemini + opencode
});

test('scope: langkah skills memakai varian project atau global', () => {
  const cat = loadCatalog();
  const design = cat.packs.find((p) => p.id === 'design');
  const proj = buildPlan([design], ['claude'], 'project').plan.map((i) => i.argv.join(' '));
  const glob = buildPlan([design], ['claude'], 'global').plan.map((i) => i.argv.join(' '));
  assert.ok(proj.some((l) => l.includes('impeccable install --scope=project')));
  assert.ok(glob.some((l) => l.includes('impeccable install --scope=global')));
  assert.ok(proj.some((l) => l === 'npx -y ui-ux-pro-max-cli init --ai claude'));
  assert.ok(glob.some((l) => l === 'npx -y ui-ux-pro-max-cli init --ai claude --global'));

  const writing = cat.packs.find((p) => p.id === 'writing');
  const wProj = buildPlan([writing], ['codex'], 'project').plan[0].argv.join(' ');
  const wGlob = buildPlan([writing], ['codex'], 'global').plan[0].argv.join(' ');
  assert.equal(wProj, 'npx -y skills add blader/humanizer --agent codex');
  assert.equal(wGlob, 'npx -y skills add blader/humanizer --global --agent codex');

  // Claude Code punya tiga scope; "global" kita dipetakan ke scope "user".
  const cProj = buildPlan([writing], ['claude'], 'project').plan.map((i) => i.argv.join(' '));
  const cGlob = buildPlan([writing], ['claude'], 'global').plan.map((i) => i.argv.join(' '));
  assert.ok(cProj.includes('claude plugin marketplace add blader/humanizer --scope project'));
  assert.ok(cProj.includes('claude plugin install humanizer@humanizer --scope project'));
  assert.ok(cGlob.includes('claude plugin install humanizer@humanizer --scope user'));
  assert.ok(!cGlob.some((l) => l.includes('--scope project')));

  const lean = cat.packs.find((p) => p.id === 'lean');
  const lGlob = buildPlan([lean], ['claude'], 'global').plan.map((i) => i.argv.join(' '));
  assert.ok(lGlob.includes('claude plugin install ponytail@ponytail --scope user'));
});

test('scope: langkah plugin melaporkan "scope: alat" bukan scope palsu', () => {
  const cat = loadCatalog();
  const core = cat.packs.find((p) => p.id === 'core');
  const { plan } = buildPlan([core], ['claude'], 'global');
  assert.equal(plan[0].applied, null);
});

test('scope: langkah tanpa varian untuk scope terpilih dilewati, bukan diam-diam jalan', () => {
  const cat = loadCatalog();
  const pack = clone(cat.packs.find((p) => p.id === 'writing'));
  pack.id = 'satu-scope';
  pack.steps = [{ agent: 'codex', scopes: { global: ['npx', '-y', 'skills', 'add', 'x', '--global'] }, source: 'https://example.com' }];
  const built = buildPlan([pack], ['codex'], 'project');
  assert.equal(built.plan.length, 0);
  assert.equal(built.unsupported.length, 1);
  assert.equal(built.unsupported[0].scope, 'project');
  assert.equal(buildPlan([pack], ['codex'], 'global').plan.length, 1);
});

test('pondasi: tersalin ke .iina, semua token terisi, aman diulang', () => {
  const dir = tmp('iina-f-');
  const ctx = { agents: ['claude'], packs: ['core'], lang: 'id' };
  const first = copyFoundation(dir, ctx);
  assert.ok(first.length >= 8);
  const boot = readFileSync(join(dir, '.iina', 'BOOTSTRAP.md'), 'utf8');
  assert.ok(!boot.includes('{{'), 'masih ada token {{...}}');
  assert.match(boot, /npx github:[^\s/]+\/ai-starter add design/);
  const agentsTpl = readFileSync(join(dir, '.iina', 'templates', 'AGENTS.md'), 'utf8');
  assert.ok(agentsTpl.includes('[[ISI'));
  assert.ok(!existsSync(join(dir, 'AGENTS.md')), 'tidak boleh menyentuh root proyek');
  const snapshot = readdirSync(join(dir, '.iina', 'templates')).sort();
  copyFoundation(dir, ctx);
  assert.deepEqual(readdirSync(join(dir, '.iina', 'templates')).sort(), snapshot);
  const state = JSON.parse(readFileSync(join(dir, '.iina', 'state.json'), 'utf8'));
  assert.equal(state.tool, 'ai-starter');
});

test('pondasi dua bahasa: id dan en punya struktur file yang sama', () => {
  const list = (lang) => {
    const base = join(ROOT, 'foundation', lang);
    const out = [];
    (function walk(dir) {
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        const p = join(dir, e.name);
        if (e.isDirectory()) walk(p);
        else out.push(relative(base, p).split('\\').join('/'));
      }
    })(base);
    return out.sort();
  };
  assert.deepEqual(list('en'), list('id'));
});

test('pondasi bahasa en: isinya bahasa Inggris dan token terisi', () => {
  const dir = tmp('iina-e-');
  copyFoundation(dir, { agents: ['claude'], packs: ['core'], lang: 'en' });
  const boot = readFileSync(join(dir, '.iina', 'BOOTSTRAP.md'), 'utf8');
  assert.ok(!boot.includes('{{'), 'masih ada token {{...}}');
  assert.match(boot, /instructions for the AI/);
  assert.ok(!/Baca seluruh file/.test(boot), 'BOOTSTRAP bahasa en tidak boleh berisi teks Indonesia');
  const agentsTpl = readFileSync(join(dir, '.iina', 'templates', 'AGENTS.md'), 'utf8');
  assert.match(agentsTpl, /Working rules/);
  assert.ok(agentsTpl.includes('[[ISI'));
  const state = JSON.parse(readFileSync(join(dir, '.iina', 'state.json'), 'utf8'));
  assert.equal(state.lang, 'en');
  assert.equal(state.scope, 'project');
});

test('pondasi dry-run tidak menulis apa pun', () => {
  const dir = tmp('iina-d-');
  const files = copyFoundation(dir, { agents: ['claude'], packs: ['core'], lang: 'id' }, { dry: true });
  assert.ok(files.length > 0);
  assert.ok(!existsSync(join(dir, '.iina')));
});

test('set-owner mengganti penanda dan menolak username aneh', () => {
  const dir = tmp('iina-o-');
  mkdirSync(join(dir, 'docs'));
  const mark = `${'OWNER'}/ai-starter`;
  writeFileSync(join(dir, 'README.md'), `npx github:${mark}\n`);
  writeFileSync(join(dir, 'docs', 'a.md'), `https://github.com/${mark}\n`);
  const script = join(ROOT, 'scripts', 'set-owner.mjs');
  const ok = spawnSync(process.execPath, [script, 'octocat', dir], { encoding: 'utf8' });
  assert.equal(ok.status, 0, ok.stderr);
  assert.equal(readFileSync(join(dir, 'README.md'), 'utf8'), 'npx github:octocat/ai-starter\n');
  assert.equal(readFileSync(join(dir, 'docs', 'a.md'), 'utf8'), 'https://github.com/octocat/ai-starter\n');
  const bad = spawnSync(process.execPath, [script, 'bad name; rm', dir], { encoding: 'utf8' });
  assert.equal(bad.status, 1);
});
