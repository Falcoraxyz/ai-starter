<p align="center">
  <img src="assets/logo.svg" width="132" alt="IINA: angka Romawi II disambung NA">
</p>

<h1 align="center">AI Starter</h1>

<p align="center">
  <b>Sudah punya Claude, Codex, atau Antigravity, tapi bingung harus memasang apa lagi?</b><br>
  Jalankan satu perintah. AI-mu yang membangun pondasinya.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/ID-Bahasa%20Indonesia-0E1330?style=flat-square" alt="Bahasa Indonesia (halaman ini)">
  <a href="README.en.md" title="Ganti bahasa ke English"><img src="https://img.shields.io/badge/EN-English-5B6472?style=flat-square" alt="Ganti ke English"></a>
</p>

<p align="center">
  <a href="https://github.com/Falcoraxyz/ai-starter/actions/workflows/ci.yml"><img src="https://github.com/Falcoraxyz/ai-starter/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <img src="https://img.shields.io/badge/node-%E2%89%A520-0E1330" alt="Node 20+">
  <img src="https://img.shields.io/badge/lisensi-MIT-F5B83D" alt="MIT">
</p>

<p align="center">
  <a href="docs/ISTILAH.md">Kamus istilah</a> ·
  <a href="docs/KEAMANAN.md">Keamanan</a> ·
  <a href="docs/MENAMBAH-ALAT.md">Menambah alat</a>
</p>

---

## Satu perintah

Buka terminal, masuk ke **folder proyekmu** (folder kosong juga boleh), lalu jalankan:

```bash
npx github:Falcoraxyz/ai-starter
```

