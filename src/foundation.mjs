// Menyalin petunjuk + templat ke <proyek>/.iina/ . Tidak pernah menyentuh file di root proyek.
// Copies the instructions + templates into <project>/.iina/ . Never touches files at the project root.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { ROOT } from './catalog.mjs';

export function readPkg() {
  return JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
}

/** Perintah yang dipakai AI untuk memanggil kembali alat ini (mis. `npx github:user/ai-starter`). */
export function selfCommand() {
  const m = /github\.com[/:]([^/]+)\/([^/.]+)/.exec(readPkg().repository?.url ?? '');
  return m ? `npx github:${m[1]}/${m[2]}` : 'npx github:Falcoraxyz/ai-starter';
}

const fill = (text, ctx) => text.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in ctx ? ctx[k] : m));

function listFiles(dir) {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...listFiles(p));
    else out.push(p);
  }
  return out;
}

/**
 * @returns {string[]} path relatif (mis. ".iina/BOOTSTRAP.md") yang ditulis / akan ditulis
 */
export function copyFoundation(cwd, { agents, packs, lang, scope = 'project' }, { dry = false } = {}) {
  // foundation/id/ atau foundation/en/ — bahasa yang dipilih pengguna / the user's chosen language.
  const src = join(ROOT, 'foundation', lang === 'en' ? 'en' : 'id');
  const dest = join(cwd, '.iina');
  const ctx = {
    SELF: selfCommand(),
    VERSION: readPkg().version,
    AGENTS: agents.join(', '),
    PACKS: packs.join(', '),
    LANG: lang,
  };
  const written = [];
  for (const file of listFiles(src)) {
    const rel = relative(src, file);
    written.push(join('.iina', rel));
    if (dry) continue;
    const target = join(dest, rel);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, fill(readFileSync(file, 'utf8'), ctx));
  }
  const state = join('.iina', 'state.json');
  written.push(state);
  if (!dry) {
    writeFileSync(
      join(cwd, state),
      `${JSON.stringify({ tool: 'ai-starter', version: ctx.VERSION, createdAt: new Date().toISOString(), agents, packs, lang, scope }, null, 2)}\n`,
    );
  }
  return written;
}
