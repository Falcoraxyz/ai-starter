const M = {
  id: {
    tagline: 'Satu perintah. AI-mu membangun pondasinya.',
    needNode: 'Butuh Node.js 20 atau lebih baru. Pasang dari https://nodejs.org lalu jalankan lagi.',
    badCwd: 'Kamu sedang di folder home atau root. Buat folder proyek dulu, lalu jalankan lagi dari sana:\n  mkdir proyek-saya && cd proyek-saya',
    scanning: 'Mencari AI di komputermu…',
    notInstalled: 'belum terpasang',
    noAgents: 'Belum ada AI CLI yang terdeteksi. Pasang salah satu dulu (lalu login), kemudian jalankan perintah ini lagi:',
    needTty: 'Terminal ini tidak interaktif. Tambahkan --yes agar semua pertanyaan dijawab "ya", atau --dry-run untuk melihat rencana saja.',
    askPack: 'Paket opsional "{name}": {summary}\n  Pasang? [y/N]',
    unknownPack: 'Paket tidak dikenal: {id}. Lihat daftarnya dengan: ai-starter list',
    unknownAgent: 'AI tidak dikenal atau tidak terdeteksi: {id}',
    unknownCmd: 'Perintah tidak dikenal: {cmd}. Coba: ai-starter --help',
    unknownOpt: 'Opsi tidak dikenal: {opt}',
    unknownScope: 'Nilai --scope tidak dikenal: {v}. Pilih: project atau global.',
    missingValue: 'Opsi {opt} butuh nilai.',
    addNeedPack: 'Sebutkan paket yang mau dipasang, contoh: ai-starter add design',
    noSelectedAgents: 'Tidak ada AI yang dipilih.',
    planTitle: 'Rencana (belum ada yang dijalankan):',
    manualTag: 'langkah manual',
    scopeTag: 'scope: {scope}',
    scopeFixed: 'scope: alat',
    scopeUnsupported: '{n} langkah tidak punya varian "{scope}" dan dilewati:',
    confirm: 'Jalankan rencana ini? [Y/n]',
    cancelled: 'Dibatalkan. Tidak ada yang diubah.',
    dryNote: 'Mode --dry-run: tidak ada perintah dijalankan dan tidak ada file ditulis.',
    interactiveNote: 'Installer ini akan mengajukan pertanyaan. Jawab langsung di sini.',
    binMissing: '{bin} tidak ditemukan di PATH (untuk npx, pasang Node.js dari https://nodejs.org)',
    sumTitle: 'Ringkasan',
    sumOk: 'berhasil',
    sumFailed: 'gagal',
    sumManual: 'perlu langkah manual',
    sumDry: 'hanya dilihat (dry-run)',
    retry: 'Coba jalankan sendiri:',
    foundationTitle: 'Pondasi',
    foundationDone: 'Folder .iina/ disiapkan ({n} file): petunjuk dan templat untuk AI-mu.',
    foundationDry: 'Akan menyiapkan folder .iina/ ({n} file).',
    foundationFail: 'Gagal menulis .iina/: {why}',
    bootPrompt: 'Baca .iina/BOOTSTRAP.md lalu ikuti petunjuknya.',
    launchChoose: 'Buka AI yang mana untuk membangun pondasi?',
    launchManualHint: 'Setelah {name} terbuka, tempel kalimat ini lalu tekan Enter:',
    launchPause: 'Tekan Enter untuk membuka {name}…',
    launchNow: 'Membuka {name}…',
    launchSkip: 'Selesai. Buka AI-mu di folder ini, lalu tempel kalimat berikut:',
    pythonMissing: 'Python 3 tidak ditemukan. Paket "design" memakai skrip Python. Pasang sendiri dari https://www.python.org/downloads/ (jangan minta AI memasangnya).',
    designPack: '(paket design)',
    doctorTitle: 'Pemeriksaan lingkungan',
    listTitle: 'Paket yang tersedia',
    auto: 'otomatis',
    manual: 'manual',
    defaultTag: 'terpasang otomatis',
    optionalTag: 'opsional',
    help: `AI Starter (IINA): pondasi kerja AI untuk pemula

Pemakaian:
  ai-starter [setup] [opsi]    Deteksi AI-mu, pasang paket starter, lalu AI membangun pondasi
  ai-starter add <paket...>    Pasang paket tambahan (design, writing, lean)
  ai-starter list              Tampilkan semua paket
  ai-starter doctor            Periksa lingkungan (Node, git, Python, daftar AI)

Opsi:
  -y, --yes          Jawab "ya" untuk semua pertanyaan
      --dry-run      Hanya tampilkan rencana; tidak ada yang dijalankan atau ditulis
      --with a,b     Ikutkan paket opsional tanpa ditanya, contoh: --with design,writing
      --agents a,b   Batasi ke AI tertentu, contoh: --agents claude,codex
      --scope s      project (bawaan) atau global; hanya berlaku untuk langkah yang punya dua varian
      --no-launch    Jangan buka AI di akhir; cukup tampilkan kalimat untuk ditempel
      --lang id|en   Bahasa tampilan (bawaan: id)
  -v, --version      Tampilkan versi
  -h, --help         Bantuan ini

Aman? Semua perintah berasal dari catalog/catalog.json dan selalu ditampilkan dulu.
Tanpa sudo, tanpa telemetri.`,
  },
  en: {
    tagline: 'One command. Your AI builds the foundation.',
    needNode: 'Node.js 20 or newer is required. Install it from https://nodejs.org and run again.',
    badCwd: 'You are in your home folder or the filesystem root. Create a project folder first, then run again from there:\n  mkdir my-project && cd my-project',
    scanning: 'Looking for AI tools on your computer…',
    notInstalled: 'not installed',
    noAgents: 'No AI CLI detected yet. Install one first (and sign in), then run this command again:',
    needTty: 'This terminal is not interactive. Add --yes to answer "yes" to everything, or --dry-run to only see the plan.',
    askPack: 'Optional pack "{name}": {summary}\n  Install? [y/N]',
    unknownPack: 'Unknown pack: {id}. List them with: ai-starter list',
    unknownAgent: 'Unknown or undetected AI: {id}',
    unknownCmd: 'Unknown command: {cmd}. Try: ai-starter --help',
    unknownOpt: 'Unknown option: {opt}',
    unknownScope: 'Unknown --scope value: {v}. Choose: project or global.',
    missingValue: 'Option {opt} needs a value.',
    addNeedPack: 'Name the pack(s) to install, for example: ai-starter add design',
    noSelectedAgents: 'No AI selected.',
    planTitle: 'Plan (nothing has run yet):',
    manualTag: 'manual step',
    scopeTag: 'scope: {scope}',
    scopeFixed: 'scope: tool default',
    scopeUnsupported: '{n} step(s) have no "{scope}" variant and were skipped:',
    confirm: 'Run this plan? [Y/n]',
    cancelled: 'Cancelled. Nothing was changed.',
    dryNote: '--dry-run: no command is executed and no file is written.',
    interactiveNote: 'This installer will ask you questions. Answer right here.',
    binMissing: '{bin} not found in PATH (for npx, install Node.js from https://nodejs.org)',
    sumTitle: 'Summary',
    sumOk: 'succeeded',
    sumFailed: 'failed',
    sumManual: 'need a manual step',
    sumDry: 'preview only (dry-run)',
    retry: 'Try running it yourself:',
    foundationTitle: 'Foundation',
    foundationDone: 'Prepared the .iina/ folder ({n} files): instructions and templates for your AI.',
    foundationDry: 'Would prepare the .iina/ folder ({n} files).',
    foundationFail: 'Could not write .iina/: {why}',
    bootPrompt: 'Read .iina/BOOTSTRAP.md and follow it.',
    launchChoose: 'Which AI should build the foundation?',
    launchManualHint: 'Once {name} is open, paste this sentence and press Enter:',
    launchPause: 'Press Enter to open {name}…',
    launchNow: 'Opening {name}…',
    launchSkip: 'Done. Open your AI in this folder, then paste this sentence:',
    pythonMissing: 'Python 3 was not found. The "design" pack uses a Python script. Install it yourself from https://www.python.org/downloads/ (do not ask an AI to install it).',
    designPack: '(design pack)',
    doctorTitle: 'Environment check',
    listTitle: 'Available packs',
    auto: 'automatic',
    manual: 'manual',
    defaultTag: 'installed by default',
    optionalTag: 'optional',
    help: `AI Starter (IINA): an AI working foundation for beginners

Usage:
  ai-starter [setup] [options]   Detect your AI tools, install starter packs, then let the AI build the foundation
  ai-starter add <pack...>       Install extra packs (design, writing, lean)
  ai-starter list                Show all packs
  ai-starter doctor              Check your environment (Node, git, Python, AI tools)

Options:
  -y, --yes          Answer "yes" to every question
      --dry-run      Only show the plan; nothing is run or written
      --with a,b     Include optional packs without asking, e.g. --with design,writing
      --agents a,b   Limit to specific AI tools, e.g. --agents claude,codex
      --scope s      project (default) or global; only applies to steps with both variants
      --no-launch    Do not open the AI at the end; just print the sentence to paste
      --lang id|en   Display language (default: id)
  -v, --version      Print version
  -h, --help         This help

Safe? Every command comes from catalog/catalog.json and is always shown first.
No sudo, no telemetry.`,
  },
};

// Diekspor untuk tes kesejajaran kunci ID/EN. / Exported so tests can check ID/EN key parity.
export const MESSAGES = M;

export function pickLang(flag, env = process.env) {
  const v = String(flag || env.AI_STARTER_LANG || '').toLowerCase();
  return v === 'en' || v === 'id' ? v : 'id';
}

export function makeT(lang) {
  const t = (key, vars = {}) => {
    const s = M[lang]?.[key] ?? M.id[key] ?? key;
    return s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
  };
  t.lang = lang;
  return t;
}