Butuh [Node.js 20+](https://nodejs.org), `git`, dan minimal satu AI CLI yang sudah login. Tanpa `git`? Unduh ZIP repo ini, ekstrak, lalu jalankan `node bin/ai-starter.mjs` di folder proyekmu.

Ingin melihat dulu tanpa mengubah apa pun?

```bash
npx github:Falcoraxyz/ai-starter --dry-run --yes
```

## Apa yang terjadi

1. **Deteksi.** Mencari `claude`, `codex`, `gemini`, `agy` (Antigravity), dan `opencode` di komputermu.
2. **Rencana.** Menampilkan perintah persis yang akan dijalankan, lalu meminta izin. Secara bawaan hanya satu paket yang dipasang: **core**. Paket lain hanya jika kamu memilihnya.
3. **Pondasi.** Menyiapkan folder `.iina/` di proyekmu berisi petunjuk dan templat untuk AI.
4. **AI mengambil alih.** AI-mu dibuka dengan satu kalimat: *"Baca .iina/BOOTSTRAP.md lalu ikuti petunjuknya."* Ia mewawancaraimu (maksimal 5 pertanyaan), mengusulkan file yang akan dibuat, dan setelah kamu setuju membuat `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `docs/`, `.gitignore`, `.env.example`, lalu `git init` dan satu commit awal.

Proyek yang sudah berjalan juga aman: AI masuk ke mode adopsi, membaca dulu, dan tidak menimpa file yang sudah ada.

## Paket

| Paket | Isi | Dipasang | Lisensi |
| --- | --- | --- | --- |
| `core` | [Superpowers](https://github.com/obra/superpowers): AI berpikir dulu (brainstorming, rencana, tes, review) sebelum menulis kode | otomatis | MIT |
| `design` | [Impeccable](https://github.com/pbakaus/impeccable) dan [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill): sistem desain per jenis bisnis, ditambah reviewer UI. Butuh Python 3 | opsional | Apache-2.0 / MIT |
| `writing` | [Humanizer](https://github.com/blader/humanizer): merapikan teks agar tidak terbaca seperti tulisan AI | opsional | MIT |
| `lean` | [Ponytail](https://github.com/DietrichGebert/ponytail): kode seperlunya, tanpa membuang validasi dan keamanan | opsional | MIT |

Pasang kapan saja: `npx github:Falcoraxyz/ai-starter add design`. Pengguna baru sebaiknya mulai dari `core` saja. Memasang semuanya sekaligus membuat AI cepat berantakan, jadi tambahkan satu per satu.

### Seberapa otomatis tiap AI?

| Paket | Claude Code | Codex | Gemini CLI | Antigravity | OpenCode |
| --- | --- | --- | --- | --- | --- |
| `core` | otomatis | manual | otomatis | otomatis | manual |
| `design` | otomatis | otomatis | otomatis | otomatis | otomatis |
| `writing` | otomatis | otomatis | otomatis | otomatis | otomatis |
| `lean` | otomatis | otomatis | manual | manual | manual |

"Manual" berarti alat ini menampilkan langkahnya (misalnya mengetik `/plugins` di Codex) dan kamu yang menjalankannya. Alasannya: perintah resmi paket itu memang hanya tersedia di dalam sesi AI.

## Perintah

```text
ai-starter [setup] [opsi]    Deteksi AI, pasang paket, lalu AI membangun pondasi
ai-starter add <paket...>    Pasang paket tambahan
ai-starter list              Tampilkan semua paket
ai-starter doctor            Periksa lingkungan

--yes         jawab "ya" untuk semua pertanyaan
--dry-run     hanya tampilkan rencana
--with a,b    ikutkan paket opsional, contoh: --with design,writing
--agents a,b  batasi ke AI tertentu, contoh: --agents claude,codex
--scope s     project (bawaan) atau global: skill dipasang di folder proyek atau di level pengguna
--no-launch   jangan buka AI di akhir
--lang id|en  bahasa tampilan
```

`--scope` hanya berlaku untuk langkah yang punya dua varian. Langkah yang tidak punya pilihan scope ditandai `scope: alat` di rencana, artinya mengikuti default alat itu sendiri.

Langkah plugin Claude Code ikut scope: `project` menulis ke `.claude/settings.json` di proyek, `global` memakai `--scope user`. Paket `core` sengaja dibiarkan di default alat, karena plugin yang sudah terpasang di scope lain akan ditolak Claude Code sampai kamu memakai `--replace` sendiri.

```bash
npx github:Falcoraxyz/ai-starter add design --scope project   # skill di folder proyek ini
npx github:Falcoraxyz/ai-starter add design --scope global    # skill di level pengguna
```

## Aman?

- Setiap perintah berasal dari satu file yang bisa kamu baca: [`catalog/catalog.json`](catalog/catalog.json), lengkap dengan tautan sumbernya. Perintah ditampilkan sebelum dijalankan.
- Perintah pemasangan dari katalog hanya boleh memakai `claude`, `codex`, `gemini`, `agy`, atau `npx`, dengan argumen yang divalidasi ketat. Selain itu alat ini hanya menjalankan `--version` untuk mengenali AI dan git, dan membuka AI yang kamu pilih di akhir.
- Tanpa `sudo`. Tanpa telemetri. Alat ini tidak membuat koneksi jaringan sendiri.
- Alat ini sendiri hanya menulis `.iina/` di folder proyekmu. Perintah pemasangan yang kamu setujui bisa menulis file skill-nya sendiri: di folder proyek saat scope `project` (mis. `.claude/settings.json`), atau di home saat scope `global`. File proyekmu yang lain dibuat oleh AI-mu, dan hanya setelah kamu setuju.

Beberapa paket pihak ketiga punya perilaku sendiri (misalnya hook otomatis atau telemetri opsional). Baca [docs/KEAMANAN.md](docs/KEAMANAN.md) sebelum memasang paket opsional.

## Berkontribusi

Menambah alat atau paket cukup dengan mengedit satu file JSON. Panduannya ada di [docs/MENAMBAH-ALAT.md](docs/MENAMBAH-ALAT.md) dan [CONTRIBUTING.md](CONTRIBUTING.md).

## Tentang nama dan logo

IINA adalah angka Romawi dua (**II**, dua pilar) disambung **NA**, berdiri di atas satu garis: fondasi.

Ini proyek komunitas independen. Tidak berafiliasi dengan Anthropic, OpenAI, Google, atau pembuat paket yang dirujuk. Semua nama produk milik pemiliknya masing-masing.

## Lisensi

[MIT](LICENSE)
