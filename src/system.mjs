// Pembungkus tipis untuk menjalankan perintah. Tidak ada sudo, tidak ada eval.
import { spawnSync } from 'node:child_process';

export const IS_WIN = process.platform === 'win32';

// Hanya karakter "membosankan" yang boleh muncul di argumen perintah dari katalog.
const SAFE_ARG = /^[A-Za-z0-9@._:/#=*+~,-]+$/;
const SAFE_BIN = /^[A-Za-z0-9._][A-Za-z0-9._-]*$/;

export const isSafeArg = (a) => typeof a === 'string' && SAFE_ARG.test(a);
export const isSafeBin = (b) => typeof b === 'string' && SAFE_BIN.test(b);

/** Path lengkap sebuah program di PATH, atau null. */
export function which(bin) {
  if (!isSafeBin(bin)) return null;
  const r = IS_WIN
    ? spawnSync('where', [bin], { encoding: 'utf8' })
    : spawnSync('sh', ['-c', 'command -v "$1"', 'sh', bin], { encoding: 'utf8' });
  if (r.status !== 0 || !r.stdout) return null;
  return r.stdout.split(/\r?\n/).find(Boolean)?.trim() || null;
}

/** Baris pertama dari `<bin> --version`, atau null. */
export function versionOf(bin) {
  if (!isSafeBin(bin)) return null;
  const r = IS_WIN
    ? spawnSync(`${bin} --version`, { encoding: 'utf8', timeout: 5000, shell: true })
    : spawnSync(bin, ['--version'], { encoding: 'utf8', timeout: 5000 });
  const line = `${r.stdout || ''}\n${r.stderr || ''}`.split(/\r?\n/).find((l) => l.trim());
  return r.status === 0 && line ? line.trim().slice(0, 60) : null;
}

/** Jalankan perintah di terminal pengguna (stdin/stdout/stderr diteruskan). */
export function run(argv, opts = {}) {
  const [cmd, ...args] = argv;
  const cwd = opts.cwd || process.cwd();
  if (IS_WIN) {
    // Di Windows, npx/gemini dsb. berupa .cmd sehingga butuh shell.
    // Argumen dari katalog sudah divalidasi; kalimat prompt dikutip dan dibersihkan.
    const q = (a) => (SAFE_ARG.test(a) ? a : `"${String(a).replace(/["%^&|<>!]/g, '')}"`);
    return spawnSync([cmd, ...args].map(q).join(' '), { stdio: 'inherit', shell: true, cwd });
  }
  return spawnSync(cmd, args, { stdio: 'inherit', cwd });
}
