import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { MESSAGES } from '../src/i18n.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const at = (...p) => join(ROOT, ...p);

test('setiap file dokumentasi punya pasangan ID dan EN', () => {
  const pairs = [
    ['README.md', 'README.en.md'],
    ['CONTRIBUTING.md', 'CONTRIBUTING.en.md'],
    ['SECURITY.md', 'SECURITY.en.md'],
    ['CODE_OF_CONDUCT.md', 'CODE_OF_CONDUCT.en.md'],
    ['CHANGELOG.md', 'CHANGELOG.en.md'],
    ['docs/ISTILAH.md', 'docs/en/GLOSSARY.md'],
    ['docs/KEAMANAN.md', 'docs/en/SECURITY.md'],
    ['docs/MENAMBAH-ALAT.md', 'docs/en/ADDING-TOOLS.md'],
    ['docs/PENGELOLA.md', 'docs/en/MAINTAINERS.md'],
  ];
  for (const [id, en] of pairs) {
    assert.ok(existsSync(at(id)), `hilang: ${id}`);
    assert.ok(existsSync(at(en)), `hilang: ${en}`);
  }
});

test('kunci teks CLI ID dan EN sama persis', () => {
  assert.deepEqual(Object.keys(MESSAGES.en).sort(), Object.keys(MESSAGES.id).sort());
});

test('setiap file EN menautkan balik ke versi ID', () => {
  const pairs = [
    ['README.en.md', 'README.md'],
    ['CONTRIBUTING.en.md', 'CONTRIBUTING.md'],
    ['SECURITY.en.md', 'SECURITY.md'],
    ['CODE_OF_CONDUCT.en.md', 'CODE_OF_CONDUCT.md'],
    ['CHANGELOG.en.md', 'CHANGELOG.md'],
    ['docs/en/GLOSSARY.md', '../ISTILAH.md'],
    ['docs/en/SECURITY.md', '../KEAMANAN.md'],
    ['docs/en/ADDING-TOOLS.md', '../MENAMBAH-ALAT.md'],
    ['docs/en/MAINTAINERS.md', '../PENGELOLA.md'],
  ];
  for (const [en, idLink] of pairs) {
    assert.ok(readFileSync(at(en), 'utf8').includes(idLink), `${en} tidak menautkan ke ${idLink}`);
  }
  // Pintasan bahasa di beranda harus dua arah. / The homepage language shortcut must work both ways.
  assert.ok(readFileSync(at('README.md'), 'utf8').includes('README.en.md'));
});
