import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test, { after } from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BIN = join(ROOT, 'bin', 'ai-starter.mjs');
const skip = process.platform === 'win32' ? 'tes ini memakai skrip sh palsu (hanya POSIX)' : false;

// Setiap sandbox dibersihkan setelah semua tes agar folder sementara tidak menumpuk.
const created = [];
after(() => {
  for (const dir of created) rmSync(dir, { recursive: true, force: true });
});

function sandbox({ claude = true } = {}) {
  // realpathSync: di macOS $TMPDIR ada di /var, sedangkan cwd dilaporkan /private/var.
  const base = realpathSync(mkdtempSync(join(tmpdir(), 'iina-c-')));
  created.push(base);
  const bindir = join(base, 'bin');
  const proj = join(base, 'proj');
  mkdirSync(bindir);
  mkdirSync(proj);
  mkdirSync(join(base, 'home'));
  // PATH hermetik: hanya `sh` (dipakai untuk mencari program) dan, bila diminta, `claude` palsu.
  symlinkSync(existsSync('/bin/sh') ? '/bin/sh' : '/usr/bin/sh', join(bindir, 'sh'));
  if (claude) {
    const f = join(bindir, 'claude');
    writeFileSync(f, '#!/bin/sh\nif [ "$1" = "--version" ]; then echo "fake 0.0.0"; exit 0; fi\necho "$@" >> "$FAKE_LOG"\nexit 0\n');
    chmodSync(f, 0o755);
  }
  return { base, bindir, proj, home: join(base, 'home'), log: join(base, 'calls.log') };
}

function cli(args, sb, env = {}) {
  return spawnSync(process.execPath, [BIN, ...args], {
    cwd: sb.proj,
    encoding: 'utf8',
    env: { PATH: sb.bindir, HOME: sb.home, USERPROFILE: sb.home, FAKE_LOG: sb.log, NO_COLOR: '1', ...env },
  });
}

test('--help dan --version jalan tanpa AI terpasang', { skip }, () => {
  const sb = sandbox({ claude: false });
  const h = cli(['--help', '--lang', 'en'], sb);
  assert.equal(h.status, 0);
  assert.match(h.stdout, /Usage:/);
  const v = cli(['--version'], sb);
  assert.match(v.stdout.trim(), /^\d+\.\d+\.\d+$/);
});

test('dry-run: menampilkan rencana, tidak menjalankan apa pun, tidak menulis file', { skip }, () => {
  const sb = sandbox();
  const r = cli(['setup', '--dry-run', '--yes', '--no-launch', '--lang', 'en'], sb);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /claude plugin install superpowers@claude-plugins-official/);
  assert.ok(!existsSync(sb.log), 'perintah AI tidak boleh dijalankan saat dry-run');
  assert.ok(!existsSync(join(sb.proj, '.iina')), 'tidak boleh menulis file saat dry-run');
});

test('setup: menjalankan paket core, menulis .iina, tidak menyentuh root proyek', { skip }, () => {
  const sb = sandbox();
  const r = cli(['setup', '--yes', '--no-launch', '--lang', 'en'], sb);
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(readFileSync(sb.log, 'utf8'), /plugin install superpowers@claude-plugins-official/);
  const boot = readFileSync(join(sb.proj, '.iina', 'BOOTSTRAP.md'), 'utf8');
  assert.ok(!boot.includes('{{'));
  assert.ok(existsSync(join(sb.proj, '.iina', 'state.json')));
  assert.ok(!existsSync(join(sb.proj, 'AGENTS.md')));
  assert.match(r.stdout, /Read \.iina\/BOOTSTRAP\.md and follow it\./);
});

test('--with writing memasang Humanizer lewat perintah resmi Claude Code', { skip }, () => {
  const sb = sandbox();
  const r = cli(['setup', '--yes', '--no-launch', '--with', 'writing', '--agents', 'claude'], sb);
  assert.equal(r.status, 0, r.stdout + r.stderr);
  const log = readFileSync(sb.log, 'utf8');
  assert.match(log, /plugin marketplace add blader\/humanizer/);
  assert.match(log, /plugin install humanizer@humanizer/);
});

test('tanpa AI terdeteksi: gagal dengan tautan pemasangan', { skip }, () => {
  const sb = sandbox({ claude: false });
  const r = cli(['setup', '--yes', '--no-launch', '--lang', 'en'], sb);
  assert.equal(r.status, 1);
  assert.match(r.stdout, /https:\/\/claude\.com\/product\/claude-code/);
});

test('menolak berjalan di folder home', { skip }, () => {
  const sb = sandbox();
  const r = cli(['setup', '--yes', '--no-launch', '--lang', 'en'], sb, { HOME: sb.proj });
  assert.equal(r.status, 1);
  assert.match(r.stderr, /home folder/);
  assert.ok(!existsSync(join(sb.proj, '.iina')));
});

test('paket atau opsi tak dikenal ditolak', { skip }, () => {
  const sb = sandbox();
  assert.equal(cli(['add', 'nope', '--yes'], sb).status, 1);
  assert.equal(cli(['--aneh'], sb).status, 1);
  assert.equal(cli(['add'], sb).status, 1);
});

test('langkah npx gagal dengan jelas bila npx tidak ada, tanpa merusak apa pun', { skip }, () => {
  const sb = sandbox();
  const r = cli(['add', 'design', '--yes', '--agents', 'claude', '--lang', 'en'], sb);
  assert.equal(r.status, 1);
  assert.match(r.stdout, /npx.*not found|not found in PATH/);
});

test('terminal non-interaktif tanpa --yes diminta menambah --yes', { skip }, () => {
  const sb = sandbox();
  const r = cli(['setup', '--lang', 'en'], sb);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /--yes/);
});

test('list: langkah ber-scopes dihitung otomatis, bukan manual', () => {
  const r = spawnSync(process.execPath, [BIN, 'list', '--lang', 'en'], {
    cwd: ROOT,
    encoding: 'utf8',
    env: { ...process.env, NO_COLOR: '1' },
  });
  assert.equal(r.status, 0, r.stderr);
  const block = (id) => {
    const start = r.stdout.indexOf(`  ${id} · `);
    assert.ok(start >= 0, `blok ${id} tidak ditemukan`);
    const rest = r.stdout.slice(start);
    return rest.slice(0, rest.indexOf('\n\n'));
  };
  assert.match(block('design'), /claude: automatic/);
  assert.match(block('design'), /codex: automatic/);
  assert.match(block('writing'), /claude: automatic/);
  assert.match(block('lean'), /codex: automatic/);
});

test('--scope: nilai salah ditolak, project dan global memilih varian berbeda', { skip }, () => {
  const sb = sandbox();
  const bad = cli(['setup', '--scope', 'keduanya', '--yes', '--lang', 'en'], sb);
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /--scope/);

  const base = ['setup', '--dry-run', '--yes', '--no-launch', '--agents', 'claude', '--with', 'design', '--lang', 'en'];
  const proj = cli([...base, '--scope', 'project'], sb);
  assert.equal(proj.status, 0, proj.stderr);
  assert.match(proj.stdout, /impeccable install --scope=project/);
  assert.ok(!/impeccable install --scope=global/.test(proj.stdout));

  const glob = cli([...base, '--scope=global'], sb);
  assert.equal(glob.status, 0, glob.stderr);
  assert.match(glob.stdout, /impeccable install --scope=global/);
});
