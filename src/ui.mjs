import readline from 'node:readline/promises';

const color = Boolean(process.stdout.isTTY) && !process.env.NO_COLOR;
const wrap = (code) => (s) => (color ? `\x1b[${code}m${s}\x1b[0m` : String(s));

export const bold = wrap('1');
export const dim = wrap('2');
export const red = wrap('31');
export const green = wrap('32');
export const yellow = wrap('33');
export const cyan = wrap('36');

export const isTTY = () => Boolean(process.stdin.isTTY && process.stdout.isTTY);

/** Pertanyaan ya/tidak. `def` = 'y' atau 'n' (jawaban bila hanya menekan Enter). */
export async function ask(question, def = 'y') {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  try {
    const a = (await rl.question(`${question} `)).trim().toLowerCase();
    if (a === '') return def === 'y';
    return ['y', 'ya', 'yes'].includes(a);
  } finally {
    rl.close();
  }
}

/** Pilih satu dari beberapa; mengembalikan indeks (0-based). */
export async function choose(question, labels) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  try {
    console.log(question);
    labels.forEach((l, i) => console.log(`  ${i + 1}. ${l}`));
    for (;;) {
      const n = Number((await rl.question('> ')).trim());
      if (Number.isInteger(n) && n >= 1 && n <= labels.length) return n - 1;
    }
  } finally {
    rl.close();
  }
}

export async function pause(message) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  try {
    await rl.question(`${message} `);
  } finally {
    rl.close();
  }
}
